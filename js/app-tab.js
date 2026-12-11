/* app-tab.js — "التطبيق" tab: install the platform as an app and download what is needed to study with no internet. Loaded after video-player.js. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const ua = navigator.userAgent;
  const iOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const android = /Android/.test(ua);
  const inApp = /FBAN|FBAV|Instagram|Telegram|WhatsApp|; wv\)/i.test(ua);   // browsers inside chat apps cannot install
  const installed = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  // Once installed, the header's install button goes (css: .app-installed). The mark is kept without the "dip_" prefix, so a
  // backup moved to another phone does not hide the button there. An iPhone does not tell Safari that the app exists.
  const MARK = "hub_app_installed";
  const mark = on => { try { on ? localStorage.setItem(MARK, "1") : localStorage.removeItem(MARK); } catch (e) {} show(); };
  const marked = () => { try { return localStorage.getItem(MARK) === "1"; } catch (e) { return false; } };
  const show = () => document.body.classList.toggle("app-installed", installed() || marked());
  show();
  let prompt = null;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); prompt = e; mark(false); A.refresh(); });   // the browser offers it only when it is not installed
  window.addEventListener("appinstalled", () => { prompt = null; mark(true); A.refresh(); });

  const A = window.DIPAppTab = {
    busy: false,
    refresh() { if (window.DIPApp && DIPApp.currentTab === "app" && !this.busy) this.render(); },
    async install() {
      if (!prompt) return;
      const p = prompt; prompt = null;
      p.prompt();
      try { await p.userChoice; } catch (e) {}
      this.refresh();
    },
    steps() {
      const s = {
        ios: ["على الآيفون", ["افتح <b>edu.zpact.live</b> من متصفح <b>Safari</b>.", "دوس زرار المشاركة (المربع اللي طالع منه سهم).", "اختار <b>Add to Home Screen</b> (إضافة إلى الشاشة الرئيسية).", "افتح المنصة من الأيقونة الجديدة، و<b>حمّل الحاجات من جواها</b>، لأن الآيفون بيفصل تخزين التطبيق عن Safari."]],
        android: ["على الأندرويد", ["افتح <b>edu.zpact.live</b> من متصفح <b>Chrome</b>.", "دوس على التلت نقط ⋮ فوق.", "اختار <b>Install app</b> أو <b>Add to Home screen</b> (إضافة إلى الشاشة الرئيسية).", "هتلاقي أيقونة المنصة وسط تطبيقاتك."]],
        pc: ["على الكمبيوتر", ["افتح المنصة من <b>Chrome</b> أو <b>Edge</b>.", "دوس على علامة التثبيت اللي في آخر شريط العنوان، واختار <b>Install</b>."]]
      };
      const first = iOS ? "ios" : android ? "android" : "pc";
      return [first, ...Object.keys(s).filter(k => k !== first)].map((k, i) => `<details class="app-steps" ${i === 0 ? "open" : ""}><summary>${s[k][0]}</summary><ol>${s[k][1].map(x => `<li>${x}</li>`).join("")}</ol></details>`).join("");
    },
    async render() {
      const root = document.getElementById("app-root"); if (!root) return;
      const O = window.DIPOffline, M = window.DIPMaterials, V = window.DIPVideos;
      await V.ready;
      const pages = O.pageUrls(), files = (await M.lectureUrls()).concat(await M.predictedUrls());
      const nPages = await O.countCached(pages), nFiles = await O.countCached(files);
      const shell = !!(navigator.serviceWorker && navigator.serviceWorker.controller && "caches" in window && await caches.match("index.html"));
      const isApp = installed(), core = V.list.filter(v => v.core), sum = l => Math.round(l.reduce((s, v) => s + v.bytes, 0) / 1048576);
      const open = !!root.querySelector(".app-vids[open]");
      const item = (ok, title, sub, btn) => `<li><span>${ok ? "✅" : "⬇"}</span><div><b>${title}</b><small>${sub}</small></div>${ok ? "" : btn}</li>`;
      root.innerHTML = `
        <div class="glass-card mat-hero">
          <span class="badge badge-indigo"><i class="fa-solid fa-mobile-screen-button"></i> التطبيق</span>
          <h2>${isApp || marked() ? "التحميلات والمذاكرة من غير نت" : "المنصة تطبيق على موبايلك، وتذاكر من غير نت"}</h2>
          ${isApp ? `<p class="app-done">✅ إنت فاتح التطبيق دلوقتي. حمّل تحت اللي هتحتاجه من غير نت.</p>`
            : marked() ? `<p class="app-done">✅ التطبيق اتثبت. افتحه من الأيقونة اللي على الشاشة.</p>`
            : `${inApp ? `<p class="alert-warning-mini">إنت فاتح من متصفح جوه تطبيق تاني، وده مش بيعرف يثبّت. افتح الرابط في ${iOS ? "Safari" : "Chrome"}.</p>` : ""}
               ${prompt ? `<button type="button" class="btn-primary app-install" onclick="DIPAppTab.install()"><i class="fa-solid fa-download"></i> ثبّت التطبيق</button>` : `<p class="text-muted">اتبع الخطوات دي عشان تثبته:</p>`}
               ${this.steps()}`}
        </div>

        <div class="glass-card mat-section">
          <h3><i class="fa-solid fa-plane"></i> جهّز المنصة للمذاكرة من غير نت</h3>
          <p class="mat-note">حمّل وإنت على واي فاي، وسيب الصفحة مفتوحة لحد ما يخلص. لو النت قطع، التحميل بيكمل من مكان ما وقف.</p>
          <ul class="app-list">
            ${item(shell, "المنصة نفسها", "الشباتر والملخصات والاختبارات والمقالي والكروت", `<button type="button" class="btn-chip" onclick="location.reload()">حدّث الصفحة</button>`)}
            ${item(nPages === pages.length, "صور صفحات المذكرة", `${nPages} من ${pages.length} صفحة • 31 ميجا`, `<button type="button" class="btn-primary btn-sm" data-app-dl onclick="DIPAppTab.get('pages')">حمّل</button>`)}
            ${item(nFiles === files.length, "المحاضرات والـ PDFs", `${nFiles} من ${files.length} ملف`, `<button type="button" class="btn-primary btn-sm" data-app-dl onclick="DIPAppTab.get('files')">حمّل</button>`)}
          </ul>
          <p id="app-progress" class="mat-note" role="status"></p>
        </div>

        <div class="glass-card mat-section">
          <h3><i class="fa-solid fa-circle-play"></i> الفيديوهات جوه المنصة</h3>
          <p class="mat-note"><b data-vid-total></b></p>
          <p class="alert-warning-mini" data-vid-note hidden></p>
          ${V.guideHTML()}
          ${!V.tap ? "" : `<div class="btn-row">
            <button type="button" class="btn-primary" onclick="DIPVideos.save(DIPVideos.list.filter(v=>v.core).map(v=>v.id))">الأساسي: فيديو لكل شابتر (${core.length} • ${sum(core)} ميجا)</button>
            <button type="button" class="btn-secondary" onclick="DIPVideos.save(DIPVideos.list.map(v=>v.id))">كل الفيديوهات (${V.list.length} • ${sum(V.list)} ميجا)</button>
            <button type="button" class="btn-chip" data-vid-stop hidden onclick="DIPVideos.pause()">وقّف التحميل</button>
          </div>`}
          <details class="app-vids" ${open || !V.tap ? "open" : ""}><summary>قايمة الفيديوهات</summary>
            ${V.list.map(v => `<div class="vid-item"><a class="vid-card" href="https://www.youtube.com/watch?v=${esc(v.id)}${v.t ? "&t=" + esc(v.t) : ""}"><span class="vid-thumb"><i class="fa-solid fa-play"></i></span><span class="vid-body"><b>${esc(v.title)}</b><small>${esc(v.group.split(":")[0])} • ${esc(v.channel)}</small></span></a><div class="vid-save" data-vid="${esc(v.id)}"></div></div>`).join("")}
          </details>
        </div>

        <div class="glass-card mat-section">
          <h3><i class="fa-solid fa-circle-info"></i> إيه اللي محتاج نت؟</h3>
          <ul class="mat-checks">
            <li>✅ من غير نت: المذاكرة، والاختبارات، والمقالي، والكروت، والخطة، وأي حاجة حملتها فوق.</li>
            <li>🌐 محتاج نت: البروفيسور AI، وساحة التنافس، وصندوق الميد، والفيديوهات اللي ما ضفتهاش.</li>
            <li>💾 لو مسحت بيانات المتصفح، التحميلات والتقدم بيتمسحوا. ${iOS ? "وتقدمك في تطبيق الآيفون منفصل عن Safari. " : ""}اعمل نسخة من تقدمك من تبويب «الماتريال»، قسم «بياناتك في أمان».</li>
          </ul>
        </div>`;
      V.paint();
    },
    async get(what) {
      const O = window.DIPOffline, M = window.DIPMaterials;
      if (!navigator.onLine) return O.toast("✈️ محتاج نت عشان تحمّل.");
      if (this.busy) return;
      this.busy = true; O.persist(true);
      document.querySelectorAll("[data-app-dl]").forEach(b => (b.disabled = true));
      const urls = what === "pages" ? O.pageUrls() : (await M.lectureUrls()).concat(await M.predictedUrls());
      let ok = 0;
      try {
        ok = await O.cacheUrls(urls, "", (d, t) => { const p = document.getElementById("app-progress"); if (p) p.textContent = `بيحمّل: ${d} من ${t}`; });
      } finally { this.busy = false; }
      O.toast(ok === urls.length ? "✅ اتحمّل كله، وهيفتح من غير نت" : `اتحمّل ${ok} من ${urls.length}. دوس «حمّل» تاني عشان يكمل الباقي.`, 5000);
      this.refresh();
    },
    init() {
      const app = window.DIPApp; if (!app || app._appTabPatched) return;
      app._appTabPatched = true;
      const orig = app.switchTab.bind(app);
      app.switchTab = function (tab) { orig(tab); if (tab === "app") A.render(); };
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => A.init()); else A.init();
})();
