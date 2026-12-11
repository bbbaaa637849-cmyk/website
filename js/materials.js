/* materials.js — "ماتريال الموقع" tab: lecture slides, predicted-question PDFs, offline downloads, data backup. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const M = window.DIPMaterials = {
    manifest: null,
    cachedSet: new Set(),

    async load() {
      if (this.manifest) return this.manifest;
      try { const r = await fetch("materials/manifest.json", { cache: "no-cache" }); if (r.ok) this.manifest = await r.json(); } catch (e) {}
      if (!this.manifest && "caches" in window) { try { const r = await caches.match("materials/manifest.json"); if (r) this.manifest = await r.json(); } catch (e) {} }
      return this.manifest || { lectures: { files: [] }, predicted: { files: [] } };
    },
    url(f) { return "materials/" + f.file.split("/").map(encodeURIComponent).join("/"); },

    async refreshCached() {
      const m = await this.load();
      const all = [...(m.lectures.files || []), ...(m.predicted.files || [])];
      this.cachedSet = new Set();
      if (!("caches" in window)) return;
      for (const f of all) { if (await caches.match(this.url(f))) this.cachedSet.add(f.file); }
    },

    fileRow(f, kind) {
      const u = this.url(f);
      const saved = this.cachedSet.has(f.file);
      return `<div class="mat-row ${saved ? "is-saved" : ""}">
        <div class="mat-icon"><i class="fa-solid ${kind === "lec" ? "fa-person-chalkboard" : f.real ? "fa-circle-check" : "fa-file-circle-question"}"></i></div>
        <div class="mat-info">
          <div class="mat-title" dir="ltr">${esc(f.titleEn)}</div>
          ${f.titleAr ? `<div class="mat-sub">${esc(f.titleAr)}</div>` : ""}
          <div class="mat-meta">${f.chapter ? `<span class="badge badge-muted">Ch.${f.chapter}</span>` : ""}${f.pages ? `<span>${f.pages} صفحة</span>` : ""}${f.mb ? `<span>${f.mb} MB</span>` : ""}${saved ? `<span class="mat-saved"><i class="fa-solid fa-circle-check"></i> متحمّل أوفلاين</span>` : ""}</div>
        </div>
        <div class="mat-actions">
          <a class="btn-primary btn-sm" href="${u}" target="_blank" rel="noopener"><i class="fa-solid fa-eye"></i> فتح</a>
          <a class="btn-secondary btn-sm" href="${u}" download><i class="fa-solid fa-download"></i> تحميل</a>
          ${kind === "pred" ? `<button type="button" class="btn-chip" onclick="${f.real ? "DIPPrint.printRealQuiz()" : `DIPPrint.printChapter(${f.chapter})`}" title="يتعمل من الموقع فوراً بأحدث أسئلة"><i class="fa-solid fa-wand-magic-sparkles"></i> أحدث نسخة</button>` : ""}
        </div>
      </div>`;
    },

    async render() {
      const root = document.getElementById("materials-root");
      if (!root) return;
      const m = await this.load();
      await this.refreshCached();
      const O = window.DIPOffline;
      const pages = O ? O.pageUrls() : [];
      const pagesCached = O ? await O.countCached(pages) : 0;
      const st = O ? await O.storageInfo() : null;
      const persisted = O ? await O.persist(false) : false;
      const lastBk = Number(localStorage.getItem("dip_last_backup_at") || 0);
      const lec = m.lectures.files || [], pred = m.predicted.files || [];
      const lecSaved = lec.filter(f => this.cachedSet.has(f.file)).length;
      const totalMB = lec.reduce((s, f) => s + (f.mb || 0), 0).toFixed(1);
      root.innerHTML = `
        <div class="glass-card mat-hero">
          <span class="badge badge-indigo"><i class="fa-solid fa-box-archive"></i> ماتريال الموقع</span>
          <h2>كل الماتريال في مكان واحد — تتحمّل وتشتغل من غير نت</h2>
          <p class="text-muted">حمّل اللي محتاجه دلوقتي وإنت على واي فاي، وبعدها هيفتح معاك في أي وقت حتى لو الشبكة ضعيفة أو مفيش نت خالص.</p>
          <div class="mat-stats">
            <div><b>${navigator.onLine ? "🌐 أونلاين" : "✈️ أوفلاين"}</b><span>حالة النت</span></div>
            <div><b>${pagesCached}/${pages.length}</b><span>صفحة من المذكرة متحمّلة</span></div>
            <div><b>${lecSaved}/${lec.length}</b><span>محاضرة متحمّلة</span></div>
            <div><b>${st ? st.usedMB + " MB" : "—"}</b><span>مساحة مستخدمة</span></div>
          </div>
          <div class="btn-row mat-bulk">
            <button type="button" class="btn-primary" onclick="DIPMaterials.saveAll()"><i class="fa-solid fa-cloud-arrow-down"></i> احفظ كل حاجة للأوفلاين (~${(Number(totalMB) + 31).toFixed(0)} MB)</button>
            <button type="button" class="btn-secondary" onclick="DIPMaterials.saveNotes()"><i class="fa-solid fa-book"></i> صفحات المذكرة بس (31 MB)</button>
            <button type="button" class="btn-secondary" onclick="DIPMaterials.saveLectures()"><i class="fa-solid fa-person-chalkboard"></i> المحاضرات بس (${totalMB} MB)</button>
          </div>
          <div id="mat-progress" class="mat-progress" hidden><div class="mini-progress-track"><div class="mini-progress-fill" id="mat-progress-fill" style="width:0%"></div></div><span id="mat-progress-text"></span></div>
        </div>

        <div class="glass-card mat-section">
          <h3><i class="fa-solid fa-file-circle-question"></i> ${esc(m.predicted.titleAr || "الأسئلة المتوقعة")}</h3>
          <p class="mat-note">${esc(m.predicted.noteAr || "")}</p>
          <div class="mat-list">${pred.map(f => this.fileRow(f, "pred")).join("")}</div>
          <div class="btn-row" style="margin-top:10px">
            <button type="button" class="btn-chip" onclick="DIPMaterials.printSet('mid')"><i class="fa-solid fa-print"></i> PDF شباتر الميد (1–3)</button>
            <button type="button" class="btn-chip" onclick="DIPMaterials.printSet('final')"><i class="fa-solid fa-print"></i> PDF شباتر الفاينل (4–6)</button>
            <button type="button" class="btn-chip" onclick="DIPMaterials.printSet('critical')"><i class="fa-solid fa-fire"></i> PDF المقالي الـ Critical بس</button>
          </div>
        </div>

        ${this.videosHTML(m.videos)}

        <div class="glass-card mat-section">
          <h3><i class="fa-solid fa-person-chalkboard"></i> ${esc(m.lectures.titleAr || "المحاضرات")}</h3>
          <p class="mat-note">${esc(m.lectures.noteAr || "")}</p>
          <div class="mat-list">${lec.map(f => this.fileRow(f, "lec")).join("") || `<p class="text-muted">لسه مفيش محاضرات مرفوعة.</p>`}</div>
        </div>

        <div class="glass-card mat-section" id="backup-card">
          <h3><i class="fa-solid fa-shield-halved"></i> بياناتك في أمان</h3>
          <p class="mat-note">تقدمك ودرجاتك ومحادثاتك مع البروفيسور متخزنة على جهازك إنت (مش على السيرفر)، فتحديث الموقع أو إعادة تشغيل السيرفر مش بيمسحها. بس لو مسحت بيانات المتصفح أو غيرت الموبايل، محتاج نسخة احتياطية.</p>
          <ul class="mat-checks">
            <li>${persisted ? "✅ المتصفح وافق يحتفظ ببيانات الموقع وما يمسحهاش لوحده" : "⚠️ المتصفح ممكن يمسح البيانات لو المساحة قلت — ثبّت الموقع على الشاشة الرئيسية أو اعمل نسخة احتياطية"}</li>
            <li>${lastBk ? `🗓️ آخر نسخة احتياطية: ${new Date(lastBk).toLocaleString("ar-EG")}` : "📦 لسه ما عملتش نسخة احتياطية"}</li>
          </ul>
          <div class="btn-row">
            <button type="button" class="btn-primary" onclick="DIPOffline.exportData()"><i class="fa-solid fa-file-export"></i> نزّل نسخة احتياطية (ملف)</button>
            <label class="btn-secondary" style="cursor:pointer"><i class="fa-solid fa-file-import"></i> استرجع من ملف<input type="file" accept="application/json,.json" hidden onchange="DIPOffline.importData(this.files[0])"></label>
            ${!persisted ? `<button type="button" class="btn-chip" onclick="DIPMaterials.askPersist()"><i class="fa-solid fa-lock"></i> اطلب من المتصفح يحفظها دايماً</button>` : ""}
          </div>
        </div>`;
      if (window.DIPVideos) DIPVideos.paint();
    },

    videosHTML(v) {
      if (!v || !(v.groups || []).length) return "";
      const card = x => `<div class="vid-item"><a class="vid-card" href="https://www.youtube.com/watch?v=${encodeURIComponent(x.id)}${x.t ? "&t=" + encodeURIComponent(x.t) : ""}" target="_blank" rel="noopener">
          <span class="vid-thumb"><i class="fa-solid fa-play"></i>${x.dur ? `<em>${esc(x.dur)}</em>` : ""}</span>
          <span class="vid-body"><b>${esc(x.title)}</b><small>${esc(x.channel || "")}${x.lang === "ar" ? " • عربي" : x.lang === "en" ? " • English" : ""}</small>${x.covers ? `<small class="vid-covers">بيشرح: ${esc(x.covers)}</small>` : ""}${x.warn ? `<small class="vid-warn">⚠️ ${esc(x.warn)}</small>` : ""}${window.DIPVideos && DIPVideos.skipNote(x) ? `<small class="vid-cut">${esc(DIPVideos.skipNote(x))}<bdi dir="ltr">${DIPVideos.skipList(x).join("، ")}</bdi></small>` : ""}</span></a>${x.drive ? `<div class="vid-save" data-vid="${esc(x.id)}"></div>` : ""}</div>`;
      return `<div class="glass-card mat-section" id="videos-card">
          <h3><i class="fa-solid fa-circle-play"></i> ${esc(v.titleAr || "فيديوهات شرح")}</h3>
          <p class="mat-note">${esc(v.noteAr || "")}</p>
          <p><button type="button" class="btn-chip" onclick="DIPApp.switchTab('app')"><i class="fa-solid fa-download"></i> كل التحميلات للمذاكرة من غير نت</button></p>
          ${v.download && /^https:\/\/drive\.google\.com\//.test(v.download.url) ? `<p class="mat-note">دوس على الفيديو يشتغل هنا جوه المنصة.<br><b data-vid-total></b></p>${window.DIPVideos ? DIPVideos.guideHTML() : ""}<p class="alert-warning-mini" data-vid-note hidden></p><div class="vid-dl"><a class="btn-secondary btn-sm" href="${esc(v.download.url)}" target="_blank" rel="noopener"><i class="fa-solid fa-download"></i> ${esc(v.download.titleAr || "حمّل الفيديوهات")}</a><small class="mat-note">${esc(v.download.noteAr || "")}</small></div>` : ""}
          ${v.groups.map(g => { const core = g.items.filter(x => x.core), more = g.items.filter(x => !x.core); const main = core.length ? core : more.splice(0, 1);
            return `<div class="vid-group"><div class="vid-gtitle">${esc(g.titleAr)}</div><div class="vid-list">${main.map(card).join("")}</div>${more.length ? `<details class="vid-more"><summary>محتاج شرح زيادة؟ (${more.length} فيديو)</summary><div class="vid-list">${more.map(card).join("")}</div></details>` : ""}</div>`; }).join("")}
        </div>`;
    },

    progress(done, total, label) {
      const box = document.getElementById("mat-progress");
      if (!box) return;
      box.hidden = false;
      const pct = Math.round(done / Math.max(1, total) * 100);
      document.getElementById("mat-progress-fill").style.width = pct + "%";
      document.getElementById("mat-progress-text").textContent = `${label}: ${done}/${total} (${pct}%)`;
    },
    async run(urls, label) {
      if (!navigator.onLine) { window.DIPOffline.toast("محتاج نت عشان تحمّل. اللي اتحمل قبل كده شغال عادي."); return; }
      if (this.busy) return; this.busy = true;
      window.DIPOffline.persist(true);
      try {
        const ok = await window.DIPOffline.cacheUrls(urls, label, (d, t, l) => this.progress(d, t, l));
        window.DIPOffline.toast(`✅ ${label}: اتحفظ ${ok} من ${urls.length}`);
      } finally { this.busy = false; this.render(); }
    },
    async lectureUrls() { const m = await this.load(); return (m.lectures.files || []).map(f => this.url(f)); },
    async predictedUrls() { const m = await this.load(); return (m.predicted.files || []).map(f => this.url(f)); },
    async saveNotes() { await this.run(window.DIPOffline.pageUrls(), "صفحات المذكرة"); },
    async saveLectures() { await this.run((await this.lectureUrls()).concat(await this.predictedUrls()), "المحاضرات والـ PDFs"); },
    async saveAll() { await this.run((await this.lectureUrls()).concat(await this.predictedUrls(), window.DIPOffline.pageUrls()), "كل الماتريال"); },
    async askPersist() {
      const ok = await window.DIPOffline.persist(true);
      window.DIPOffline.toast(ok ? "✅ تمام، المتصفح هيحتفظ ببياناتك" : "المتصفح رفض. ثبّت الموقع على الشاشة الرئيسية (Add to Home screen) وجرب تاني، واعمل نسخة احتياطية.");
      this.render();
    },
    printSet(which) {
      const P = window.DIPPrint;
      if (!P) return;
      if (which === "critical") {
        const es = (window.DIP_ESSAYS || []).filter(e => e.priority === "Critical").sort((a, b) => a.chapter - b.chapter);
        return P.printMixed(es.map(e => ({ k: "e", e })), `المقالي الـ Critical (${es.length} سؤال)`);
      }
      const chs = which === "mid" ? [1, 2, 3] : [4, 5, 6];
      const items = chs.flatMap(c => P.chapterItems(c));
      P.printMixed(items, which === "mid" ? "Chapters 1–3 — الأسئلة المتوقعة" : "Chapters 4–6 — الأسئلة المتوقعة");
    },

    init() {
      const app = window.DIPApp;
      if (!app || app._matPatched) return;
      app._matPatched = true;
      const orig = app.switchTab.bind(app);
      app.switchTab = function (tabId) { orig(tabId); if (tabId === "materials") M.render(); };
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => M.init());
  else M.init();
})();
