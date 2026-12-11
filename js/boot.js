/* boot.js — shows the first screen before the heavy files arrive.
   index.html loads only what the study tab needs. Then this file draws it, and loads the rest (questions, essays, page
   text, labs, chat, arena) in the order written in its data-rest attribute. Everything is there a moment later.
   A tap on something that needs a file still on its way is remembered and done when it arrives. */
(function () {
  "use strict";
  const rest = document.currentScript.dataset.rest.split(" ");
  const app = window.DIPApp, body = document.body;
  // A student coming back with the previous version's saved app.js (its service worker still answers for this one visit):
  // load everything the old way, in order, before DOMContentLoaded. The new version takes over on the next visit.
  if (!app || !app.initFirst) { document.write(rest.map(n => `<script src="js/${n}.js"><\/script>`).join("")); return; }
  let moved = false;
  window.DIPReady = false;
  app.initFirst();
  body.classList.add("is-arriving");

  const waiting = [];
  const free = /^\s*(?:if\s*\(|event\.|DIPApp\.(?:switchTab|toggleTheme|setStudy|select\w*|open\w*Modal|close\w*)|DIPAppearance|DIPOffline|window\.scroll)/;
  const hold = e => {
    const el = e.target.closest && e.target.closest("[onclick]");
    if (!el || free.test(el.getAttribute("onclick"))) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (!waiting.includes(el)) waiting.push(el);
    if (window.DIPOffline) DIPOffline.toast("ثانية واحدة، بيكمل تحميل...", 6000);
  };
  document.addEventListener("click", hold, true);
  addEventListener("scroll", () => { moved = true; }, { once: true, passive: true });

  const load = (name, tries = 0) => new Promise(done => {
    const s = document.createElement("script");
    s.src = `js/${name}.js`; s.async = false;
    s.onload = () => done();
    s.onerror = () => { s.remove(); tries < 4 ? setTimeout(() => load(name, tries + 1).then(done), 600 * 2 ** tries) : done(name); };
    body.appendChild(s);
  });
  async function all() {
    // Ask for every file now, run them in order. If one fails, it is asked again before anything that needs it runs.
    rest.forEach(n => { const l = document.createElement("link"); l.rel = "preload"; l.as = "script"; l.href = `js/${n}.js`; document.head.appendChild(l); });
    const failed = [];
    for (const n of rest) if (await load(n)) failed.push(n);
    const y = scrollY, tab = app.currentTab;
    app.initRest(moved);
    document.removeEventListener("click", hold, true);
    body.classList.remove("is-arriving");
    if (tab && tab !== "study") app.switchTab(tab); else if (scrollY !== y) scrollTo(0, y);
    window.DIPReady = true;
    dispatchEvent(new Event("dip-ready"));
    if (waiting.length) { const t = document.getElementById("dip-toast"); if (t) t.classList.remove("show"); }
    waiting.forEach(el => {   // the tab may have been drawn again: press the same button in the new drawing
      const same = el.isConnected ? el : [...document.querySelectorAll("[onclick]")].find(x => x.getAttribute("onclick") === el.getAttribute("onclick"));
      if (same) same.click();
    });
    if (failed.length && window.DIPOffline) DIPOffline.toast("⚠️ النت ضعيف وفيه جزء من الموقع ما اتحملش. اعمل تحديث للصفحة.", 8000);
  }
  // Give the browser one frame to show the first screen
  requestAnimationFrame(() => setTimeout(all, 0));
})();
