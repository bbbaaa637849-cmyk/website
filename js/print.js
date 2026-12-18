/* print.js — DIPPrint: printable / PDF versions of quizzes, essays and chapter packs.
   Opens a clean A4 page (questions first, answer key + model answers at the end) and calls print(),
   so "Save as PDF" works on phones and desktops, offline too (KaTeX is served locally). */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const md = s => (window.DIPApp && window.DIPApp.renderEssayMarkdown) ? window.DIPApp.renderEssayMarkdown(s) : esc(s);
  const L = i => String.fromCharCode(65 + i);
  const CH = { 1: "Introduction", 2: "Digital Image Fundamentals", 3: "Intensity Transformations & Spatial Filtering", 4: "Filtering in the Frequency Domain", 5: "Image Restoration", 6: "Image Segmentation" };

  const CSS = `
    @page { size: A4; margin: 14mm 13mm; }
    * { box-sizing: border-box; }
    body { font-family: "IBM Plex Sans Arabic", "Segoe UI", Tahoma, Arial, sans-serif; color: #111; line-height: 1.55; font-size: 11.5pt; margin: 0; }
    .wrap { max-width: 190mm; margin: 0 auto; padding: 6mm 0; }
    header { border-bottom: 2px solid #4f46e5; padding-bottom: 6px; margin-bottom: 10px; }
    h1 { font-size: 17pt; margin: 0 0 2px; }
    h2 { font-size: 13.5pt; margin: 18px 0 8px; color: #312e81; border-bottom: 1px solid #c7d2fe; padding-bottom: 3px; page-break-after: avoid; }
    .sub { color: #555; font-size: 9.5pt; }
    .warn { background: #fff7ed; border: 1px solid #fdba74; border-radius: 6px; padding: 6px 10px; font-size: 9.5pt; margin: 8px 0; }
    .q { page-break-inside: avoid; margin: 0 0 11px; padding: 7px 9px; border: 1px solid #e5e7eb; border-radius: 6px; }
    .qh { font-size: 9pt; color: #555; margin-bottom: 3px; }
    .stem { direction: ltr; text-align: left; font-weight: 600; }
    .ar { direction: rtl; text-align: right; color: #444; font-size: 10pt; }
    ol.opts { direction: ltr; text-align: left; list-style: upper-alpha; margin: 4px 0 0 22px; padding: 0; }
    ol.opts li { margin: 2px 0; }
    .lines { border-bottom: 1px dotted #bbb; height: 22px; }
    .key { direction: ltr; display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px 10px; font-size: 10.5pt; }
    .model { direction: ltr; text-align: left; page-break-inside: auto; }
    .model table, .md-table { border-collapse: collapse; width: 100%; font-size: 9.5pt; margin: 6px 0; }
    .model th, .model td, .md-table th, .md-table td { border: 1px solid #cbd5e1; padding: 3px 5px; vertical-align: top; }
    .exp { font-size: 9.5pt; color: #333; direction: rtl; text-align: right; }
    .katex { font-size: 1.02em; }
    .noprint { position: fixed; top: 8px; left: 8px; z-index: 9; }
    .noprint button { font: inherit; padding: 8px 14px; border-radius: 8px; border: 0; background: #4f46e5; color: #fff; cursor: pointer; }
    @media print { .noprint { display: none; } }
  `;

  const P = window.DIPPrint = {
    baseHref() { try { return location.href.replace(/[#?].*$/, "").replace(/[^/]*$/, ""); } catch (e) { return ""; } },

    header(title, sub) {
      return `<header><h1>${esc(title)}</h1>
        <div class="sub">DIP — Prof. Dr. Mohammed Elmogy • Mansoura FCI 2026/27 • DIP Master Hub</div>
        ${sub ? `<div class="sub">${esc(sub)}</div>` : ""}</header>
        <div class="warn">🔮 <b>أسئلة متوقعة من المنصة — مش من الدكتور.</b> اتعملت من مذكرة د. الموجي وبنفس أسلوب Quiz 1، وكل سؤال معاه رقم الصفحة. الأسئلة الحقيقية الوحيدة هي Quiz 1.</div>`;
    },
    mcqHTML(q, n) {
      return `<div class="q"><div class="qh">Q${n} • Ch.${q.chapter} • p.${q.page}${q.source === "real_quiz" ? " • ✅ Quiz 1 (real)" : q.source === "real_midterm" ? " • ✅ Midterm (real)" : ""}</div>
        <div class="stem">${esc(q.qEn)}</div>${q.qAr ? `<div class="ar">${esc(q.qAr)}</div>` : ""}
        <ol class="opts">${q.optionsEn.map(o => `<li>${esc(o)}</li>`).join("")}</ol></div>`;
    },
    essayQHTML(e, n, withLines) {
      return `<div class="q"><div class="qh">Q${n} • Essay • Ch.${e.chapter} • pp.${esc(e.pages)}${e.priority ? " • " + esc(e.priority) : ""}</div>
        <div class="stem">${md(e.question)}</div>${withLines ? '<div class="lines"></div><div class="lines"></div><div class="lines"></div>' : ""}</div>`;
    },
    keyHTML(mcqs, startNum) {
      if (!mcqs.length) return "";
      return `<h2>مفتاح الإجابة — Answer key (MCQ)</h2><div class="key">${mcqs.map((q, i) => `<div>Q${(startNum[i] || i + 1)}: <b>${L(q.answer)}</b></div>`).join("")}</div>
        <h2>شرح الإجابات</h2>${mcqs.map((q, i) => `<div class="q"><div class="qh">Q${startNum[i] || i + 1} • p.${q.page}</div><div class="stem">${L(q.answer)}) ${esc(q.optionsEn[q.answer])}</div><div class="exp">${esc(q.expAr || "")}</div></div>`).join("")}`;
    },
    modelsHTML(essays, nums) {
      if (!essays.length) return "";
      return `<h2>الإجابات النموذجية — Model answers (Essays)</h2>${essays.map((e, i) => `<div class="q"><div class="qh">Q${nums[i]} • pp.${esc(e.pages)}</div><div class="stem">${md(e.question)}</div><div class="model">${md(e.modelAnswer)}</div></div>`).join("")}`;
    },

    // items: [{k:"m", q} | {k:"e", e}]
    buildHTML(items, title, sub) {
      items = items.filter(it => it && (it.q || it.e));
      let n = 0; const mcqs = [], mN = [], ess = [], eN = [];
      const body = items.map(it => {
        n++;
        if (it.k === "m") { mcqs.push(it.q); mN.push(n); return this.mcqHTML(it.q, n); }
        ess.push(it.e); eN.push(n); return this.essayQHTML(it.e, n, true);
      }).join("");
      return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${esc(title)}</title>
        <base href="${this.baseHref()}">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="stylesheet" href="vendor/katex/katex.min.css">
        <style>${CSS}</style></head><body><div class="noprint"><button onclick="print()">🖨️ حفظ PDF / طباعة</button></div><div class="wrap">
        ${this.header(title, sub)}
        <h2>الأسئلة — Questions (${items.length})</h2>${body}
        <div style="page-break-before:always"></div>
        ${this.keyHTML(mcqs, mN)}${this.modelsHTML(ess, eN)}
        </div>
        <script src="vendor/katex/katex.min.js"><\/script><script src="vendor/katex/contrib/auto-render.min.js"><\/script>
        <script>window.addEventListener("load",function(){try{renderMathInElement(document.body,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false});}catch(e){}document.body.dataset.ready="1";if(window.__autoPrint)setTimeout(function(){print()},400);});<\/script>
        </body></html>`;
    },

    open(html) {
      const w = window.open("", "_blank");
      if (!w) { // popup blocked: download as .html the student can open & print
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
        a.download = "DIP-questions.html"; a.click();
        return;
      }
      w.document.open(); w.document.write(html.replace("<body>", "<body><script>window.__autoPrint=1<\/script>")); w.document.close();
    },

    printMixed(items, title) { this.open(this.buildHTML(items, title)); },
    printEssays(ids, title) {
      const X = window.DIPExamPlus;
      const es = (ids || []).map(id => X ? X.essayById(id) : (window.DIP_ESSAYS || []).find(e => e.id === id)).filter(Boolean);
      this.open(this.buildHTML(es.map(e => ({ k: "e", e })), title || "Essay questions"));
    },
    chapterItems(ch) {
      const qs = (window.DIP_QUESTIONS || []).filter(q => Number(q.chapter) === Number(ch) && q.source !== "past_exam" && q.source !== "real_quiz" && q.source !== "real_midterm");
      const es = (window.DIP_ESSAYS || []).filter(e => Number(e.chapter) === Number(ch));
      const order = { Critical: 0, High: 1, Medium: 2 };
      es.sort((a, b) => (order[a.priority] ?? 3) - (order[b.priority] ?? 3));
      return qs.map(q => ({ k: "m", q })).concat(es.map(e => ({ k: "e", e })));
    },
    chapterTitle(ch) { return `Chapter ${ch}: ${CH[ch]} — الأسئلة المتوقعة`; },
    printChapter(ch) {
      const items = this.chapterItems(ch);
      const m = items.filter(i => i.k === "m").length, e = items.length - m;
      this.open(this.buildHTML(items, this.chapterTitle(ch), `${m} MCQ + ${e} Essay — الأسئلة الأول وبعدها مفتاح الإجابة والإجابات النموذجية`));
    },
    printRealQuiz() {
      const qs = (window.DIP_QUESTIONS || []).filter(q => q.source === "real_quiz");
      const html = this.buildHTML(qs.map(q => ({ k: "m", q })), "Quiz 1 — Model 1 (الحقيقي)", "✅ الأسئلة الحقيقية الوحيدة من د. الموجي")
        .replace(/<div class="warn">[\s\S]*?<\/div>/, '<div class="warn">✅ دي أسئلة د. الموجي الحقيقية (Quiz 1 — Model 1، 2 Dec 2026).</div>');
      this.open(html);
    },
    printRealMidterm() {
      const qs = (window.DIP_QUESTIONS || []).filter(q => q.source === "real_midterm");
      const html = this.buildHTML(qs.map(q => ({ k: "m", q })), "Midterm Exam — Model 1 (الحقيقي)", "✅ امتحان الميدترم الحقيقي من د. الموجي — 20 سؤال × 0.5")
        .replace(/<div class="warn">[\s\S]*?<\/div>/, '<div class="warn">✅ دي أسئلة د. الموجي الحقيقية (Midterm — Model 1، 19 Nov 2026، 30 دقيقة).</div>');
      this.open(html);
    }
  };
})();
