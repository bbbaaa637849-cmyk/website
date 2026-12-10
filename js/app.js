// Core Application Controller for DIP Midterm Interactive Platform
// Handles:
// - Automatic Device-Bound Anonymous English Student ID & Full Progress Persistence
// - Instant Page & Exam Translation Switcher (Bilingual / Full Arabic / Full English)
// - Chapters 1–6 Study Hub + Chapter Cheat Sheets + Textbook Page Viewer (Pages 6–201)
// - Predicted Essays Hub for Ch4–6 (Dr. Mohammed Elmogy's notes + Quiz 1) — js/data-essays.js
// - Old-professor archive (source: "past_exam") hidden by default and flagged with a warning badge
// - Smart Exam Center + Natural Language Custom Quiz Generator ("اعملي 10 اسئلة من شبتر 2 نظري فقط")
// - Comprehensive Student Status Dashboard (Mastery %, Exam History, Mistakes Bank, Bookmarks, Agent Logs)

window.DIPApp = {
  currentTab: "study",
  currentStudySubTab: "detailed",
  selectedChapterId: 1,
  langMode: "bilingual", // 'bilingual' | 'ar' | 'en'
  theme: "dark",
  student: null,
  activeQuiz: null,
  quizTimerInterval: null,
  currentViewerPage: 6,
  expandedSections: {},
  expandedEnglish: {},
  essayFilters: { ch: "all", prio: "all", cat: "all", q: "", onlyUnreviewed: false },
  essayAsideCh: 4,
  essayOpen: {},
  essayFiltersOpen: false,
  essaySheetOpen: false,
  includeOldArchive: false,

  init() {
    this.initStudentIdentity();
    if (!Array.isArray(this.student.essaysReviewed)) this.student.essaysReviewed = [];
    try { this.includeOldArchive = localStorage.getItem("dip_include_old_archive") === "1"; } catch (e) {}
    this.applyTheme();
    this.renderHeaderIdentity();
    this.renderStudyHub();
    this.renderExamCenter();
    this.renderEssaysHub();
    this.renderDashboard();

    if (window.DIPLabs) window.DIPLabs.init();
    if (window.DIPAgent) window.DIPAgent.init();
    if (window.DIPArena) window.DIPArena.init();
  },

  // --- 1. AUTOMATIC DEVICE-BOUND ANONYMOUS ENGLISH ID & PERSISTENCE ---
  initStudentIdentity() {
    try {
      const saved = localStorage.getItem("dip_student_profile_v1");
      if (saved) {
        this.student = JSON.parse(saved);
      }
    } catch (e) {}

    if (!this.student || !this.student.id) {
      const prefixes = ["DIP", "PIXEL", "GAMMA", "SOBEL", "LAPLACE", "FOURIER", "MATRIX", "PHOTON"];
      const pfx = prefixes[Math.floor(Math.random() * prefixes.length)];
      const randHex = Math.floor(1000 + Math.random() * 9000).toString(16).toUpperCase();
      this.student = {
        id: `${pfx}-${randHex}`,
        createdAt: Date.now(),
        xp: 120,
        masteredSections: [],
        examHistory: [],
        answeredQuestions: {}, // qId -> { correct: bool, attempts: number, lastChosen: number, ts: number }
        mistakesBank: [],      // array of qIds
        bookmarks: [],         // array of qIds
        agentQuestionsCount: 0,
        lastActive: Date.now()
      };
      this.saveStudentProfile();
    }
  },

  saveStudentProfile() {
    if (!this.student) return;
    this.student.lastActive = Date.now();
    try {
      localStorage.setItem("dip_student_profile_v1", JSON.stringify(this.student));
    } catch (e) {}
    this.renderHeaderIdentity();
  },

  getStudentRankTitle() {
    const xp = this.student?.xp || 0;
    if (xp >= 2500) return "👑 DIP Grandmaster";
    if (xp >= 1500) return "🔥 Spatial Filter Legend";
    if (xp >= 800) return "⚡ Histogram Equalizer";
    if (xp >= 350) return "🎯 Pixel Quantizer";
    return "🚀 DIP Challenger";
  },

  getChapterMasteryPct(chId) {
    const ch = (window.DIP_CHAPTERS || []).find(c => c.id === chId);
    if (!ch) return 0;
    const totalSecs = ch.sections.length;
    const masteredSecs = ch.sections.filter(s => this.student.masteredSections.includes(s.id)).length;
    const secRatio = totalSecs > 0 ? (masteredSecs / totalSecs) : 0;

    // Ch4–6 have no new-professor MCQs yet: progress = sections studied + predicted essays reviewed
    const chEssays = (window.DIP_ESSAYS || []).filter(e => e.chapter === chId);
    if (chEssays.length) {
      const rev = chEssays.filter(e => (this.student.essaysReviewed || []).includes(e.id)).length;
      return Math.min(100, Math.round((secRatio * 0.4 + (rev / chEssays.length) * 0.6) * 100));
    }

    const chQs = (window.DIP_QUESTIONS || []).filter(q => q.chapter === chId && q.source !== "past_exam");
    const solvedCorrect = chQs.filter(q => this.student.answeredQuestions[q.id]?.correct).length;
    const qRatio = chQs.length > 0 ? Math.min(1, solvedCorrect / Math.min(15, chQs.length)) : 0;

    return Math.min(100, Math.round((secRatio * 0.5 + qRatio * 0.5) * 100));
  },

  getStudentSummaryForAgent() {
    if (!this.student) return "Anonymous Student";
    const mastery = (window.DIP_CHAPTERS || []).map(c => `Ch${c.id}=${this.getChapterMasteryPct(c.id)}%`).join(", ");
    const essaysDone = (this.student.essaysReviewed || []).length;
    return `Student Anonymous English ID: ${this.student.id} | Rank: ${this.getStudentRankTitle()} | XP: ${this.student.xp} | Mastery: ${mastery} | Predicted essays reviewed (Ch4–6): ${essaysDone}/${(window.DIP_ESSAYS || []).length} | Exams Taken: ${this.student.examHistory.length} | Saved Mistakes: ${this.student.mistakesBank.length}`;
  },

  renderHeaderIdentity() {
    const idEl = document.getElementById("header-student-id");
    const rankEl = document.getElementById("header-student-rank");
    const xpEl = document.getElementById("header-student-xp");
    if (idEl && this.student) idEl.textContent = this.student.id;
    if (rankEl) rankEl.textContent = this.getStudentRankTitle();
    if (xpEl && this.student) xpEl.textContent = `${this.student.xp} XP`;
  },

  openIdentityModal() {
    const modal = document.getElementById("identity-modal");
    if (!modal) return;
    modal.style.display = "flex";
    const input = document.getElementById("custom-anon-id-input");
    if (input) input.value = this.student.id;
    const backupArea = document.getElementById("identity-backup-json");
    if (backupArea) backupArea.value = btoa(encodeURIComponent(JSON.stringify(this.student)));
  },

  closeIdentityModal() {
    const modal = document.getElementById("identity-modal");
    if (modal) modal.style.display = "none";
  },

  updateCustomAnonId() {
    const input = document.getElementById("custom-anon-id-input");
    if (!input) return;
    const cleaned = input.value.trim().toUpperCase().replace(/[^A-Z0-9\-_]/g, "");
    if (cleaned.length < 4 || cleaned.length > 18) {
      alert("يجب أن يتكون الـ Anonymous ID من حروف إنجليزية وأرقام فقط (من 4 إلى 18 حرفاً، مثل DIP-7F4A).");
      return;
    }
    this.student.id = cleaned;
    this.saveStudentProfile();
    this.renderDashboard();
    if (window.DIPArena) window.DIPArena.renderArenaHome();
    this.closeIdentityModal();
  },

  restoreProfileFromCode() {
    const codeInput = document.getElementById("restore-profile-code-input");
    const raw = (codeInput?.value || "").trim();
    if (!raw) return;
    try {
      const parsed = JSON.parse(decodeURIComponent(atob(raw)));
      if (parsed && parsed.id) {
        this.student = parsed;
        this.saveStudentProfile();
        this.renderStudyHub();
        this.renderDashboard();
        this.closeIdentityModal();
        alert(`تم استعادة حسابك (${this.student.id}) وكل سجلاتك بنجاح!`);
      }
    } catch (e) {
      alert("كود الاستعادة غير صالح. تأكد من نسخ الكود بالكامل.");
    }
  },

  // --- 2. NAVIGATION, THEME & INSTANT TRANSLATION ---
  switchTab(tabId) {
    this.currentTab = tabId;
    document.querySelectorAll(".tab-section").forEach(sec => {
      sec.classList.toggle("active", sec.id === `tab-${tabId}`);
    });
    document.querySelectorAll(".nav-btn, .mob-nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    if (tabId === "dashboard") this.renderDashboard();
    if (tabId === "essays") this.renderEssaysHub();
    if (tabId === "arena" && window.DIPArena && !window.DIPArena.activeMatch) {
      window.DIPArena.renderArenaHome();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  setLanguageMode(mode) {
    this.langMode = mode; // 'bilingual' | 'ar' | 'en'
    document.querySelectorAll(".lang-mode-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === mode);
    });
    this.renderStudyHub();
    if (this.activeQuiz) {
      this.activeQuiz.globalAr = (mode === "ar");
      this.renderActiveQuiz();
    } else {
      this.renderExamCenter();
    }
    if (window.DIPArena && window.DIPArena.activeMatch) {
      window.DIPArena.activeMatch.showAr = (mode === "ar");
      window.DIPArena.renderActiveMatch();
    }
  },

  toggleTheme() {
    this.theme = this.theme === "dark" ? "light" : "dark";
    this.applyTheme();
  },

  applyTheme() {
    document.body.classList.toggle("light-theme", this.theme === "light");
    const icon = document.querySelector("#theme-toggle-btn i");
    if (icon) {
      icon.className = this.theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
  },

  // --- 3. STUDY HUB (DETAILED CHAPTERS, CHEAT SHEETS, LABS, TEXTBOOK PAGES) ---
  selectChapter(chId) {
    this.selectedChapterId = chId;
    const ch = (window.DIP_CHAPTERS || []).find(c => c.id === chId);
    if (ch) this.currentViewerPage = ch.pageRange[0];
    this.renderStudyHub();
  },

  switchStudySubTab(subTab) {
    this.currentStudySubTab = subTab;
    this.renderStudyHub();
    if (subTab === "labs" && window.DIPLabs) {
      window.DIPLabs.init();
    }
  },

  toggleSectionMastered(secId) {
    const idx = this.student.masteredSections.indexOf(secId);
    if (idx === -1) {
      this.student.masteredSections.push(secId);
      this.student.xp += 35;
    } else {
      this.student.masteredSections.splice(idx, 1);
    }
    this.saveStudentProfile();
    this.renderStudyHub();
  },

  askAgentAboutSection(chId, secId) {
    const ch = (window.DIP_CHAPTERS || []).find(c => c.id === chId);
    const sec = ch?.sections.find(s => s.id === secId);
    if (!sec) return;
    this.switchTab("agent");
    const prompt = `اشرح لي بالتفصيل وبأمثلة من الكتاب الجزئية دي من شابتر ${chId} (${sec.code} - ${sec.titleEn} / ${sec.titleAr}) مع أهم الأسئلة المتوقعة عليها بأسلوب د. الموجي.`;
    if (window.DIPAgent) {
      window.DIPAgent.sendQuickPrompt(prompt);
    }
  },

  quickTestOnSection(chId, secCode) {
    if (chId >= 4) { this.openEssaysForChapter(chId); return; }
    this.switchTab("exams");
    const pool = (window.DIP_QUESTIONS || []).filter(q => q.chapter === chId);
    const secQs = pool.filter(q => secCode.includes(q.section) || q.section.includes(secCode.split(" ")[0]));
    const selected = (secQs.length >= 4 ? secQs : pool).slice(0, 6);
    this.startQuizSession(selected, `اختبار سريع على القسم ${secCode} (Chapter ${chId})`, "practice");
  },

  renderStudyHub() {
    const root = document.getElementById("study-hub-root");
    if (!root) return;

    const chapters = window.DIP_CHAPTERS || [];
    const ch = chapters.find(c => c.id === this.selectedChapterId) || chapters[0];
    if (!ch) return;

    const masteryPct = this.getChapterMasteryPct(ch.id);

    root.innerHTML = `
      <!-- Chapter Selector Cards -->
      <div class="chapters-nav-grid">
        ${chapters.map(c => {
          const mPct = this.getChapterMasteryPct(c.id);
          const isAct = c.id === ch.id;
          return `
            <div class="chapter-select-card glass-card ${isAct ? 'active-chapter-card' : ''}" onclick="DIPApp.selectChapter(${c.id})" style="--ch-color:${c.color}">
              <div class="ch-card-top">
                <span class="ch-num-badge" style="background:${c.color}22; color:${c.color}; border:1px solid ${c.color}55">
                  <i class="fa-solid ${c.icon}"></i> ${c.number}
                </span>
                <span class="ch-pages-tag">${c.pages}</span>
              </div>
              <h4>${this.langMode === "en" ? c.titleEn : c.titleAr}</h4>
              <p class="ch-en-sub" dir="ltr">${c.titleEn}</p>
              <div class="ch-progress-row">
                <div class="mini-progress-track">
                  <div class="mini-progress-fill" style="width:${mPct}%; background:${c.color}"></div>
                </div>
                <span>${mPct}% إتقان</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- Sub-navigation inside Study Hub -->
      <div class="study-subnav glass-card">
        <div class="subnav-buttons">
          <button class="subnav-btn ${this.currentStudySubTab === 'detailed' ? 'active' : ''}" onclick="DIPApp.switchStudySubTab('detailed')">
            <i class="fa-solid fa-book-open-reader"></i> الشرح التفصيلي للشبتر (${ch.sections.length} أقسام)
          </button>
          <button class="subnav-btn ${this.currentStudySubTab === 'cheatsheet' ? 'active' : ''}" onclick="DIPApp.switchStudySubTab('cheatsheet')">
            <i class="fa-solid fa-bolt-lightning"></i> ملخص الشبتر والقوانين (Cheat Sheet)
          </button>
          <button class="subnav-btn ${this.currentStudySubTab === 'pdfs' ? 'active' : ''}" onclick="DIPApp.switchStudySubTab('pdfs')" style="color:#38bdf8; font-weight:bold;">
            <i class="fa-solid fa-file-arrow-down"></i> باقة مذكرات PDF (5 مذكرات جاهزة) 🔥
          </button>
          <button class="subnav-btn ${this.currentStudySubTab === 'labs' ? 'active' : ''}" onclick="DIPApp.switchStudySubTab('labs')">
            <i class="fa-solid fa-flask-vial"></i> المعامل التفاعلية الحية (Interactive Labs)
          </button>
          <button class="subnav-btn ${this.currentStudySubTab === 'textbook' ? 'active' : ''}" onclick="DIPApp.switchStudySubTab('textbook')">
            <i class="fa-solid fa-file-pdf"></i> صفحات الكتاب الأصلية (${ch.pages})
          </button>
        </div>
        <div class="subnav-actions">
          ${ch.id >= 4 ? `
          <button class="btn-primary btn-sm" onclick="DIPApp.openEssaysForChapter(${ch.id})">
            <i class="fa-solid fa-pen-nib"></i> المقالي المتوقع على ${ch.number}
          </button>` : `
          <button class="btn-primary btn-sm" onclick="DIPApp.startChapterExam(${ch.id})">
            <i class="fa-solid fa-pen-to-square"></i> امتحني على ${ch.number} (10 أسئلة)
          </button>`}
        </div>
      </div>

      <!-- Active Study View Content -->
      <div id="study-subview-container">
        ${this.currentStudySubTab === "detailed" ? this.renderDetailedChapterHTML(ch, masteryPct) : ""}
        ${this.currentStudySubTab === "cheatsheet" ? this.renderCheatSheetHTML(ch) : ""}
        ${this.currentStudySubTab === "pdfs" ? this.renderPdfDownloadPackHTML() : ""}
        ${this.currentStudySubTab === "labs" ? `<div id="interactive-labs-root"></div>` : ""}
        ${this.currentStudySubTab === "textbook" ? this.renderTextbookViewerHTML(ch) : ""}
      </div>
    `;

    this.typesetMath(root);
  },

  toggleAccordionSection(secId) {
    this.expandedSections[secId] = !this.expandedSections[secId];
    const card = document.getElementById(`acc-sec-${secId}`);
    if (card) {
      const open = !!this.expandedSections[secId];
      card.classList.toggle("is-open", open);
      const lbl = card.querySelector(".acc-btn-label");
      if (lbl) lbl.textContent = open ? "إخفاء التفاصيل" : "عرض الشرح التفصيلي";
      if (open) {
        this.typesetMath(card);
      }
    }
  },

  toggleEnglishTextbookBox(secId, ev) {
    if (ev) ev.stopPropagation();
    this.expandedEnglish[secId] = !this.expandedEnglish[secId];
    const box = document.getElementById(`tb-en-box-${secId}`);
    const btn = document.getElementById(`tb-en-btn-${secId}`);
    if (box) {
      const open = !!this.expandedEnglish[secId];
      box.style.display = open ? "block" : "none";
      if (btn) {
        btn.innerHTML = open
          ? '<i class="fa-solid fa-eye-slash"></i> إخفاء نص الكتاب الإنجليزي'
          : '<i class="fa-solid fa-book"></i> عرض نص الكتاب الإنجليزي (Original English Textbook)';
      }
      if (open) this.typesetMath(box);
    }
  },

  expandOrCollapseAllSections(chId, expand) {
    const ch = (window.DIP_CHAPTERS || []).find(c => c.id === chId);
    if (!ch) return;
    ch.sections.forEach(s => {
      this.expandedSections[s.id] = expand;
    });
    this.renderStudyHub();
  },

  renderDetailedChapterHTML(ch, masteryPct) {
    return `
      <div class="chapter-hero-banner glass-card" style="border-right: 4px solid ${ch.color}">
        <div class="hero-banner-top">
          <div>
            <span class="badge" style="background:${ch.color}25; color:${ch.color}">${ch.badge}</span>
            <h2>${this.langMode === "en" ? ch.titleEn : ch.titleAr}</h2>
            <h4 dir="ltr" class="text-muted">${ch.number}: ${ch.titleEn} (${ch.pages})</h4>
          </div>
          <div class="mastery-circle-box">
            <strong>${masteryPct}%</strong>
            <span>نسبة إتقان الفصل</span>
          </div>
        </div>
        <p class="chapter-overview-p">${this.langMode === "en" ? ch.overviewEn : ch.overviewAr}</p>
        ${this.langMode === "bilingual" ? `<p class="chapter-overview-en" dir="ltr">${ch.overviewEn}</p>` : ""}
        <div class="btn-row" style="margin-top:12px;">
          <button class="btn-chip" onclick="DIPApp.expandOrCollapseAllSections(${ch.id}, true)"><i class="fa-solid fa-angles-down"></i> فتح كل الأقسام</button>
          <button class="btn-chip" onclick="DIPApp.expandOrCollapseAllSections(${ch.id}, false)"><i class="fa-solid fa-angles-up"></i> طي كل الأقسام</button>
        </div>
      </div>

      <div class="sections-list">
        ${ch.sections.map(sec => {
          const isMastered = this.student.masteredSections.includes(sec.id);
          const isOpen = !!this.expandedSections[sec.id];
          const isEnOpen = !!this.expandedEnglish[sec.id];

          return `
            <article id="acc-sec-${sec.id}" class="section-study-card accordion-card glass-card ${isMastered ? 'section-mastered' : ''} ${isOpen ? 'is-open' : ''}">
              <div class="sec-accordion-header" onclick="DIPApp.toggleAccordionSection('${sec.id}')">
                <div class="sec-header-main">
                  <div class="sec-badges">
                    <span class="badge badge-indigo">Section ${sec.code}</span>
                    <span class="badge badge-muted">Pages ${sec.pages.join(", ")}</span>
                    ${isMastered ? '<span class="badge badge-emerald"><i class="fa-solid fa-check-double"></i> تمت مذاكرته</span>' : ""}
                  </div>
                  <h3>${this.langMode === "en" ? sec.titleEn : sec.titleAr}</h3>
                  ${this.langMode !== "en" ? `<div dir="ltr" class="sec-en-title">${sec.titleEn}</div>` : ""}
                  <p class="sec-summary-2lines"><strong>الخلاصة السريعة:</strong> ${sec.summaryAr}</p>
                </div>

                <div class="sec-header-side" onclick="event.stopPropagation()">
                  <div class="sec-header-btns">
                    <button class="btn-chip ${isMastered ? 'active-emerald' : ''}" onclick="DIPApp.toggleSectionMastered('${sec.id}')">
                      <i class="fa-solid ${isMastered ? 'fa-circle-check' : 'fa-circle'}"></i>
                      ${isMastered ? "تم الفهم ✅" : "تحديد كمذاكر"}
                    </button>
                    <button class="btn-chip" onclick="DIPApp.askAgentAboutSection(${ch.id}, '${sec.id}')">
                      <i class="fa-solid fa-robot"></i> اسأل الـ Agent
                    </button>
                    <button class="btn-chip" onclick="DIPApp.quickTestOnSection(${ch.id}, '${sec.code}')">
                      <i class="fa-solid fa-bolt"></i> اختبرني هنا
                    </button>
                  </div>
                  <button class="accordion-toggle-btn" onclick="DIPApp.toggleAccordionSection('${sec.id}')" title="فتح / طي الشرح التفصيلي">
                    <span class="acc-btn-label">${isOpen ? "إخفاء التفاصيل" : "عرض الشرح التفصيلي"}</span>
                    <i class="fa-solid fa-chevron-down acc-chevron"></i>
                  </button>
                </div>
              </div>

              <div class="sec-accordion-body">
                ${this.langMode !== "en" ? `
                  <div class="sec-content-blocks">
                    ${sec.contentAr.map(paragraph => `
                      <div class="study-paragraph">${this.formatStudyParagraph(paragraph)}</div>
                    `).join("")}
                  </div>
                ` : ""}

                ${this.langMode === "en" ? `
                  <div class="textbook-english-box" dir="ltr">
                    <div class="tb-box-title"><i class="fa-solid fa-book"></i> Exact English Textbook Summary & Terminology (Exam Reference):</div>
                    <p>${sec.textbookEn}</p>
                  </div>
                ` : this.langMode === "bilingual" ? `
                  <div style="margin-bottom: 14px;">
                    <button id="tb-en-btn-${sec.id}" class="btn-chip" onclick="DIPApp.toggleEnglishTextbookBox('${sec.id}', event)">
                      ${isEnOpen ? '<i class="fa-solid fa-eye-slash"></i> إخفاء نص الكتاب الإنجليزي' : '<i class="fa-solid fa-book"></i> عرض نص الكتاب الإنجليزي (Original English Textbook)'}
                    </button>
                    <div id="tb-en-box-${sec.id}" class="textbook-english-box" dir="ltr" style="display:${isEnOpen ? 'block' : 'none'}; margin-top: 10px;">
                      <div class="tb-box-title"><i class="fa-solid fa-book"></i> Exact English Textbook Summary & Terminology (Exam Reference):</div>
                      <p>${sec.textbookEn}</p>
                    </div>
                  </div>
                ` : ""}

                ${sec.examTipsAr && sec.examTipsAr.length > 0 ? `
                  <div class="exam-tips-box">
                    <h5><i class="fa-solid fa-star"></i> تريكات وملاحظات الميدتيرم الهامة على هذا الجزء:</h5>
                    <ul>
                      ${sec.examTipsAr.map(tip => `<li>${tip}</li>`).join("")}
                    </ul>
                  </div>
                ` : ""}

                <!-- Original Textbook Page Thumbnails -->
                <div class="sec-pages-strip">
                  <span><i class="fa-regular fa-images"></i> صفحات الكتاب الأصلية لهذا القسم (اضغط لتكبير الصفحة):</span>
                  <div class="page-thumbs-row">
                    ${sec.pages.map(pNum => `
                      <div class="page-thumb-item" onclick="DIPApp.openPageModal(${pNum})">
                        <img src="assets/pages/page_${String(pNum).padStart(3, '0')}.jpg" loading="lazy" decoding="async" alt="Page ${pNum}">
                        <span>Page ${pNum}</span>
                      </div>
                    `).join("")}
                  </div>
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  },

  renderCheatSheetHTML(ch) {
    const cs = ch.cheatSheet;
    if (!cs) return "";

    return `
      <div class="cheatsheet-container">
        <div class="cheatsheet-header glass-card">
          <div>
            <span class="badge badge-amber"><i class="fa-solid fa-fire-flame-curved"></i> Midterm Revision & Formula Sheet</span>
            <h2>${this.langMode === "en" ? cs.titleEn : cs.titleAr}</h2>
            <p class="text-muted">جميع القوانين، المقارنات الجوهرية، والنقاط الذهبية التي تأتي منها أسئلة الميدتيرم في ${ch.number}</p>
          </div>
          <button class="btn-secondary" onclick="window.print()">
            <i class="fa-solid fa-print"></i> طباعة / حفظ الملخص PDF
          </button>
        </div>

        <!-- Formulas Grid -->
        <div class="cs-section glass-card">
          <h3><i class="fa-solid fa-square-root-variable"></i> 1. القوانين والمعادلات الأساسية (${ch.number} Key Formulas)</h3>
          <div class="formulas-grid">
            ${cs.keyFormulas.map(f => `
              <div class="formula-card">
                <h4>${f.name}</h4>
                <div class="formula-math-box" dir="ltr">$$${f.formula}$$</div>
                <p>${this.langMode === "en" ? f.descEn : f.descAr}</p>
                ${this.langMode === "bilingual" ? `<small class="text-muted" dir="ltr">${f.descEn}</small>` : ""}
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Comparisons Tables -->
        ${cs.comparisons.map(comp => `
          <div class="cs-section glass-card">
            <h3><i class="fa-solid fa-scale-balanced"></i> ${this.langMode === "en" ? comp.titleEn : comp.titleAr}</h3>
            <div class="table-responsive">
              <table class="dip-table">
                <thead>
                  <tr>
                    ${comp.headers.map(h => `<th>${h}</th>`).join("")}
                  </tr>
                </thead>
                <tbody>
                  ${comp.rows.map(row => `
                    <tr>
                      ${row.map((cell, idx) => `<td>${idx === 0 ? `<strong>${cell}</strong>` : this.formatStudyParagraph(cell)}</td>`).join("")}
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `).join("")}

        <!-- Golden Exam Points -->
        <div class="cs-section glass-card">
          <h3><i class="fa-solid fa-trophy"></i> النقاط الذهبية السريعة ليلة الامتحان (Golden Midterm Bullet Points)</h3>
          <div class="golden-points-grid">
            ${cs.goldenPointsAr.map((pt, i) => `
              <div class="golden-point-item">
                <span class="gp-num">${i + 1}</span>
                <p>${this.formatStudyParagraph(pt)}</p>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  },

  renderPdfDownloadPackHTML() {
    const pdfs = [
      {
        id: "sos",
        titleAr: "01. معسكر الإنقاذ السريع (SOS Zero-Prep Crash Course)",
        titleEn: "SOS Zero-Prep Crash Course (High-Yield Essentials)",
        desc: "مذكر الإنقاذ الفوري ليلة الامتحان: يغطي المفاهيم الجوهرية والرسومات والقوانين الحتمية في ساعتين فقط.",
        badge: "ليلة الامتحان ⚡",
        color: "#ef4444",
        pdfPath: "study_pdfs/01_SOS_Zero_Prep_Crash_Course.pdf",
        htmlPath: "study_html/01_SOS_Crash_Course.html",
        size: "388 KB"
      },
      {
        id: "deepdive",
        titleAr: "02. الدليل الشامل والمفصل للميدتيرم (Comprehensive Deep Dive)",
        titleEn: "Comprehensive Deep Dive Guide (Gonzalez & Woods Ch 1, 2, 3)",
        desc: "مرجع المذاكرة التأسيسية الشامل: شرح كلمة بكلمة لكل جزئية وفقرة ونطاق طيفي وتفاصيل العين البشرية والتحويلات المكانية.",
        badge: "شرح موسع 📖",
        color: "#2563eb",
        pdfPath: "study_pdfs/02_Comprehensive_Deep_Dive_Guide.pdf",
        htmlPath: "study_html/02_Comprehensive_Deep_Dive.html",
        size: "308 KB"
      },
      {
        id: "math",
        titleAr: "03. بنك القوانين والمسائل المحلولة بالخطوات (Formulas & Solved Problems)",
        titleEn: "Formulas & Solved Problems Bank (Step-by-Step)",
        desc: "حلول نموذجية لكافة مسائل الميدتيرم: حساب مساحة التخزين، مسافات DE و D4 و D8، خطوات مسألة الـ Histogram Equalization بالأرقام، وفلاتر التنعيم والمشتقات.",
        badge: "مسائل وقوانين 🧮",
        color: "#10b981",
        pdfPath: "study_pdfs/03_Formulas_and_Solved_Problems_Bank.pdf",
        htmlPath: "study_html/03_Formulas_and_Solved_Problems.html",
        size: "830 KB"
      },
      {
        id: "exams",
        titleAr: "04. بنك امتحانات السنين السابقة وخفايا الأسئلة (Past Exams & Tricks)",
        titleEn: "Past Exams & Tricks Mastery (With Traps & Explanations)",
        desc: "تجميع وتحليل أسئلة امتحانات السنين السابقة الحقيقية (من بنك الأسئلة وصور الامتحانات) مع كشف الخدع والتركات المتكررة.",
        badge: "امتحانات سابقة 🎯",
        color: "#8b5cf6",
        pdfPath: "study_pdfs/04_Past_Exams_and_Tricks_Mastery.pdf",
        htmlPath: "study_html/04_Past_Exams_and_Tricks.html",
        size: "283 KB"
      },
      {
        id: "cheatsheet",
        titleAr: "05. باقة أوراق المراجعة المركزة (One-Page Cheat Sheets Pack)",
        titleEn: "One-Page Cheat Sheets Pack (3 High-Density Reference Sheets)",
        desc: "صفحة واحدة مركزة لكل شابتر (Ch 1, Ch 2, Ch 3) تحتوي على كل القوانين والمقارنات والمصطلحات في جداول أنيقة للطباعة.",
        badge: "أوراق مراجعة 📄",
        color: "#0284c7",
        pdfPath: "study_pdfs/05_One_Page_Cheat_Sheets_Pack.pdf",
        htmlPath: "study_html/05_One_Page_Cheat_Sheets.html",
        size: "271 KB"
      }
    ];

    return `
      <div class="pdf-pack-section glass-card" style="padding:22px; margin-top:16px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:18px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:14px;">
          <div>
            <span class="badge badge-indigo"><i class="fa-solid fa-print"></i> باقة ملفات PDF المهنية للطباعة والمذاكرة</span>
            <h3 style="margin-top:8px; font-size:1.25rem;">📚 باقة مذكرات الميدتيرم المجهزة للطباعة والحفظ</h3>
            <p class="text-muted" style="font-size:0.88rem; margin-top:4px;">تم توليد 5 مذكرات PDF بدقة عالية وتنسيق A4 نظيف وجاهز للطباعة أو القراءة المباشرة على الموبايل والتابلت واللابتوب.</p>
          </div>
          <button class="btn-primary btn-sm" onclick="window.print()">
            <i class="fa-solid fa-print"></i> طباعة الصفحة الحالية
          </button>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:16px;">
          ${pdfs.map(p => `
            <div class="glass-card" style="border:1px solid rgba(255,255,255,0.12); padding:16px; display:flex; flex-direction:column; justify-content:space-between; background:rgba(255,255,255,0.03);">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span class="badge" style="background:${p.color}22; color:${p.color}; border:1px solid ${p.color}55;">
                    ${p.badge}
                  </span>
                  <span class="text-muted" style="font-size:0.75rem;"><i class="fa-solid fa-file-pdf"></i> ${p.size}</span>
                </div>
                <h4 style="font-size:1.02rem; margin-bottom:4px; color:#fff;">${p.titleAr}</h4>
                <p style="font-size:0.8rem; color:#94a3b8; direction:ltr; text-align:left; font-family:monospace; margin-bottom:10px;">${p.titleEn}</p>
                <p style="font-size:0.85rem; color:#cbd5e1; line-height:1.5; margin-bottom:14px;">${p.desc}</p>
              </div>

              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:auto;">
                <a href="${p.pdfPath}" target="_blank" class="btn-primary btn-sm" style="flex:1; text-align:center; text-decoration:none; display:inline-flex; align-items:center; justify-content:center; gap:6px;">
                  <i class="fa-solid fa-download"></i> تحميل PDF
                </a>
                <a href="${p.htmlPath}" target="_blank" class="btn-secondary btn-sm" style="flex:1; text-align:center; text-decoration:none; display:inline-flex; align-items:center; justify-content:center; gap:6px;">
                  <i class="fa-solid fa-arrow-up-right-from-square"></i> عرض HTML
                </a>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  },

  renderTextbookViewerHTML(ch) {
    const [minP, maxP] = ch.pageRange;
    if (this.currentViewerPage < minP || this.currentViewerPage > maxP) {
      this.currentViewerPage = minP;
    }
    const pNum = this.currentViewerPage;
    const imgPath = `assets/pages/page_${String(pNum).padStart(3, "0")}.jpg`;
    const ocrObj = (window.DIP_TEXTBOOK_PAGES || []).find(p => p.page === pNum);

    const pageButtons = [];
    for (let p = minP; p <= maxP; p++) {
      pageButtons.push(`<button class="btn-chip ${p === pNum ? 'active' : ''}" onclick="DIPApp.setViewerPage(${p})">${p}</button>`);
    }

    return `
      <div class="textbook-viewer-card glass-card">
        <div class="tb-viewer-controls">
          <button class="btn-secondary btn-sm" onclick="DIPApp.setViewerPage(${Math.max(minP, pNum - 1)})" ${pNum <= minP ? "disabled" : ""}>
            <i class="fa-solid fa-chevron-right"></i> الصفحة السابقة
          </button>
          <div class="tb-page-indicator">
            <strong>Page ${pNum}</strong> من ${ch.number} (${minP} – ${maxP})
          </div>
          <button class="btn-secondary btn-sm" onclick="DIPApp.setViewerPage(${Math.min(maxP, pNum + 1)})" ${pNum >= maxP ? "disabled" : ""}>
            الصفحة التالية <i class="fa-solid fa-chevron-left"></i>
          </button>
        </div>

        <div class="tb-pages-jumper">
          ${pageButtons.join("")}
        </div>

        <div class="tb-split-view">
          <div class="tb-image-pane">
            <img src="${imgPath}" alt="Textbook Page ${pNum}" loading="lazy" decoding="async" class="zoomable-page" onclick="DIPApp.openPageModal(${pNum})" title="اضغط للعرض بملء الشاشة والتكبير">
            <small class="text-muted tb-zoom-hint"><i class="fa-solid fa-magnifying-glass-plus"></i> اضغط على الصفحة للتكبير</small>
          </div>
          <div class="tb-text-pane">
            <div class="tb-pane-header">
              <h4><i class="fa-solid fa-file-lines"></i> النص القابل للنسخ والشرح الذكي لصفحة ${pNum}</h4>
              <button class="btn-primary btn-sm" onclick="DIPApp.askAgentAboutPage(${pNum})">
                <i class="fa-solid fa-robot"></i> اشرح لي صفحة ${pNum} بالتفصيل في الشات
              </button>
            </div>
            <pre class="tb-ocr-pre" dir="ltr">${ocrObj ? this.escapeHTML(ocrObj.text) : "Page text loaded."}</pre>
          </div>
        </div>
      </div>
    `;
  },

  setViewerPage(pNum) {
    this.currentViewerPage = pNum;
    this.renderStudyHub();
  },

  openPageModal(pNum) {
    const modal = document.getElementById("page-viewer-modal");
    if (!modal) return;
    modal.style.display = "flex";
    const img = document.getElementById("modal-page-img");
    const title = document.getElementById("modal-page-title");
    if (img) img.src = `assets/pages/page_${String(pNum).padStart(3, "0")}.jpg`;
    if (title) title.textContent = `Page ${pNum}`;
    this.modalCurrentPage = pNum;
    // preload neighbours for instant prev / next
    [pNum - 1, pNum + 1].forEach(n => {
      if (n >= 1 && n <= 201) { const im = new Image(); im.src = `assets/pages/page_${String(n).padStart(3, "0")}.jpg`; }
    });
  },

  stepModalPage(delta) {
    const next = Math.min(201, Math.max(1, (this.modalCurrentPage || 6) + delta));
    this.openPageModal(next);
  },

  closePageModal() {
    const modal = document.getElementById("page-viewer-modal");
    if (modal) modal.style.display = "none";
  },

  askAgentAboutPage(pNum) {
    this.closePageModal();
    this.switchTab("agent");
    if (window.DIPAgent) {
      window.DIPAgent.sendQuickPrompt(`اشرح لي كل المحتوى والقوانين والأمثلة الموجودة في صفحة ${pNum} من الكتاب بالتفصيل، وقولي إيه الأسئلة اللي ممكن تيجي عليها في الامتحان بأسلوب د. الموجي.`);
    }
  },

  formatStudyParagraph(text) {
    if (!text) return "";
    // Protect math blocks from markdown replacements
    const mathBlocks = [];
    let safe = text
      .replace(/\$\$([\s\S]*?)\$\$/g, (m) => {
        mathBlocks.push(m);
        return `@@MATH_${mathBlocks.length - 1}@@`;
      })
      .replace(/\$([^\$\n]+)\$/g, (m) => {
        mathBlocks.push(m);
        return `@@MATH_${mathBlocks.length - 1}@@`;
      });

    safe = safe
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\n/g, "<br>");

    return safe.replace(/@@MATH_(\d+)@@/g, (_, idx) => mathBlocks[Number(idx)] || "");
  },

  typesetMath(targetEl, attempt = 0) {
    const el = targetEl || document.body;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\(", right: "\\)", display: false },
            { left: "\\[", right: "\\]", display: true }
          ],
          throwOnError: false,
          ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "option"]
        });
      } catch (e) {}
    } else if (attempt < 40) {
      setTimeout(() => this.typesetMath(el, attempt + 1), 150);
    }
  },

  // --- 3b. PREDICTED ESSAYS HUB (Ch4–6, Dr. Elmogy) ---
  escapeHTML(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },

  // Small Markdown renderer for the essays data: protects $..$ / $$..$$ for KaTeX,
  // escapes HTML, supports tables, nested ordered/unordered lists, bold, italics, inline code.
  renderEssayMarkdown(md) {
    if (!md) return "";
    const math = [];
    const keep = (m) => { math.push(m); return `@@M${math.length - 1}@@`; };
    let src = String(md)
      .replace(/\$\$([\s\S]+?)\$\$/g, keep)
      .replace(/\$([^\$\n]+?)\$/g, keep);
    src = this.escapeHTML(src);

    const inline = (s) => s
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, "$1<em>$2</em>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");

    const lines = src.split("\n");
    const out = [];
    const stack = []; // {tag, indent}
    let para = [];

    const flushPara = () => {
      if (para.length) { out.push(`<p dir="auto">${inline(para.join("<br>"))}</p>`); para = []; }
    };
    const closeListsTo = (indent) => {
      while (stack.length && stack[stack.length - 1].indent > indent) {
        out.push(`</li></${stack.pop().tag}>`);
      }
    };
    const closeAllLists = () => closeListsTo(-1);

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Tables
      if (/^\s*\|.*\|\s*$/.test(line)) {
        flushPara(); closeAllLists();
        const rows = [];
        while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
          rows.push(lines[i].trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim()));
          i++;
        }
        i--;
        const isSep = (r) => r.every(c => /^:?-{2,}:?$/.test(c));
        let head = null, body = rows;
        if (rows.length > 1 && isSep(rows[1])) { head = rows[0]; body = rows.slice(2); }
        out.push(`<div class="table-responsive"><table class="dip-table essay-table">${
          head ? `<thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join("")}</tr></thead>` : ""
        }<tbody>${body.filter(r => !isSep(r)).map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
        continue;
      }

      const li = line.match(/^(\s*)([-*]|\d+[.)])\s+(.*)$/);
      if (li) {
        flushPara();
        const indent = li[1].length;
        const tag = /\d/.test(li[2]) ? "ol" : "ul";
        closeListsTo(indent);
        const top = stack[stack.length - 1];
        if (!top || indent > top.indent) {
          const start = tag === "ol" ? parseInt(li[2], 10) : 1;
          out.push(`<${tag}${tag === "ol" && start > 1 ? ` start="${start}"` : ""}>`);
          stack.push({ tag, indent });
        } else if (top.tag !== tag) {
          out.push(`</li></${stack.pop().tag}><${tag}>`);
          stack.push({ tag, indent });
        } else {
          out.push(`</li>`);
        }
        out.push(`<li>${inline(li[3])}`);
        continue;
      }

      if (!line.trim()) {
        flushPara();
        continue;
      }

      // Continuation line inside a list item
      if (stack.length && /^\s+/.test(line)) {
        const t = line.trim();
        out.push(/^@@M\d+@@$/.test(t) ? `<div class="essay-math-block">${t}</div>` : `<br>${inline(t)}`);
        continue;
      }

      closeAllLists();
      const t = line.trim();
      if (/^@@M\d+@@$/.test(t) && math[Number(t.slice(3, -2))].startsWith("$$")) {
        flushPara();
        out.push(`<div class="essay-math-block">${t}</div>`);
      } else {
        para.push(t);
      }
    }
    flushPara(); closeAllLists();

    return out.join("").replace(/@@M(\d+)@@/g, (_, n) => this.escapeHTML(math[Number(n)] || ""));
  },

  getEssayPriorityMeta(p) {
    if (p === "Critical") return { cls: "badge-danger", ar: "🔥 Critical — متوقع جداً" };
    if (p === "High") return { cls: "badge-amber", ar: "⭐ High — متوقع" };
    return { cls: "badge-indigo", ar: "Medium — محتمل" };
  },

  getEssayCategoryMeta(c) {
    const map = {
      Steps: { ar: "خطوات (Steps)", icon: "fa-list-ol" },
      Compare: { ar: "مقارنة (Compare)", icon: "fa-scale-balanced" },
      Why: { ar: "علل (Why)", icon: "fa-circle-question" },
      Formula: { ar: "قانون (Formula)", icon: "fa-square-root-variable" }
    };
    return map[c] || { ar: c, icon: "fa-pen" };
  },

  getFilteredEssays() {
    const f = this.essayFilters;
    const reviewed = this.student?.essaysReviewed || [];
    const order = { Critical: 0, High: 1, Medium: 2 };
    const kw = (f.q || "").trim().toLowerCase();
    return (window.DIP_ESSAYS || [])
      .filter(e => f.ch === "all" || String(e.chapter) === String(f.ch))
      .filter(e => f.prio === "all" || e.priority === f.prio)
      .filter(e => f.cat === "all" || e.category === f.cat)
      .filter(e => !f.onlyUnreviewed || !reviewed.includes(e.id))
      .filter(e => !kw || `${e.question} ${e.whyPredicted} ${e.modelAnswer} ${e.pages}`.toLowerCase().includes(kw))
      .sort((a, b) => (a.chapter - b.chapter) || (order[a.priority] - order[b.priority]));
  },

  setEssayAsideCh(n) {
    this.essayAsideCh = Number(n);
    if (this.essayFilters.ch !== "all") this.essayFilters.ch = String(n);
    this.renderEssaysHub();
  },

  setEssayFilter(key, val) {
    this.essayFilters[key] = val;
    if (key === "ch" && val !== "all") this.essayAsideCh = Number(val);
    this.renderEssaysHub();
  },

  onEssaySearch(val) {
    this.essayFilters.q = val;
    this.renderEssaysList();
  },

  openEssaysForChapter(chId, prio = "all") {
    this.essayFilters = { ...this.essayFilters, ch: String(chId), prio, cat: "all", q: "" };
    this.essayAsideCh = Number(chId) || 4;
    this.switchTab("essays");
  },

  toggleEssayAnswer(id, fromBottom = false) {
    this.essayOpen[id] = !this.essayOpen[id];
    const card = document.getElementById(`essay-${id}`);
    if (!card) return;
    const open = !!this.essayOpen[id];
    card.classList.toggle("is-open", open);
    const body = card.querySelector(".essay-answer-body");
    const btn = card.querySelector(".essay-toggle-btn");
    if (btn) btn.innerHTML = open
      ? '<i class="fa-solid fa-eye-slash"></i> إخفاء الإجابة النموذجية'
      : '<i class="fa-solid fa-eye"></i> اعرض الإجابة النموذجية';
    if (open && body && !body.dataset.rendered) {
      const e = (window.DIP_ESSAYS || []).find(x => x.id === id);
      const content = body.querySelector(".essay-answer-content") || body;
      content.innerHTML = this.renderEssayMarkdown(e ? e.modelAnswer : "");
      body.dataset.rendered = "1";
      this.typesetMath(content);
    }
    // Closing from the bottom of a long answer: bring the question back into view
    if (!open && fromBottom) {
      const top = card.getBoundingClientRect().top;
      if (top < 0) window.scrollTo({ top: window.scrollY + top - 70, behavior: "smooth" });
    }
  },

  toggleEssayReviewed(id) {
    if (!this.student.essaysReviewed) this.student.essaysReviewed = [];
    const arr = this.student.essaysReviewed;
    const i = arr.indexOf(id);
    if (i === -1) { arr.push(id); this.student.xp += 20; } else { arr.splice(i, 1); }
    this.saveStudentProfile();
    this.renderEssaysHub();
  },

  askAgentAboutEssay(id) {
    const e = (window.DIP_ESSAYS || []).find(x => x.id === id);
    if (!e) return;
    this.switchTab("agent");
    if (window.DIPAgent) {
      window.DIPAgent.sendQuickPrompt(`اشرح لي السؤال المقالي ده من شابتر ${e.chapter} (${e.code}, صـ ${e.pages}) خطوة بخطوة بأسلوب د. الموجي، ونبهني على الفخاخ اللي في المذكرة: "${e.question}"`);
    }
  },

  renderEssayCardHTML(e) {
    const pm = this.getEssayPriorityMeta(e.priority);
    const cm = this.getEssayCategoryMeta(e.category);
    const reviewed = (this.student?.essaysReviewed || []).includes(e.id);
    const open = !!this.essayOpen[e.id];
    return `
      <div class="essay-card glass-card ${open ? "is-open" : ""} ${reviewed ? "essay-reviewed" : ""}" id="essay-${e.id}">
        <div class="essay-card-top">
          <span class="badge badge-muted">Ch.${e.chapter} • ${e.code}</span>
          <span class="badge ${pm.cls}">${pm.ar}</span>
          <span class="badge badge-indigo"><i class="fa-solid ${cm.icon}"></i> ${cm.ar}</span>
          <span class="badge badge-muted"><i class="fa-solid fa-file-lines"></i> صـ ${this.escapeHTML(e.pages)}</span>
          ${reviewed ? `<span class="badge badge-emerald"><i class="fa-solid fa-check"></i> راجعته</span>` : ""}
        </div>
        <div class="essay-question" dir="ltr">${this.renderEssayMarkdown(e.question)}</div>
        <div class="essay-why">
          <strong><i class="fa-solid fa-magnifying-glass-chart"></i> ليه متوقع؟</strong>
          <div dir="auto">${this.renderEssayMarkdown(e.whyPredicted)}</div>
        </div>
        <div class="btn-row essay-actions">
          <button class="btn-primary btn-sm essay-toggle-btn" onclick="DIPApp.toggleEssayAnswer('${e.id}')">
            ${open ? '<i class="fa-solid fa-eye-slash"></i> إخفاء الإجابة النموذجية' : '<i class="fa-solid fa-eye"></i> اعرض الإجابة النموذجية'}
          </button>
          <button class="btn-secondary btn-sm" onclick="DIPApp.askAgentAboutEssay('${e.id}')"><i class="fa-solid fa-robot"></i> اشرحهولي في الشات</button>
          <button class="btn-chip ${reviewed ? "active-emerald" : ""}" onclick="DIPApp.toggleEssayReviewed('${e.id}')">
            <i class="fa-solid ${reviewed ? "fa-circle-check" : "fa-circle"}"></i> ${reviewed ? "تمت المراجعة" : "علّم إني راجعته"}
          </button>
        </div>
        <div class="essay-answer-body" ${open ? 'data-rendered="1"' : ""}>
          <div class="essay-answer-content" dir="ltr">${open ? this.renderEssayMarkdown(e.modelAnswer) : ""}</div>
          <div class="essay-answer-footer">
            <button class="btn-secondary btn-sm" onclick="DIPApp.toggleEssayAnswer('${e.id}', true)"><i class="fa-solid fa-chevron-up"></i> إخفاء الإجابة</button>
            <button class="btn-chip ${reviewed ? "active-emerald" : ""}" onclick="DIPApp.toggleEssayReviewed('${e.id}')">
              <i class="fa-solid ${reviewed ? "fa-circle-check" : "fa-circle"}"></i> ${reviewed ? "تمت المراجعة" : "علّم إني راجعته"}
            </button>
          </div>
        </div>
      </div>
    `;
  },

  renderEssaysList() {
    const list = document.getElementById("essays-list-root");
    if (!list) return;
    const items = this.getFilteredEssays();
    const counter = document.getElementById("essays-count-label");
    if (counter) counter.textContent = `${items.length} سؤال`;
    list.innerHTML = items.length
      ? items.map(e => this.renderEssayCardHTML(e)).join("")
      : `<div class="glass-card text-muted" style="text-align:center">مفيش أسئلة مطابقة للفلاتر دي. جرّب تغيّر الفلتر أو كلمة البحث.</div>`;
    this.typesetMath(list);
  },

  renderEssaysAsideHTML() {
    const dna = window.DIP_PROFESSOR_DNA || {};
    const chs = window.DIP_ESSAY_CHAPTERS || [];
    const chId = this.essayFilters.ch !== "all" ? Number(this.essayFilters.ch) : this.essayAsideCh;
    const ch = chs.find(c => Number(c.id) === chId) || chs[0];
    const md = (s) => this.renderEssayMarkdown(s);
    return `
      <div class="glass-card essay-dna-card">
        <h3><i class="fa-solid fa-fingerprint"></i> بصمة د. محمد الموجي</h3>
        <p class="text-muted" dir="ltr" style="font-size:0.8rem">${this.escapeHTML(dna.professor || "")} — ${this.escapeHTML(dna.course || "")}</p>
        <p class="text-muted" style="font-size:0.8rem">الدليل: ${this.escapeHTML(dna.evidence || "")}</p>
        <div class="dna-coverage">
          ${(dna.coverage || []).map(c => `<div class="dna-cov-row"><span>${this.escapeHTML(c.labelAr)}</span><strong>${this.escapeHTML(c.share)}</strong></div>`).join("")}
        </div>
        <ul class="dna-traits">
          ${(dna.traits || []).map(t => `<li><strong>${this.escapeHTML(t.titleAr)}:</strong> ${md(t.detailAr)}</li>`).join("")}
        </ul>
        ${dna.noteAr ? `<p class="dna-note">${md(dna.noteAr)}</p>` : ""}
        ${dna.weightRule ? `<p class="dna-rule"><i class="fa-solid fa-scale-unbalanced"></i> ${this.escapeHTML(dna.weightRule)}</p>` : ""}
      </div>

      ${ch ? `
      <div class="glass-card essay-scope-card">
        <div class="btn-row" style="margin-bottom:10px">
          ${chs.map(c => `<button class="btn-chip ${Number(c.id) === Number(ch.id) ? "active" : ""}" onclick="DIPApp.setEssayAsideCh(${Number(c.id)})">Ch.${c.id}</button>`).join("")}
        </div>
        <h3 dir="ltr" style="text-align:left">Ch.${ch.id}: ${this.escapeHTML(ch.titleEn)} <small class="text-muted">(pp. ${this.escapeHTML(ch.pages)})</small></h3>

        <h4 class="scope-h scope-out"><i class="fa-solid fa-ban"></i> ملغي / مش في المذكرة (ما تذاكروش)</h4>
        <ul class="scope-out-list">
          ${(ch.outOfScope || []).map(o => `<li><strong dir="ltr">${this.escapeHTML(o.topic)}</strong> — ${md(o.noteAr)}</li>`).join("")}
        </ul>

        <h4 class="scope-h scope-trap"><i class="fa-solid fa-triangle-exclamation"></i> فخاخ وأخطاء المذكرة (${(ch.traps || []).length})</h4>
        <div class="trap-list">
          ${(ch.traps || []).map(t => `
            <div class="trap-item" dir="ltr">
              <span class="badge badge-muted">p. ${this.escapeHTML(t.page)}</span>
              <div><span class="trap-lbl trap-bad">Notes say:</span> ${md(t.notesSay)}</div>
              <div><span class="trap-lbl trap-ok">Correct:</span> ${md(t.correct)}</div>
              ${t.why ? `<div class="text-muted trap-why">${md(t.why)}</div>` : ""}
            </div>`).join("")}
        </div>

        <details class="scope-in">
          <summary><i class="fa-solid fa-circle-check"></i> المقرر الموجود في المذكرة</summary>
          <div dir="ltr">${md(ch.inScopeMd)}</div>
        </details>
      </div>` : ""}
    `;
  },

  renderEssaysHub() {
    const root = document.getElementById("essays-hub-root");
    if (!root) return;
    const all = window.DIP_ESSAYS || [];
    if (!all.length) {
      root.innerHTML = `<div class="glass-card">ملف الأسئلة المقالية (js/data-essays.js) مش متحمل.</div>`;
      return;
    }
    const f = this.essayFilters;
    const reviewed = (this.student?.essaysReviewed || []).length;
    const chip = (key, val, label) =>
      `<button class="btn-chip ${String(f[key]) === String(val) ? "active" : ""}" onclick="DIPApp.setEssayFilter('${key}','${val}')">${label}</button>`;
    const byCh = (n) => all.filter(e => e.chapter === n).length;
    const activeCount = (f.ch !== "all") + (f.prio !== "all") + (f.cat !== "all") + (!!f.onlyUnreviewed);
    const summary = [
      f.ch !== "all" ? `Ch.${f.ch}` : "",
      f.prio !== "all" ? f.prio : "",
      f.cat !== "all" ? this.getEssayCategoryMeta(f.cat).ar.split(" ")[0] : "",
      f.onlyUnreviewed ? "لسه ماراجعتوش" : ""
    ].filter(Boolean).join(" • ");

    root.innerHTML = `
      <div class="glass-card essays-hero">
        <span class="badge badge-danger"><i class="fa-solid fa-crosshairs"></i> مبني 100% على مذكرة د. الموجي + Quiz 1</span>
        <h2>المقالي المتوقع — Chapters 1 → 6 <span class="essays-hero-count">(${all.length} سؤال)</span></h2>
        <p class="text-muted essays-hero-sub">كل سؤال معاه رقم الصفحة في المذكرة، وليه متوقع، وإجابة نموذجية بالقوانين. راجعت ${reviewed} من ${all.length}.</p>
        <div class="mini-progress-track" style="margin-top:8px"><div class="mini-progress-fill" style="width:${Math.round(reviewed / all.length * 100)}%; background:var(--accent-emerald)"></div></div>
      </div>

      <!-- Compact toolbar: search + filters toggle + professor DNA sheet (sticky on mobile) -->
      <div class="essays-toolbar">
        <div class="essays-search">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="search" class="form-input" placeholder="دوّر: Wiener، Canny، ringing..." value="${this.escapeHTML(f.q)}" oninput="DIPApp.onEssaySearch(this.value)" enterkeyhint="search">
        </div>
        <button class="btn-chip essays-tool-btn ${this.essayFiltersOpen ? "active" : ""} ${activeCount ? "has-active" : ""}" onclick="DIPApp.toggleEssayFiltersPanel()" aria-expanded="${!!this.essayFiltersOpen}">
          <i class="fa-solid fa-sliders"></i> فلترة${activeCount ? ` <span class="tool-count">${activeCount}</span>` : ""}
        </button>
        <button class="btn-chip essays-tool-btn essays-dna-btn" onclick="DIPApp.openEssaySheet()">
          <i class="fa-solid fa-fingerprint"></i> بصمة الدكتور والفخاخ
        </button>
      </div>
      <div class="essays-active-line">
        <span class="badge badge-muted" id="essays-count-label"></span>
        ${summary ? `<span class="text-muted">${summary}</span> <button class="link-btn" onclick="DIPApp.resetEssayFilters()">مسح الفلاتر</button>` : ""}
      </div>

      <div class="essays-layout">
        <div class="essays-main">
          <div class="glass-card essays-filters ${this.essayFiltersOpen ? "is-open" : ""}" id="essays-filters-panel">
            <div class="essay-filter-row"><span>الشابتر:</span>
              <div class="chip-scroller">${chip("ch", "all", `الكل (${all.length})`)}${chip("ch", "1", `Ch.1 (${byCh(1)})`)}${chip("ch", "2", `Ch.2 (${byCh(2)})`)}${chip("ch", "3", `Ch.3 Sharpening (${byCh(3)})`)}${chip("ch", "4", `Ch.4 Frequency (${byCh(4)})`)}${chip("ch", "5", `Ch.5 Restoration (${byCh(5)})`)}${chip("ch", "6", `Ch.6 Segmentation (${byCh(6)})`)}</div>
            </div>
            <div class="essay-filter-row"><span>الأولوية:</span>
              <div class="chip-scroller">${chip("prio", "all", "الكل")}${chip("prio", "Critical", "🔥 Critical")}${chip("prio", "High", "⭐ High")}${chip("prio", "Medium", "Medium")}</div>
            </div>
            <div class="essay-filter-row"><span>النوع:</span>
              <div class="chip-scroller">${chip("cat", "all", "الكل")}${chip("cat", "Steps", "خطوات")}${chip("cat", "Compare", "مقارنة")}${chip("cat", "Why", "علل")}${chip("cat", "Formula", "قوانين")}</div>
            </div>
            <div class="essay-filter-row">
              <button class="btn-chip ${f.onlyUnreviewed ? "active-amber" : ""}" onclick="DIPApp.setEssayFilter('onlyUnreviewed', ${!f.onlyUnreviewed})">اللي لسه ماراجعتوش بس</button>
            </div>
          </div>
          <div id="essays-list-root" class="essays-list"></div>
        </div>
        <div class="sheet-backdrop" onclick="DIPApp.closeEssaySheet()"></div>
        <aside class="essays-aside" id="essays-aside" aria-label="بصمة الدكتور والفخاخ">
          <div class="sheet-handle-row">
            <span class="sheet-handle"></span>
            <button class="btn-secondary btn-sm sheet-close-btn" onclick="DIPApp.closeEssaySheet()"><i class="fa-solid fa-xmark"></i> قفل</button>
          </div>
          ${this.renderEssaysAsideHTML()}
        </aside>
      </div>
    `;
    this.renderEssaysList();
    this.typesetMath(root.querySelector(".essays-aside"));
    if (this.essaySheetOpen) this.openEssaySheet();
  },

  toggleEssayFiltersPanel() {
    this.essayFiltersOpen = !this.essayFiltersOpen;
    const panel = document.getElementById("essays-filters-panel");
    if (panel) panel.classList.toggle("is-open", this.essayFiltersOpen);
    document.querySelectorAll(".essays-toolbar .essays-tool-btn:not(.essays-dna-btn)").forEach(b => {
      b.classList.toggle("active", this.essayFiltersOpen);
      b.setAttribute("aria-expanded", String(this.essayFiltersOpen));
    });
  },

  resetEssayFilters() {
    this.essayFilters = { ch: "all", prio: "all", cat: "all", q: "", onlyUnreviewed: false };
    this.renderEssaysHub();
  },

  openEssaySheet() {
    this.essaySheetOpen = true;
    document.body.classList.add("essay-sheet-open");
  },

  closeEssaySheet() {
    this.essaySheetOpen = false;
    document.body.classList.remove("essay-sheet-open");
  },

  // --- 3c. OLD-PROFESSOR ARCHIVE SWITCH ---
  setOldArchive(on) {
    this.includeOldArchive = !!on;
    try { localStorage.setItem("dip_include_old_archive", on ? "1" : "0"); } catch (e) {}
    this.renderExamCenter();
  },

  isPastExam(q) {
    return q && (q.source === "past_exam" || q.chapter === "post_midterm");
  },

  isRealQuiz(q) {
    return !!q && q.source === "real_quiz";
  },

  // Source badge for every MCQ: real (Quiz 1) / predicted / old-professor archive
  oldArchiveBadgeHTML(q) {
    if (!q) return "";
    if (this.isRealQuiz(q)) {
      return `<span class="badge badge-real" dir="rtl" title="${this.escapeHTML(q.examRef || "Quiz 1")}">✅ سؤال حقيقي من د. الموجي — <bdi>Quiz 1</bdi></span>`;
    }
    if (this.isPastExam(q)) {
      return `<span class="badge badge-danger" dir="rtl" title="${this.escapeHTML(q.examRef || "Past exam")}">⚠️ أرشيف دكتور السنة الماضية — مش أسلوب د. الموجي</span>`;
    }
    return `<span class="badge badge-predicted" dir="rtl" title="سؤال اتعمل على المذكرة بنفس أسلوب الدكتور، بس مش من امتحاناته">🔮 سؤال متوقع — مش من الدكتور</span>`;
  },

  getRealQuizQuestions() {
    return (window.DIP_QUESTIONS || []).filter(q => this.isRealQuiz(q));
  },

  startRealQuiz1(mode) {
    const qs = this.getRealQuizQuestions();
    if (!qs.length) return;
    if (this.currentTab !== "exams") this.switchTab("exams");
    const m = mode || document.getElementById("quiz-mode-select")?.value || "practice";
    this.startQuizSession(qs.slice(), `✅ Quiz 1 الحقيقي — د. محمد الموجي — ${qs.length} سؤال`, m);
  },

  // --- 4. SMART EXAM CENTER & CUSTOM QUIZ GENERATOR ---
  filterQuestionsForCustomQuiz(chapterFilter, categoryFilter, count, topicKeyword = "") {
    let pool = [...(window.DIP_QUESTIONS || [])];

    if (chapterFilter === "post_midterm") {
      pool = pool.filter(q => q.chapter === "post_midterm");
    } else if (chapterFilter && chapterFilter !== "all") {
      pool = pool.filter(q => String(q.chapter) === String(chapterFilter));
    } else {
      // Default Midterm Mix ("all"): strictly exclude post-midterm questions!
      pool = pool.filter(q => q.chapter !== "post_midterm");
    }

    // Old professor's archive is hidden unless the student turned it on or explicitly asked for it
    const explicitOld = categoryFilter === "past_exam" || chapterFilter === "post_midterm";
    if (!this.includeOldArchive && !explicitOld) {
      pool = pool.filter(q => !this.isPastExam(q));
    }

    if (categoryFilter === "real_quiz") {
      // The 15 real questions, in their original order (no shuffle)
      return pool.filter(q => this.isRealQuiz(q)).slice(0, Math.max(count || 15, 15));
    } else if (categoryFilter === "past_exam") {
      pool = pool.filter(q => q.source === "past_exam");
    } else if (categoryFilter && categoryFilter !== "all") {
      pool = pool.filter(q => q.category === categoryFilter);
    }

    if (topicKeyword && topicKeyword.trim()) {
      const kw = topicKeyword.toLowerCase();
      const topicMatches = pool.filter(q =>
        `${q.qEn} ${q.qAr} ${q.topic} ${q.expAr} ${q.expEn}`.toLowerCase().includes(kw)
      );
      if (topicMatches.length >= 3) {
        pool = topicMatches;
      }
    }

    // Shuffle pool
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  },

  startPastExamsOnlyQuiz() {
    const ch = document.getElementById("quiz-ch-select")?.value || "all";
    const cnt = parseInt(document.getElementById("quiz-cnt-select")?.value || "20", 10);
    const mode = document.getElementById("quiz-mode-select")?.value || "practice";
    const qs = this.filterQuestionsForCustomQuiz(ch, "past_exam", cnt);
    const chLabel = ch === "all" ? "أول 3 شباتر" : ch === "post_midterm" ? "بعد الميدتيرم" : `Chapter ${ch}`;
    this.startQuizSession(qs, `⚠️ أرشيف دكتور السنة الماضية — ${chLabel} (${qs.length} سؤال)`, mode);
  },

  startChapterExam(chId) {
    if (Number(chId) >= 4) { this.openEssaysForChapter(chId); return; }
    this.switchTab("exams");
    const qs = this.filterQuestionsForCustomQuiz(String(chId), "all", 10);
    this.startQuizSession(qs, `امتحان شامل على Chapter ${chId} (10 أسئلة)`, "practice");
  },

  launchCustomQuizFromPrompt() {
    const input = document.getElementById("custom-quiz-nl-input");
    const raw = (input?.value || "").trim();
    if (!raw) {
      this.launchCustomQuizFromDropdowns();
      return;
    }

    const intent = window.DIPAgent ? window.DIPAgent.detectQuizIntent(raw + " اسئلة", { force: true }) : null;
    const ch = intent?.chapter || document.getElementById("quiz-ch-select")?.value || "all";
    const cat = intent?.category || document.getElementById("quiz-cat-select")?.value || "all";
    const cnt = intent?.count || parseInt(document.getElementById("quiz-cnt-select")?.value || "10", 10);
    const mode = document.getElementById("quiz-mode-select")?.value || "practice";
    const kw = intent?.topicKeyword || "";
    if (cat === "real_quiz") { this.startRealQuiz1(mode); return; }
    if (["4", "5", "6"].includes(String(ch))) { this.openEssaysForChapter(ch); return; }

    const qs = this.filterQuestionsForCustomQuiz(ch, cat, cnt, kw);
    const title = `امتحان مخصص: "${raw}" (${qs.length} سؤال)`;
    this.startQuizSession(qs, title, mode);
  },

  launchCustomQuizFromDropdowns() {
    const ch = document.getElementById("quiz-ch-select")?.value || "all";
    const cat = document.getElementById("quiz-cat-select")?.value || "all";
    const cnt = parseInt(document.getElementById("quiz-cnt-select")?.value || "10", 10);
    const mode = document.getElementById("quiz-mode-select")?.value || "practice";
    if (cat === "real_quiz") { this.startRealQuiz1(mode); return; }
    if (["4", "5", "6"].includes(String(ch))) { this.openEssaysForChapter(ch); return; }

    const qs = this.filterQuestionsForCustomQuiz(ch, cat, cnt);
    const chText = ch === "all"
      ? "الشباتر الثلاثة"
      : ch === "post_midterm"
        ? "أرشيف الدكتور القديم (بعد الميدتيرم)"
        : `Chapter ${ch}`;
    const catText = cat === "past_exam"
      ? "⚠️ أرشيف دكتور السنة الماضية"
      : cat === "theory"
        ? "نظري فقط"
        : cat === "math"
          ? "مسائل وقوانين"
          : cat === "tf"
            ? "صح وغلط"
            : "شامل";
    this.startQuizSession(qs, `اختبار ${chText} (${catText} - ${qs.length} سؤال)`, mode);
  },

  launchCustomQuizFromAgent(quizConfig) {
    if (quizConfig && quizConfig.category === "real_quiz") { this.startRealQuiz1("practice"); return; }
    if (["4", "5", "6"].includes(String(quizConfig.chapter))) { this.openEssaysForChapter(quizConfig.chapter); return; }
    this.switchTab("exams");
    const qs = this.filterQuestionsForCustomQuiz(
      quizConfig.chapter,
      quizConfig.category,
      quizConfig.count,
      quizConfig.topicKeyword
    );
    this.startQuizSession(qs, `اختبار مخصص من الـ Agent (${qs.length} سؤال)`, "practice");
  },

  startMistakesReviewQuiz() {
    const mistakeIds = this.student?.mistakesBank || [];
    const pool = (window.DIP_QUESTIONS || []).filter(q => mistakeIds.includes(q.id));
    if (pool.length === 0) {
      alert("لا توجد لديك أخطاء مسجلة حالياً! ابدأ اختباراً جديداً.");
      return;
    }
    this.switchTab("exams");
    this.startQuizSession(pool, `مراجعة أخطائي السابقة (${pool.length} سؤال)`, "practice");
  },

  startBookmarkedQuiz() {
    const bmIds = this.student?.bookmarks || [];
    const pool = (window.DIP_QUESTIONS || []).filter(q => bmIds.includes(q.id));
    if (pool.length === 0) {
      alert("لم تقم بحفظ أي أسئلة في المفضلة بعد!");
      return;
    }
    this.switchTab("exams");
    this.startQuizSession(pool, `مراجعة الأسئلة المحفوظة (${pool.length} سؤال)`, "practice");
  },

  startQuizSession(questions, title, mode = "practice") {
    if (!questions || questions.length === 0) {
      const stage = document.getElementById("active-quiz-stage");
      if (stage) stage.innerHTML = `<div class="glass-card text-muted">مفيش أسئلة مطابقة للاختيار ده في بنك أسئلة د. الموجي. ${this.includeOldArchive ? "" : "لو عايز تتمرن على أرشيف دكتور السنة الماضية فعّله من الزرار فوق."}</div>`;
      return;
    }
    if (this.quizTimerInterval) clearInterval(this.quizTimerInterval);

    this.activeQuiz = {
      title,
      mode, // 'practice' (instant explanation) or 'timed' (midterm simulation)
      questions,
      currentIndex: 0,
      userAnswers: new Array(questions.length).fill(null),
      perQuestionAr: {},
      globalAr: this.langMode === "ar",
      startTime: Date.now(),
      finished: false
    };

    this.renderActiveQuiz();
    if (mode === "timed") {
      this.quizTimerInterval = setInterval(() => {
        const el = document.getElementById("quiz-elapsed-timer");
        if (el && this.activeQuiz && !this.activeQuiz.finished) {
          const sec = Math.floor((Date.now() - this.activeQuiz.startTime) / 1000);
          const mm = String(Math.floor(sec / 60)).padStart(2, "0");
          const ss = String(sec % 60).padStart(2, "0");
          el.textContent = `${mm}:${ss}`;
        }
      }, 1000);
    }
  },

  toggleQuizGlobalTranslation() {
    if (!this.activeQuiz) return;
    this.activeQuiz.globalAr = !this.activeQuiz.globalAr;
    this.renderActiveQuiz();
  },

  toggleSingleQuestionTranslation(idx) {
    if (!this.activeQuiz) return;
    this.activeQuiz.perQuestionAr[idx] = !this.activeQuiz.perQuestionAr[idx];
    this.renderActiveQuiz();
  },

  toggleQuestionBookmark(qId) {
    const idx = this.student.bookmarks.indexOf(qId);
    if (idx === -1) this.student.bookmarks.push(qId);
    else this.student.bookmarks.splice(idx, 1);
    this.saveStudentProfile();
    if (this.activeQuiz) this.renderActiveQuiz();
  },

  selectQuizOption(qIdx, optIdx) {
    if (!this.activeQuiz || this.activeQuiz.finished) return;
    // In practice mode, lock once answered so student reads explanation; in timed mode allow changing before final submit
    if (this.activeQuiz.mode === "practice" && this.activeQuiz.userAnswers[qIdx] !== null) return;

    this.activeQuiz.userAnswers[qIdx] = optIdx;
    const q = this.activeQuiz.questions[qIdx];
    const isCorrect = optIdx === q.answer;

    // Record in student profile memory
    const prev = this.student.answeredQuestions[q.id] || { attempts: 0 };
    this.student.answeredQuestions[q.id] = {
      correct: isCorrect,
      attempts: prev.attempts + 1,
      lastChosen: optIdx,
      ts: Date.now()
    };

    if (!isCorrect) {
      if (!this.student.mistakesBank.includes(q.id)) {
        this.student.mistakesBank.push(q.id);
      }
    } else {
      this.student.xp += 15;
      // Remove from mistakes bank if solved correctly now!
      const mIdx = this.student.mistakesBank.indexOf(q.id);
      if (mIdx !== -1) this.student.mistakesBank.splice(mIdx, 1);
    }

    this.saveStudentProfile();
    this.renderActiveQuiz();
  },

  goToQuizQuestion(idx) {
    if (!this.activeQuiz) return;
    this.activeQuiz.currentIndex = Math.max(0, Math.min(this.activeQuiz.questions.length - 1, idx));
    this.renderActiveQuiz();
  },

  finishActiveQuiz() {
    if (!this.activeQuiz) return;
    if (this.quizTimerInterval) clearInterval(this.quizTimerInterval);
    this.activeQuiz.finished = true;

    const qs = this.activeQuiz.questions;
    let correctCount = 0;
    const details = [];

    qs.forEach((q, idx) => {
      const chosen = this.activeQuiz.userAnswers[idx];
      const isCorrect = chosen === q.answer;
      if (isCorrect) correctCount++;
      details.push({ qId: q.id, chosen, correct: q.answer, isCorrect });
    });

    const accuracy = Math.round((correctCount / qs.length) * 100);
    const timeSec = Math.max(1, Math.round((Date.now() - this.activeQuiz.startTime) / 1000));
    const score = correctCount * 100;

    this.recordExamCompletion({
      title: this.activeQuiz.title,
      chapter: "Mix",
      total: qs.length,
      correct: correctCount,
      accuracy,
      score,
      timeSec,
      details
    });

    this.renderQuizFinalReport(correctCount, qs.length, accuracy, timeSec);
  },

  recordExamCompletion(examRecord) {
    this.student.examHistory.unshift({
      id: "exam_" + Date.now(),
      timestamp: Date.now(),
      ...examRecord
    });
    this.student.xp += examRecord.correct * 20;
    this.saveStudentProfile();
  },

  recordAgentInteraction(msg) {
    if (msg.role === "user") {
      this.student.agentQuestionsCount = (this.student.agentQuestionsCount || 0) + 1;
      this.student.xp += 10;
      this.saveStudentProfile();
    }
  },

  renderExamCenter() {
    const root = document.getElementById("exams-center-root");
    if (!root) return;

    const allQuestions = window.DIP_QUESTIONS || [];
    const realCount = allQuestions.filter(q => this.isRealQuiz(q)).length;
    const newProfCount = allQuestions.filter(q => !this.isPastExam(q) && !this.isRealQuiz(q)).length;
    const oldArchiveCount = allQuestions.filter(q => this.isPastExam(q)).length;
    const pastMidtermCount = allQuestions.filter(q => q.chapter !== "post_midterm" && q.source === "past_exam").length;
    const postMidtermCount = allQuestions.filter(q => q.chapter === "post_midterm").length;
    const essaysCount = (window.DIP_ESSAYS || []).length;
    const archiveOn = !!this.includeOldArchive;
    const mistakesCount = this.student?.mistakesBank?.length || 0;
    const bookmarksCount = this.student?.bookmarks?.length || 0;

    root.innerHTML = `
      <!-- Natural Language Custom Quiz Builder -->
      <div class="exam-builder-card glass-card">
        <div class="builder-header">
          <div>
            <span class="badge badge-indigo"><i class="fa-solid fa-wand-magic-sparkles"></i> AI Custom Exam Generator</span>
            <h2>بنك الاختبارات ومولد الامتحانات</h2>
            <p class="text-muted">الأسئلة بالإنجليزي مع ترجمة فورية للعربي وشرح تفصيلي. شباتر 4، 5، 6 ليها ${essaysCount} سؤال مقالي متوقع في تاب <a href="#" onclick="DIPApp.switchTab('essays');return false;">المقالي المتوقع</a>.</p>
          </div>
        </div>

        <!-- Real vs predicted: what really comes from the professor -->
        <div class="real-vs-predicted">
          <div class="rvp-item rvp-real">
            <div class="rvp-num">${realCount}</div>
            <div class="rvp-body">
              <strong>✅ أسئلة حقيقية من د. الموجي</strong>
              <p>دول <b>الأسئلة الوحيدة</b> اللي جاية من الدكتور نفسه: Quiz 1 — Model 1 (محلول). ثلثهم تقريباً من Ch3 (Sharpening) والباقي من Ch4 لحد الـ Lowpass filters.</p>
              <button class="btn-primary rvp-btn" onclick="DIPApp.startRealQuiz1()"><i class="fa-solid fa-circle-check"></i> حل الـ ${realCount} سؤال الحقيقيين</button>
            </div>
          </div>
          <div class="rvp-item rvp-pred">
            <div class="rvp-num">${newProfCount}</div>
            <div class="rvp-body">
              <strong>🔮 أسئلة متوقعة (من المنصة، مش من الدكتور)</strong>
              <p>اتعملت من مذكرة د. الموجي وعلى نفس أسلوب الـ Quiz، عشان تتدرب على اللي <b>ممكن</b> ييجي. مفيش ضمان إنها تيجي بنصها. ونفس الكلام على الـ ${essaysCount} سؤال مقالي في تاب <a href="#" onclick="DIPApp.switchTab('essays');return false;">المقالي المتوقع</a>.</p>
            </div>
          </div>
        </div>

        <!-- Old vs New professor source switch -->
        <div class="archive-switch ${archiveOn ? "archive-on" : ""}">
          <div>
            <strong><i class="fa-solid fa-user-tie"></i> مصدر الأسئلة:</strong>
            ${archiveOn
              ? `<span class="badge badge-danger">⚠️ أرشيف دكتور السنة الماضية مفعّل (${oldArchiveCount} سؤال) — أسلوب مختلف، للتمرين على مستوى الصعوبة بس</span>`
              : `<span class="badge badge-emerald"><i class="fa-solid fa-check"></i> أسئلة د. الموجي فقط (الافتراضي)</span>`}
          </div>
          <button class="btn-chip ${archiveOn ? "active-amber" : ""}" onclick="DIPApp.setOldArchive(${!archiveOn})">
            <i class="fa-solid fa-box-archive"></i> ${archiveOn ? "اقفل أرشيف دكتور السنة الماضية" : `اعرض أرشيف دكتور السنة الماضية (${oldArchiveCount})`}
          </button>
        </div>

        <!-- Natural Language Prompt Bar -->
        <div class="nl-quiz-bar">
          <i class="fa-solid fa-bolt-lightning nl-icon"></i>
          <input type="text" id="custom-quiz-nl-input" class="form-input" placeholder="اكتب طلبك هنا مثلاً: اعملي 10 أسئلة من شابتر 2 على النظري فقط ... أو امتحانات سابقة" onkeydown="if(event.key==='Enter') DIPApp.launchCustomQuizFromPrompt()">
          <button class="btn-primary" onclick="DIPApp.launchCustomQuizFromPrompt()">
            <i class="fa-solid fa-rocket"></i> صمم الامتحان الآن
          </button>
        </div>

        <div class="quick-prompt-chips">
          <span>طلبات سريعة بضغطة واحدة:</span>
          <button class="btn-chip chip-real" onclick="DIPApp.startRealQuiz1()">✅ Quiz 1 الحقيقي (${realCount} سؤال)</button>
          <button class="btn-chip active" onclick="DIPApp.openEssaysForChapter('all','Critical')">🔥 المقالي الـ Critical (Ch4–6)</button>
          ${archiveOn ? `<button class="btn-chip active-amber" onclick="DIPApp.startPastExamsOnlyQuiz()">⚠️ أرشيف الدكتور القديم فقط (${pastMidtermCount})</button>` : ""}
          <button class="btn-chip" onclick="document.getElementById('custom-quiz-nl-input').value='10 أسئلة من شابتر 1 نظري فقط';DIPApp.launchCustomQuizFromPrompt()">📘 10 أسئلة شابتر 1 (نظري)</button>
          <button class="btn-chip" onclick="document.getElementById('custom-quiz-nl-input').value='10 أسئلة من شابتر 2 مسائل وقوانين';DIPApp.launchCustomQuizFromPrompt()">📐 10 أسئلة شابتر 2 (مسائل)</button>
          <button class="btn-chip" onclick="document.getElementById('custom-quiz-nl-input').value='10 أسئلة من شابتر 2 نظري فقط';DIPApp.launchCustomQuizFromPrompt()">📗 10 أسئلة شابتر 2 (نظري)</button>
          <button class="btn-chip" onclick="document.getElementById('custom-quiz-nl-input').value='15 سؤال من شابتر 3 شامل';DIPApp.launchCustomQuizFromPrompt()">📙 15 سؤال شابتر 3 (شامل)</button>
          <button class="btn-chip" onclick="document.getElementById('custom-quiz-nl-input').value='10 أسئلة من شابتر 3 مسائل وقوانين';DIPApp.launchCustomQuizFromPrompt()">🧮 10 أسئلة شابتر 3 (مسائل)</button>
          <button class="btn-chip" onclick="document.getElementById('custom-quiz-nl-input').value='25 سؤال امتحان ميدتيرم شامل على الثلاث شباتر';DIPApp.launchCustomQuizFromPrompt()">🔥 ميدتيرم تجريبي شامل (25 سؤال)</button>
        </div>

        <hr class="subtle-divider">

        <!-- Manual Dropdown Controls (collapsible on mobile) -->
        <details class="exam-settings-details" ${window.matchMedia && window.matchMedia("(max-width: 768px)").matches ? "" : "open"}>
        <summary><i class="fa-solid fa-sliders"></i> إعدادات الاختبار (الشابتر، النوع، العدد، النظام)</summary>
        <div class="exam-filters-grid">
          <div>
            <label>حدد الشابتر (Chapter):</label>
            <select id="quiz-ch-select" class="form-select">
              <option value="all">كل شباتر الـ MCQ (Chapters 1, 2, & 3)</option>
              <option value="1">Chapter 1: Introduction (Pages 6–21)</option>
              <option value="2">Chapter 2: Digital Image Fundamentals (Pages 22–44)</option>
              <option value="3">Chapter 3: Intensity Transformations & Spatial Filtering (Pages 45–92)</option>
              <option value="4">Chapter 4: Frequency Domain (Pages 93–141) — مقالي ✍️</option>
              <option value="5">Chapter 5: Image Restoration (Pages 142–179) — مقالي ✍️</option>
              <option value="6">Chapter 6: Image Segmentation (Pages 180–201) — مقالي ✍️</option>
              ${archiveOn ? `<option value="post_midterm">⚠️ أرشيف الدكتور القديم — بعد الميدتيرم (${postMidtermCount})</option>` : ""}
            </select>
          </div>
          <div>
            <label>نوع الأسئلة (Question Category):</label>
            <select id="quiz-cat-select" class="form-select">
              <option value="all">شامل (نظري + مسائل وقوانين + صح وغلط)</option>
              <option value="real_quiz">✅ أسئلة د. الموجي الحقيقية فقط (Quiz 1 — ${realCount} سؤال)</option>
              ${archiveOn ? `<option value="past_exam">⚠️ أرشيف دكتور السنة الماضية فقط (Old Professor Only)</option>` : ""}
              <option value="theory">نظري ومفاهيم فقط (Theory Only)</option>
              <option value="math">مسائل وقوانين وحسابات فقط (Math & Numerical Only)</option>
              <option value="tf">أسئلة صح وغلط فقط (True / False Only)</option>
            </select>
          </div>
          <div>
            <label>عدد الأسئلة:</label>
            <select id="quiz-cnt-select" class="form-select">
              <option value="5">5 أسئلة (مراجعة سريعة)</option>
              <option value="10" selected>10 أسئلة (الاختبار القياسي)</option>
              <option value="15">15 سؤال</option>
              <option value="20">20 سؤال</option>
              <option value="30">30 سؤال (ميدتيرم كامل)</option>
              <option value="50">50 سؤال (بنك مكثف)</option>
            </select>
          </div>
          <div>
            <label>نظام الاختبار:</label>
            <select id="quiz-mode-select" class="form-select">
              <option value="practice">وضع المذاكرة (تصحيح وشرح فوري بعد كل سؤال)</option>
              <option value="timed">وضع امتحان الميدتيرم (مؤقت زمني وتصحيح في النهاية)</option>
            </select>
          </div>
        </div>

        </details>

        <div class="btn-row" style="margin-top: 14px; justify-content: space-between; flex-wrap: wrap;">
          <div class="btn-row">
            <button class="btn-secondary" onclick="DIPApp.startMistakesReviewQuiz()">
              <i class="fa-solid fa-rotate"></i> امتحني في أخطائي السابقة (${mistakesCount})
            </button>
            <button class="btn-secondary" onclick="DIPApp.startBookmarkedQuiz()">
              <i class="fa-solid fa-bookmark"></i> الأسئلة المحفوظة (${bookmarksCount})
            </button>
          </div>
          <button class="btn-primary" onclick="DIPApp.launchCustomQuizFromDropdowns()">
            <i class="fa-solid fa-play"></i> ابدأ الاختبار المختار
          </button>
        </div>
      </div>

      <!-- Active Quiz Container -->
      <div id="active-quiz-stage" style="margin-top: 20px;"></div>
    `;
  },

  renderActiveQuiz() {
    const stage = document.getElementById("active-quiz-stage");
    if (!stage || !this.activeQuiz) return;

    const qz = this.activeQuiz;
    const idx = qz.currentIndex;
    const q = qz.questions[idx];
    const chosen = qz.userAnswers[idx];
    const hasAnswered = chosen !== null;
    const showFeedback = (qz.mode === "practice" && hasAnswered) || qz.finished;
    const showAr = qz.globalAr || qz.perQuestionAr[idx] || this.langMode === "ar";
    const isBookmarked = this.student.bookmarks.includes(q.id);
    const answeredCount = qz.userAnswers.filter(a => a !== null).length;

    stage.innerHTML = `
      <div class="quiz-active-card glass-card">
        <div class="quiz-top-header">
          <div>
            <span class="badge badge-indigo" dir="rtl">${qz.title}</span>
            <span class="badge badge-amber">Question ${idx + 1} of ${qz.questions.length}</span>
            <span class="badge badge-muted">${q.chapter === "post_midterm" ? "Post-Midterm" : `Ch.${q.chapter}`} • Sec ${q.section} • Page ${q.page}</span>
            ${this.oldArchiveBadgeHTML(q)}
          </div>
          <div class="quiz-top-actions">
            ${qz.mode === "timed" ? `<span class="timer-pill"><i class="fa-regular fa-clock"></i> <strong id="quiz-elapsed-timer">00:00</strong></span>` : ""}
            <button class="btn-chip ${qz.globalAr ? 'active' : ''}" onclick="DIPApp.toggleQuizGlobalTranslation()">
              <i class="fa-solid fa-earth-americas"></i> ${qz.globalAr ? "إلغاء ترجمة كل الأسئلة" : "ترجمة كل الأسئلة للعربي تلقائياً"}
            </button>
            <button class="btn-chip ${showAr ? 'active' : ''}" onclick="DIPApp.toggleSingleQuestionTranslation(${idx})">
              <i class="fa-solid fa-language"></i> ${showAr ? "إخفاء ترجمة هذا السؤال" : "ترجم هذا السؤال للعربي"}
            </button>
            <button class="btn-chip ${isBookmarked ? 'active-amber' : ''}" onclick="DIPApp.toggleQuestionBookmark('${q.id}')">
              <i class="fa-${isBookmarked ? 'solid' : 'regular'} fa-bookmark"></i> ${isBookmarked ? "محفوظ ⭐" : "حفظ السؤال"}
            </button>
          </div>
        </div>

        <!-- Question Number Pills -->
        <div class="quiz-dots-strip">
          ${qz.questions.map((item, i) => {
            const ans = qz.userAnswers[i];
            let cls = "q-dot";
            if (i === idx) cls += " current-dot";
            if (ans !== null) {
              if (qz.mode === "practice" || qz.finished) {
                cls += ans === item.answer ? " dot-correct" : " dot-wrong";
              } else {
                cls += " dot-answered";
              }
            }
            return `<button class="${cls}" onclick="DIPApp.goToQuizQuestion(${i})">${i + 1}</button>`;
          }).join("")}
        </div>

        <!-- Question Body -->
        <div class="quiz-question-body">
          <div class="q-category-tag">
            <span><i class="fa-solid fa-tag"></i> ${q.topic}</span>
            <span>${q.category === "theory" ? "📘 سؤال نظري (Theory)" : q.category === "math" ? "📐 مسألة وقوانين (Math/Numerical)" : "⚖️ صح وغلط (True/False)"}</span>
          </div>

          <h3 class="quiz-q-en" dir="ltr">${q.qEn}</h3>
          ${showAr ? `<div class="quiz-q-ar" dir="rtl"><i class="fa-solid fa-language"></i> ${q.qAr}</div>` : ""}

          <div class="quiz-options-list">
            ${q.optionsEn.map((optEn, optIdx) => {
              let btnCls = "quiz-opt-card";
              if (chosen === optIdx) btnCls += " opt-selected";
              if (showFeedback) {
                if (optIdx === q.answer) btnCls += " opt-correct";
                else if (chosen === optIdx && chosen !== q.answer) btnCls += " opt-wrong";
              }
              return `
                <button class="${btnCls}" onclick="DIPApp.selectQuizOption(${idx}, ${optIdx})">
                  <span class="opt-circle">${String.fromCharCode(65 + optIdx)}</span>
                  <div class="opt-content-col">
                    <div class="opt-en-line" dir="ltr">${optEn}</div>
                    ${showAr && q.optionsAr && q.optionsAr[optIdx] !== optEn ? `<div class="opt-ar-line" dir="rtl">${q.optionsAr[optIdx]}</div>` : ""}
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <!-- Detailed Explanation Box (Shown in Practice Mode after answering) -->
        ${showFeedback ? `
          <div class="quiz-explanation-box ${chosen === q.answer ? 'exp-correct' : 'exp-wrong'}">
            <div class="exp-header">
              <strong>
                ${chosen === q.answer
                  ? "✅ إجابة صحيحة وممتازة! (+15 XP)"
                  : `❌ إجابة خاطئة — الإجابة الصحيحة هي (${String.fromCharCode(65 + q.answer)}): ${q.optionsEn[q.answer]}`}
              </strong>
              <div class="btn-row">
                ${q.chapter !== "post_midterm" && q.page >= 6 && q.page <= 92 ? `
                  <button class="btn-chip btn-xs" onclick="DIPApp.openPageModal(${q.page})">
                    <i class="fa-solid fa-file-pdf"></i> افتح صفحة ${q.page} من الكتاب
                  </button>
                ` : ""}
                <button class="btn-chip btn-xs" onclick="DIPApp.askAgentAboutQuestion('${q.id}')">
                  <i class="fa-solid fa-robot"></i> اسأل الـ Agent لشرح أعمق
                </button>
              </div>
            </div>
            <div class="exp-ar-body">
              <strong>📖 الشرح التفصيلي بالعربي (زي الكتاب):</strong>
              <p>${this.formatStudyParagraph(q.expAr)}</p>
            </div>
            <div class="exp-en-body" dir="ltr">
              <strong>📚 Textbook Reference (Chapter ${q.chapter}, Section ${q.section}, Page ${q.page}):</strong>
              <p>${q.expEn}</p>
            </div>
          </div>
        ` : ""}

        <!-- Navigation Footer -->
        <div class="quiz-footer-nav">
          <button class="btn-secondary" onclick="DIPApp.goToQuizQuestion(${idx - 1})" ${idx === 0 ? "disabled" : ""}>
            <i class="fa-solid fa-arrow-right"></i> السؤال السابق
          </button>
          <span class="text-muted">تمت الإجابة على ${answeredCount} من ${qz.questions.length}</span>
          <div class="btn-row">
            ${idx + 1 < qz.questions.length ? `
              <button class="btn-primary" onclick="DIPApp.goToQuizQuestion(${idx + 1})">
                السؤال التالي <i class="fa-solid fa-arrow-left"></i>
              </button>
            ` : ""}
            <button class="btn-emerald" onclick="DIPApp.finishActiveQuiz()">
              <i class="fa-solid fa-flag-checkered"></i> إنهاء الاختبار وعرض النتيجة
            </button>
          </div>
        </div>
      </div>
    `;
    this.typesetMath(stage);
  },

  renderQuizFinalReport(correct, total, accuracy, timeSec) {
    const stage = document.getElementById("active-quiz-stage");
    if (!stage || !this.activeQuiz) return;

    const qz = this.activeQuiz;
    stage.innerHTML = `
      <div class="quiz-report-card glass-card">
        <div class="report-hero">
          <div class="report-score-ring ${accuracy >= 80 ? 'ring-emerald' : accuracy >= 60 ? 'ring-amber' : 'ring-danger'}">
            <strong>${accuracy}%</strong>
            <span>${correct} / ${total}</span>
          </div>
          <div>
            <span class="badge badge-emerald">تم حفظ النتيجة في لوحة الطالب (${this.student.id})</span>
            <h2>${accuracy >= 85 ? "🎉 مستوى خرافي! جاهز تقفّل الميدتيرم!" : accuracy >= 65 ? "👍 مستوى جيد جداً! راجع الأخطاء بالأسفل لتصل لـ 100%" : "💪 بداية جيدة! راجع الشرح التفصيلي للأسئلة بالأسفل"}</h2>
            <p>الاختبار: <strong>${qz.title}</strong> | الزمن المستغرق: <strong>${timeSec} ثانية</strong></p>
            <div class="btn-row" style="margin-top:10px;">
              <button class="btn-primary" onclick="DIPApp.launchCustomQuizFromDropdowns()"><i class="fa-solid fa-rotate-right"></i> امتحان جديد</button>
              <button class="btn-secondary" onclick="DIPApp.switchTab('dashboard')"><i class="fa-solid fa-chart-pie"></i> عرض لوحة حالتي</button>
            </div>
          </div>
        </div>

        <h3 style="margin: 20px 0 12px;"><i class="fa-solid fa-list-check"></i> مراجعة كل أسئلة الاختبار مع الشرح التفصيلي من الكتاب:</h3>
        <div class="report-questions-list">
          ${qz.questions.map((q, i) => {
            const chosen = qz.userAnswers[i];
            const isOk = chosen === q.answer;
            return `
              <div class="report-q-item ${isOk ? 'rq-ok' : 'rq-bad'}">
                <div class="rq-top">
                  <strong>Q${i + 1} (${isOk ? '✅ صحيحة' : '❌ خاطئة'}):</strong>
                  <div class="btn-row">
                    ${this.oldArchiveBadgeHTML(q)}
                    <span class="badge badge-muted">${q.chapter === "post_midterm" ? "Post-Midterm" : `Chapter ${q.chapter}`} • Page ${q.page}</span>
                  </div>
                </div>
                <p dir="ltr" class="rq-en"><strong>${q.qEn}</strong></p>
                <p dir="rtl" class="rq-ar text-muted">${q.qAr}</p>
                <div class="rq-ans-row">
                  <span>إجابتك: <strong>${chosen !== null ? q.optionsEn[chosen] : "لم تُجب"}</strong></span>
                  <span>الإجابة الصحيحة: <strong class="emerald-text">${q.optionsEn[q.answer]} (${q.optionsAr[q.answer]})</strong></span>
                </div>
                <div class="rq-exp">${this.formatStudyParagraph(q.expAr)}</div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
    this.typesetMath(stage);
  },

  askAgentAboutQuestion(qId) {
    const q = (window.DIP_QUESTIONS || []).find(item => item.id === qId);
    if (!q) return;
    this.switchTab("agent");
    if (window.DIPAgent) {
      window.DIPAgent.sendQuickPrompt(`اشرح لي هذا السؤال بالتفصيل من صفحة ${q.page} ووضح لي لماذا الإجابة الصحيحة هي "${q.optionsEn[q.answer]}" ولماذا باقي الاختيارات خاطئة:\n"${q.qEn}"`);
    }
  },

  // --- 5. COMPREHENSIVE STUDENT STATUS DASHBOARD ---
  renderDashboard() {
    const root = document.getElementById("student-dashboard-root");
    if (!root || !this.student) return;

    const totalAnswered = Object.keys(this.student.answeredQuestions).length;
    const totalCorrect = Object.values(this.student.answeredQuestions).filter(x => x.correct).length;
    const overallAcc = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    root.innerHTML = `
      <!-- Identity & Summary Banner -->
      <div class="dashboard-hero glass-card">
        <div class="dash-id-section">
          <div class="dash-avatar"><i class="fa-solid fa-user-shield"></i></div>
          <div>
            <span class="badge badge-emerald"><i class="fa-solid fa-link"></i> مسجل ومحفوظ تلقائياً على هذا الجهاز</span>
            <h2>لوحة حالة الطالب — <code dir="ltr" class="anon-id-highlight">${this.student.id}</code></h2>
            <p class="text-muted">اللقب الحالي: <strong>${this.getStudentRankTitle()}</strong> | نقاط الخبرة: <strong>${this.student.xp} XP</strong> | كل إجاباتك، امتحاناتك، وأسئلتك للأيجنت محفوظة تلقائياً.</p>
          </div>
        </div>
        <div class="dash-hero-actions">
          <button class="btn-secondary" onclick="DIPApp.openIdentityModal()">
            <i class="fa-solid fa-key"></i> تغيير / نسخ كود الـ ID الخاص بي
          </button>
        </div>
      </div>

      <!-- KPI Metrics Grid -->
      <div class="dash-kpi-grid">
        <div class="kpi-card glass-card">
          <i class="fa-solid fa-file-circle-check kpi-icon indigo"></i>
          <div>
            <span>الامتحانات المكتملة</span>
            <strong>${this.student.examHistory.length}</strong>
          </div>
        </div>
        <div class="kpi-card glass-card">
          <i class="fa-solid fa-circle-question kpi-icon emerald"></i>
          <div>
            <span>إجمالي الأسئلة المحلولة</span>
            <strong>${totalAnswered} (${overallAcc}% دقة)</strong>
          </div>
        </div>
        <div class="kpi-card glass-card">
          <i class="fa-solid fa-triangle-exclamation kpi-icon amber"></i>
          <div>
            <span>بنك الأخطاء للمراجعة</span>
            <strong>${this.student.mistakesBank.length} سؤال</strong>
          </div>
        </div>
        <div class="kpi-card glass-card">
          <i class="fa-solid fa-robot kpi-icon purple"></i>
          <div>
            <span>محادثات وصور الـ Agent</span>
            <strong>${window.DIPAgent?.history?.length || 1} رسالة محفوظة</strong>
          </div>
        </div>
      </div>

      <!-- Chapter Mastery Progress Bars -->
      <div class="dash-mastery-card glass-card">
        <h3><i class="fa-solid fa-bars-progress"></i> مستوى إتقان الشباتر (Chapters 1–6 Mastery)</h3>
        <div class="mastery-bars-list">
          ${(window.DIP_CHAPTERS || []).map(c => {
            const pct = this.getChapterMasteryPct(c.id);
            return `
          <div class="m-bar-item">
            <div class="m-bar-label">
              <strong>Chapter ${c.id}: ${c.titleEn} (Pages ${c.pageRange[0]}–${c.pageRange[1]})${c.id >= 4 ? " — مقالي" : ""}</strong>
              <span>${pct}%</span>
            </div>
            <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%; background:${c.color}"></div></div>
          </div>`;
          }).join("")}
        </div>
      </div>

      <div class="dash-two-cols">
        <!-- Exam History -->
        <div class="glass-card">
          <div class="card-header-row">
            <h3><i class="fa-solid fa-clock-rotate-left"></i> سجل الامتحانات السابقة (${this.student.examHistory.length})</h3>
            <button class="btn-primary btn-sm" onclick="DIPApp.switchTab('exams')">امتحان جديد</button>
          </div>
          ${this.student.examHistory.length === 0 ? `
            <p class="text-muted" style="padding:16px 0;">لم تقم بإنهاء أي اختبار بعد. ابدأ أول اختبار لك الآن من صفحة الاختبارات!</p>
          ` : `
            <div class="history-list">
              ${this.student.examHistory.slice(0, 15).map(ex => `
                <div class="history-item">
                  <div>
                    <strong>${ex.title}</strong>
                    <div class="text-muted"><small>${new Date(ex.timestamp).toLocaleString()} • الزمن: ${ex.timeSec} ثانية</small></div>
                  </div>
                  <div class="history-badges">
                    <span class="badge ${ex.accuracy >= 80 ? 'badge-emerald' : ex.accuracy >= 60 ? 'badge-amber' : 'badge-muted'}">${ex.correct}/${ex.total} (${ex.accuracy}%)</span>
                  </div>
                </div>
              `).join("")}
            </div>
          `}
        </div>

        <!-- Mistakes & Saved Questions -->
        <div class="glass-card">
          <div class="card-header-row">
            <h3><i class="fa-solid fa-bullseye"></i> نقاط الضعف والأسئلة المحفوظة</h3>
            <div class="btn-row">
              ${this.student.mistakesBank.length > 0 ? `<button class="btn-secondary btn-sm" onclick="DIPApp.startMistakesReviewQuiz()">اختبرني في أخطائي (${this.student.mistakesBank.length})</button>` : ""}
              ${this.student.bookmarks.length > 0 ? `<button class="btn-secondary btn-sm" onclick="DIPApp.startBookmarkedQuiz()">المحفوظات (${this.student.bookmarks.length})</button>` : ""}
            </div>
          </div>
          ${this.student.mistakesBank.length === 0 && this.student.bookmarks.length === 0 ? `
            <p class="text-muted" style="padding:16px 0;">سجلك نظيف تماماً! أي سؤال تخطئ فيه أو تضغط عليه علامة الحفظ ⭐ سيظهر هنا لمراجعته قبل الميدتيرم.</p>
          ` : `
            <div class="mistakes-preview-list">
              ${[...new Set([...this.student.mistakesBank, ...this.student.bookmarks])].slice(0, 8).map(qId => {
                const q = (window.DIP_QUESTIONS || []).find(item => item.id === qId);
                if (!q) return "";
                const isMistake = this.student.mistakesBank.includes(qId);
                return `
                  <div class="mistake-mini-card">
                    <div class="mm-top">
                      <span class="badge ${isMistake ? 'badge-amber' : 'badge-indigo'}">${isMistake ? '❌ خطأ سابق' : '⭐ سؤال محفوظ'}</span>
                      <span class="text-muted"><small>${q.chapter === "post_midterm" ? "Post-Midterm" : `Ch.${q.chapter}`} • Page ${q.page}</small></span>
                    </div>
                    <div dir="ltr" class="mm-q">${q.qEn}</div>
                    <div class="mm-ans">✅ الإجابة: <strong>${q.optionsEn[q.answer]}</strong></div>
                  </div>
                `;
              }).join("")}
            </div>
          `}
        </div>
      </div>
    `;
    this.typesetMath(root);
  }
};

window.addEventListener("DOMContentLoaded", () => {
  window.DIPApp.init();
});
