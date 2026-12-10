// Anonymous Competitive Arena & High-Concurrency Real-Time Sync Engine (50+ Simultaneous Students)
// Features:
// - Strictly Anonymous English IDs (e.g., DIP-7F4A, SOBEL-9X2C, GAMMA-3K8M)
// - Deterministic Seeded Room Challenges (Everyone in the same Room Code gets the exact same exam!)
// - Primary Cloud Sync for Vercel (50+ Students): Firebase Realtime Database (via FIREBASE_CONFIG below)
// - Default: our own server (/api/arena) + BroadcastChannel + LocalStorage. The board shows real students only: never seed demo entries.

// ضع رابط وإعدادات مشروع Firebase Realtime Database الخاص بك هنا عند الرفع على Vercel
// (أنشئ Realtime Database مجاناً على console.firebase.google.com في وضع Test Mode والصق databaseURL هنا)
const FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  databaseURL: "", // مثال: "https://your-project-id-default-rtdb.firebaseio.com"
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

window.DIPArena = {
  currentRoom: "FINAL-DIP",
  chapters: [1, 2, 3, 4, 5, 6],   // chapters picked for the next match
  boardMine: false,
  firebaseDbUrl: "",
  firebaseStream: null,
  syncModeLabel: "تحديث مباشر",
  bc: null,
  competitors: {},
  activeMatch: null,
  matchTimerInterval: null,

  init() {
    this.loadCachedLeaderboard();
    this.initRealtimeSync();
    this.renderArenaHome();
  },

  loadCachedLeaderboard() {
    try {
      const old = localStorage.getItem("dip_arena_competitors_v1");
      if (old) {   // the old cache held made-up demo students: keep this student's own result only
        const myId = window.DIPApp?.student?.id, mine = myId && JSON.parse(old)[myId];
        localStorage.removeItem("dip_arena_competitors_v1");
        if (mine) this.mergeCompetitorEntry(mine, false);
      }
    } catch (e) {}
    try {
      Object.values(JSON.parse(localStorage.getItem("dip_arena_competitors_v2") || "{}")).forEach(e => this.mergeCompetitorEntry(e, false));
      const picked = JSON.parse(localStorage.getItem("dip_arena_chapters_v1") || "null");
      if (Array.isArray(picked) && picked.length) this.chapters = this.ALL_CHAPTERS.filter(c => picked.includes(c));
      if (!this.chapters.length) this.chapters = [...this.ALL_CHAPTERS];
    } catch (e) {}
  },

  ALL_CHAPTERS: [1, 2, 3, 4, 5, 6],
  // One row per student, room and chapters, so a new match elsewhere never replaces a better result
  entryKey(e) { return [e.id, e.room || "", e.chapter || ""].join("|"); },
  chaptersLabel(chs) { return chs.length === 6 ? "All 6 Chapters" : `Ch ${chs.join("+")}`; },

  toggleChapter(ch) {
    const on = this.chapters.includes(ch);
    if (on && this.chapters.length === 1) return;   // at least one chapter
    this.setChapters(on ? this.chapters.filter(c => c !== ch) : [...this.chapters, ch]);
  },
  setChapters(list) {
    this.chapters = this.ALL_CHAPTERS.filter(c => list.includes(c));
    try { localStorage.setItem("dip_arena_chapters_v1", JSON.stringify(this.chapters)); } catch (e) {}
    this.renderChapterChips();
  },
  renderChapterChips() {
    const box = document.getElementById("arena-chapter-chips"); if (!box) return;
    const all = this.chapters.length === 6;
    box.innerHTML = `<button type="button" class="btn-chip ${all ? "active" : ""}" aria-pressed="${all}" onclick="DIPArena.setChapters([1,2,3,4,5,6])">🔥 الكل</button>` +
      this.ALL_CHAPTERS.map(c => { const on = !all && this.chapters.includes(c); return `<button type="button" class="btn-chip ${on ? "active" : ""}" aria-pressed="${on}" onclick="${all ? `DIPArena.setChapters([${c}])` : `DIPArena.toggleChapter(${c})`}">شابتر ${c}</button>`; }).join("");
    const note = document.getElementById("arena-chapter-note");
    if (note) note.textContent = all ? "كل الشباتر. دوس على شابتر عشان تبدأ تختار." : `هتتنافس على شابتر ${this.chapters.join(" و")}. دوس على أي شابتر تاني عشان تضيفه، أو عليه تاني عشان تشيله.`;
  },

  saveLeaderboardCache() {
    try {
      localStorage.setItem("dip_arena_competitors_v2", JSON.stringify(this.competitors));
    } catch (e) {}
  },

  initRealtimeSync() {
    // 1. BroadcastChannel for instant multi-tab sync
    if (window.BroadcastChannel) {
      this.bc = new BroadcastChannel("dip_midterm_arena_channel");
      this.bc.onmessage = (ev) => {
        if (ev.data && ev.data.type === "SCORE_UPDATE" && ev.data.entry) {
          this.mergeCompetitorEntry(ev.data.entry);
        }
      };
    }

    // 2. Primary Cloud Sync: Firebase Realtime Database (Best for 50+ concurrent students on Vercel)
    const rawDbUrl = (FIREBASE_CONFIG?.databaseURL || "").trim().replace(/\/+$/, "");
    if (rawDbUrl && rawDbUrl.startsWith("https://")) {
      this.firebaseDbUrl = rawDbUrl;
      this.syncModeLabel = "Firebase Realtime Cloud 🟢 (50+ Live)";
      this.initFirebaseRealtimeSync();
    }

    // 3. Our own server (/api/arena)
    this.pollServerArena();
    setInterval(() => this.pollServerArena(), 8000);
  },

  initFirebaseRealtimeSync() {
    if (!this.firebaseDbUrl) return;
    const endpoint = `${this.firebaseDbUrl}/dip_arena/leaderboard.json`;

    // Initial bulk fetch
    fetch(endpoint)
      .then(r => (r.ok ? r.json() : null))
      .then(obj => {
        if (obj && typeof obj === "object") {
          Object.values(obj).forEach(entry => this.mergeCompetitorEntry(entry, false));
          this.renderLeaderboardTable();
        }
      })
      .catch(() => {});

    // Live Server-Sent Events (SSE) stream from Firebase RTDB REST API
    if (window.EventSource) {
      try {
        if (this.firebaseStream) this.firebaseStream.close();
        this.firebaseStream = new EventSource(endpoint);
        const handleStreamEvent = (ev) => {
          try {
            const payload = JSON.parse(ev.data);
            if (!payload || !payload.data) return;
            if (payload.path === "/" && typeof payload.data === "object") {
              Object.values(payload.data).forEach(entry => this.mergeCompetitorEntry(entry, false));
              this.renderLeaderboardTable();
            } else if (payload.data && payload.data.id) {
              this.mergeCompetitorEntry(payload.data, true);
            }
          } catch (e) {}
        };
        this.firebaseStream.addEventListener("put", handleStreamEvent);
        this.firebaseStream.addEventListener("patch", handleStreamEvent);
      } catch (e) {}
    }
  },

  async pollServerArena() {
    if (window.location.protocol === "file:") return;
    try {
      const res = await fetch("/api/arena", { cache: "no-store" });
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list)) {
          list.forEach(entry => this.mergeCompetitorEntry(entry, false));
          this.renderLeaderboardTable();
        }
      }
    } catch (e) {}
  },

  mergeCompetitorEntry(entry, reRender = true) {
    if (!entry || !entry.id) return;
    const key = this.entryKey(entry), existing = this.competitors[key];
    if (!existing || entry.score > existing.score || (entry.score === existing.score && entry.ts > existing.ts)) {   // best result stays
      this.competitors[key] = entry;
      this.saveLeaderboardCache();
      if (reRender) this.renderLeaderboardTable();
    }
  },

  broadcastMyScore(entry) {
    this.mergeCompetitorEntry(entry);

    if (this.bc) {
      try {
        this.bc.postMessage({ type: "SCORE_UPDATE", entry });
      } catch (e) {}
    }

    if (this.firebaseDbUrl) {
      const safeKey = encodeURIComponent(this.entryKey(entry).replace(/[.#$\[\]\/]/g, "_"));
      fetch(`${this.firebaseDbUrl}/dip_arena/leaderboard/${safeKey}.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry)
      }).catch(() => {});
    }

    if (window.location.protocol !== "file:") {
      fetch("/api/arena", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry)
      }).catch(() => {});
    }
  },

  selectRoomPreset(roomCode, chapters) {
    this.currentRoom = roomCode;
    const roomInput = document.getElementById("arena-room-input");
    if (roomInput) roomInput.value = roomCode;
    this.setChapters(chapters);
    this.renderLeaderboardTable();
  },

  // Start a live competitive match (deterministic questions based on Room Code so all 50+ students get the exact same test!)
  startCompetitiveMatch() {
    const roomInput = document.getElementById("arena-room-input");
    const countSelect = document.getElementById("arena-count-select");

    const roomCode = (roomInput?.value || "FINAL-DIP").trim().toUpperCase().replace(/[^A-Z0-9\-_]/g, "") || "FINAL-DIP";
    const chapters = [...this.chapters];
    const qCount = parseInt(countSelect?.value || "10", 10);

    this.currentRoom = roomCode;

    // Same room code + same chapters + same count = the same questions for everyone. Old-professor questions never enter.
    const seedText = `${roomCode}|${chapters.join("+")}|${qCount}`;
    let seed = 2166136261;
    for (let i = 0; i < seedText.length; i++) {
      seed ^= seedText.charCodeAt(i);
      seed = Math.imul(seed, 16777619) >>> 0;
    }
    const seededRand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const shuffle = (list) => {
      const a = [...list];
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(seededRand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      return a;
    };
    // Sorted by id first, so the order the files loaded in cannot change the exam; then one question from each chapter in turn
    const pools = shuffle(chapters).map(ch => shuffle((window.DIP_QUESTIONS || [])
      .filter(q => q.chapter === ch && q.source !== "past_exam").sort((a, b) => (a.id < b.id ? -1 : 1))));
    const questions = [];
    for (let i = 0; questions.length < qCount && pools.some(p => i < p.length); i++) {
      pools.forEach(p => { if (i < p.length && questions.length < qCount) questions.push(p[i]); });
    }
    if (!questions.length) return;

    this.activeMatch = {
      roomCode,
      chapters,
      questions,
      currentIndex: 0,
      score: 0,
      correctCount: 0,
      startTime: Date.now(),
      questionStartTime: Date.now(),
      answers: [],
      showAr: false
    };

    this.renderActiveMatch();
    if (this.matchTimerInterval) clearInterval(this.matchTimerInterval);
    this.matchTimerInterval = setInterval(() => this.updateMatchTimerUI(), 250);
  },

  updateMatchTimerUI() {
    if (!this.activeMatch) return;
    const elapsedSec = Math.floor((Date.now() - this.activeMatch.startTime) / 1000);
    const qElapsedSec = Math.floor((Date.now() - this.activeMatch.questionStartTime) / 1000);
    const remainingBonus = Math.max(0, 30 - qElapsedSec);

    const tEl = document.getElementById("arena-live-timer");
    const bEl = document.getElementById("arena-speed-bonus");
    if (tEl) tEl.textContent = `${elapsedSec}s`;
    if (bEl) bEl.textContent = `+${remainingBonus * 2} Speed Bonus`;
  },

  toggleMatchQuestionTranslation() {
    if (!this.activeMatch) return;
    this.activeMatch.showAr = !this.activeMatch.showAr;
    this.renderActiveMatch();
  },

  submitMatchAnswer(optIndex) {
    if (!this.activeMatch || this.activeMatch.locked) return;
    this.activeMatch.locked = true;

    const m = this.activeMatch;
    const q = m.questions[m.currentIndex];
    const isCorrect = optIndex === q.answer;
    const qTimeSec = (Date.now() - m.questionStartTime) / 1000;
    const speedBonus = isCorrect ? Math.max(0, Math.round((30 - Math.min(30, qTimeSec)) * 2)) : 0;
    const pointsEarned = isCorrect ? (100 + speedBonus) : 0;

    if (isCorrect) {
      m.score += pointsEarned;
      m.correctCount++;
    }

    m.answers.push({
      qId: q.id,
      chosen: optIndex,
      correct: q.answer,
      isCorrect,
      pointsEarned
    });

    // Broadcast live progress to room leaderboard
    const myId = window.DIPApp?.student?.id || "DIP-ANON";
    const totalElapsed = Math.max(1, Math.round((Date.now() - m.startTime) / 1000));
    const acc = Math.round((m.correctCount / (m.currentIndex + 1)) * 100);
    this.broadcastMyScore({
      id: myId,
      room: m.roomCode,
      score: m.score,
      accuracy: acc,
      timeSec: totalElapsed,
      chapter: this.chaptersLabel(m.chapters),
      badge: m.score >= 1100 ? "👑 Arena Champion" : m.score >= 800 ? "🔥 Spatial Pro" : "⚡ Live Competitor",
      ts: Date.now()
    });

    // Show instant explanation feedback before next question
    this.renderMatchFeedback(q, optIndex, isCorrect, pointsEarned);
  },

  renderMatchFeedback(q, chosenIdx, isCorrect, pointsEarned) {
    const fbBox = document.getElementById("arena-question-feedback");
    if (!fbBox) return;

    // Highlight buttons
    document.querySelectorAll(".arena-opt-btn").forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) btn.classList.add("opt-correct");
      else if (idx === chosenIdx && !isCorrect) btn.classList.add("opt-wrong");
    });

    fbBox.style.display = "block";
    fbBox.innerHTML = `
      <div class="arena-fb-card ${isCorrect ? 'fb-win' : 'fb-loss'}">
        <div class="fb-header">
          <strong>${isCorrect ? `✅ إجابة صحيحة! (+${pointsEarned} نقطة شاملة بونص السرعة)` : `❌ إجابة غير صحيحة — الإجابة الصحيحة هي: ${q.optionsEn[q.answer]}`}</strong>
          <span class="badge badge-indigo">Page ${q.page} (Sec ${q.section})</span>
        </div>
        <p>${q.expAr}</p>
        <div class="btn-row" style="margin-top:10px; justify-content:flex-end;">
          <button class="btn-primary" onclick="DIPArena.nextMatchQuestion()">
            ${this.activeMatch.currentIndex + 1 < this.activeMatch.questions.length ? 'السؤال التالي <i class="fa-solid fa-arrow-left"></i>' : 'إنهاء التحدي وعرض ترتيبك النهائي 🏆'}
          </button>
        </div>
      </div>
    `;
    if (window.DIPApp) window.DIPApp.typesetMath(fbBox);
  },

  nextMatchQuestion() {
    if (!this.activeMatch) return;
    this.activeMatch.currentIndex++;
    this.activeMatch.locked = false;
    this.activeMatch.questionStartTime = Date.now();

    if (this.activeMatch.currentIndex >= this.activeMatch.questions.length) {
      this.finishCompetitiveMatch();
    } else {
      this.renderActiveMatch();
    }
  },

  finishCompetitiveMatch() {
    if (this.matchTimerInterval) clearInterval(this.matchTimerInterval);
    const m = this.activeMatch;
    if (!m) return;

    const totalTimeSec = Math.max(1, Math.round((Date.now() - m.startTime) / 1000));
    const accuracy = Math.round((m.correctCount / m.questions.length) * 100);
    const myId = window.DIPApp?.student?.id || "DIP-ANON";

    const finalEntry = {
      id: myId,
      room: m.roomCode,
      score: m.score,
      accuracy,
      timeSec: totalTimeSec,
      chapter: this.chaptersLabel(m.chapters),
      badge: accuracy >= 90 ? "👑 Final Legend" : accuracy >= 75 ? "🔥 Spatial Master" : "⚡ DIP Competitor",
      ts: Date.now()
    };

    this.broadcastMyScore(finalEntry);
    if (window.DIPApp) {
      window.DIPApp.recordExamCompletion({
        title: `تحدي تنافسي (${m.roomCode})`,
        chapter: m.chapters.length === 1 ? m.chapters[0] : "Mix",
        total: m.questions.length,
        correct: m.correctCount,
        accuracy,
        score: m.score,
        timeSec: totalTimeSec,
        details: m.answers
      });
    }

    this.activeMatch = null;
    this.renderArenaHome(finalEntry);
  },

  renderActiveMatch() {
    const stage = document.getElementById("arena-stage-container");
    if (!stage || !this.activeMatch) return;

    const m = this.activeMatch;
    const q = m.questions[m.currentIndex];
    const progressPct = Math.round(((m.currentIndex + 1) / m.questions.length) * 100);
    const showAr = m.showAr || (window.DIPApp && window.DIPApp.langMode === "ar");

    stage.innerHTML = `
      <div class="arena-live-match glass-card">
        <div class="match-top-bar">
          <div>
            <span class="badge badge-amber"><i class="fa-solid fa-fire"></i> Room: ${m.roomCode}</span>
            <span class="badge badge-indigo">Question ${m.currentIndex + 1} / ${m.questions.length}</span>
            <span class="badge badge-emerald">ID: ${window.DIPApp?.student?.id || "DIP-ANON"}</span>
          </div>
          <div class="match-metrics">
            <span class="score-pill"><i class="fa-solid fa-trophy"></i> Score: <strong>${m.score}</strong></span>
            <span class="bonus-pill" id="arena-speed-bonus">+60 Speed Bonus</span>
            <span class="timer-pill"><i class="fa-regular fa-clock"></i> <strong id="arena-live-timer">0s</strong></span>
            <button class="btn-chip btn-xs" onclick="DIPArena.toggleMatchQuestionTranslation()">
              <i class="fa-solid fa-language"></i> ${showAr ? "إخفاء الترجمة العربية" : "ترجم السؤال للعربي"}
            </button>
          </div>
        </div>

        <div class="progress-bar-wrap">
          <div class="progress-bar-fill" style="width:${progressPct}%"></div>
        </div>

        <div class="arena-question-box">
          <div class="q-meta-tags">
            <span>Chapter ${q.chapter} (Section ${q.section} • Page ${q.page}) ${window.DIPApp?.oldArchiveBadgeHTML ? DIPApp.oldArchiveBadgeHTML(q) : ""}</span>
            <span>Topic: ${q.topic}</span>
          </div>
          <h3 class="q-en-text" dir="ltr">${q.qEn}</h3>
          ${showAr ? `<p class="q-ar-translation" dir="rtl"><i class="fa-solid fa-language"></i> ${q.qAr}</p>` : ""}

          <div class="arena-options-grid">
            ${q.optionsEn.map((optEn, idx) => `
              <button class="arena-opt-btn" onclick="DIPArena.submitMatchAnswer(${idx})">
                <span class="opt-letter">${String.fromCharCode(65 + idx)}</span>
                <div class="opt-texts">
                  <div dir="ltr" class="opt-en">${optEn}</div>
                  ${showAr ? `<div dir="rtl" class="opt-ar">${q.optionsAr[idx]}</div>` : ""}
                </div>
              </button>
            `).join("")}
          </div>
        </div>

        <div id="arena-question-feedback" style="display:none"></div>
      </div>
    `;
    if (window.DIPApp) window.DIPApp.typesetMath(stage);
  },

  renderArenaHome(lastResult = null) {
    const stage = document.getElementById("arena-stage-container");
    if (!stage) return;

    const myId = window.DIPApp?.student?.id || "DIP-ANON";

    stage.innerHTML = `
      ${lastResult ? `
        <div class="arena-result-banner glass-card">
          <div class="result-trophy">🏆</div>
          <div>
            <h3>أنهيت التحدي التنافسي بنجاح يا <code>${lastResult.id}</code>!</h3>
            <p>مجموع نقاطك: <strong>${lastResult.score} نقطة</strong> | الدقة: <strong>${lastResult.accuracy}%</strong> | الزمن: <strong>${lastResult.timeSec} ثانية</strong> | الغرفة: <code>${lastResult.room}</code></p>
          </div>
        </div>
      ` : ""}

      <div class="arena-setup-card glass-card">
        <div class="arena-setup-header">
          <div>
            <span class="badge badge-amber"><i class="fa-solid fa-bolt"></i> Real-Time Anonymous Multiplayer Arena</span>
            <h3>ساحة المنافسة الجماعية للطلاب (Anonymous English IDs Only)</h3>
            <p class="text-muted">اتفق مع زمايلك على نفس كود الغرفة ونفس الشباتر ونفس عدد الأسئلة، وهيظهرلكم نفس الامتحان بالظبط. الترتيب بالدرجة والسرعة، بهويات مجهولة (مثل <code>${myId}</code>).</p>
          </div>
          <div class="my-anon-card">
            <span>هويتك التنافسية المجهولة:</span>
            <strong dir="ltr">${myId}</strong>
            <small>محفوظة تلقائياً على جهازك 🔒</small>
          </div>
        </div>

        <div class="arena-ch-pick">
          <label>هتتنافسوا على أنهي شباتر؟</label>
          <div id="arena-chapter-chips" class="arena-ch-chips" role="group" aria-label="الشباتر"></div>
          <small id="arena-chapter-note" class="text-muted"></small>
        </div>

        <div class="arena-controls-grid arena-controls-3">
          <div>
            <label>كود غرفة التحدي المشتركة (Room Code):</label>
            <input type="text" id="arena-room-input" class="form-input" dir="ltr" value="${this.currentRoom}" placeholder="مثال: FINAL-DIP">
          </div>
          <div>
            <label>عدد أسئلة التحدي:</label>
            <select id="arena-count-select" class="form-select">
              <option value="5">5 أسئلة (سباق سريع - دقيقتين)</option>
              <option value="10" selected>10 أسئلة (التحدي القياسي)</option>
              <option value="15">15 سؤال (زي Quiz 1)</option>
              <option value="25">25 سؤال (ماراثون)</option>
            </select>
          </div>
          <div style="display:flex; align-items:flex-end;">
            <button class="btn-primary full-width" onclick="DIPArena.startCompetitiveMatch()">
              <i class="fa-solid fa-play"></i> ابدأ المنافسة الآن!
            </button>
          </div>
        </div>

        <div class="quick-rooms-bar">
          <span>غرف التحدي الجاهزة للدفعة:</span>
          <button class="btn-chip" onclick="DIPArena.selectRoomPreset('FINAL-DIP', [1,2,3,4,5,6])">🏆 الفاينل الشامل</button>
          <button class="btn-chip" onclick="DIPArena.selectRoomPreset('CH3-CH4', [3,4])">🎯 شابتر 3 و4 (زي Quiz 1)</button>
          <button class="btn-chip" onclick="DIPArena.selectRoomPreset('CH5-CH6', [5,6])">🔬 شابتر 5 و6</button>
        </div>
      </div>

      <div class="leaderboard-card glass-card" style="margin-top: 20px;">
        <div class="leaderboard-header">
          <div>
            <h3><i class="fa-solid fa-ranking-star"></i> لوحة المتصدرين المباشرة (Live Anonymous Leaderboard)</h3>
            <p class="text-muted">نتايج طلاب حقيقيين بس، وكل طالب بأحسن نتيجة له في كل غرفة • <span class="badge badge-indigo">${this.syncModeLabel}</span></p>
          </div>
          <div class="online-pill">
            <span class="pulse-dot"></span>
            <strong id="arena-total-players">0</strong> طالب في اللوحة
          </div>
        </div>
        <div class="arena-ch-chips" id="arena-board-filter"></div>
        <div class="table-responsive" id="arena-leaderboard-table-wrap"></div>
      </div>
    `;

    this.renderChapterChips();
    this.renderLeaderboardTable();
  },

  renderLeaderboardTable() {
    const wrap = document.getElementById("arena-leaderboard-table-wrap");
    const countEl = document.getElementById("arena-total-players");
    if (!wrap) return;

    const myId = window.DIPApp?.student?.id || "DIP-ANON";
    const room = (document.getElementById("arena-room-input")?.value || this.currentRoom).trim().toUpperCase();
    const fl = document.getElementById("arena-board-filter");
    if (fl) fl.innerHTML = `<button type="button" class="btn-chip ${this.boardMine ? "" : "active"}" onclick="DIPArena.boardMine=false;DIPArena.renderLeaderboardTable()">كل الغرف</button><button type="button" class="btn-chip ${this.boardMine ? "active" : ""}" onclick="DIPArena.boardMine=true;DIPArena.renderLeaderboardTable()">الغرفة دي بس</button>`;
    const list = Object.values(this.competitors).filter(e => !this.boardMine || e.room === room).sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.timeSec - b.timeSec;
    });

    if (countEl) countEl.textContent = new Set(list.map(e => e.id)).size;

    const esc = (v) => String(v == null ? "" : v).replace(/[&<>"'`]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","`":"&#96;"})[c]);
    if (!list.length) { wrap.innerHTML = `<p class="text-muted" style="text-align:center;padding:18px 8px">لسه محدش لعب هنا. ابدأ إنت وابعت كود الغرفة لزمايلك 💪</p>`; return; }
    wrap.innerHTML = `
      <table class="dip-table leaderboard-table">
        <thead>
          <tr>
            <th>المركز (Rank)</th>
            <th>Anonymous English ID</th>
            <th>اللقب (Badge)</th>
            <th>الغرفة / النطاق</th>
            <th>النقاط (Score)</th>
            <th>الدقة (Accuracy)</th>
            <th>الزمن (Time)</th>
          </tr>
        </thead>
        <tbody>
          ${list.slice(0, 60).map((item, idx) => {
            const rank = idx + 1;
            const isMe = item.id === myId;
            const rankMedal = rank === 1 ? "🥇 #1" : rank === 2 ? "🥈 #2" : rank === 3 ? "🥉 #3" : `#${rank}`;
            return `
              <tr class="${isMe ? 'my-leaderboard-row' : ''}">
                <td><strong>${rankMedal}</strong></td>
                <td dir="ltr"><code class="anon-id-pill">${esc(item.id)}</code> ${isMe ? '<span class="badge badge-emerald">أنت (YOU)</span>' : ''}</td>
                <td>${esc(item.badge || "⚡ Challenger")}</td>
                <td><span class="badge badge-indigo">${esc(item.room || "")}</span> <small>${esc(item.chapter || "")}</small></td>
                <td><strong class="accent-text">${Number(item.score) || 0} pts</strong></td>
                <td><span class="badge ${item.accuracy >= 85 ? 'badge-emerald' : item.accuracy >= 65 ? 'badge-amber' : 'badge-muted'}">${Number(item.accuracy) || 0}%</span></td>
                <td>${Number(item.timeSec) || 0}s</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    `;
  }
};
