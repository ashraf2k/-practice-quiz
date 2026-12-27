/* iLearn -- in-page viewer for the official Cambridge 9618 Paper 2 Insert
   (the pseudocode functions/operators reference sheet). Used by any lesson
   or homework page that needs to show a student the real insert without
   leaving the page or downloading a file first.

   Usage:
     ILInsertViewer.button("s25", "21")            -> HTML for a button
     ILInsertViewer.button("s25", "21", "View insert") -> custom label
   The button opens an in-page modal with the matching
   past-papers/9618/9618_<session>_in_<variant>.pdf, plus a link to open it
   in a new tab (covers any browser/viewer that can't render a PDF in an
   iframe). Needs 'self' in the page's frame-src CSP directive. */
(function(root){
  "use strict";

  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); }

  var SESSION_LABEL = {
    s22:"May/June 2022", w22:"October/November 2022",
    s23:"May/June 2023", w23:"October/November 2023",
    s24:"May/June 2024", w24:"October/November 2024",
    s25:"May/June 2025", w25:"October/November 2025",
    s26:"May/June 2026"
  };

  var modal = null;

  function ensureModal(){
    if(modal) return modal;
    var el = document.createElement("div");
    el.id = "ilins-modal";
    el.className = "ilins-modal hidden";
    el.innerHTML =
      '<div class="ilins-backdrop" data-ilins-close="1"></div>' +
      '<div class="ilins-panel" role="dialog" aria-modal="true" aria-label="Insert">' +
        '<div class="ilins-head">' +
          '<b id="ilins-title">Insert</b>' +
          '<div class="ilins-head-actions">' +
            '<a id="ilins-newtab" href="#" target="_blank" rel="noopener" class="ilins-link">Open in new tab</a>' +
            '<button type="button" class="ilins-x" data-ilins-close="1" aria-label="Close">&times;</button>' +
          '</div>' +
        '</div>' +
        '<iframe id="ilins-frame" class="ilins-frame" title="Cambridge 9618 insert" src="about:blank"></iframe>' +
      '</div>';
    document.body.appendChild(el);
    el.addEventListener("click", function(e){
      if(e.target && e.target.getAttribute && e.target.getAttribute("data-ilins-close")) close();
    });
    document.addEventListener("keydown", function(e){
      if(e.key === "Escape" && !el.classList.contains("hidden")) close();
    });
    modal = el;
    return el;
  }

  function injectCSS(){
    if(document.getElementById("ilins-style")) return;
    var css = document.createElement("style");
    css.id = "ilins-style";
    css.textContent =
      ".ilins-btn{display:inline-flex;align-items:center;gap:6px}" +
      ".ilins-modal{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;padding:18px}" +
      ".ilins-modal.hidden{display:none}" +
      ".ilins-backdrop{position:absolute;inset:0;background:rgba(10,14,25,.6)}" +
      ".ilins-panel{position:relative;background:var(--surface,#fff);border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.35);width:min(900px,96vw);height:min(90vh,980px);display:flex;flex-direction:column;overflow:hidden}" +
      ".ilins-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;border-bottom:1px solid var(--line,#ddd);background:var(--bg,#fafafa)}" +
      ".ilins-head b{font-size:14.5px}" +
      ".ilins-head-actions{display:flex;align-items:center;gap:14px}" +
      ".ilins-link{font-size:13px;font-weight:600;text-decoration:none;color:var(--accent,#1d5fd0)}" +
      ".ilins-x{border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:var(--muted,#666);padding:2px 6px}" +
      ".ilins-x:hover{color:var(--ink,#111)}" +
      ".ilins-frame{flex:1;border:0;width:100%;background:#525659}";
    document.head.appendChild(css);
  }

  function open(session, variant, label){
    injectCSS();
    var el = ensureModal();
    var file = "past-papers/9618/9618_" + session + "_in_" + variant + ".pdf";
    var sessionLabel = SESSION_LABEL[session] || session;
    document.getElementById("ilins-title").textContent = (label || "Insert") + " \u2014 9618/" + variant + " " + sessionLabel;
    document.getElementById("ilins-frame").src = file;
    document.getElementById("ilins-newtab").href = file;
    el.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function close(){
    if(!modal) return;
    modal.classList.add("hidden");
    document.getElementById("ilins-frame").src = "about:blank";
    document.body.style.overflow = "";
  }

  function button(session, variant, label){
    var text = label || "\uD83D\uDCC4 View insert";
    return '<button type="button" class="btn btn-secondary sm ilins-btn" data-ilins-open="1" data-ilins-session="' +
      esc(session) + '" data-ilins-variant="' + esc(variant) + '">' + esc(text) + '</button>';
  }

  document.addEventListener("click", function(e){
    var t = e.target && e.target.closest ? e.target.closest("[data-ilins-open]") : null;
    if(!t) return;
    e.preventDefault();
    open(t.getAttribute("data-ilins-session"), t.getAttribute("data-ilins-variant"));
  });

  root.ILInsertViewer = { open: open, close: close, button: button };
})(window);
