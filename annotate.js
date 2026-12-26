// annotate.js -- admin/teacher-only on-screen annotation tools for iLearn lesson pages.
// Lets an admin highlight text, draw freehand, and attach sticky notes over the
// lesson/question content (#lesson-body, #q-body, #n-body) while previewing a
// student journey. Annotations are session-only: they live in memory and are
// cleared automatically whenever the underlying content changes (new question,
// new lesson) or the page reloads. Nothing here is saved or sent anywhere, and
// none of it is ever visible to students -- callers must only invoke
// ILAnnotate.enable(...) once an admin/teacher has been confirmed server-side.
(function(root){
  "use strict";

  var COLORS = ["#ffe066", "#8ce99a", "#ffa8a8", "#74c0fc", "#d0bfff", "#ff922b"];
  var NAVY = "#07204d";

  var state = {
    initialized: false,
    open: false,
    mode: "off",        // off | highlight | draw | note | erase
    color: COLORS[0],
    targets: []          // { el, wrap, overlay, canvas, ctx, notesLayer, mo }
  };

  function $(id){ return document.getElementById(id); }

  function injectCSS(){
    if ($("ila-style")) return;
    var s = document.createElement("style");
    s.id = "ila-style";
    s.textContent =
      ".ila-wrap{position:relative;}" +
      ".ila-overlay{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:5;}" +
      ".ila-overlay.ila-interactive{pointer-events:auto;}" +
      ".ila-overlay canvas{position:absolute;top:0;left:0;width:100%;height:100%;display:block;touch-action:none;}" +
      "mark.ila-mark{border-radius:2px;padding:0 1px;cursor:pointer;}" +
      ".ila-note{position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50% 50% 50% 4px;" +
        "display:flex;align-items:center;justify-content:center;font-size:13px;cursor:pointer;pointer-events:auto;" +
        "box-shadow:0 1px 5px rgba(0,0,0,.35);border:2px solid rgba(0,0,0,.2);color:#222;z-index:7;}" +
      ".ila-note-pop{position:absolute;width:220px;background:#fff;color:#222;border-radius:10px;" +
        "box-shadow:0 6px 22px rgba(0,0,0,.3);padding:8px;font-size:13px;z-index:8;pointer-events:auto;}" +
      ".ila-note-pop textarea{width:100%;min-height:64px;border:1px solid #ccc;border-radius:6px;padding:6px;" +
        "font:inherit;resize:vertical;box-sizing:border-box;}" +
      ".ila-note-actions{display:flex;justify-content:space-between;align-items:center;margin-top:6px;}" +
      ".ila-note-actions button{font-size:12px;border:none;background:none;cursor:pointer;font-weight:600;}" +
      ".ila-note-del{color:#c0392b;}" +
      ".ila-note-close{color:" + NAVY + ";}" +
      ".ila-fab{position:fixed;right:18px;bottom:18px;width:52px;height:52px;border-radius:50%;background:" + NAVY + ";" +
        "color:#fff;border:none;font-size:22px;box-shadow:0 3px 14px rgba(0,0,0,.4);cursor:pointer;z-index:9999;" +
        "line-height:1;}" +
      ".ila-fab.on{background:#c0392b;}" +
      ".ila-toolbar{position:fixed;right:18px;bottom:80px;background:#fff;color:#222;border-radius:14px;" +
        "box-shadow:0 6px 26px rgba(0,0,0,.35);padding:10px;z-index:9999;width:212px;font-family:inherit;}" +
      ".ila-toolbar h4{margin:0 0 6px;font-size:11px;letter-spacing:.04em;color:#666;font-weight:700;" +
        "text-transform:uppercase;}" +
      ".ila-row{display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;}" +
      ".ila-row:last-child{margin-bottom:0;}" +
      ".ila-btn{flex:1 1 auto;min-width:36px;height:34px;border-radius:9px;border:1px solid #ddd;" +
        "background:#f6f7f9;cursor:pointer;font-size:16px;color:#222;}" +
      ".ila-btn.on{background:" + NAVY + ";color:#fff;border-color:" + NAVY + ";}" +
      ".ila-swatch{width:26px;height:26px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0;}" +
      ".ila-swatch.on{border-color:" + NAVY + ";}" +
      ".ila-btn-text{flex:1;background:none;border:1px solid #ddd;border-radius:8px;color:" + NAVY + ";" +
        "font-size:12px;cursor:pointer;text-align:center;font-weight:700;padding:6px 0;}" +
      ".ila-hidden{display:none !important;}";
    document.head.appendChild(s);
  }

  // ---------- target wrapping (one container -> one overlay, created once) ----------
  function wrapTarget(el){
    if(!el || el.__ilaWrapped) return;
    el.__ilaWrapped = true;
    var wrap = document.createElement("div");
    wrap.className = "ila-wrap";
    el.parentNode.insertBefore(wrap, el);
    wrap.appendChild(el);

    var overlay = document.createElement("div");
    overlay.className = "ila-overlay";
    var canvas = document.createElement("canvas");
    var notesLayer = document.createElement("div");
    notesLayer.className = "ila-notes-layer";
    overlay.appendChild(canvas);
    overlay.appendChild(notesLayer);
    wrap.appendChild(overlay);

    var t = { el: el, wrap: wrap, overlay: overlay, canvas: canvas, ctx: null, notesLayer: notesLayer };
    sizeCanvas(t);
    bindTarget(t);

    var mo = new MutationObserver(function(){ onContentChanged(t); });
    mo.observe(el, { childList: true });
    t.mo = mo;

    state.targets.push(t);
  }

  function sizeCanvas(t){
    var w = Math.max(1, t.el.clientWidth), h = Math.max(1, t.el.clientHeight);
    var dpr = window.devicePixelRatio || 1;
    t.canvas.width = Math.round(w * dpr);
    t.canvas.height = Math.round(h * dpr);
    t.ctx = t.canvas.getContext("2d");
    t.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    t.ctx.lineJoin = "round";
    t.ctx.lineCap = "round";
  }

  function clearTarget(t){
    if(t.ctx) t.ctx.clearRect(0, 0, t.canvas.width, t.canvas.height);
    t.notesLayer.innerHTML = "";
  }

  function onContentChanged(t){
    clearTarget(t);
    requestAnimationFrame(function(){ sizeCanvas(t); });
  }

  // ---------- highlighter ----------
  function applyHighlightToSelection(){
    var sel = window.getSelection();
    if(!sel || sel.isCollapsed || sel.rangeCount === 0) return;
    var range = sel.getRangeAt(0);
    var root = null;
    for(var i = 0; i < state.targets.length; i++){
      if(state.targets[i].el.contains(range.commonAncestorContainer)){ root = state.targets[i].el; break; }
    }
    if(!root){ sel.removeAllRanges(); return; }
    var textNodes = [];
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function(node){
        return (node.nodeValue && range.intersectsNode(node)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var n;
    while((n = walker.nextNode())) textNodes.push(n);
    var color = state.color;
    textNodes.forEach(function(node){
      if(!node.parentNode) return; // may have been detached by an earlier wrap in this same pass
      var start = node === range.startContainer ? range.startOffset : 0;
      var end = node === range.endContainer ? range.endOffset : node.length;
      if(start >= end) return;
      var nodeRange = document.createRange();
      nodeRange.setStart(node, start);
      nodeRange.setEnd(node, end);
      var mark = document.createElement("mark");
      mark.className = "ila-mark";
      mark.style.background = color;
      try { nodeRange.surroundContents(mark); } catch(e){ /* skip nodes that can't be split cleanly */ }
    });
    sel.removeAllRanges();
  }

  function unwrapMark(mark){
    var parent = mark.parentNode;
    if(!parent) return;
    while(mark.firstChild) parent.insertBefore(mark.firstChild, mark);
    parent.removeChild(mark);
    parent.normalize();
  }

  // ---------- freehand pen (and, in erase mode, rubbing out just the ink under the cursor) ----------
  function bindDrawing(t){
    var drawing = false, last = null, eraseStarted = false;
    t.canvas.addEventListener("pointerdown", function(e){
      if(state.mode === "erase"){
        // first try to remove a specific highlight or note right under the pointer;
        // only fall back to rubbing out pen ink if nothing discrete was there
        if(eraseDiscreteAt(e.clientX, e.clientY, t)){ eraseStarted = false; return; }
        eraseStarted = true;
        drawing = true;
        last = localXY(t.canvas, e);
        t.canvas.setPointerCapture(e.pointerId);
        return;
      }
      if(state.mode !== "draw") return;
      drawing = true;
      last = localXY(t.canvas, e);
      t.canvas.setPointerCapture(e.pointerId);
    });
    t.canvas.addEventListener("pointermove", function(e){
      if(!drawing) return;
      if(state.mode === "erase" && !eraseStarted) return;
      if(state.mode !== "draw" && state.mode !== "erase") return;
      var p = localXY(t.canvas, e);
      t.ctx.globalCompositeOperation = (state.mode === "erase") ? "destination-out" : "source-over";
      t.ctx.strokeStyle = state.color;
      t.ctx.lineWidth = (state.mode === "erase") ? 22 : 3;
      t.ctx.beginPath();
      t.ctx.moveTo(last[0], last[1]);
      t.ctx.lineTo(p[0], p[1]);
      t.ctx.stroke();
      last = p;
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function(ev){
      t.canvas.addEventListener(ev, function(){ drawing = false; last = null; eraseStarted = false; });
    });
  }
  function localXY(canvas, e){
    var r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }

  // Looks underneath the overlay, at the exact point the admin clicked, for a specific
  // highlight or sticky note to remove -- so the eraser can take out one thing at a
  // time instead of only wiping pen ink or clearing the whole screen.
  function eraseDiscreteAt(clientX, clientY, t){
    var els = document.elementsFromPoint(clientX, clientY);
    for(var i = 0; i < els.length; i++){
      var el = els[i];
      if(!el.classList) continue;
      if(el.classList.contains("ila-note")){
        if(el.parentNode === t.notesLayer){
          var pop = t.notesLayer.querySelector(".ila-note-pop");
          if(pop) pop.remove();
          el.remove();
          return true;
        }
      } else if(el.classList.contains("ila-mark")){
        if(t.el.contains(el)){ unwrapMark(el); return true; }
      }
    }
    return false;
  }

  // ---------- sticky notes ----------
  function openNotePopover(marker, note, t){
    closeAllPopovers();
    var pop = document.createElement("div");
    pop.className = "ila-note-pop";
    var left = parseFloat(marker.style.left), top = parseFloat(marker.style.top);
    pop.style.left = Math.min(left + 14, t.el.clientWidth - 228) + "px";
    pop.style.top = (top + 14) + "px";
    pop.innerHTML = '<textarea placeholder="Note for other admins reviewing this screen...">' +
      (note.text || "").replace(/</g, "&lt;") + '</textarea>' +
      '<div class="ila-note-actions"><button type="button" class="ila-note-del">Delete</button>' +
      '<button type="button" class="ila-note-close">Close</button></div>';
    t.notesLayer.appendChild(pop);
    var ta = pop.querySelector("textarea");
    ta.addEventListener("input", function(){ note.text = ta.value; });
    ta.focus();
    pop.querySelector(".ila-note-close").addEventListener("click", function(e){
      e.stopPropagation(); pop.remove();
    });
    pop.querySelector(".ila-note-del").addEventListener("click", function(e){
      e.stopPropagation(); marker.remove(); pop.remove();
    });
    pop.addEventListener("pointerdown", function(e){ e.stopPropagation(); });
  }
  function closeAllPopovers(){
    document.querySelectorAll(".ila-note-pop").forEach(function(p){ p.remove(); });
  }

  function addNote(t, x, y){
    var marker = document.createElement("div");
    marker.className = "ila-note";
    marker.style.left = x + "px";
    marker.style.top = y + "px";
    marker.style.background = state.color;
    marker.textContent = "\uD83D\uDCCC"; // pushpin
    var note = { text: "" };
    t.notesLayer.appendChild(marker);
    marker.addEventListener("pointerdown", function(e){
      e.stopPropagation();
      if(state.mode === "erase"){
        var pop = t.notesLayer.querySelector(".ila-note-pop");
        if(pop) pop.remove();
        marker.remove();
      }
    });
    marker.addEventListener("click", function(e){
      e.stopPropagation();
      if(state.mode === "erase") return; // already removed on pointerdown above
      openNotePopover(marker, note, t);
    });
    openNotePopover(marker, note, t);
  }

  function bindTarget(t){
    bindDrawing(t);
    t.overlay.addEventListener("click", function(e){
      if(state.mode !== "note") return;
      if(e.target.closest(".ila-note") || e.target.closest(".ila-note-pop")) return;
      var p = localXY(t.canvas, e);
      addNote(t, p[0], p[1]);
    });
    t.el.addEventListener("click", function(e){
      if(state.mode !== "highlight") return;
      var m = e.target.closest(".ila-mark");
      if(m && window.getSelection().isCollapsed){ unwrapMark(m); e.preventDefault(); }
    });
  }

  // ---------- global clear / mode ----------
  function clearAll(){
    state.targets.forEach(clearTarget);
    closeAllPopovers();
  }
  function setMode(m){
    state.mode = m;
    var interactive = (m === "draw" || m === "note" || m === "erase");
    state.targets.forEach(function(t){ t.overlay.classList.toggle("ila-interactive", interactive); });
    refreshToolbarUI();
  }
  function setColor(c){
    state.color = c;
    refreshToolbarUI();
  }

  // ---------- toolbar UI ----------
  var TOOLS = [
    { mode: "off", icon: "\uD83D\uDDB1", title: "Off -- normal page use" },
    { mode: "highlight", icon: "\uD83D\uDD8D", title: "Highlighter -- select text to mark it" },
    { mode: "draw", icon: "\u270F\uFE0F", title: "Pen -- draw freehand" },
    { mode: "note", icon: "\uD83D\uDCCC", title: "Sticky note -- click to pin a note" },
    { mode: "erase", icon: "\uD83E\uDDFD", title: "Eraser -- click a highlight or note to remove just that one, or drag over pen ink to rub it out" }
  ];

  function buildToolbar(){
    var fab = document.createElement("button");
    fab.id = "ila-fab"; fab.className = "ila-fab"; fab.type = "button";
    fab.title = "Annotate this screen (admin only)";
    fab.textContent = "\uD83D\uDD8D";
    document.body.appendChild(fab);

    var tb = document.createElement("div");
    tb.id = "ila-toolbar"; tb.className = "ila-toolbar ila-hidden";
    tb.innerHTML =
      '<h4>Annotate (admin only)</h4>' +
      '<div class="ila-row" id="ila-tools"></div>' +
      '<div class="ila-row" id="ila-colors"></div>' +
      '<div class="ila-row"><button type="button" class="ila-btn-text" id="ila-clear">Clear all</button></div>' +
      '<div class="ila-row"><small style="color:#888;font-size:11px;line-height:1.4">Not saved &mdash; clears when you move to the next question or reload. Never visible to students.</small></div>';
    document.body.appendChild(tb);

    var toolsRow = tb.querySelector("#ila-tools");
    TOOLS.forEach(function(x){
      var b = document.createElement("button");
      b.type = "button"; b.className = "ila-btn"; b.dataset.mode = x.mode;
      b.title = x.title; b.textContent = x.icon;
      b.addEventListener("click", function(){ setMode(x.mode); });
      toolsRow.appendChild(b);
    });

    var colorsRow = tb.querySelector("#ila-colors");
    COLORS.forEach(function(c){
      var b = document.createElement("button");
      b.type = "button"; b.className = "ila-swatch"; b.dataset.color = c;
      b.style.background = c; b.title = c;
      b.addEventListener("click", function(){ setColor(c); });
      colorsRow.appendChild(b);
    });

    tb.querySelector("#ila-clear").addEventListener("click", function(){
      if(window.confirm("Clear every annotation on this screen?")) clearAll();
    });

    fab.addEventListener("click", function(){
      state.open = !state.open;
      tb.classList.toggle("ila-hidden", !state.open);
      fab.classList.toggle("on", state.open);
      if(!state.open) setMode("off");
    });

    refreshToolbarUI();
  }

  function refreshToolbarUI(){
    var tb = $("ila-toolbar"); if(!tb) return;
    tb.querySelectorAll("#ila-tools .ila-btn").forEach(function(b){
      b.classList.toggle("on", b.dataset.mode === state.mode);
    });
    tb.querySelectorAll("#ila-colors .ila-swatch").forEach(function(b){
      b.classList.toggle("on", b.dataset.color === state.color);
    });
  }

  // ---------- public API ----------
  root.ILAnnotate = {
    // selectors: CSS selectors (strings) for the containers that should be annotatable,
    // e.g. ["#lesson-body", "#q-body", "#n-body"]. Call once, only after the current
    // user has been confirmed as an admin/teacher by the caller.
    enable: function(selectors){
      if(state.initialized) return;
      state.initialized = true;
      injectCSS();
      buildToolbar();
      (selectors || []).forEach(function(sel){
        var el = document.querySelector(sel);
        if(el) wrapTarget(el);
      });
      // Some containers may not exist yet at call time on some pages; watch body
      // for the moment they're added, so late-mounted views still get wrapped.
      var bodyMo = new MutationObserver(function(){
        (selectors || []).forEach(function(sel){
          var el = document.querySelector(sel);
          if(el && !el.__ilaWrapped) wrapTarget(el);
        });
      });
      bodyMo.observe(document.body, { childList: true, subtree: true });
      window.addEventListener("resize", debounce(function(){
        state.targets.forEach(onContentChanged);
      }, 200));
      document.addEventListener("mouseup", function(){
        if(state.mode === "highlight") setTimeout(applyHighlightToSelection, 0);
      });
    }
  };

  function debounce(fn, ms){
    var h; return function(){ clearTimeout(h); var a = arguments; h = setTimeout(function(){ fn.apply(null, a); }, ms); };
  }
})(window);
