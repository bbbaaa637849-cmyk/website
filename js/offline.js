/* offline.js — weak-network & data-safety layer. Loaded BEFORE app.js.
   1. Registers the service worker (sw.js): the site opens instantly from cache and works with no internet.
   2. Online/offline pill + "save everything for offline" (notes pages + lecture PDFs) with progress.
   3. Asks the browser to keep this site's storage (navigator.storage.persist) so progress isn't evicted.
   4. Keeps a second copy of the student profile and restores it if the main copy gets corrupted.
   5. Export / import of ALL your data (progress, exams, essays, chat, memory) as a file.
   6. Lazy-loads heavy libraries (Tesseract OCR) only when needed. */
(function () {
  "use strict";
  const PROFILE = "dip_student_profile_v1";
  const BAK = PROFILE + "__bak";

  // ---- 4. Profile safety net (runs before app.js reads the profile) ----
  try {
    const raw = localStorage.getItem(PROFILE);
    let ok = false;
    if (raw) { try { const p = JSON.parse(raw); ok = !!(p && p.id); } catch (e) {} }
    if (!ok) {
      const bak = localStorage.getItem(BAK);
      if (bak) { try { const p = JSON.parse(bak); if (p && p.id) { localStorage.setItem(PROFILE, bak); console.info("[DIP] profile restored from backup copy"); } } catch (e) {} }
    }
  } catch (e) {}

  const O = window.DIPOffline = {
    swReg: null,
    toast(msg, ms = 3500) {
      let t = document.getElementById("dip-toast");
      if (!t) { t = document.createElement("div"); t.id = "dip-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
      t.textContent = msg; t.classList.add("show");
      clearTimeout(this._tt); this._tt = setTimeout(() => t.classList.remove("show"), ms);
    },

    // ---- 1. service worker ----
    register() {
      if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
      let touched = false;
      for (const n of ["pointerdown", "keydown"]) addEventListener(n, () => { touched = true; }, { once: true, capture: true });
      navigator.serviceWorker.register("sw.js").then(reg => {
        this.swReg = reg;
        // A version that finished downloading on the last visit goes in now, before the student starts anything
        if (reg.waiting && navigator.serviceWorker.controller && !touched && !sessionStorage.getItem("dip_auto_update")) {
          sessionStorage.setItem("dip_auto_update", "1"); this._wantReload = true; reg.waiting.postMessage({ type: "SKIP_WAITING" });
        } else if (reg.waiting && navigator.serviceWorker.controller) this.showUpdateBar();
        navigator.serviceWorker.ready.then(r => setTimeout(() => r.active && r.active.postMessage({ type: "HEAL" }), 4000));
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          nw && nw.addEventListener("statechange", () => {
            if (nw.state === "installed" && navigator.serviceWorker.controller) this.showUpdateBar();
          });
        });
      }).catch(e => console.warn("[DIP] SW failed", e));
      let reloaded = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => { if (this._wantReload && !reloaded) { reloaded = true; location.reload(); } });
    },
    showUpdateBar() {
      if (document.getElementById("dip-update-bar")) return;
      const b = document.createElement("div");
      b.id = "dip-update-bar";
      b.innerHTML = `<span>✨ في تحديث جديد للموقع (بياناتك محفوظة زي ما هي)</span><button type="button">حدّث دلوقتي</button>`;
      b.querySelector("button").onclick = () => {
        this._wantReload = true;
        const w = this.swReg && this.swReg.waiting;
        if (w) w.postMessage({ type: "SKIP_WAITING" }); else location.reload();
      };
      document.body.appendChild(b);
    },

    // ---- 2. network status ----
    updateNet() {
      const on = navigator.onLine;
      document.body.classList.toggle("is-offline", !on);
      const conn = navigator.connection;
      document.body.classList.toggle("save-data", !!(conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ""))));
      let pill = document.getElementById("net-pill");
      if (!pill) {
        pill = document.createElement("div");
        pill.id = "net-pill"; pill.hidden = true; pill.setAttribute("role", "status");
        document.body.appendChild(pill);
      }
      if (on) { clearTimeout(this._pillTimer); pill.hidden = true; return; }
      if (!pill.hidden) return;
      // The full message for a second, then only a small see-through red mark at the left edge
      pill.className = ""; pill.hidden = false;
      pill.innerHTML = `<i class="fa-solid fa-plane"></i> أوفلاين — المذاكرة والاختبارات شغالة`;
      this._pillTimer = setTimeout(() => {
        pill.className = "out";
        this._pillTimer = setTimeout(() => { pill.className = "mini"; pill.textContent = "أوفلاين"; }, 250);
      }, 1200);
    },

    // ---- 2b. caching everything for offline ----
    async cacheUrls(urls, label, onProgress) {
      if (!("caches" in window)) { this.toast("المتصفح ده مش بيدعم الحفظ أوفلاين"); return 0; }
      const cache = await caches.open("dip-runtime-v1");
      let done = 0, ok = 0;
      const queue = urls.slice();
      const worker = async () => {
        while (queue.length) {
          const u = queue.shift();
          try {
            const hit = await cache.match(u);
            if (!hit) { const r = await fetch(u, { cache: "no-cache" }); if (r.ok) { await cache.put(u, r.clone()); ok++; } }
            else ok++;
          } catch (e) {}
          done++; onProgress && onProgress(done, urls.length, label);
        }
      };
      await Promise.all([worker(), worker(), worker()]); // 3 at a time: gentle on weak networks
      return ok;
    },
    pageUrls() { const a = []; for (let p = 1; p <= 201; p++) a.push(`assets/pages/page_${String(p).padStart(3, "0")}.jpg`); return a; },
    async countCached(urls) {
      if (!("caches" in window)) return 0;
      let n = 0;
      for (const u of urls) { if (await caches.match(u)) n++; }
      return n;
    },
    async storageInfo() {
      try { const e = await navigator.storage.estimate(); return { usedMB: (e.usage / 1048576).toFixed(1), quotaMB: (e.quota / 1048576).toFixed(0) }; } catch (e) { return null; }
    },

    // ---- 3. persistent storage ----
    async persist(ask) {
      if (!navigator.storage || !navigator.storage.persist) return false;
      try {
        if (await navigator.storage.persisted()) return true;
        return ask ? await navigator.storage.persist() : false;
      } catch (e) { return false; }
    },

    // ---- 5. backup ----
    collect() {
      const data = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && /^dip_/.test(k) && !/__bak$/.test(k)) data[k] = localStorage.getItem(k);
      }
      return data;
    },
    async exportData() {
      const data = this.collect();
      // Chat history lives in IndexedDB too; include it if available
      try { if (window.DIPAgent && Array.isArray(window.DIPAgent.history)) data.__chat_history = JSON.stringify(window.DIPAgent.history.map(m => Object.assign({}, m, { image: null, sourceImage: null }, m.files ? { files: window.DIPFiles.slim(m.files) } : {}))); } catch (e) {}
      const payload = { app: "DIP Master Hub", version: 2, exportedAt: new Date().toISOString(), origin: location.origin, data };
      const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
      const id = (window.DIPApp && window.DIPApp.student && window.DIPApp.student.id) || "student";
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `DIP-backup-${id}-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      try { localStorage.setItem("dip_last_backup_at", String(Date.now())); } catch (e) {}
      this.toast("✅ اتعملت نسخة احتياطية من كل بياناتك (احتفظ بالملف)");
    },
    importData(file) {
      if (!file) return;
      const rd = new FileReader();
      rd.onload = async () => {
        try {
          const p = JSON.parse(rd.result);
          if (!p || !p.data || typeof p.data !== "object") throw new Error("bad");
          if (!confirm(`هسترجع النسخة دي (${p.exportedAt ? p.exportedAt.slice(0, 10) : ""}). بياناتك الحالية هتتدمج معاها، والأحدث هو اللي يفضل. نكمل؟`)) return;
          // Keep a copy of the current data first, so nothing can be lost by an import
          try { localStorage.setItem("dip_pre_import_snapshot", JSON.stringify(this.collect())); } catch (e) {}
          for (const [k, v] of Object.entries(p.data)) {
            if (k === "__chat_history" || !/^dip_/.test(k) || typeof v !== "string") continue;
            if (k === PROFILE) { localStorage.setItem(k, this.mergeProfiles(localStorage.getItem(k), v)); continue; }
            localStorage.setItem(k, v);
          }
          if (p.data.__chat_history && window.DIPAgent) {
            try {
              const imported = JSON.parse(p.data.__chat_history);
              const have = new Set((window.DIPAgent.history || []).map(m => m.id));
              for (const m of imported) if (!have.has(m.id)) await window.DIPAgent.saveMessage(m);
            } catch (e) {}
          }
          this.toast("✅ اترجعت بياناتك. هعمل تحديث للصفحة...");
          setTimeout(() => location.reload(), 1200);
        } catch (e) { alert("الملف ده مش نسخة احتياطية صالحة من الموقع."); }
      };
      rd.readAsText(file);
    },
    // Merge two profiles: keep everything from both, prefer higher XP / newer timestamps
    mergeProfiles(curRaw, incRaw) {
      let a = {}, b = {};
      try { a = JSON.parse(curRaw || "{}") || {}; } catch (e) {}
      try { b = JSON.parse(incRaw || "{}") || {}; } catch (e) {}
      if (!a.id) return incRaw;
      if (!b.id) return curRaw;
      const u = (x, y) => Array.from(new Set([...(x || []), ...(y || [])]));
      const out = Object.assign({}, a, b);
      out.id = b.id || a.id;
      out.xp = Math.max(a.xp || 0, b.xp || 0);
      out.masteredSections = u(a.masteredSections, b.masteredSections);
      out.mistakesBank = u(a.mistakesBank, b.mistakesBank);
      out.bookmarks = u(a.bookmarks, b.bookmarks);
      out.essaysReviewed = u(a.essaysReviewed, b.essaysReviewed);
      out.answeredQuestions = Object.assign({}, a.answeredQuestions, b.answeredQuestions);
      for (const k of Object.keys(a.answeredQuestions || {})) {
        const x = a.answeredQuestions[k], y = (b.answeredQuestions || {})[k];
        if (y && (x.ts || 0) > (y.ts || 0)) out.answeredQuestions[k] = x;
      }
      const seen = new Set();
      out.examHistory = [...(a.examHistory || []), ...(b.examHistory || [])].filter(e => { const key = (e.date || e.ts || "") + "|" + e.title; if (seen.has(key)) return false; seen.add(key); return true; })
        .sort((x, y) => new Date(y.date || y.ts || 0) - new Date(x.date || x.ts || 0)).slice(0, 200);
      out.essayScores = Object.assign({}, a.essayScores, b.essayScores);
      out.agentQuestionsCount = Math.max(a.agentQuestionsCount || 0, b.agentQuestionsCount || 0);
      return JSON.stringify(out);
    },

    // Wrap saveStudentProfile: keep a backup copy and warn instead of failing silently when storage is full
    guardProfileSaves() {
      const app = window.DIPApp;
      if (!app || app._guarded) return;
      app._guarded = true;
      app.saveStudentProfile = function () {
        if (!this.student) return;
        this.student.lastActive = Date.now();
        const json = JSON.stringify(this.student);
        try {
          localStorage.setItem(PROFILE, json);
          localStorage.setItem(BAK, json);
        } catch (e) {
          // Free space: drop old chat backups/images, then retry once
          try { localStorage.removeItem("dip_agent_chat_history_v1"); localStorage.setItem(PROFILE, json); }
          catch (e2) { O.toast("⚠️ مساحة التخزين في المتصفح مليانة! اعمل نسخة احتياطية من صفحة الماتريال.", 6000); }
        }
        this.renderHeaderIdentity && this.renderHeaderIdentity();
      };
    },

    // ---- 6. lazy libraries ----
    loadScript(src) {
      return new Promise((res, rej) => {
        if (document.querySelector(`script[data-lazy="${src}"]`)) return res();
        const s = document.createElement("script");
        s.src = src; s.async = true; s.dataset.lazy = src;
        s.onload = () => res(); s.onerror = () => rej(new Error("load " + src));
        document.head.appendChild(s);
      });
    },
    async ensureTesseract() {
      if (window.Tesseract) return true;
      if (!navigator.onLine) return false;
      try { await this.loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js"); } catch (e) {}
      return !!window.Tesseract;
    },

    init() {
      this.register();
      this.updateNet();
      window.addEventListener("online", () => { this.updateNet(); this.toast("🌐 النت رجع", 1500); });
      window.addEventListener("offline", () => { this.updateNet(); });
      this.guardProfileSaves();
      // Ask quietly for persistent storage (Chrome grants it for installed / engaged sites without a prompt)
      this.persist(true);
      // Tesseract only when a student actually attaches an image
      const agent = window.DIPAgent;
      if (agent && agent.extractTextFromImage && !agent._lazyOcr) {
        agent._lazyOcr = true;
        const orig = agent.extractTextFromImage.bind(agent);
        agent.extractTextFromImage = async function (dataUrl) { await O.ensureTesseract(); return orig(dataUrl); };
      }
    }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => O.init());
  else O.init();
})();
