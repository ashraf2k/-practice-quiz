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

  // Pastel highlight colors -- kept deliberately light so text under a <mark>
  // (and inside a sticky note / drawn over by the pen) stays readable.
  var COLORS = ["#2b2f38", "#ffa8a8", "#74c0fc", "#8ce99a", "#ffc078", "#d0bfff"];
  var NAVY = "#07204d";
  var SIZES = [2, 4, 7];        // pen stroke widths (px), small / medium / large
  var ERASE_MULT = 5;           // eraser width = size * ERASE_MULT

  var state = {
    initialized: false,
    open: false,
    mode: "off",        // off | highlight | draw | note | erase
    color: COLORS[0],
    size: SIZES[1],
    targets: [],         // { el, wrap, overlay, canvas, ctx, notesLayer, mo, ops }
    history: []          // global undo stack: { type: "op"|"mark"|"note", target, ... }
  };

  function $(id){ return document.getElementById(id); }

  // ---------- icons (thin outline SVGs, matching a standard drawing-app toolbar) ----------
  var ICONS = {
    select: '<svg viewBox="0 0 20 20" width="18" height="18"><path d="M5 3l10 8.2-4.4.6L13 17l-2 1-2.4-5.3L5 15z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    pen: '<svg viewBox="0 0 20 20" width="18" height="18"><path d="M13.3 3.3l3.4 3.4L6.4 17l-4 .7.7-4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M11.8 4.8l3.4 3.4" stroke="currentColor" stroke-width="1.5"/></svg>',
    highlighter: '<svg viewBox="0 0 20 20" width="18" height="18"><path d="M11.5 2.5l6 6-7.2 7.2-6-6z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8.8 12.9L5.6 16a2 2 0 0 1-1.6.6l-2 -.2.4-2c.1-.5.3-1 .7-1.4l3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    eraser: '<svg viewBox="0 0 20 20" width="18" height="18"><path d="M14.7 3.8l1.5 1.5a1.7 1.7 0 0 1 0 2.4L9.5 15H5l-2-2 9-9a1.7 1.7 0 0 1 2.4 0z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M5 15h11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    note: '<svg viewBox="0 0 20 20" width="18" height="18"><path d="M10 2.2c.6 0 1.1.5 1.1 1.1v4.6l4.6 0c.6 0 1.1.5 1.1 1.1-4 4.8-6.8 7.6-7.6 7.8-.4.1-.6-.1-.6-.5V8.9H3.9c-.4 0-.6-.3-.5-.6.2-.8 3-3.6 7.8-7.6-.1.9.8-1.5-.8-1.5z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    undo: '<svg viewBox="0 0 20 20" width="18" height="18"><path d="M6.5 5L3 8.5 6.5 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 8.5h8.5a4.3 4.3 0 0 1 0 8.6H8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    trash: '<svg viewBox="0 0 20 20" width="18" height="18"><path d="M4 6h12M8 6V4.3c0-.5.4-.8.8-.8h2.4c.4 0 .8.3.8.8V6M5.5 6l.6 9.3c0 .6.5 1 1 1h5.8c.5 0 1-.4 1-1L14.5 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };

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
      ".ila-fab{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:46px;height:46px;border-radius:50%;" +
        "background:" + NAVY + ";color:#fff;border:none;box-shadow:0 3px 14px rgba(0,0,0,.4);cursor:pointer;z-index:9999;" +
        "display:flex;align-items:center;justify-content:center;}" +
      ".ila-fab.on{background:#c0392b;}" +
      ".ila-fab svg{width:20px;height:20px;}" +
      // horizontal pill toolbar, grouped sections separated by thin dividers
      ".ila-toolbar{position:fixed;left:50%;bottom:72px;transform:translateX(-50%);display:flex;align-items:center;gap:10px;" +
        "background:#f7f5ef;color:#2b2f38;border-radius:999px;box-shadow:0 8px 28px rgba(0,0,0,.28);" +
        "padding:7px 10px;z-index:9999;font-family:inherit;max-width:94vw;overflow-x:auto;}" +
      ".ila-grp{display:flex;align-items:center;gap:4px;flex:0 0 auto;}" +
      ".ila-div{width:1px;align-self:stretch;margin:4px 2px;background:rgba(0,0,0,.12);flex:0 0 auto;}" +
      ".ila-btn{flex:0 0 auto;width:34px;height:34px;border-radius:9px;border:1px solid transparent;" +
        "background:transparent;cursor:pointer;color:#3a3f4a;display:flex;align-items:center;justify-content:center;}" +
      ".ila-btn:hover{background:rgba(0,0,0,.06);}" +
      ".ila-btn.on{background:#e7f1ff;border-color:#8fb8f5;color:#1559c4;}" +
      ".ila-swatch{width:22px;height:22px;border-radius:50%;border:2px solid #fff;outline:2px solid transparent;" +
        "cursor:pointer;padding:0;box-shadow:0 0 0 1px rgba(0,0,0,.12);flex:0 0 auto;}" +
      ".ila-swatch.on{outline-color:#2b2f38;}" +
      ".ila-size{width:28px;height:28px;border-radius:7px;border:1px solid transparent;background:transparent;" +
        "cursor:pointer;display:flex;align-items:center;justify-content:center;flex:0 0 auto;}" +
      ".ila-size:hover{background:rgba(0,0,0,.06);}" +
      ".ila-size.on{border-color:#b9c3d1;background:#fff;}" +
      ".ila-size i{display:block;border-radius:50%;background:#2b2f38;}" +
      ".ila-hidden{display:none !important;}" +
      ".ila-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);}";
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

    var t = { el: el, wrap: wrap, overlay: overlay, canvas: canvas, ctx: null, notesLayer: notesLayer, ops: [] };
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
    redraw(t);
  }

  // Replays every recorded pen/eraser op from scratch. This (rather than drawing
  // straight onto the canvas and leaving it there) is what makes Undo possible --
  // undoing a stroke just means dropping it from t.ops and redrawing.
  function redraw(t){
    if(!t.ctx) return;
    t.ctx.clearRect(0, 0, t.canvas.width, t.canvas.height);
    t.ops.forEach(function(op){
      if(op.pts.length < 2) return;
      t.ctx.globalCompositeOperation = (op.type === "rub") ? "destination-out" : "source-over";
      t.ctx.strokeStyle = op.color;
      t.ctx.lineWidth = op.width;
      t.ctx.beginPath();
      t.ctx.moveTo(op.pts[0][0], op.pts[0][1]);
      for(var i = 1; i < op.pts.length; i++) t.ctx.lineTo(op.pts[i][0], op.pts[i][1]);
      t.ctx.stroke();
    });
  }

  function clearTarget(t){
    t.ops = [];
    if(t.ctx) t.ctx.clearRect(0, 0, t.canvas.width, t.canvas.height);
    t.notesLayer.innerHTML = "";
  }

  function onContentChanged(t){
    clearTarget(t);
    state.history = state.history.filter(function(h){ return h.target !== t; });
    requestAnimationFrame(function(){ sizeCanvas(t); });
  }

  // ---------- highlighter ----------
  function applyHighlightToSelection(){
    var sel = window.getSelection();
    if(!sel || sel.isCollapsed || sel.rangeCount === 0) return;
    var range = sel.getRangeAt(0);
    var root = null, rootTarget = null;
    for(var i = 0; i < state.targets.length; i++){
      if(state.targets[i].el.contains(range.commonAncestorContainer)){ root = state.targets[i].el; rootTarget = state.targets[i]; break; }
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
    var madeMarks = [];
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
      try { nodeRange.surroundContents(mark); madeMarks.push(mark); } catch(e){ /* skip nodes that can't be split cleanly */ }
    });
    sel.removeAllRanges();
    if(madeMarks.length) state.history.push({ type: "mark", target: rootTarget, marks: madeMarks });
  }

  function unwrapMark(mark){
    var parent = mark.parentNode;
    if(!parent) return;
    while(mark.firstChild) parent.insertBefore(mark.firstChild, mark);
    parent.removeChild(mark);
    parent.normalize();
  }

  // ---------- freehand pen / eraser-drag (recorded as ops so Undo can replay) ----------
  function bindDrawing(t){
    var current = null, eraseStarted = false;
    t.canvas.addEventListener("pointerdown", function(e){
      if(state.mode === "erase"){
        // first try to remove a specific highlight or note right under the pointer;
        // only fall back to rubbing out pen ink if nothing discrete was there
        if(eraseDiscreteAt(e.clientX, e.clientY, t)){ eraseStarted = false; return; }
        eraseStarted = true;
        current = { type: "rub", pts: [localXY(t.canvas, e)], color: state.color, width: state.size * ERASE_MULT };
        t.canvas.setPointerCapture(e.pointerId);
        return;
      }
      if(state.mode !== "draw") return;
      current = { type: "pen", pts: [localXY(t.canvas, e)], color: state.color, width: state.size };
      t.canvas.setPointerCapture(e.pointerId);
    });
    t.canvas.addEventListener("pointermove", function(e){
      if(!current) return;
      if(state.mode === "erase" && !eraseStarted) return;
      if(state.mode !== "draw" && state.mode !== "erase") return;
      current.pts.push(localXY(t.canvas, e));
      redraw(t);
      // live preview of the in-progress stroke on top of the committed ops
      t.ctx.globalCompositeOperation = (current.type === "rub") ? "destination-out" : "source-over";
      t.ctx.strokeStyle = current.color;
      t.ctx.lineWidth = current.width;
      t.ctx.beginPath();
      t.ctx.moveTo(current.pts[0][0], current.pts[0][1]);
      for(var i = 1; i < current.pts.length; i++) t.ctx.lineTo(current.pts[i][0], current.pts[i][1]);
      t.ctx.stroke();
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function(ev){
      t.canvas.addEventListener(ev, function(){
        if(current && current.pts.length > 1){
          t.ops.push(current);
          state.history.push({ type: "op", target: t, op: current });
        } else if(current){
          redraw(t); // a stray click with no drag -- nothing to keep, just repaint cleanly
        }
        current = null;
        eraseStarted = false;
      });
    });
  }
  function localXY(canvas, e){
    var r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }

  // Looks underneath the overlay, at the exact point the admin clicked, for a specific
  // highlight or sticky note to remove -- so the eraser can take out one thing at a
  // time instead of only wiping pen ink or clearing the whole screen. (Not added to
  // the undo history -- erasing a discrete item is itself a removal action.)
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
    state.history.push({ type: "note", target: t, marker: marker });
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

  // ---------- undo / clear / mode ----------
  function undo(){
    var h = state.history.pop();
    if(!h) return;
    if(h.type === "op"){
      var i = h.target.ops.indexOf(h.op);
      if(i > -1) h.target.ops.splice(i, 1);
      redraw(h.target);
    } else if(h.type === "mark"){
      h.marks.forEach(unwrapMark);
    } else if(h.type === "note"){
      var pop = h.target.notesLayer.querySelector(".ila-note-pop");
      if(pop) pop.remove();
      h.marker.remove();
    }
  }
  function clearAll(){
    state.targets.forEach(clearTarget);
    closeAllPopovers();
    state.history = [];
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
  function setSize(sz){
    state.size = sz;
    refreshToolbarUI();
  }

  // ---------- toolbar UI ----------
  var TOOLS = [
    { mode: "off", icon: "select", title: "Select -- normal page use" },
    { mode: "draw", icon: "pen", title: "Pen -- draw freehand" },
    { mode: "highlight", icon: "highlighter", title: "Highlighter -- select text to mark it" },
    { mode: "erase", icon: "eraser", title: "Eraser -- click a highlight or note to remove just that one, or drag over pen ink to rub it out" },
    { mode: "note", icon: "note", title: "Sticky note -- click to pin a note" }
  ];
  var DOT_PX = [7, 11, 15]; // visual dot sizes shown in the toolbar for SIZES

  function iconBtn(cls, icon, title){
    return '<button type="button" class="' + cls + '" title="' + title + '" aria-label="' + title + '">' + ICONS[icon] + '</button>';
  }

  function buildToolbar(){
    var fab = document.createElement("button");
    fab.id = "ila-fab"; fab.className = "ila-fab"; fab.type = "button";
    fab.title = "Annotate this screen (admin only)";
    fab.innerHTML = ICONS.pen;
    document.body.appendChild(fab);

    var tb = document.createElement("div");
    tb.id = "ila-toolbar"; tb.className = "ila-toolbar ila-hidden";
    tb.setAttribute("role", "toolbar");
    tb.setAttribute("aria-label", "Annotation tools (admin only)");

    var toolsHtml = TOOLS.map(function(x){
      return '<button type="button" class="ila-btn" data-mode="' + x.mode + '" title="' + x.title + '" aria-label="' + x.title + '">' + ICONS[x.icon] + '</button>';
    }).join("");

    var colorsHtml = COLORS.map(function(c){
      return '<button type="button" class="ila-swatch" data-color="' + c + '" style="background:' + c + '" title="' + c + '" aria-label="Color ' + c + '"></button>';
    }).join("");

    var sizesHtml = SIZES.map(function(sz, i){
      return '<button type="button" class="ila-size" data-size="' + sz + '" title="Stroke size" aria-label="Stroke size ' + (i + 1) + '">' +
        '<i style="width:' + DOT_PX[i] + 'px;height:' + DOT_PX[i] + 'px"></i></button>';
    }).join("");

    tb.innerHTML =
      '<div class="ila-grp" id="ila-tools">' + toolsHtml + '</div>' +
      '<div class="ila-div"></div>' +
      '<div class="ila-grp" id="ila-colors">' + colorsHtml + '</div>' +
      '<div class="ila-div"></div>' +
      '<div class="ila-grp" id="ila-sizes">' + sizesHtml + '</div>' +
      '<div class="ila-div"></div>' +
      '<div class="ila-grp">' +
        iconBtn("ila-btn", "undo", "Undo last annotation") +
        iconBtn("ila-btn", "trash", "Clear everything on this screen") +
        iconBtn("ila-btn", "close", "Close annotation tools") +
      '</div>';
    document.body.appendChild(tb);

    tb.querySelector("#ila-tools").addEventListener("click", function(e){
      var b = e.target.closest("[data-mode]"); if(!b) return;
      setMode(b.dataset.mode);
    });
    tb.querySelector("#ila-colors").addEventListener("click", function(e){
      var b = e.target.closest("[data-color]"); if(!b) return;
      setColor(b.dataset.color);
    });
    tb.querySelector("#ila-sizes").addEventListener("click", function(e){
      var b = e.target.closest("[data-size]"); if(!b) return;
      setSize(parseFloat(b.dataset.size));
    });
    tb.querySelector('[title="Undo last annotation"]').addEventListener("click", undo);
    tb.querySelector('[title="Clear everything on this screen"]').addEventListener("click", function(){
      if(window.confirm("Clear every annotation on this screen?")) clearAll();
    });
    tb.querySelector('[title="Close annotation tools"]').addEventListener("click", function(){
      state.open = false;
      tb.classList.add("ila-hidden");
      fab.classList.remove("on");
      setMode("off");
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
    tb.querySelectorAll("#ila-sizes .ila-size").forEach(function(b){
      b.classList.toggle("on", parseFloat(b.dataset.size) === state.size);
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
