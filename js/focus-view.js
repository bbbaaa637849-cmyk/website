/* focus-view.js — DIPFocus: a small button beside every display equation and table that opens it full screen.
   Works in the chat answers and in every tab, also for things drawn later. Closes with ✕, Esc or the phone's back button. */
(function () {
  "use strict";
  const PICK = ".katex-display, .md-table-wrap, .table-responsive, table";
  // Not inside something that is itself pressed, nor in labs (they redraw their own tables), nor in the viewer
  const SKIP = "button, a, label, summary, [onclick], .fx-dialog, .fx-wrap, .is-writing, #interactive-labs-root, .l456-grid, dialog";
  let dlg = null, pushed = false, scale = 1, base = 1, opener = null;

  const F = {
    scan(root = document.body) {
      root.querySelectorAll(PICK).forEach(el => {
        if (el.closest(SKIP)) return;
        if (el.parentElement.closest(".md-table-wrap, .table-responsive, table")) return;   // the outer one gets the button
        const eq = el.classList.contains("katex-display"), w = document.createElement("div"), b = document.createElement("button");
        w.className = "fx-wrap " + (eq ? "fx-eq" : "fx-table");
        b.type = "button"; b.className = "fx-btn"; b.title = "ملء الشاشة";
        b.setAttribute("aria-label", eq ? "كبّر المعادلة ملء الشاشة" : "كبّر الجدول ملء الشاشة");
        b.innerHTML = '<i class="fa-solid fa-expand" aria-hidden="true"></i>';
        el.replaceWith(w); w.append(el, b);
      });
    },
    build() {
      dlg = document.createElement("dialog"); dlg.className = "fx-dialog"; dlg.dir = "rtl";
      dlg.setAttribute("aria-label", "عرض ملء الشاشة");
      dlg.innerHTML = `<div class="fx-bar"><button type="button" data-fx="close" aria-label="اقفل"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button><span class="fx-space"></span>
        <button type="button" dir="ltr" data-fx="-" aria-label="صغّر">A-</button><button type="button" dir="ltr" data-fx="+" aria-label="كبّر">A+</button></div><div class="fx-stage" tabindex="0"><div class="fx-body md-body"></div></div>`;
      dlg.addEventListener("click", e => {
        const a = e.target.closest("[data-fx]"); if (!a) return;
        if (a.dataset.fx === "close") dlg.close(); else this.zoom(a.dataset.fx === "+" ? 1.2 : 1 / 1.2);
      });
      dlg.addEventListener("close", () => {
        if (pushed) { pushed = false; history.back(); }
        if (opener && opener.isConnected) opener.focus({ preventScroll: true });
      });
      document.body.appendChild(dlg);
    },
    zoom(k) { scale = Math.min(4, Math.max(0.5, scale * k)); dlg.querySelector(".fx-body").style.fontSize = base * scale + "px"; },
    open(btn) {
      const el = btn.parentElement.firstElementChild; if (!el) return;
      if (!dlg) this.build();
      opener = btn; scale = 1;
      const body = dlg.querySelector(".fx-body"), stage = dlg.querySelector(".fx-stage"), eq = el.classList.contains("katex-display");
      body.replaceChildren(el.cloneNode(true)); dlg.classList.toggle("is-eq", eq);
      dlg.showModal(); history.pushState({ fx: 1 }, ""); pushed = true;
      base = eq ? 44 : innerWidth < 600 ? 18 : 22; this.zoom(1);
      if (eq) {   // as large as fits, but never too small to read: then it scrolls
        const m = body.querySelector(".katex-html") || body, parts = [...m.children], w = parts.reduce((s, p) => s + p.getBoundingClientRect().width, 0);
        if (w > stage.clientWidth - 32) base = Math.max(18, Math.floor(44 * (stage.clientWidth - 32) / w));
        this.zoom(1);
      }
      stage.scrollTop = 0; stage.focus();
    }
  };
  window.DIPFocus = F;

  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest(".fx-btn"); if (b) { e.preventDefault(); e.stopPropagation(); F.open(b); } }, true);
  addEventListener("popstate", () => { if (dlg && dlg.open) { pushed = false; dlg.close(); } });
  let timer = 0;
  const soon = () => { if (!timer) timer = setTimeout(() => { timer = 0; F.scan(); }, 250); };
  new MutationObserver(soon).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  soon();
})();
