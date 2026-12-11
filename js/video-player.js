/* video-player.js — course videos inside the site (DIPVideos).
   Files live in the owner's Google Drive folder (materials/manifest.json: "drive" = file id, "bytes" = exact size).
   Playing: the copy saved on this device, else streamed from the Drive API through sw.js (/media/vstream/<drive id>) into our
   own <video>, else Google's player in a frame. Our <video> jumps over the parts that are not in the notes ("skip" in the
   manifest: [from, to, reason] in seconds); Google's frame cannot be steered, so there the parts are only listed.
   Offline copies sit in IndexedDB in 4 MB parts. Two ways in: the student downloads the file from Drive and adds it here
   (recognised by its exact size), or, when the server has DRIVE_WEB_KEY, one tap saves it through the official Drive API
   and continues after a cut. Google refuses direct reads of its download links from other sites, so a key is needed for that.
   Nothing passes through our server. Loaded after materials.js. */
(function () {
  "use strict";
  const PART = 4 * 1048576, DB = "dip_videos_v1";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const mb = b => Math.round(b / 1048576);
  const toast = (m, ms) => window.DIPOffline && DIPOffline.toast(m, ms);
  let key = "";
  const driveApi = v => `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(v.drive)}?alt=media&key=${encodeURIComponent(key)}`;
  const driveLink = v => `https://drive.google.com/uc?export=download&id=${encodeURIComponent(v.drive)}`;   // opens as a normal download
  const drivePlayer = v => `https://drive.google.com/file/d/${encodeURIComponent(v.drive)}/preview`;

  // Answered by sw.js, never by the server. "head" is the small index placed before the file (tools/video_heads.py).
  const headUrl = v => `/materials/vidhead/${encodeURIComponent(v.id)}.vhd.gz`;
  const streamUrl = v => `/media/vstream/${encodeURIComponent(v.drive)}?size=${v.bytes}&id=${encodeURIComponent(v.id)}${v.head && window.DecompressionStream ? `&head=${v.head}` : ""}`;
  let refusedAt = 0;   // Google sometimes refuses the API for a while (too many requests from one network): use its own player meanwhile
  // Right after the first visit the key or the service worker may still be on the way: wait a little instead of giving up
  async function canStream() {
    if (Date.now() - refusedAt < 10 * 60000 || !("serviceWorker" in navigator)) return false;
    const until = Date.now() + 8000;
    if (!key) await V.config();
    while (!navigator.serviceWorker.controller && Date.now() < until) await new Promise(r => setTimeout(r, 200));
    return !!key && !!navigator.serviceWorker.controller;
  }
  async function readHead(v) {
    if (!v.head || !window.DecompressionStream) return null;
    try {
      const r = await fetch(headUrl(v)); if (!r.ok) return null;   // kept by sw.js, so it is there offline too
      const b = await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).blob();
      return b.size === v.head ? b : null;
    } catch (e) { return null; }
  }
  const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const SKIP_KEY = "dip_vid_skip_v1";
  const skipOn = () => { try { return localStorage.getItem(SKIP_KEY) !== "0"; } catch (e) { return true; } };

  // ---- storage ----
  let dbp = null;
  function db() {
    return dbp || (dbp = new Promise((res, rej) => {
      if (!window.indexedDB) return rej(new Error("no-idb"));
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore("parts");   // key: [video id, part number] → Blob
      r.onsuccess = () => res(r.result);
      r.onerror = () => { dbp = null; rej(r.error); };
    }));
  }
  async function run(mode, fn) {
    const d = await db();
    return new Promise((res, rej) => {
      const t = d.transaction("parts", mode), q = fn(t.objectStore("parts"));
      t.oncomplete = () => res(q && q.result);
      t.onerror = t.onabort = () => rej(t.error || new Error("idb"));
    });
  }
  const range = id => IDBKeyRange.bound([id, 0], [id, 1e9]);
  const partsOf = v => Math.ceil(v.bytes / PART);

  const V = window.DIPVideos = {
    list: [],            // every video that has a Drive file
    have: new Map(),     // id → parts saved on this device
    queue: [], now: null, stop: null, note: "",

    byId(id) { return this.list.find(v => v.id === id); },
    isSaved(id) { const v = this.byId(id); return !!v && (this.have.get(id) || 0) >= partsOf(v); },
    pct(id) { const v = this.byId(id); return v ? Math.floor(100 * Math.min(1, (this.have.get(id) || 0) / partsOf(v))) : 0; },

    async init() {
      const m = await window.DIPMaterials.load();
      this.list = ((m.videos && m.videos.groups) || []).flatMap(g => g.items.map(x => ({ ...x, group: g.titleAr }))).filter(x => x.drive && x.bytes);
      try {
        const keys = await run("readonly", s => s.getAllKeys());
        keys.forEach(k => this.have.set(k[0], (this.have.get(k[0]) || 0) + 1));
      } catch (e) {}
      this.paint();
      if (navigator.onLine) this.config();
      window.addEventListener("online", () => { if (!key) this.config(); });
    },
    // The key for reading the owner's Drive files. Asked again later if this try fails.
    config() {
      return this._cfg || (this._cfg = (async () => {
        for (let i = 0; i < 3 && !key; i++) {
          if (i) await new Promise(r => setTimeout(r, 800 * i));
          try { const r = await fetch("/api/config"); if (!r.ok) continue; const c = await r.json(); if (!c.driveKey) break; key = c.driveKey; } catch (e) {}
        }
        this._cfg = null;
        if (key && !this.oneTap) { this.oneTap = true; this.paint(); if (window.DIPAppTab) DIPAppTab.refresh(); }
      })());
    },

    // ---- adding files the student downloaded ----
    async addFiles(files) {
      let ok = 0, bad = 0;
      for (const f of [...files]) {
        const v = this.list.find(x => x.bytes === f.size);
        if (!v) { bad++; continue; }
        if (this.isSaved(v.id)) { ok++; continue; }
        toast(`بيتضاف: ${v.title}...`, 60000);
        try {
          await this.needSpace(v.bytes);
          for (let n = 0; n < partsOf(v); n++) await run("readwrite", s => s.put(f.slice(n * PART, Math.min(v.bytes, (n + 1) * PART)), [v.id, n]));
          this.have.set(v.id, partsOf(v)); ok++; await readHead(v);
        } catch (e) { this.note = e.message === "space" || e.name === "QuotaExceededError" ? "⚠️ مساحة الجهاز مش مكفية. امسح فيديو محفوظ أو فضّي مساحة." : "⚠️ ما عرفناش نضيف الملف. جرب تاني."; bad = 0; break; }
      }
      if (window.DIPOffline) DIPOffline.persist(true);
      if (bad) this.note = `⚠️ ${bad} ملف مش من فيديوهات المنصة، أو لسه ما كملش تنزيل.`; else if (ok) this.note = "";
      toast(ok ? `✅ اتضاف ${ok} فيديو، وهيشتغل جوه المنصة من غير نت. تقدر تمسح الملف الأصلي.` : this.note, 6000);
      this.paint();
    },
    async needSpace(bytes) {
      let free = Infinity;
      try { const e = await navigator.storage.estimate(); if (e.quota) free = e.quota - e.usage; } catch (e) {}
      if (free < bytes) throw new Error("space");
    },
    // The two-step guide, shown where one-tap saving is off
    guideHTML() {
      return `<div class="vid-guide" data-vid-guide ${this.oneTap ? "hidden" : ""}><b>عشان الفيديو يشتغل من غير نت:</b> دوس «نزّله» جنب الفيديو، ولما يخلص ضيف الملف هنا مرة واحدة. (لو فتحت صفحة من جوجل، دوس Download anyway.)
        <label class="btn-primary btn-sm app-pick"><i class="fa-solid fa-plus"></i>&nbsp; ضيف الملفات اللي نزلتها<input type="file" accept="video/*" multiple hidden onchange="DIPVideos.addFiles(this.files).then(()=>{this.value=''})"></label></div>`;
    },

    // ---- one-tap saving through the Drive API ----
    save(ids) {
      if (!this.oneTap) return;
      if (!navigator.onLine) return toast("✈️ محتاج نت عشان تحفظ الفيديو.");
      [].concat(ids).forEach(id => { if (this.byId(id) && !this.isSaved(id) && id !== this.now && !this.queue.includes(id)) this.queue.push(id); });
      this.note = "";
      this.paint();
      if (!this.working) this.work();
    },
    pause(id) {
      this.queue = id ? this.queue.filter(x => x !== id) : [];
      if (this.stop && (!id || this.now === id)) this.stop.abort();
      this.paint();
    },
    async remove(id) {
      const v = this.byId(id);
      if (!v || !confirm(`تمسح «${v.title}» من الجهاز؟ تقدر تحفظه تاني وإنت على النت.`)) return;
      try { await run("readwrite", s => s.delete(range(id))); this.have.delete(id); } catch (e) { toast("ما اتمسحش. جرب تاني."); }
      this.paint();
    },
    async work() {
      this.working = true;
      let lock = null;
      if (window.DIPOffline) DIPOffline.persist(true);
      try { lock = await navigator.wakeLock.request("screen"); } catch (e) {}   // the download stops if the phone sleeps
      while (this.queue.length) {
        const v = this.byId(this.queue.shift());
        this.now = v.id; this.stop = new AbortController(); this.paint();
        try {
          await this.fetchParts(v, this.stop.signal);
          toast(`✅ «${v.title}» اتحفظ، وهيشتغل من غير نت`);
        } catch (e) {
          if (e.name !== "AbortError") {
            this.queue = [];
            this.note = e.name === "QuotaExceededError" || e.message === "space" ? "⚠️ مساحة الجهاز مش مكفية. امسح فيديو محفوظ أو فضّي مساحة وكمّل."
              : e.message === "drive" ? "⚠️ جوجل درايف مش راضي ينزّل الفيديو ده دلوقتي (غالباً عدد التحميلات كبير). جرب بعد كام ساعة، واللي اتحفظ منه موجود."
              : "⚠️ النت قطع. دوس «كمّل الحفظ» وهيكمل من مكان ما وقف.";
            toast(this.note, 6000);
          }
        }
        this.now = null; this.stop = null; this.paint();
      }
      this.working = false;
      try { if (lock) await lock.release(); } catch (e) {}
    },
    async fetchParts(v, signal) {
      const saved = new Set((await run("readonly", s => s.getAllKeys(range(v.id)))).map(k => k[1]));
      this.have.set(v.id, saved.size);
      await this.needSpace(v.bytes - saved.size * PART);
      await readHead(v);
      for (let n = 0; n < partsOf(v); n++) {
        if (saved.has(n)) continue;
        const from = n * PART, to = Math.min(v.bytes, from + PART) - 1;
        let blob = null;
        for (let tryNo = 0; !blob; tryNo++) {
          try {
            const r = await fetch(driveApi(v), { headers: { Range: `bytes=${from}-${to}` }, signal, credentials: "omit", cache: "no-store" });
            if (r.status !== 206 || !/^video\//.test(r.headers.get("content-type") || "")) throw new Error("drive");
            const b = await r.blob();
            if (b.size !== to - from + 1) throw new Error("short");
            blob = b;
          } catch (e) {
            if (signal.aborted) throw new DOMException("stopped", "AbortError");
            // A refusal arrives without a status (no CORS headers): if our own server answers, the network is fine
            if (e instanceof TypeError && tryNo >= 1 && await fetch("/healthz", { cache: "no-store" }).then(r => r.ok, () => false)) throw new Error("drive");
            if (tryNo >= 3) throw e;
            await new Promise(r => setTimeout(r, 1000 * 2 ** tryNo));
          }
        }
        if (signal.aborted) throw new DOMException("stopped", "AbortError");
        await run("readwrite", s => s.put(blob, [v.id, n]));
        this.have.set(v.id, (this.have.get(v.id) || 0) + 1);
        this.paint();
      }
    },
    async localUrl(id) {
      if (!this.isSaved(id)) return null;
      try { return URL.createObjectURL(new Blob([...[await readHead(this.byId(id))].filter(Boolean), ...await run("readonly", s => s.getAll(range(id)))], { type: "video/mp4" })); } catch (e) { return null; }
    },

    // ---- drawing: every [data-vid] row on the page, and the totals ----
    rowHTML(v) {
      const id = v.id, p = this.pct(id), b = (fn, text) => `<button type="button" class="btn-chip" onclick="DIPVideos.${fn}('${id}')">${text}</button>`;
      if (this.isSaved(id)) return `<b>✅ محفوظ، بيشتغل من غير نت</b>${b("remove", "امسحه")}`;
      if (!this.oneTap) return `<a class="btn-chip" href="${esc(driveLink(v))}" target="_blank" rel="noopener">⬇ نزّله (${mb(v.bytes)} ميجا)</a>`;
      const bar = p || this.now === id ? `<span class="vid-bar"><i style="width:${p}%"></i></span><small>${p}% من ${mb(v.bytes)} ميجا</small>` : "";
      if (this.now === id) return bar + b("pause", "وقّف");
      if (this.queue.includes(id)) return `${bar}<small>في الدور</small>${b("pause", "إلغاء")}`;
      return bar + b("save", p ? "كمّل الحفظ" : `⬇ احفظه جوه المنصة (${mb(v.bytes)} ميجا)`);
    },
    paint() {
      document.querySelectorAll("[data-vid]").forEach(el => {
        const v = this.byId(el.dataset.vid); if (!v) return;
        const h = this.rowHTML(v); if (el._h !== h) { el._h = h; el.innerHTML = h; }
      });
      document.querySelectorAll("[data-vid-guide]").forEach(el => { el.hidden = !!this.oneTap; });
      const saved = this.list.filter(v => this.isSaved(v.id));
      document.querySelectorAll("[data-vid-total]").forEach(el => {
        el.textContent = `محفوظ على جهازك ${saved.length} من ${this.list.length} فيديو (${mb(saved.reduce((s, v) => s + v.bytes, 0))} ميجا)` + (this.now ? ` • بيتحفظ دلوقتي: ${this.byId(this.now).title} ${this.pct(this.now)}%` : "");
      });
      document.querySelectorAll("[data-vid-note]").forEach(el => { el.textContent = this.note; el.hidden = !this.note; });
      document.querySelectorAll("[data-vid-stop]").forEach(el => { el.hidden = !this.now; });
    },

    // Minutes left out of a video, for the cards
    skipList(v) { return (v.skip || []).filter(([a, b]) => b - a >= 20).map(([a, b]) => `${clock(a)}–${clock(b)}`); },
    skipNote(v) {
      const cut = (v.skip || []).reduce((n, [a, b]) => n + b - a, 0);
      if (cut < 60) return "";
      const m = Math.round(cut / 60);
      return `✂️ بننط منه ${m === 1 ? "دقيقة" : m === 2 ? "دقيقتين" : m <= 10 ? m + " دقايق" : m + " دقيقة"} مش في المذكرة`;
    },

    // ---- player ----
    async open(id, t) {
      if (!this.list.length) await this.ready;   // tapped before the list arrived
      const v = this.byId(id); if (!v) return;
      const turn = ++opened, mine = () => turn === opened && box.open;
      show(v.title, waiting("بنجهز الفيديو..."), null); parts(v, null, true);
      this.about(v);
      const local = await this.localUrl(id);
      if (!mine()) { if (local) URL.revokeObjectURL(local); return; }
      // Opens right after an opening part that is not in the notes, instead of loading it first
      const first = skipOn() ? (v.skip || []).findIndex(([a, b]) => (t || 0) >= a && (t || 0) < b - 0.3 && b < v.len) : -1, from = t;
      if (first >= 0) t = v.skip[first][1];
      let told = false;
      const put = (el, url) => { show(v.title, el, url); const vid = el.tagName === "VIDEO"; parts(v, vid ? el : null, false, vid && !told ? first : -1); if (vid) told = true; };
      const toGoogle = () => { t = from; if (mine()) put(googlePlayer(v), null); };
      if (local) return put(player(local, t, () => toast("النسخة المحفوظة مش شغالة. امسحها وضيفها تاني.", 5000)), local);
      const noNet = at => { if (!mine()) return; const w = waiting(`✈️ ${at ? "النت قطع." : "مفيش نت، والفيديو ده مش محفوظ على جهازك."}`, "جرب تاني"); w.querySelector("button").onclick = () => this.open(id, at || t); put(w, null); };
      if (!navigator.onLine) return noNet(0);
      if (!await canStream()) return toGoogle();
      if (!mine()) return;
      // Our player. A cut in the middle: two more tries from the same second, then say it is the net, or use Google's frame.
      let tries = 0;
      const start = at => {
        let slow, last = at || 0;
        const fail = async () => {
          clearTimeout(slow); el.onerror = null; el.removeAttribute("src"); el.load();
          if (!mine()) return;
          const played = last > (at || 0) + 1;
          if (played) tries = 0;
          if (tries++ < (played || at ? 2 : 1)) { await new Promise(r => setTimeout(r, 700 * tries)); if (mine()) start(last); return; }
          const net = await fetch("/healthz", { cache: "no-store" }).then(r => r.ok, () => false);
          if (!net) return noNet(last);
          refusedAt = Date.now(); toGoogle();
        };
        const el = player(streamUrl(v), at, fail);
        slow = setTimeout(() => { if (el.isConnected && el.readyState < 2) { tries = 9; fail(); } }, 20000);
        el.addEventListener("loadeddata", () => clearTimeout(slow));
        el.addEventListener("timeupdate", () => { if (el.currentTime) last = el.currentTime; });
        put(el, null);
      };
      start(t);
    },
    about(v) {
      const id = v.id;
      box.querySelector(".vid-about").innerHTML = `<div class="vid-save" data-vid="${esc(id)}"></div>
        <div class="vid-foot"><small>الشرح: ${esc(v.channel || "صاحب القناة")} • <a href="https://www.youtube.com/watch?v=${esc(id)}" target="_blank" rel="noopener">قناته على يوتيوب</a></small></div>`;
      this.paint();
    }
  };

  let box = null, tipTimer = 0, opened = 0;
  function googlePlayer(v) {
    const f = document.createElement("iframe");
    f.src = drivePlayer(v); f.title = v.title; f.allow = "autoplay; fullscreen"; f.allowFullscreen = true;
    return f;
  }
  function player(src, t, onFail) {
    const el = document.createElement("video");
    el.controls = true; el.autoplay = true; el.playsInline = true; el.preload = "metadata";
    el.onerror = () => { if (el.isConnected) onFail(); };
    el.src = src + (t ? `#t=${t}` : "");
    return el;
  }

  // Jumps over the parts that are not in the notes, and shows them: red on the bar, and from/to in the list.
  // el = null: Google's frame cannot be steered, so they are only shown. soon = the player is still loading.
  function parts(v, el, soon, skipped = -1) {
    const host = box.querySelector(".vid-parts"), tip = box.querySelector(".vid-tip"), list = v.skip || [];
    clearTimeout(tipTimer); tip.hidden = true; host.innerHTML = "";
    if (!list.length) return;
    const len = v.len || Math.max(...list.map(p => p[1]));
    let allowed = -1, warned = -1;   // allowed: a part the student chose to watch
    host.innerHTML = `<b class="vid-parts-title">🚫 أجزاء مش في مذكرة د. الموجي</b>
      <div class="vid-map" dir="ltr" aria-hidden="true">${list.map(([a, b]) => `<i style="left:${100 * a / len}%;width:${Math.max(0.8, 100 * (b - a) / len)}%"></i>`).join("")}<em hidden></em></div>
      <ul>${list.map(([a, b, why], i) => `<li data-row="${i}"><span><b>من <bdi dir="ltr">${clock(a)}</bdi> لـ <bdi dir="ltr">${clock(b)}</bdi></b><small>${esc(why)}</small></span>${el ? `<button type="button" class="btn-chip" data-part="${i}">شغّله</button>` : ""}</li>`).join("")}</ul>
      ${el ? `<label class="vid-auto"><input type="checkbox" ${skipOn() ? "checked" : ""}> عدّي الأجزاء دي لوحدك</label>` : soon ? "" : `<small>المشغل الحالي بتاع جوجل ومش بيعدّيها لوحده، فعدّيها بإيدك.</small>`}`;
    if (!el) return;
    const dot = host.querySelector(".vid-map em"), rows = host.querySelectorAll("[data-row]");
    const watch = i => { allowed = i; tip.hidden = true; el.currentTime = list[i][0] + 0.05; el.play().catch(() => {}); };
    const say = (text, button, fn, ms) => {
      tip.innerHTML = `<span>${text}</span><button type="button" class="btn-chip">${button}</button>`;
      tip.querySelector("button").onclick = fn; tip.hidden = false; clearTimeout(tipTimer);
      if (ms) tipTimer = setTimeout(() => { tip.hidden = true; }, ms);
    };
    host.querySelector("input").onchange = e => { try { localStorage.setItem(SKIP_KEY, e.target.checked ? "1" : "0"); } catch (x) {} allowed = -1; check(); };
    host.onclick = e => { const b = e.target.closest("[data-part]"); if (b) watch(+b.dataset.part); };
    const skippedMsg = (i, last) => say(`${last ? "✅ خلص الجزء اللي علينا. الباقي" : "⏭ عدّينا"} من <bdi dir="ltr">${clock(list[i][0])}</bdi> لـ <bdi dir="ltr">${clock(list[i][1])}</bdi>: ${esc(list[i][2])}`, "شغّله", () => watch(i), last ? 0 : 8000);
    if (skipped >= 0) skippedMsg(skipped, false);
    const check = () => {
      if (!el.isConnected || !el.readyState) return;
      const now = el.currentTime, i = list.findIndex(([a, b]) => now >= a && now < b - 0.3);
      dot.hidden = false; dot.style.left = 100 * Math.min(1, now / len) + "%";
      rows.forEach((r, k) => r.classList.toggle("is-now", k === i));
      if (now > el.duration - 0.5) return;
      if (i < 0) { if (allowed >= 0 && !el.seeking) allowed = -1; if (warned >= 0) { warned = -1; tip.hidden = true; } return; }
      if (el.ended) return;
      const last = list[i][1] >= v.len, jump = () => { allowed = -1; el.currentTime = last ? el.duration : list[i][1]; };
      if (i === allowed || !skipOn()) {   // playing by choice: say so for as long as it lasts
        if (warned !== i) { warned = i; say(`🚫 الجزء ده مش في المنهج، لحد <bdi dir="ltr">${clock(list[i][1])}</bdi>`, "عدّيه", () => { tip.hidden = true; warned = -1; jump(); }); }
        return;
      }
      jump();
      skippedMsg(i, last);
    };
    ["loadedmetadata", "timeupdate", "seeked"].forEach(n => el.addEventListener(n, check));
  }
  function waiting(text, button) {
    const d = document.createElement("div");
    d.className = "vid-wait";
    d.innerHTML = `<span>${text}</span>${button ? `<button type="button" class="btn-secondary">${button}</button>` : ""}`;
    return d;
  }
  function show(title, el, blobUrl) {
    if (!box) {
      box = document.createElement("dialog");
      box.className = "vid-player";
      box.setAttribute("aria-labelledby", "vid-player-title");
      box.innerHTML = `<header><b id="vid-player-title" dir="auto"></b><button type="button" aria-label="قفل الفيديو"><i class="fa-solid fa-xmark"></i></button></header><div class="vid-frame"></div><div class="vid-tip" role="status" hidden></div><footer><div class="vid-parts"></div><div class="vid-about"></div></footer>`;
      box.querySelector("header button").onclick = () => box.close();
      box.addEventListener("click", e => { if (e.target === box) box.close(); });
      box.addEventListener("close", () => {   opened++;   // stops the sound and frees the file
        const el = box.querySelector("video"); if (el) { el.onerror = null; el.pause(); el.removeAttribute("src"); el.load(); }   // stops the download too
        box.querySelector(".vid-frame").innerHTML = ""; box.querySelector(".vid-parts").innerHTML = ""; box.querySelector(".vid-about").innerHTML = ""; box.querySelector(".vid-tip").hidden = true;
        if (box._url) { URL.revokeObjectURL(box._url); box._url = null; }
      });
      document.body.appendChild(box);
    }
    const old = box.querySelector("video"); if (old && old !== el) { old.onerror = null; old.pause(); old.removeAttribute("src"); old.load(); }
    if (box._url && box._url !== blobUrl) URL.revokeObjectURL(box._url);
    box._url = blobUrl;
    box.querySelector("#vid-player-title").textContent = title;
    box.querySelector(".vid-frame").replaceChildren(el);
    if (!box.open) box.showModal();
  }
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a.vid-card");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const u = new URL(a.href), id = u.searchParams.get("v") || "";
    if (!V.byId(id)) return;   // no Drive copy: the link opens YouTube
    e.preventDefault();
    V.open(id, parseInt(u.searchParams.get("t"), 10) || 0);
  });
  V.ready = V.init();
})();
