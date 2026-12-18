/* exam-plus.js — Exam lab for all 6 chapters + essay exams + quizzes inside the AI chat.
   Loaded after app.js / agent.js / agent-ui.js. Patches DIPApp and DIPAgent without rewriting them.
   - MCQ exams now cover Ch1–6 (Ch4–6 bank: js/data-questions-ch456.js), plus "mid" (1–3) and "final" (4–6) sets.
   - Essay exam mode: write your answer (autosaved), reveal the model answer, grade yourself, ask the AI to grade.
   - Chat: "اعملي كويز 15 سؤال مقالي على شابتر 5" / "10 أسئلة اختياري شابتر 4" → an interactive quiz inside the chat.
   Everything works offline (local banks). AI-generated extra questions need the internet. */
(function () {
  "use strict";
  const DRAFTS_KEY = "dip_essay_drafts_v1";       // essayId -> text
  const SCORES_KEY = "dip_essay_scores_v1";       // essayId -> 0 | 0.5 | 1
  const INLINE_KEY = "dip_inline_quiz_v1";        // msgId -> { a:{i:opt}, e:{i:{shown,score}} }

  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? d : v; } catch (e) { return d; } };
  const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const CH_NAMES = {
    1: "Introduction", 2: "Digital Image Fundamentals", 3: "Intensity Transformations & Spatial Filtering",
    4: "Filtering in the Frequency Domain", 5: "Image Restoration", 6: "Image Segmentation"
  };
  const SETS = { all: [1, 2, 3, 4, 5, 6], mid: [1, 2, 3], final: [4, 5, 6] };

  function chaptersOf(filter) {
    if (Array.isArray(filter)) return filter.map(Number);
    if (filter == null || filter === "" || filter === "all") return SETS.all;
    if (SETS[filter]) return SETS[filter];
    const s = String(filter);
    if (/^[1-6](,[1-6])*$/.test(s)) return s.split(",").map(Number);
    return null; // post_midterm etc. → original behavior
  }
  function chapterLabel(chs) {
    if (!chs || !chs.length) return "";
    if (chs.length === 6) return "كل الشباتر (1–6)";
    if (chs.join() === "1,2,3") return "شباتر الميدتيرم (1–3)";
    if (chs.join() === "4,5,6") return "شباتر الفاينل (4–6)";
    return chs.map(c => `Ch.${c}`).join(" + ");
  }
  const PRIO_W = { Critical: 3, High: 2, Medium: 1 };

  const X = window.DIPExamPlus = {
    essay: null, // active essay exam

    // ---------------------------------------------------------------- picking questions
    pickMCQ(chFilter, category, count, kw) {
      const app = window.DIPApp;
      const chs = chaptersOf(chFilter);
      if (!chs) return app._origFilter(chFilter, category, count, kw);
      let pool = (window.DIP_QUESTIONS || []).filter(q => chs.includes(Number(q.chapter)));
      if (!app.includeOldArchive && category !== "past_exam") pool = pool.filter(q => !app.isPastExam(q));
      if (category === "real_quiz") return pool.filter(q => q.source === "real_quiz").slice(0, 15);
      if (category === "real_midterm") return (window.DIP_QUESTIONS || []).filter(q => app.isRealMidterm(q));
      if (category === "past_exam") pool = pool.filter(q => q.source === "past_exam");
      else if (category && category !== "all" && category !== "Steps") pool = pool.filter(q => q.category === category);
      if (kw) {
        const k = String(kw).toLowerCase();
        const m = pool.filter(q => `${q.qEn} ${q.qAr} ${q.topic} ${q.expAr}`.toLowerCase().includes(k));
        if (m.length >= 3) pool = m;
      }
      // Spread the questions over the chosen chapters instead of letting the biggest chapter dominate
      const n = Math.min(count || 10, pool.length);
      const byCh = chs.map(c => shuffle(pool.filter(q => Number(q.chapter) === c))).filter(a => a.length);
      const out = [];
      while (out.length < n && byCh.some(a => a.length)) {
        for (const a of byCh) { if (a.length && out.length < n) out.push(a.shift()); }
      }
      return shuffle(out);
    },

    pickEssays(chFilter, count, opts = {}) {
      const chs = chaptersOf(chFilter) || SETS.all;
      let pool = (window.DIP_ESSAYS || []).filter(e => chs.includes(Number(e.chapter)));
      if (opts.prio && opts.prio !== "all") pool = pool.filter(e => e.priority === opts.prio);
      if (opts.cat && opts.cat !== "all") pool = pool.filter(e => e.category === opts.cat);
      if (opts.kw) {
        const k = String(opts.kw).toLowerCase();
        const m = pool.filter(e => `${e.question} ${e.modelAnswer}`.toLowerCase().includes(k));
        if (m.length) pool = m;
      }
      // Weighted: Critical first, but mix chapters and keep some randomness
      const byCh = chs.map(c => pool.filter(e => Number(e.chapter) === c)
        .map(e => ({ e, w: (PRIO_W[e.priority] || 1) + Math.random() * 1.5 }))
        .sort((a, b) => b.w - a.w).map(x => x.e)).filter(a => a.length);
      const n = Math.min(count || 15, pool.length);
      const out = [];
      while (out.length < n && byCh.some(a => a.length)) {
        for (const a of byCh) { if (a.length && out.length < n) out.push(a.shift()); }
      }
      return out;
    },

    bankStats() {
      const qs = (window.DIP_QUESTIONS || []).filter(q => !(window.DIPApp && window.DIPApp.isPastExam(q)));
      const es = window.DIP_ESSAYS || [];
      const s = {};
      for (let c = 1; c <= 6; c++) s[c] = { mcq: qs.filter(q => Number(q.chapter) === c).length, essay: es.filter(e => Number(e.chapter) === c).length };
      return s;
    },

    // ---------------------------------------------------------------- essay exam (exam lab)
    startEssayExam(essays, title, opts = {}) {
      const app = window.DIPApp;
      if (app && app.switchTab) app.switchTab("exams");
      const stage = document.getElementById("active-quiz-stage");
      if (!essays || !essays.length) {
        if (stage) stage.innerHTML = `<div class="glass-card text-muted">مفيش أسئلة مقالية متوقعة مطابقة للاختيار ده.</div>`;
        return;
      }
      if (app && app.quizTimerInterval) clearInterval(app.quizTimerInterval);
      if (app) app.activeQuiz = null;
      this.essay = { title, items: essays.map(e => e.id), idx: 0, start: Date.now(), finished: false, timed: !!opts.timed };
      this.renderEssayExam();
      if (stage) stage.scrollIntoView({ behavior: "smooth", block: "start" });
    },

    essayById(id) { return (window.DIP_ESSAYS || []).find(e => e.id === id) || (this._aiEssays || {})[id]; },

    renderEssayExam() {
      const stage = document.getElementById("active-quiz-stage");
      const ex = this.essay;
      if (!stage || !ex) return;
      const app = window.DIPApp;
      const drafts = load(DRAFTS_KEY, {});
      const scores = load(SCORES_KEY, {});
      if (ex.finished) return this.renderEssayReport();
      const id = ex.items[ex.idx];
      const e = this.essayById(id);
      const shown = !!(ex.shown && ex.shown[id]);
      const sc = scores[id];
      const pm = app.getEssayPriorityMeta ? app.getEssayPriorityMeta(e.priority) : { cls: "badge-muted", ar: e.priority };
      const dots = ex.items.map((qid, i) => {
        const st = scores[qid] != null ? (scores[qid] >= 1 ? "ok" : scores[qid] > 0 ? "half" : "bad") : (drafts[qid] ? "draft" : "");
        return `<button class="ess-dot ${i === ex.idx ? "cur" : ""} ${st}" onclick="DIPExamPlus.goEssay(${i})" aria-label="سؤال ${i + 1}">${i + 1}</button>`;
      }).join("");
      stage.innerHTML = `
        <div class="glass-card essay-exam">
          <div class="essay-exam-head">
            <div>
              <span class="badge badge-predicted">🔮 مقالي متوقع — مش من الدكتور</span>
              <h3>${esc(ex.title)}</h3>
            </div>
            <div class="essay-exam-meta"><span class="badge badge-muted">سؤال ${ex.idx + 1} / ${ex.items.length}</span>
              <span class="badge badge-muted"><i class="fa-regular fa-clock"></i> <span id="essay-timer">00:00</span></span></div>
          </div>
          <div class="ess-dots">${dots}</div>
          <div class="essay-card-top">
            <span class="badge badge-muted">Ch.${e.chapter} • ${esc(e.code || "")}</span>
            <span class="badge ${pm.cls}">${pm.ar}</span>
            <span class="badge badge-muted"><i class="fa-solid fa-file-lines"></i> صـ ${esc(e.pages)}</span>
          </div>
          <div class="essay-question" dir="ltr">${app.renderEssayMarkdown(e.question)}</div>
          <label class="ess-label" for="ess-answer">إجابتك (بتتحفظ لوحدها حتى من غير نت):</label>
          <textarea id="ess-answer" class="form-input ess-textarea" dir="auto" rows="8" placeholder="اكتب إجابتك هنا بالإنجليزي زي الامتحان... (Definitions → Steps/Equations → Notes)" oninput="DIPExamPlus.saveDraft('${id}', this.value)">${esc(drafts[id] || "")}</textarea>
          <div class="ess-wordcount text-muted" id="ess-wc">${(drafts[id] || "").trim().split(/\s+/).filter(Boolean).length} كلمة</div>
          <div class="btn-row ess-actions">
            <button class="btn-primary btn-sm" onclick="DIPExamPlus.toggleModel('${id}')"><i class="fa-solid ${shown ? "fa-eye-slash" : "fa-eye"}"></i> ${shown ? "اخفي الإجابة النموذجية" : "اعرض الإجابة النموذجية"}</button>
            <button class="btn-secondary btn-sm" onclick="DIPExamPlus.askAIGrade('${id}')"><i class="fa-solid fa-robot"></i> البروفيسور يصحح إجابتي</button>
          </div>
          ${shown ? `
            <div class="ess-model glass-card">
              <strong><i class="fa-solid fa-book-open"></i> الإجابة النموذجية (من المذكرة):</strong>
              <div class="essay-answer-content" dir="ltr">${app.renderEssayMarkdown(e.modelAnswer)}</div>
              <div class="ess-grade">
                <span>قيّم إجابتك بصراحة:</span>
                <button class="btn-chip ${sc === 1 ? "active-emerald" : ""}" onclick="DIPExamPlus.grade('${id}',1)">✅ كاملة</button>
                <button class="btn-chip ${sc === 0.5 ? "active-amber" : ""}" onclick="DIPExamPlus.grade('${id}',0.5)">🟡 نص الدرجة</button>
                <button class="btn-chip ${sc === 0 ? "active" : ""}" onclick="DIPExamPlus.grade('${id}',0)">❌ محتاج أراجعه</button>
              </div>
            </div>` : ""}
          <div class="btn-row ess-nav">
            <button class="btn-secondary" ${ex.idx === 0 ? "disabled" : ""} onclick="DIPExamPlus.goEssay(${ex.idx - 1})"><i class="fa-solid fa-arrow-right"></i> السابق</button>
            ${ex.idx < ex.items.length - 1
              ? `<button class="btn-primary" onclick="DIPExamPlus.goEssay(${ex.idx + 1})">التالي <i class="fa-solid fa-arrow-left"></i></button>`
              : `<button class="btn-primary" onclick="DIPExamPlus.finishEssay()"><i class="fa-solid fa-flag-checkered"></i> إنهاء وعرض النتيجة</button>`}
          </div>
        </div>`;
      app.typesetMath(stage);
      this._tickTimer();
    },

    _tickTimer() {
      clearInterval(this._timer);
      this._timer = setInterval(() => {
        const el = document.getElementById("essay-timer");
        if (!el || !this.essay || this.essay.finished) return clearInterval(this._timer);
        const s = Math.floor((Date.now() - this.essay.start) / 1000);
        el.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
      }, 1000);
    },

    saveDraft(id, text) {
      const d = load(DRAFTS_KEY, {});
      if (text && text.trim()) d[id] = text.slice(0, 20000); else delete d[id];
      store(DRAFTS_KEY, d);
      const wc = document.getElementById("ess-wc");
      if (wc) wc.textContent = `${(text || "").trim().split(/\s+/).filter(Boolean).length} كلمة`;
    },
    toggleModel(id) {
      if (!this.essay) return;
      this.essay.shown = this.essay.shown || {};
      this.essay.shown[id] = !this.essay.shown[id];
      this.renderEssayExam();
    },
    grade(id, v) {
      const s = load(SCORES_KEY, {}); s[id] = v; store(SCORES_KEY, s);
      const app = window.DIPApp;
      if (app && app.student) {
        app.student.essaysReviewed = app.student.essaysReviewed || [];
        if (!app.student.essaysReviewed.includes(id)) app.student.essaysReviewed.push(id);
        app.student.essayScores = Object.assign(app.student.essayScores || {}, { [id]: v });
        app.saveStudentProfile();
      }
      if (this.essay) this.renderEssayExam();
    },
    goEssay(i) {
      if (!this.essay) return;
      this.essay.idx = Math.max(0, Math.min(this.essay.items.length - 1, i));
      this.renderEssayExam();
    },
    askAIGrade(id) {
      const e = this.essayById(id);
      const ans = (load(DRAFTS_KEY, {})[id] || "").trim();
      if (!ans) { alert("اكتب إجابتك الأول، وبعدين البروفيسور يصححها."); return; }
      const prompt = `صحّحلي إجابتي على السؤال المقالي ده زي ما د. الموجي هيصححها (من 10)، وقولي إيه الناقص بالظبط بالمقارنة بالمذكرة (صـ ${e.pages}):\n\n**السؤال:** ${e.question}\n\n**إجابتي:**\n${ans}\n\n**الإجابة النموذجية للمراجعة (ماتنسخهاش كلها، قارن بس):**\n${String(e.modelAnswer).slice(0, 2500)}`;
      if (window.DIPApp) window.DIPApp.switchTab("agent");
      if (window.DIPAgent) window.DIPAgent.sendQuickPrompt(prompt, { skipIntent: true });
    },
    finishEssay() {
      if (!this.essay) return;
      this.essay.finished = true;
      clearInterval(this._timer);
      const scores = load(SCORES_KEY, {});
      const got = this.essay.items.reduce((s, id) => s + (scores[id] || 0), 0);
      const app = window.DIPApp;
      if (app && app.recordExamCompletion) {
        app.recordExamCompletion({
          title: "✍️ " + this.essay.title, chapter: "Essay", total: this.essay.items.length,
          correct: got, accuracy: Math.round(got / this.essay.items.length * 100), score: Math.round(got * 100),
          timeSec: Math.max(1, Math.round((Date.now() - this.essay.start) / 1000)), details: []
        });
      }
      this.renderEssayReport();
    },
    renderEssayReport() {
      const stage = document.getElementById("active-quiz-stage");
      const ex = this.essay;
      if (!stage || !ex) return;
      const scores = load(SCORES_KEY, {});
      const drafts = load(DRAFTS_KEY, {});
      const got = ex.items.reduce((s, id) => s + (scores[id] || 0), 0);
      const pct = Math.round(got / ex.items.length * 100);
      const rows = ex.items.map((id, i) => {
        const e = this.essayById(id); const s = scores[id];
        return `<tr><td>${i + 1}</td><td dir="ltr" style="text-align:left">${esc(String(e.question).replace(/\$/g, "").slice(0, 120))}</td><td>Ch.${e.chapter}</td>
          <td>${s == null ? "—" : s >= 1 ? "✅" : s > 0 ? "🟡" : "❌"}</td><td>${drafts[id] ? "✍️" : "—"}</td></tr>`;
      }).join("");
      stage.innerHTML = `
        <div class="glass-card essay-exam">
          <h3><i class="fa-solid fa-flag-checkered"></i> نتيجة الامتحان المقالي: ${got} / ${ex.items.length} (${pct}%)</h3>
          <p class="text-muted">التقييم ده منك إنت (تقييم ذاتي). الأسئلة اللي عليها ❌ أو 🟡 ذاكرها تاني من الصفحات المكتوبة، أو اطلب من البروفيسور يصحح إجابتك.</p>
          <div class="md-table-wrap"><table class="md-table"><thead><tr><th>#</th><th>السؤال</th><th>الشابتر</th><th>تقييمك</th><th>كتبت؟</th></tr></thead><tbody>${rows}</tbody></table></div>
          <div class="btn-row" style="margin-top:12px">
            <button class="btn-primary" onclick="DIPExamPlus.retryWeakEssays()"><i class="fa-solid fa-rotate"></i> امتحني تاني في اللي غلطت فيه</button>
            <button class="btn-secondary" onclick="DIPExamPlus.essay.finished=false;DIPExamPlus.goEssay(0)"><i class="fa-solid fa-eye"></i> راجع الأسئلة</button>
            <button class="btn-secondary" onclick="DIPPrint && DIPPrint.printEssays(DIPExamPlus.essay.items, DIPExamPlus.essay.title)"><i class="fa-solid fa-file-pdf"></i> حمّلها PDF</button>
          </div>
        </div>`;
    },
    retryWeakEssays() {
      const scores = load(SCORES_KEY, {});
      const weak = (this.essay?.items || []).filter(id => !(scores[id] >= 1)).map(id => this.essayById(id));
      if (!weak.length) { alert("ممتاز! مفيش أسئلة غلطت فيها 🎉"); return; }
      this.startEssayExam(weak, `مراجعة الأسئلة الضعيفة (${weak.length})`);
    },

    // ---------------------------------------------------------------- exam lab UI
    enhanceExamCenter() {
      const sel = document.getElementById("quiz-ch-select");
      if (!sel || sel.dataset.plus) return;
      sel.dataset.plus = "1";
      const st = this.bankStats();
      const app = window.DIPApp;
      const archiveOn = !!app.includeOldArchive;
      const post = (window.DIP_QUESTIONS || []).filter(q => q.chapter === "post_midterm").length;
      sel.innerHTML = `
        <option value="all">كل الشباتر (1 → 6)</option>
        <option value="final">شباتر الفاينل بعد الميد (4، 5، 6)</option>
        <option value="mid">شباتر الميدتيرم (1، 2، 3)</option>
        ${[1, 2, 3, 4, 5, 6].map(c => `<option value="${c}">Chapter ${c}: ${CH_NAMES[c]} — ${st[c].mcq} اختياري • ${st[c].essay} مقالي</option>`).join("")}
        ${archiveOn ? `<option value="post_midterm">⚠️ أرشيف الدكتور القديم — بعد الميدتيرم (${post})</option>` : ""}`;
      const grid = sel.closest(".exam-filters-grid");
      if (grid && !document.getElementById("quiz-type-select")) {
        const div = document.createElement("div");
        div.innerHTML = `<label>شكل الامتحان:</label>
          <select id="quiz-type-select" class="form-select" onchange="DIPExamPlus.onTypeChange()">
            <option value="mcq">اختياري MCQ (تصحيح فوري)</option>
            <option value="essay">مقالي ✍️ (تكتب وتقارن بالإجابة النموذجية)</option>
          </select>`;
        grid.insertBefore(div, grid.firstChild);
      }
      const cnt = document.getElementById("quiz-cnt-select");
      if (cnt && !cnt.querySelector('option[value="15"]')) cnt.insertAdjacentHTML("beforeend", `<option value="15">15 سؤال</option>`);
      // Quick chips for the new chapters and essay exams
      const chips = document.querySelector("#tab-exams .quick-prompt-chips");
      if (chips && !chips.dataset.plus) {
        chips.dataset.plus = "1";
        chips.insertAdjacentHTML("beforeend", `
          <button class="btn-chip chip-new" onclick="DIPExamPlus.quick('mcq','4',15)">📡 15 اختياري شابتر 4</button>
          <button class="btn-chip chip-new" onclick="DIPExamPlus.quick('mcq','5',15)">🧹 15 اختياري شابتر 5</button>
          <button class="btn-chip chip-new" onclick="DIPExamPlus.quick('mcq','6',15)">✂️ 15 اختياري شابتر 6</button>
          <button class="btn-chip chip-new" onclick="DIPExamPlus.quick('mcq','final',30)">🔥 فاينل تجريبي اختياري (30 سؤال 4–6)</button>
          <button class="btn-chip chip-new" onclick="DIPExamPlus.quick('essay','final',15)">✍️ 15 سؤال مقالي (4–6)</button>
          <button class="btn-chip chip-new" onclick="DIPExamPlus.quick('essay','all',15)">✍️ 15 مقالي شامل (1–6)</button>
          <button class="btn-chip chip-new" onclick="DIPExamPlus.quick('mcq','all',40)">🏁 امتحان شامل 40 سؤال (1–6)</button>`);
      }
      const p = document.querySelector("#tab-exams .builder-header p.text-muted");
      if (p) p.innerHTML = `الأسئلة بالإنجليزي مع ترجمة للعربي وشرح ورقم الصفحة. البنك دلوقتي بيغطي <b>الـ 6 شباتر</b>: اختياري ومقالي لكل شابتر، وتقدر تمتحن مقالي وتكتب إجابتك وتقارنها بالإجابة النموذجية.`;
      const inp = document.getElementById("custom-quiz-nl-input");
      if (inp) inp.placeholder = "مثلاً: 15 سؤال مقالي على شابتر 5 … أو 20 اختياري من الفاينل … أو 10 أسئلة شابتر 6 نظري";
    },
    onTypeChange() {
      const t = document.getElementById("quiz-type-select")?.value;
      const cat = document.getElementById("quiz-cat-select");
      if (cat) cat.disabled = t === "essay";
    },
    quick(type, ch, count) {
      if (type === "essay") {
        const es = this.pickEssays(ch, count);
        return this.startEssayExam(es, `امتحان مقالي — ${chapterLabel(chaptersOf(ch))} (${es.length} سؤال)`);
      }
      const qs = this.pickMCQ(ch, "all", count);
      window.DIPApp.switchTab("exams");
      window.DIPApp.startQuizSession(qs, `اختبار اختياري — ${chapterLabel(chaptersOf(ch))} (${qs.length} سؤال)`, "practice");
    },

    // ---------------------------------------------------------------- understanding chat requests
    normalizeDigits(s) {
      return String(s).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
    },
    parseRequest(text, opts = {}) {
      const raw = this.normalizeDigits(text || "");
      const q = raw.toLowerCase();
      if (!opts.force && !window.DIPBrain.wantsQuiz(raw)) return null;
      if (/(ميد|midterm|mid term)/.test(q) && /(حقيقي|حقيقيه|حقيقية|نفسه|اللي جه|الي جه|جه في|امتحان الميد|اسئلة الميد|أسئلة الميد|اسئله الميد|ورقة|real)/.test(q)) return { real: true, which: "mid" };
      if (/(حقيقي|الكويز الحقيقي|كويز ?1(?!\d)|quiz ?1(?!\d)|الكويز الأول|الكويز الاول|أسئلة الدكتور نفسه|اسئلة الدكتور نفسه|real quiz)/.test(q)) return { real: true };

      let type = "mcq";
      if (/(مقالي|مقاليه|مقالية|مقال|essay|written|اكتب|تحريري)/.test(q)) type = "essay";
      if (/(اختياري|اختيارى|اختيار من متعدد|mcq|multiple choice|choose)/.test(q)) type = type === "essay" && /(و|and|\+)\s*(اختياري|mcq)/.test(q) ? "both" : "mcq";
      if (/(مقالي|essay).{0,12}(و|and|\+).{0,12}(اختياري|mcq)|(اختياري|mcq).{0,12}(و|and|\+).{0,12}(مقالي|essay)/.test(q)) type = "both";

      let count = 0;
      const m = q.match(/(\d+)\s*(سؤال|سوال|اسئل|أسئل|إسئل|question|q\b|mcq|مقالي|اختياري)/) || q.match(/(?:كويز|امتحان|اختبار|quiz|exam|test)\s*(?:من\s*)?(\d+)(?!\s*(?:شابتر|شبتر|فصل))/);
      if (m) { const n = parseInt(m[1], 10); if (n >= 1 && n <= 60) count = n; }
      const words = [[/(خمستاشر|خمسة عشر|خمسه عشر|fifteen)/, 15], [/(عشرين|twenty)/, 20], [/(عشرة|عشره|عشر أسئلة|عشر اسئلة|ten)/, 10], [/(خمس أسئلة|خمس اسئلة|خمسة|five)/, 5], [/(تلاتين|ثلاثين|thirty)/, 30]];
      if (!count) for (const [re, n] of words) if (re.test(q)) { count = n; break; }
      if (!count && /(^|\s)(سؤال|سوال|question)(\s|$)/.test(q) && !/(اسئل|أسئل|إسئل|questions|كويز|امتحان|اختبار)/.test(q)) count = 1;   // "هات سؤال على Sobel"
      if (!count) count = 15;

      // chapters (can be several: "شابتر 4 و 5")
      const chs = new Set();
      const chRe = /(?:شابتر|شبتر|الشابتر|الشبتر|فصل|الفصل|chapter|ch|chap)\s*\.?\s*(\d)((?:\s*(?:و|،|,|and|&|\+|-|لـ|ل|to)\s*\d)*)/g;
      let mm;
      while ((mm = chRe.exec(q))) {
        const first = +mm[1]; const rest = (mm[2] || "").match(/\d/g) || [];
        if (/(-|لـ|ل|to)/.test(mm[2] || "") && rest.length === 1) { for (let c = first; c <= +rest[0]; c++) chs.add(c); }
        else { chs.add(first); rest.forEach(d => chs.add(+d)); }
      }
      const ord = [[/(الأول|الاول|الأولى)(?!\s*(سؤال|كويز))/, 1], [/(الثاني|التاني)/, 2], [/(الثالث|التالت)/, 3], [/الرابع/, 4], [/الخامس/, 5], [/السادس/, 6]];
      if (/(شابتر|شبتر|فصل|الفصل|chapter)/.test(q)) for (const [re, c] of ord) if (re.test(q)) chs.add(c);
      const topicCh = [[/(frequency domain|fourier|فورير|المجال الترددي|dft|lowpass|highpass|notch|ringing|butterworth)/, 4],
        [/(restoration|noise|ضوضاء|نويز|wiener|inverse filter|median|contraharmonic|adaptive)/, 5],
        [/(segmentation|تقسيم|canny|thresholding|region growing|watershed|edge detection|sobel)/, 6],
        [/(histogram|هيستوجرام|gamma|laplacian|لابلاس|spatial filter|sharpening|smoothing)/, 3],
        [/(sampling|quantization|adjacency|تجاور|interpolation|resolution)/, 2]];
      let kw = "";
      if (!chs.size) for (const [re, c] of topicCh) { const t = q.match(re); if (t) { chs.add(c); kw = t[1]; break; } }
      let chapter;
      if (chs.size) chapter = [...chs].filter(c => c >= 1 && c <= 6).sort().join(",");
      else if (/(فاينل|الفاينل|final|بعد الميد|after mid|4 و 5 و 6|اخر تلات|آخر ثلاث)/.test(q)) chapter = "final";
      else if (/(ميد|الميد|midterm|mid|اول تلات|أول ثلاث|الثلاث شباتر الأولى)/.test(q)) chapter = "mid";
      else chapter = "all";
      if (!chapter) chapter = "all";

      let category = "all";
      if (/(نظري|نظرى|theory|مفاهيم|تعريفات)/.test(q)) category = "theory";
      else if (/(مسائل|قوانين|حساب|math|numerical|formula|معادلات)/.test(q)) category = "math";
      else if (/(صح وغلط|صح او غلط|صح أو غلط|true|false|t\/f)/.test(q)) category = "tf";
      if (/(امتحانات سابقة|السنين الماضية|السنين الماضيه|past exam|الدكتور القديم|أرشيف|ارشيف)/.test(q)) category = "past_exam";
      let prio = "all";
      if (/(critical|مهم جدا|المهم|الأهم|اهم)/.test(q)) prio = "Critical";
      const fresh = /(جديد|جديدة|جديده|مختلف|بالذكاء|ai|ولّد|ولد)/.test(q) && /(جديد|مختلف|ولّد|ولد)/.test(q);
      return { type, count, chapter, category, prio, kw, fresh, raw: text };
    },

    // Returns a reply object for the agent, or null when the message is not a quiz request.
    handleChatRequest(text, opts = {}) {
      const r = this.parseRequest(text, opts);
      if (!r) return null;
      if (r.real) return null; // the original agent already handles the real Quiz 1 and the real midterm
      const chs = chaptersOf(r.chapter);
      const label = chapterLabel(chs);
      const items = [];
      let essays = [], mcqs = [];
      if (r.type === "essay" || r.type === "both") {
        const n = r.type === "both" ? Math.ceil(r.count / 2) : r.count;
        essays = this.pickEssays(r.chapter, n, { prio: r.prio, kw: r.kw });
      }
      if (r.type === "mcq" || r.type === "both") {
        const n = r.type === "both" ? Math.floor(r.count / 2) || 5 : r.count;
        mcqs = this.pickMCQ(r.chapter, r.category, n, r.kw);
      }
      essays.forEach(e => items.push({ k: "e", id: e.id }));
      mcqs.forEach(q => items.push({ k: "m", id: q.id }));
      const want = r.count;
      const have = items.length;
      const typeAr = r.type === "essay" ? "مقالي" : r.type === "both" ? "مقالي + اختياري" : (r.category === "tf" ? "صح وغلط" : "اختياري MCQ");
      let txt = `🎯 **جهزتلك كويز ${typeAr} — ${label} (${have} سؤال)**\n\n`;
      txt += r.category === "past_exam"
        ? `⚠️ دي أسئلة **دكتور السنة اللي فاتت** — للتمرين على مستوى الصعوبة بس، مش أسلوب د. الموجي.\n\n`
        : `🔮 الأسئلة **متوقعة** من المنصة على مذكرة د. الموجي وبنفس أسلوب Quiz 1 والميدترم، وكل سؤال معاه رقم الصفحة. الحقيقي بس هو الـ 20 سؤال بتوع الميدترم (اكتبلي "الميد الحقيقي") والـ 15 بتوع Quiz 1 (اكتبلي "الكويز الحقيقي").\n\n`;
      if (have < want) txt += `ℹ️ البنك فيه ${have} سؤال بس مناسب لطلبك على ${label}. لو عاوز أكتر دوس **"ولّد أسئلة جديدة بالـ AI"** تحت (محتاج نت).\n\n`;
      txt += r.type === "mcq"
        ? `حل جوه الشات هنا: دوس على الاختيار وهتعرف فوراً صح ولا غلط مع الشرح. أو افتحه كامتحان كامل في **معمل الاختبار**.`
        : `اكتب إجابتك لكل سؤال، وبعدين افتح **الإجابة النموذجية** وقيّم نفسك، أو دوس **"صححلي"** والبروفيسور يصحح إجابتك. ولو عاوز تمتحن بجد افتحه في **معمل الاختبار**.`;
      if (!have) txt = `مالقيتش أسئلة في البنك مطابقة لطلبك على ${label}. جرب شابتر تاني، أو دوس **"ولّد أسئلة جديدة بالـ AI"**.`;
      return {
        text: txt,
        inlineQuiz: { type: r.type, chapter: r.chapter, label, items, req: { type: r.type, chapter: r.chapter, count: want, category: r.category } },
        matchedPages: []
      };
    },

    // ---------------------------------------------------------------- inline quiz inside the chat
    getQ(id) { return (window.DIP_QUESTIONS || []).find(q => q.id === id) || (this._aiMcq || {})[id]; },
    itemsOf(msg) {
      const iq = msg.inlineQuiz || {};
      if (iq.aiItems) { // AI-generated: keep the objects inside the message
        iq.aiItems.forEach(it => {
          if (it.k === "m") (this._aiMcq = this._aiMcq || {})[it.q.id] = it.q;
          else (this._aiEssays = this._aiEssays || {})[it.q.id] = it.q;
        });
        return iq.aiItems.map(it => ({ k: it.k, id: it.q.id }));
      }
      return iq.items || [];
    },
    renderInlineQuiz(msg) {
      const iq = msg.inlineQuiz;
      if (!iq) return "";
      const app = window.DIPApp;
      const st = load(INLINE_KEY, {})[msg.id] || { a: {}, e: {} };
      const items = this.itemsOf(msg);
      const drafts = load(DRAFTS_KEY, {});
      let correct = 0, answered = 0, mcqTotal = 0;
      const body = items.map((it, i) => {
        if (it.k === "m") {
          const q = this.getQ(it.id); if (!q) return "";
          mcqTotal++;
          const ch = st.a[i];
          const done = ch != null;
          if (done) { answered++; if (ch === q.answer) correct++; }
          const opts = q.optionsEn.map((o, j) => {
            let cls = "";
            if (done) cls = j === q.answer ? "iq-ok" : (j === ch ? "iq-bad" : "iq-dim");
            return `<button type="button" class="iq-opt ${cls}" ${done ? "disabled" : ""} onclick="DIPExamPlus.pick('${msg.id}',${i},${j})"><b>${String.fromCharCode(65 + j)}</b><span dir="ltr">${esc(o)}</span></button>`;
          }).join("");
          return `<div class="iq-item" id="iq-${msg.id}-${i}">
              <div class="iq-q"><span class="iq-num">Q${i + 1}</span> <span class="badge badge-muted">Ch.${q.chapter} • صـ ${q.page}</span> ${q.source === "past_exam" ? '<span class="badge badge-danger">⚠️ دكتور قديم</span>' : q.source === "real_quiz" ? '<span class="badge badge-real">✅ Quiz 1</span>' : q.source === "real_midterm" ? '<span class="badge badge-real">✅ الميدترم</span>' : ""}</div>
              <div class="iq-stem" dir="ltr">${esc(q.qEn)}</div>
              <div class="iq-ar" dir="rtl">${esc(q.qAr || "")}</div>
              <div class="iq-opts">${opts}</div>
              ${done ? `<div class="iq-exp ${ch === q.answer ? "ok" : "bad"}">${ch === q.answer ? "✅ صح!" : `❌ الإجابة الصحيحة (${String.fromCharCode(65 + q.answer)})`} — ${esc(q.expAr || "")}</div>` : ""}
            </div>`;
        }
        const e = this.essayById(it.id); if (!e) return "";
        const es = st.e[i] || {};
        return `<div class="iq-item iq-essay" id="iq-${msg.id}-${i}">
            <div class="iq-q"><span class="iq-num">Q${i + 1}</span> <span class="badge badge-muted">Ch.${e.chapter} • صـ ${esc(e.pages)}</span> ${e.priority ? `<span class="badge badge-muted">${esc(e.priority)}</span>` : ""} <span class="badge badge-predicted">✍️ مقالي</span></div>
            <div class="iq-stem" dir="ltr">${app.renderEssayMarkdown(e.question)}</div>
            <textarea class="form-input iq-text" dir="auto" rows="3" placeholder="اكتب إجابتك هنا (بتتحفظ)..." oninput="DIPExamPlus.saveDraft('${esc(e.id)}', this.value)">${esc(drafts[e.id] || "")}</textarea>
            <div class="btn-row iq-ess-btns">
              <button type="button" class="btn-chip" onclick="DIPExamPlus.toggleInlineEssay('${msg.id}',${i})"><i class="fa-solid ${es.shown ? "fa-eye-slash" : "fa-eye"}"></i> ${es.shown ? "اخفي النموذجية" : "الإجابة النموذجية"}</button>
              <button type="button" class="btn-chip" onclick="DIPExamPlus.askAIGrade('${esc(e.id)}')"><i class="fa-solid fa-robot"></i> صححلي</button>
              ${es.shown ? `<span class="iq-self">قيّم نفسك: <button type="button" class="btn-chip ${es.score === 1 ? "active-emerald" : ""}" onclick="DIPExamPlus.inlineGrade('${msg.id}',${i},1)">✅</button><button type="button" class="btn-chip ${es.score === 0.5 ? "active-amber" : ""}" onclick="DIPExamPlus.inlineGrade('${msg.id}',${i},0.5)">🟡</button><button type="button" class="btn-chip ${es.score === 0 ? "active" : ""}" onclick="DIPExamPlus.inlineGrade('${msg.id}',${i},0)">❌</button></span>` : ""}
            </div>
            ${es.shown ? `<div class="iq-model essay-answer-content" dir="ltr">${app.renderEssayMarkdown(e.modelAnswer)}</div>` : ""}
          </div>`;
      }).join("");
      const essayIdx = items.map((it, i) => it.k === "e" ? i : -1).filter(i => i >= 0);
      const essayScore = essayIdx.reduce((s, i) => s + ((st.e[i] || {}).score || 0), 0);
      const graded = essayIdx.filter(i => (st.e[i] || {}).score != null).length;
      const score = `${mcqTotal ? `<span>الاختياري: <b>${correct}/${mcqTotal}</b> (جاوبت ${answered})</span>` : ""}${essayIdx.length ? `<span>المقالي: <b>${essayScore}/${essayIdx.length}</b> (قيّمت ${graded})</span>` : ""}`;
      return `<div class="inline-quiz glass-card" data-iq="${msg.id}">
          <div class="iq-head"><strong><i class="fa-solid fa-clipboard-question"></i> ${esc(iq.label || "")} — ${items.length} سؤال</strong><div class="iq-score">${score}</div></div>
          ${body}
          <div class="btn-row iq-foot">
            <button type="button" class="btn-primary btn-sm" onclick="DIPExamPlus.openInLab('${msg.id}')"><i class="fa-solid fa-flask"></i> افتحه في معمل الاختبار</button>
            <button type="button" class="btn-secondary btn-sm" onclick="DIPExamPlus.aiGenerate('${msg.id}')"><i class="fa-solid fa-wand-magic-sparkles"></i> ولّد أسئلة جديدة بالـ AI</button>
            <button type="button" class="btn-secondary btn-sm" onclick="DIPExamPlus.printInline('${msg.id}')"><i class="fa-solid fa-file-pdf"></i> PDF</button>
            <button type="button" class="btn-secondary btn-sm" onclick="DIPExamPlus.copyInline('${msg.id}', this)"><i class="fa-regular fa-copy"></i> نسخ كنص</button>
            <button type="button" class="btn-chip" onclick="DIPExamPlus.resetInline('${msg.id}')"><i class="fa-solid fa-rotate-left"></i> إعادة</button>
          </div>
        </div>`;
    },
    _msg(id) { return (window.DIPAgent?.history || []).find(m => m.id === id); },
    _rerender(msgId, i) {
      const msg = this._msg(msgId);
      const box = document.querySelector(`.inline-quiz[data-iq="${msgId}"]`);
      if (!msg || !box) return;
      const y = window.scrollY;
      const list = document.getElementById("agent-messages-list");
      const top = list ? list.scrollTop : 0;
      box.outerHTML = this.renderInlineQuiz(msg);
      const nb = document.querySelector(`.inline-quiz[data-iq="${msgId}"]`);
      if (nb && window.DIPApp) window.DIPApp.typesetMath(nb);
      if (list) list.scrollTop = top; window.scrollTo(0, y);
    },
    _state(msgId) { const all = load(INLINE_KEY, {}); all[msgId] = all[msgId] || { a: {}, e: {} }; return all; },
    pick(msgId, i, j) {
      const all = this._state(msgId); if (all[msgId].a[i] != null) return;
      all[msgId].a[i] = j; this._trim(all); store(INLINE_KEY, all);
      const msg = this._msg(msgId); const it = msg && this.itemsOf(msg)[i];
      const q = it && this.getQ(it.id); const app = window.DIPApp;
      if (q && app && app.student && !String(q.id).startsWith("ai_")) {
        const ok = j === q.answer;
        const rec = app.student.answeredQuestions[q.id] || { attempts: 0 };
        app.student.answeredQuestions[q.id] = { correct: ok, attempts: (rec.attempts || 0) + 1, lastChosen: j, ts: Date.now() };
        if (!ok && !app.student.mistakesBank.includes(q.id)) app.student.mistakesBank.push(q.id);
        if (ok) { app.student.xp = (app.student.xp || 0) + 10; app.student.mistakesBank = app.student.mistakesBank.filter(x => x !== q.id); }
        app.saveStudentProfile();
      }
      this._rerender(msgId, i);
    },
    toggleInlineEssay(msgId, i) {
      const all = this._state(msgId); const s = all[msgId].e[i] = all[msgId].e[i] || {};
      s.shown = !s.shown; store(INLINE_KEY, all); this._rerender(msgId, i);
    },
    inlineGrade(msgId, i, v) {
      const all = this._state(msgId); const s = all[msgId].e[i] = all[msgId].e[i] || {};
      s.score = v; store(INLINE_KEY, all);
      const msg = this._msg(msgId); const it = msg && this.itemsOf(msg)[i];
      if (it && !String(it.id).startsWith("ai_")) { const sc = load(SCORES_KEY, {}); sc[it.id] = v; store(SCORES_KEY, sc); }
      this._rerender(msgId, i);
    },
    resetInline(msgId) { const all = load(INLINE_KEY, {}); delete all[msgId]; store(INLINE_KEY, all); this._rerender(msgId); },
    _trim(all) { const keys = Object.keys(all); if (keys.length > 80) keys.slice(0, keys.length - 80).forEach(k => delete all[k]); },
    openInLab(msgId) {
      const msg = this._msg(msgId); if (!msg) return;
      const items = this.itemsOf(msg);
      const es = items.filter(it => it.k === "e").map(it => this.essayById(it.id)).filter(Boolean);
      const qs = items.filter(it => it.k === "m").map(it => this.getQ(it.id)).filter(Boolean);
      const app = window.DIPApp; app.switchTab("exams");
      if (qs.length && !es.length) app.startQuizSession(qs, `كويز الشات — ${msg.inlineQuiz.label} (${qs.length} سؤال)`, "practice");
      else this.startEssayExam(es, `كويز الشات (مقالي) — ${msg.inlineQuiz.label} (${es.length} سؤال)`);
    },
    quizAsText(msg) {
      const items = this.itemsOf(msg);
      let out = `DIP — ${msg.inlineQuiz.label} (${items.length} questions) — 🔮 Predicted, not from the professor\n\n`;
      items.forEach((it, i) => {
        if (it.k === "m") { const q = this.getQ(it.id); out += `Q${i + 1} (Ch.${q.chapter}, p.${q.page}): ${q.qEn}\n` + q.optionsEn.map((o, j) => `  ${String.fromCharCode(65 + j)}) ${o}`).join("\n") + "\n\n"; }
        else { const e = this.essayById(it.id); out += `Q${i + 1} [Essay] (Ch.${e.chapter}, pp.${e.pages}): ${e.question}\n\n`; }
      });
      const ans = items.map((it, i) => it.k === "m" ? `Q${i + 1}: ${String.fromCharCode(65 + this.getQ(it.id).answer)}` : null).filter(Boolean);
      if (ans.length) out += `Answer key: ${ans.join(" · ")}\n`;
      return out;
    },
    copyInline(msgId, btn) {
      const msg = this._msg(msgId); if (!msg) return;
      const t = this.quizAsText(msg);
      const done = () => { if (btn) { btn.innerHTML = '<i class="fa-solid fa-check"></i> اتنسخ'; setTimeout(() => btn.innerHTML = '<i class="fa-regular fa-copy"></i> نسخ كنص', 1500); } };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, () => {}); else done();
    },
    printInline(msgId) {
      const msg = this._msg(msgId); if (!msg || !window.DIPPrint) return;
      const items = this.itemsOf(msg);
      window.DIPPrint.printMixed(items.map(it => it.k === "m" ? { k: "m", q: this.getQ(it.id) } : { k: "e", e: this.essayById(it.id) }), `كويز — ${msg.inlineQuiz.label}`);
    },

    // AI: generate fresh questions (needs the internet + server keys). Output is validated before use.
    async aiGenerate(msgId) {
      const msg = this._msg(msgId); if (!msg) return;
      if (!navigator.onLine) { alert("توليد أسئلة جديدة محتاج نت. الأسئلة اللي في البنك شغالة أوفلاين عادي."); return; }
      const req = msg.inlineQuiz.req || {};
      const chs = chaptersOf(req.chapter) || SETS.all;
      const type = req.type === "essay" ? "essay" : "mcq";
      const n = Math.min(Math.max(req.count || 10, 5), 15);
      const pages = (window.DIP_TEXTBOOK_PAGES || []).filter(p => chs.includes(Number(p.chapter)));
      const sample = shuffle(pages).slice(0, 6).map(p => `[Page ${p.page}] ${String(p.text || "").slice(0, 900)}`).join("\n\n");
      const fmt = type === "essay"
        ? `[{"question":"...","pages":"112","modelAnswer":"markdown with $LaTeX$"}]`
        : `[{"qEn":"...","qAr":"...","optionsEn":["A","B","C","D"],"answer":0,"page":112,"expAr":"..."}]`;
      const prompt = `Generate ${n} NEW ${type === "essay" ? "essay" : "multiple-choice (4 options, one correct, near-miss distractors)"} questions in Prof. Elmogy's Quiz-1 style (stems lifted from the notes' sentences/captions, definitions, steps, formulas) ONLY from these notes excerpts of chapter(s) ${chs.join(", ")}. Cite the page. Return ONLY a JSON array, no prose, no code fence. Format: ${fmt}\n\nNOTES:\n${sample}`;
      const btns = document.querySelectorAll(`.inline-quiz[data-iq="${msgId}"] .iq-foot button`);
      btns.forEach(b => b.disabled = true);
      try {
        const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt, context: "You are a strict exam-question generator. Output valid JSON only." }) });
        const data = res.ok ? await res.json() : null;
        const txt = String(data?.reply || "");
        const jm = txt.match(/\[[\s\S]*\]/);
        let arr = jm ? JSON.parse(jm[0]) : [];
        const stamp = Date.now().toString(36);
        let aiItems = [];
        if (type === "mcq") {
          arr = arr.filter(o => o && o.qEn && Array.isArray(o.optionsEn) && o.optionsEn.length === 4 && Number.isInteger(o.answer) && o.answer >= 0 && o.answer < 4);
          aiItems = arr.slice(0, n).map((o, i) => ({ k: "m", q: { id: `ai_${stamp}_${i}`, chapter: chs.length === 1 ? chs[0] : (Number(o.chapter) || chs[0]), page: Number(o.page) || "?", qEn: String(o.qEn), qAr: String(o.qAr || ""), optionsEn: o.optionsEn.map(String), optionsAr: o.optionsEn.map(String), answer: o.answer, expAr: String(o.expAr || ""), source: "ai_generated", category: "theory" } }));
        } else {
          arr = arr.filter(o => o && o.question && o.modelAnswer);
          aiItems = arr.slice(0, n).map((o, i) => ({ k: "e", q: { id: `ai_${stamp}_${i}`, chapter: chs.length === 1 ? chs[0] : chs[0], code: "AI", priority: "", pages: String(o.pages || "?"), question: String(o.question), modelAnswer: String(o.modelAnswer), whyPredicted: "AI" } }));
        }
        if (!aiItems.length) throw new Error("no items");
        const bot = {
          id: "msg_" + Date.now() + "_ai", role: "assistant", timestamp: Date.now(), model: data.model || "",
          text: `🤖 **${aiItems.length} سؤال جديد اتولدوا بالذكاء الاصطناعي** من صفحات المذكرة (${msg.inlineQuiz.label}).\n\n⚠️ أسئلة الـ AI ممكن يكون فيها غلطة: لو حاجة مش مظبوطة ارجع لرقم الصفحة في المذكرة.`,
          inlineQuiz: { type, chapter: req.chapter, label: msg.inlineQuiz.label + " (AI)", aiItems, req }
        };
        await window.DIPAgent.saveMessage(bot);
        window.DIPAgent.renderChatHistory();
        if (window.DIPAgentUI) window.DIPAgentUI.scrollToMessage(bot.id);
      } catch (e) {
        alert("معرفتش أولّد أسئلة جديدة دلوقتي (السيرفر أو النت). الأسئلة اللي في البنك شغالة عادي.");
      } finally { btns.forEach(b => b.disabled = false); }
    },

    // ---------------------------------------------------------------- patching
    patch() {
      const app = window.DIPApp, agent = window.DIPAgent;
      if (!app || app._plusPatched) return;
      app._plusPatched = true;
      app._origFilter = app.filterQuestionsForCustomQuiz.bind(app);
      app.filterQuestionsForCustomQuiz = (ch, cat, cnt, kw) => X.pickMCQ(ch, cat, cnt, kw);

      const origRender = app.renderExamCenter.bind(app);
      app.renderExamCenter = function () { origRender(); X.enhanceExamCenter(); };

      app.quickTestOnSection = function (chId, secCode) {
        this.switchTab("exams");
        const pool = (window.DIP_QUESTIONS || []).filter(q => Number(q.chapter) === Number(chId) && !this.isPastExam(q));
        const sec = pool.filter(q => String(secCode).includes(q.section) || String(q.section).includes(String(secCode).split(" ")[0]));
        const sel = shuffle(sec.length >= 4 ? sec : pool).slice(0, 8);
        this.startQuizSession(sel, `اختبار سريع على القسم ${secCode} (Chapter ${chId})`, "practice");
      };
      app.startChapterExam = function (chId) {
        this.switchTab("exams");
        const qs = X.pickMCQ(String(chId), "all", 15);
        this.startQuizSession(qs, `امتحان شامل على Chapter ${chId} (${qs.length} سؤال)`, "practice");
      };
      app.launchCustomQuizFromDropdowns = function () {
        const ch = document.getElementById("quiz-ch-select")?.value || "all";
        const cat = document.getElementById("quiz-cat-select")?.value || "all";
        const cnt = parseInt(document.getElementById("quiz-cnt-select")?.value || "10", 10);
        const mode = document.getElementById("quiz-mode-select")?.value || "practice";
        const type = document.getElementById("quiz-type-select")?.value || "mcq";
        if (type === "essay") { const es = X.pickEssays(ch, cnt); return X.startEssayExam(es, `امتحان مقالي — ${chapterLabel(chaptersOf(ch)) || ch} (${es.length} سؤال)`, { timed: mode === "timed" }); }
        if (cat === "real_quiz") return this.startRealQuiz1(mode);
        if (cat === "real_midterm") return this.startRealMidterm(mode);
        const qs = X.pickMCQ(ch, cat, cnt);
        const catText = { past_exam: "⚠️ أرشيف دكتور السنة الماضية", theory: "نظري", math: "مسائل وقوانين", tf: "صح وغلط" }[cat] || "شامل";
        this.startQuizSession(qs, `اختبار ${chapterLabel(chaptersOf(ch)) || "أرشيف"} (${catText} — ${qs.length} سؤال)`, mode);
      };
      app.launchCustomQuizFromPrompt = function () {
        const input = document.getElementById("custom-quiz-nl-input");
        const raw = (input?.value || "").trim();
        if (!raw) return this.launchCustomQuizFromDropdowns();
        const r = X.parseRequest(raw + " اسئلة", { force: true });
        const mode = document.getElementById("quiz-mode-select")?.value || "practice";
        if (r && r.real) return r.which === "mid" ? this.startRealMidterm(mode) : this.startRealQuiz1(mode);
        if (!r) return this.launchCustomQuizFromDropdowns();
        if (r.type === "essay" || r.type === "both") {
          const es = X.pickEssays(r.chapter, r.count, { prio: r.prio, kw: r.kw });
          return X.startEssayExam(es, `امتحان مقالي: "${raw}" (${es.length} سؤال)`);
        }
        const qs = X.pickMCQ(r.chapter, r.category, r.count, r.kw);
        this.startQuizSession(qs, `امتحان مخصص: "${raw}" (${qs.length} سؤال)`, mode);
      };
      app.launchCustomQuizFromAgent = function (cfg) {
        cfg = cfg || {};
        if (cfg.category === "real_quiz") return this.startRealQuiz1("practice");
        if (cfg.category === "real_midterm") return this.startRealMidterm("practice");
        this.switchTab("exams");
        if (cfg.type === "essay") { const es = X.pickEssays(cfg.chapter, cfg.count); return X.startEssayExam(es, `امتحان مقالي من الشات (${es.length} سؤال)`); }
        const qs = X.pickMCQ(cfg.chapter, cfg.category, cfg.count, cfg.topicKeyword);
        this.startQuizSession(qs, `اختبار مخصص من الـ Agent (${qs.length} سؤال)`, "practice");
      };
      // Progress per chapter: sections + MCQs + essays (all chapters now have both)
      app.getChapterMasteryPct = function (chId) {
        const ch = (window.DIP_CHAPTERS || []).find(c => c.id === chId);
        if (!ch) return 0;
        const secR = ch.sections.length ? ch.sections.filter(s => this.student.masteredSections.includes(s.id)).length / ch.sections.length : 0;
        const qs = (window.DIP_QUESTIONS || []).filter(q => q.chapter === chId && q.source !== "past_exam");
        const qR = qs.length ? Math.min(1, qs.filter(q => this.student.answeredQuestions[q.id]?.correct).length / Math.min(15, qs.length)) : 0;
        const es = (window.DIP_ESSAYS || []).filter(e => e.chapter === chId);
        const eR = es.length ? es.filter(e => (this.student.essaysReviewed || []).includes(e.id)).length / es.length : 0;
        return Math.min(100, Math.round((secR * 0.4 + qR * 0.3 + eR * 0.3) * 100));
      };

      if (agent && !agent._plusPatched) {
        agent._plusPatched = true;
        const origGen = agent.generateProfessorResponse.bind(agent);
        agent.generateProfessorResponse = async function (userText, attachedImg, ocrText, opts = {}) {
          if (!attachedImg && !(opts.files || []).length && !opts.skipIntent) {
            const r = X.handleChatRequest(userText);
            if (r) return r;
          }
          return origGen(userText, attachedImg, ocrText, opts);
        };
      }
      // Re-render the exam center if it's already on screen
      try { if (document.getElementById("quiz-ch-select")) X.enhanceExamCenter(); } catch (e) {}
    }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => X.patch());
  else X.patch();
  // app.js inits on DOMContentLoaded too; make sure the exam center gets the new options after it renders
  window.addEventListener("dip-ready", () => { X.patch(); X.enhanceExamCenter(); });
})();
