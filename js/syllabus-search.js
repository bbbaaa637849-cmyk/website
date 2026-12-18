/* ============================================================
   syllabus-search.js — DIPSearch: how the AI professor finds the right part of the syllabus.
   Loaded after the data files and before agent.js.
   - Ranks (BM25) over: the course pack (js/data-course-pack.js), the notes pages 6–201,
     the 15 real Quiz 1 questions, the predicted questions and the predicted essays.
   - Understands Arabic / Egyptian / misspelled terms (CONCEPTS below).
   - Understands direct references: page, chapter, figure, example, Quiz 1 question number.
   - Follow-ups ("طيب ليه؟", "مثال تاني") search with the previous question.
   ============================================================ */
window.DIPSearch = (function () {
  "use strict";

  // [spellings the student may use (normalized, matched as word starts), English terms of the notes]
  const CONCEPTS = [
    [["لابلاس", "laplac"], "laplacian isotropic second derivative"],
    [["سوبل", "سوبيل", "sobel"], "sobel gradient"],
    [["بريويت", "برويت", "prewitt"], "prewitt gradient"],
    [["روبرت", "robert"], "roberts cross gradient"],
    [["كاني", "canny"], "canny hysteresis suppression"],
    [["جراديانت", "جرادينت", "gradient"], "gradient magnitude"],
    [["ميل"], "gradient"],
    [["مشتق", "derivative"], "derivative first second ramp step"],
    [["شارب", "حده", "توضيح الحواف", "sharpen"], "sharpening highpass derivative"],
    [["انشارب", "unsharp", "هاي بوست", "هايبوست", "highboost", "high boost", "high-boost"], "unsharp masking highboost"],
    [["تنعيم", "سموث", "smooth", "بلير", "blur"], "smoothing lowpass blurring"],
    [["جاوس", "جاوسيان", "جاوسي", "gauss"], "gaussian"],
    [["بوكس", "box"], "box kernel averaging"],
    [["ميديان", "وسيط", "median"], "median order-statistic"],
    [["ملح", "سولت", "salt", "pepper", "بيبر", "impulse"], "salt pepper impulse noise"],
    [["هيستو", "هستو", "histogram", "equaliz"], "histogram equalization"],
    [["جاما", "gamma"], "gamma power-law"],
    [["لوغاريتم", "لوج", "log transform"], "log transformation dynamic range"],
    [["نيجاتيف", "سالب الصوره", "negative"], "negative"],
    [["كونتراست", "تباين", "contrast"], "contrast stretching"],
    [["بت بلين", "bit plane", "bit-plane", "bitplane"], "bit-plane slicing"],
    [["سلايس", "slicing"], "slicing intensity-level"],
    [["كونفول", "كونفلو", "التفاف", "convol"], "convolution kernel rotated"],
    [["كوريل", "ارتباط", "correl"], "correlation kernel"],
    [["كيرنل", "كرنل", "ماسك", "kernel", "mask"], "kernel mask"],
    [["بادينج", "بادنج", "pad"], "padding zero mirror wraparound"],
    [["سيبرابل", "separab"], "separable separability"],
    [["فورير", "فوريير", "fourier"], "fourier transform"],
    [["دي اف تي", "dft"], "dft discrete fourier transform"],
    [["تردد", "frequency"], "frequency domain"],
    [["مركب", "complex", "بولار", "polar", "euler", "اويلر"], "complex polar المركبه magnitude angle euler"],
    [["سبكترم", "سبيكترم", "spectrum", "الطيف الترددي"], "spectrum power phase"],
    [["فيز", "phase"], "phase angle spectrum"],
    [["توسيط", "سنتر", "centering", "shift"], "centering translation"],
    [["لو باس", "لوباس", "lowpass", "low pass", "low-pass", "lpf"], "lowpass"],
    [["هاي باس", "هايباس", "highpass", "high pass", "high-pass", "hpf"], "highpass"],
    [["ilpf", "ايديال", "مثالي", "ideal"], "ideal ilpf ringing"],
    [["glpf"], "glpf gaussian lowpass"],
    [["blpf", "باترورث", "بترورث", "بتروورث", "butterworth"], "butterworth blpf order"],
    [["ringing", "رينج", "رنين", "سينك", "sinc"], "ringing sinc lobes"],
    [["امفاسيز", "امفسيز", "emphasis"], "high-frequency emphasis"],
    [["نوتش", "notch"], "notch reject"],
    [["باند", "band"], "bandreject bandpass"],
    [["مواريه", "موريه", "moire"], "moire notch"],
    [["ضوضاء", "نويز", "تشويش", "noise"], "noise"],
    [["رايلي", "ريلي", "rayleigh"], "rayleigh noise"],
    [["ايرلانج", "erlang"], "erlang gamma noise"],
    [["اكسبون", "exponential"], "exponential noise"],
    [["يونيفورم", "uniform"], "uniform"],
    [["بريودك", "دوري", "دوريه", "periodic"], "periodic noise spectrum"],
    [["استرجاع", "استعاده", "ريستور", "restor"], "restoration degradation"],
    [["تحسين", "انهانس", "enhanc"], "enhancement subjective"],
    [["تلف", "ديجراد", "degrad"], "degradation function"],
    [["هارمونيك", "harmonic", "كونترا", "contraharm"], "harmonic contraharmonic mean"],
    [["جيومتر", "geometric"], "geometric mean"],
    [["متوسط", "mean filter"], "mean arithmetic average"],
    [["ادابتف", "ادبتيف", "adaptive", "متكيف"], "adaptive local median"],
    [["الفا تريم", "alpha"], "alpha-trimmed"],
    [["ميد بوينت", "midpoint"], "midpoint"],
    [["وينر", "فينر", "wiener"], "wiener minimum mean square error"],
    [["انفرس", "عكسي", "inverse"], "inverse"],
    [["ترب", "توربيولانس", "turbulence"], "atmospheric turbulence"],
    [["سيجمن", "تقسيم", "segment"], "segmentation region"],
    [["نقطه", "نقط", "point detect"], "point detection"],
    [["خطوط", "line detect"], "line detection"],
    [["حواف", "حافه", "ايدج", "edge"], "edge detection"],
    [["عتبه", "ثريشولد", "ثرشولد", "threshold"], "threshold thresholding global"],
    [["ريجون", "جروينج", "growing"], "region growing seeds"],
    [["سبليت", "ميرج", "split", "merg", "quadtree"], "splitting merging quadtree"],
    [["ووتر", "واترشيد", "watershed", "مستجمع"], "watershed catchment dam flooding"],
    [["عينات", "سامبل", "sampl"], "sampling"],
    [["تكميم", "كوانت", "quanti"], "quantization"],
    [["ريزول", "دقه", "resolution"], "resolution spatial intensity"],
    [["كونتور", "contour"], "false contouring"],
    [["انتربول", "استيفاء", "interpol"], "interpolation nearest bilinear bicubic"],
    [["جيران", "نيبور", "neighb"], "neighbors neighborhood"],
    [["تجاور", "ادجاس", "adjacen"], "adjacency m-adjacency path"],
    [["مسافه", "مسافات", "distance", "city block", "chess"], "distance euclidean city-block chessboard"],
    [["حدود", "boundary"], "boundary border"],
    [["حساس", "سينسور", "sensor"], "sensor array strip"],
    [["تخزين", "مساحه الصوره", "بايت", "ميجابايت", "كام بت", "storage", "byte"], "storage التخزين bits bytes"],
    [["خطوات الفلتر", "filtering steps", "steps of filter"], "خطوات filtering padded transform"],
    [["الين", "اليسنج", "alias"], "aliasing"],
    [["بيت", "بوزيترون", "positron"], "pet positron emission"],
    [["اشعه", "سينيه", "x-ray", "xray"], "x-ray"],
    [["كهرومغناط", "electromagnetic"], "electromagnetic spectrum"],
    [["مكونات", "component"], "components system"],
    [["عين", "eye", "ويبر", "weber"], "eye retina brightness"],
    [["انواع الصور", "binary", "indexed"], "binary greyscale rgb indexed"]
  ];

  const STOP = new Set(("اشرح اشرحلي اشرحلى شرح لي ليا فهمني فهمنى وضح وضحلي قولي قول ايه اي ازاي ليه يعني هو هي هما ده دي دا دول اللي الي في من علي على عن مع كل كلها بتاع بتاعت بتاعه عاوز عايز عاوزك ممكن لو سمحت طيب تمام بس كمان برضه انا انت احنا مش ما لا نعم و او ولا بين فرق الفرق قارن مقارنه مثال بمثال مساله حل سؤال اسئله الدكتور المذكره الماده المنهج شابتر شبتر فصل صفحه باختصار بالتفصيل اكتر تاني تانيه كده حاجه عند هل كام امتي فين مين " +
    "the a an of and or in is are was be to for on with by at as it its this that these those what how why when which explain give me please between difference compare example question chapter page from can do does we you i").split(/\s+/));

  const normAr = t => String(t || "").toLowerCase()
    .replace(/[ً-ٰٟـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/پ/g, "ب").replace(/ڤ/g, "ف").replace(/[چگ]/g, "ج").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
    .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
  const stopNorm = new Set([...STOP].map(normAr));

  function stem(w) {
    if (/^[a-z]/.test(w)) {
      if (w.length > 5) w = w.replace(/(ing|ed)$/, "");
      return w.length > 3 ? w.replace(/s$/, "") : w;
    }
    if (w.length > 4) w = w.replace(/^(وال|بال|كال|فال|لل|ال)/, "").replace(/(.{3})(ات|ه)$/, "$1");
    return w;
  }
  // Content words only: stop words, formulas' single letters and plain numbers are left out
  function tokens(text) {
    return normAr(text).replace(/\\[a-z]+/g, " ").split(/[^a-z0-9ء-ي]+/)
      .filter(w => w.length > 1 && !/^\d+$/.test(w) && !stopNorm.has(w)).map(stem).filter(w => w.length > 1 && !stopNorm.has(w));
  }

  // Query → Map(term → weight). Concepts weigh more than the plain words.
  function queryTerms(text) {
    const n = " " + normAr(text).replace(/[^a-z0-9ء-ي\-]+/g, " ") + " ";
    const terms = new Map();
    const add = (t, w) => terms.set(t, Math.max(terms.get(t) || 0, w));
    let concepts = 0;
    for (const [aliases, en] of CONCEPTS) {
      const hit = aliases.some(a => {
        const at = normAr(a);
        return /^[a-z]/.test(at) ? n.includes(" " + at) || n.includes("-" + at) : new RegExp(`[ ](?:و|ب|ل|ف|ك)?(?:ال|لل)?${at}`).test(n);
      });
      if (!hit) continue;
      concepts++;
      en.split(" ").forEach((t, i) => tokens(t).forEach(x => add(x, i === 0 ? 1.6 : 0.8)));
    }
    const words = tokens(text);
    words.forEach(w => add(w, 1));
    return { terms, concepts, words };
  }

  function buildIndex(docs) {
    const df = new Map();
    let total = 0;
    const items = docs.map(d => {
      const tf = new Map();
      const put = (t, k) => tokens(t).forEach(w => tf.set(w, (tf.get(w) || 0) + k));
      put(d.title, 3); put(d.body, 1);
      let len = 0;
      tf.forEach(v => { len += v; });
      tf.forEach((_, w) => df.set(w, (df.get(w) || 0) + 1));
      total += len;
      return { ref: d.ref, tf, len };
    });
    return { items, df, avg: total / Math.max(1, items.length) || 1 };
  }
  function rank(index, terms, boost) {
    const N = index.items.length, out = [];
    for (const it of index.items) {
      let s = 0;
      terms.forEach((w, t) => {
        const f = it.tf.get(t);
        if (!f) return;
        const n = index.df.get(t);
        s += w * Math.log(1 + (N - n + 0.5) / (n + 0.5)) * (f * 2.2) / (f + 1.2 * (0.35 + 0.65 * it.len / index.avg));
      });
      if (s > 0 && boost) s *= boost(it.ref);
      if (s > 0) out.push({ ref: it.ref, score: s });
    }
    return out.sort((a, b) => b.score - a.score);
  }

  let idx = null;
  function indexes() {
    if (idx) return idx;
    const pack = window.DIP_COURSE_PACK || [];
    const quiz = (window.DIP_REAL_QUIZ1 || []).concat(window.DIP_REAL_MIDTERM || []);
    idx = {
      pack: buildIndex(pack.map(s => ({ ref: s, title: s.title, body: s.text }))),
      pages: buildIndex((window.DIP_TEXTBOOK_PAGES || []).map(p => ({ ref: p, title: "", body: p.text }))),
      quiz: buildIndex(quiz.map(q => ({ ref: q, title: q.qEn, body: `${q.qAr} ${q.expEn}` }))),
      bank: buildIndex((window.DIP_QUESTIONS || []).filter(q => q.source !== "past_exam" && q.source !== "real_quiz" && q.source !== "real_midterm")
        .map(q => ({ ref: q, title: q.qEn, body: `${q.qAr} ${q.expEn} ${q.topic || ""}` }))),
      essays: buildIndex((window.DIP_ESSAYS || []).map(e => ({ ref: e, title: e.question, body: e.modelAnswer.slice(0, 900) })))
    };
    return idx;
  }

  const AR_ORD = { "الاول": 1, "التاني": 2, "الثاني": 2, "التالت": 3, "الثالث": 3, "الرابع": 4, "الخامس": 5, "السادس": 6 };
  // Direct references written in the question
  function references(text) {
    const n = normAr(text), r = { pages: [], chapters: [], quiz: [], figure: null, example: null };
    for (const m of n.matchAll(/(?:صفحه|صفحات|صـ?|page|pages|pp?\.?)\s*(\d{1,3})(?:\s*(?:-|–|ل|الي|to)\s*(\d{1,3}))?(?!\d)/g)) {
      const a = +m[1], b = m[2] ? +m[2] : a;
      for (let p = a; p <= b && p < a + 5; p++) if (p >= 6 && p <= 201) r.pages.push(p);
    }
    for (const m of n.matchAll(/(?:شابتر|شبتر|الفصل|فصل|chapter|ch\.?)\s*([1-6])(?!\d)/g)) r.chapters.push(+m[1]);
    for (const m of n.matchAll(/(?:شابتر|شبتر|الفصل|فصل)\s+(ال[ء-ي]+)/g)) if (AR_ORD[m[1]]) r.chapters.push(AR_ORD[m[1]]);
    if (/(كويز|quiz)/.test(n)) for (const m of n.matchAll(/(?:سؤال|السؤال|سوال|السوال|question|q)\s*(?:رقم\s*)?(\d{1,2})(?!\d)/g)) if (+m[1] >= 1 && +m[1] <= 15) r.quiz.push(+m[1]);
    let m;
    if ((m = n.match(/(?:شكل|الشكل|figure|fig\.?)\s*([1-6]\.\d{1,2})/))) r.figure = m[1];
    if ((m = n.match(/(?:مثال|example|ex\.?)\s*([1-6]\.\d{1,2})/))) r.example = m[1];
    r.chapters = [...new Set(r.chapters)];
    return r;
  }

  const pageList = s => {
    const out = [];
    String(s || "").split(/[^\d-]+/).forEach(x => { const [a, b] = x.split("-").map(Number); for (let p = a; p && p <= (b || a) && out.length < 40; p++) out.push(p); });
    return out;
  };

  // The part of a page that answers the question, not always its first lines
  function excerpt(text, terms, max) {
    const clean = String(text || "").replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim();
    if (clean.length <= max) return clean;
    const lines = clean.split("\n");
    const val = lines.map(l => { let s = 0; new Set(tokens(l)).forEach(w => { s += terms.get(w) || 0; }); return s; });
    let best = 0, bestScore = -1;
    for (let i = 0; i < lines.length; i++) {
      let len = 0, s = 0;
      for (let j = i; j < lines.length && len + lines[j].length < max; j++) { len += lines[j].length + 1; s += val[j]; }
      if (s > bestScore + 1e-9) { bestScore = s; best = i; }
    }
    let out = "", j = best;
    while (j < lines.length && out.length + lines[j].length < max) out += lines[j++] + "\n";
    return (best ? "… " : "") + (out.trim() || clean.slice(0, max)) + (j < lines.length ? " …" : "");
  }

  const isFollowUp = (text, q) => {
    const n = normAr(text).trim();
    if (n.length > 160) return false;
    const pointing = /^(طيب|طب|ليه|ازاي|يعني|كمل|وضح|فهمني|مثال|هات مثال|حل|بسط|فصل|اشرح(لي)? (ده|دي|اكتر|تاني)|مش فاهم|وليه|وازاي|why|how so|example|more|continue)/.test(n) || /(اللي فات|اللي قلته|اللي قولته|الكلام ده|النقطه دي|الجزء ده|المعادله دي)/.test(n);
    return q.concepts === 0 && (pointing || q.words.length <= 1);
  };

  /* Main entry. history = chat messages before this question.
     inFile: the question is about an uploaded file, so "page 12" is a page of that file, not of the notes. */
  function search(text, { history = [], extra = "", inFile = false } = {}) {
    const ix = indexes();
    let q = queryTerms(`${text}\n${extra}`);
    const refs = references(text);
    if (inFile) { refs.pages = []; history = []; }
    const direct = refs.pages.length || refs.chapters.length || refs.quiz.length || refs.figure || refs.example;
    let followUp = false;
    let recentPages = [];
    if (!direct && isFollowUp(text, q)) {
      const before = history.filter(m => m.role === "user" && m.text);
      for (let i = before.length - 1, used = 0; i >= 0 && used < 3; i--, used++) {
        const prev = queryTerms(before[i].text), pr = references(before[i].text);
        prev.terms.forEach((w, t) => q.terms.set(t, Math.max(q.terms.get(t) || 0, w * 0.8)));
        followUp = true;
        if (pr.chapters.length && !refs.chapters.length) refs.chapters = pr.chapters;
        if (prev.concepts || pr.pages.length) { if (pr.pages.length) refs.pages = pr.pages; break; }
      }
      const lastBot = [...history].reverse().find(m => m.role === "assistant" && (m.matchedPages || []).length);
      recentPages = lastBot ? lastBot.matchedPages : [];
    }

    const inCh = c => !refs.chapters.length || refs.chapters.includes(Number(c));
    const pagesAll = window.DIP_TEXTBOOK_PAGES || [];
    const want = new Set(refs.pages);
    for (const [key, re] of [["figure", v => new RegExp(`Fig(?:ure|\\.)?\\s*${v.replace(".", "\\.")}(?!\\d)`, "i")], ["example", v => new RegExp(`Example\\s*${v.replace(".", "\\.")}(?!\\d)`, "i")]]) {
      if (refs[key]) pagesAll.filter(p => re(refs[key]).test(p.text)).slice(0, 2).forEach(p => want.add(p.page));
    }
    const quiz = refs.quiz.map(i => (window.DIP_REAL_QUIZ1 || [])[i - 1]).filter(Boolean);
    quiz.forEach(x => queryTerms(x.qEn).terms.forEach((w, t) => q.terms.set(t, Math.max(q.terms.get(t) || 0, w))));

    const wide = refs.chapters.length > 0 && q.concepts === 0 && q.words.length <= 2 && !want.size;   // "اشرح شابتر 5"
    const packHits = rank(ix.pack, q.terms, s => (s.ch === 0 ? 0.7 : s.pages ? 1 : 0.6) * (inCh(s.ch) ? 1 : 0.25) * (want.size && pageList(s.pages).some(p => want.has(p)) ? 2 : 1));
    const topPackPages = new Set(packHits.slice(0, 2).flatMap(h => pageList(h.ref.pages)));
    const pageHits = rank(ix.pages, q.terms, p => (inCh(p.chapter) ? 1 : 0.25) * (topPackPages.has(p.page) ? 1.8 : 1) * (recentPages.includes(p.page) ? 1.3 : 1));

    const asked = [...want].map(n => pagesAll.find(p => p.page === n)).filter(Boolean).slice(0, 4);
    const best = pageHits.length ? pageHits[0].score : 0;
    const others = pageHits.filter(h => !want.has(h.ref.page) && h.score > best * 0.45).map(h => h.ref);
    const topPages = wide ? [] : [...asked, ...others].slice(0, Math.max(asked.length, asked.length ? 3 : 4));

    let sections = packHits.filter((h, i) => h.score > packHits[0].score * (i ? 0.5 : 0)).slice(0, 3).map(h => h.ref);
    if (want.size) {
      const exact = (window.DIP_COURSE_PACK || []).filter(s => pageList(s.pages).some(p => want.has(p)));
      sections = [...new Set([...exact, ...sections])].slice(0, 3);
    }
    if (wide) sections = (window.DIP_COURSE_PACK || []).filter(s => refs.chapters.includes(s.ch));

    const realQs = [...new Set([...quiz, ...rank(ix.quiz, q.terms).filter(h => h.score > 6).slice(0, 2).map(h => h.ref)])].slice(0, 3);
    const bank = rank(ix.bank, q.terms, x => inCh(x.chapter) ? 1 : 0.2).filter(h => h.score > 6).slice(0, 2);
    const essays = rank(ix.essays, q.terms, e => (inCh(e.chapter) ? 1 : 0.2) * (e.priority === "Critical" ? 1.15 : 1)).filter(h => h.score > 5).slice(0, 2);
    const strong = wide || direct || (packHits[0] && packHits[0].score > 3) || best > 4;
    return { terms: q.terms, refs, wide, followUp, strong: !!strong, topPages, sections, realQs, bank, essays };
  }

  // One line per section: lets the model place any question in the syllabus
  let mapText = "";
  function syllabusMap() {
    if (mapText) return mapText;
    const by = {};
    (window.DIP_COURSE_PACK || []).filter(s => s.ch && s.pages && s.w).forEach(s => (by[s.ch] = by[s.ch] || []).push(`${s.title.replace(/\(Q[^)]*\)|\([^)]*الكويز\)/g, "").trim()} (${s.pages})`));
    mapText = Object.keys(by).map(c => `Ch${c}: ${by[c].join(" · ")}`).join("\n");
    return mapText;
  }

  /* Ranks the parts of an uploaded document against the question (used by agent-files.js) */
  function rankParts(parts, text) {
    const q = queryTerms(text);
    if (!q.terms.size) return [];
    return rank(buildIndex(parts.map((p, i) => ({ ref: i, title: "", body: p }))), q.terms).map(h => h.ref);
  }

  return { search, excerpt, references, syllabusMap, rankParts, queryTerms, tokens, normAr, reset() { idx = null; mapText = ""; } };
})();
