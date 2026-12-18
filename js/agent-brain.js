/* agent-brain.js — DIPBrain: understands what the student wants before anything is sent to the AI.
   1. wantsQuiz(text): is this a request for questions, or an ordinary message that only mentions "سؤال / امتحان / كويز"?
   2. route(text, history): chat (greeting, thanks, feelings, how to use the site) | exam (what will come, how to study)
      | follow ("طيب ليه؟") | concept (everything about the subject).
   3. Writing rules and exam evidence for each kind. 4. Live answers from /api/chat. 5. Cutting a long answer into messages.
   Loaded after syllabus-search.js and before agent.js. */
window.DIPBrain = (function () {
  "use strict";
  const norm = t => window.DIPSearch.normAr(t).replace(/[؟?!.,،]+/g, " ").replace(/\s+/g, " ").trim();
  const B = "(?:^|[\\s(«\"])", has = (re, n) => new RegExp(B + "(?:و|ف|ب)?(?:" + re + ")", "i").test(n);

  const MAKE = "[اتن]عمل|هات|عاوز|عايز|محتاج|جهز|حضر|ولد|ابعت|ابدا|نفسي في|give me|make|generate|create|i want|start";
  const PLURAL = "(?:ال)?(?:اسئله|اسيله|امتحان|امتحانات|اختبار|اختبارات|كويز|كويزات|كوز|questions|quiz|quizzes|exam|test|mcqs?)";
  function wantsQuiz(text) {
    const n = norm(text);
    if (has("امتحني|امتحنني|اختبرني|سمعلي|test me|quiz me", n)) return true;
    if (has("الكويز الحقيقي|الاسيله الحقيقيه|real quiz", n)) return true;
    // Asking about a question that exists: its answer, its explanation, its number
    if (/(سؤال|سوال|question|q)\s*(رقم\s*)?\d/.test(n) && !/\d+\s*(سؤال|سوال|question)/.test(n)) return false;
    if (has("اشرح|شرح|وضح|فهم|افهم|اعرف|حل ال?(?:سؤال|سوال|مسال)|حل سوال|حل سؤال|اجابه|جاوب|صحح|اسال|استعد|اذاكر|ذاكر|انجح|اقفل|اجيب|ملخص|لخص|خايف|قلقان|explain|answer|solve|summar", n)) return false;
    const amount = /(\d+|خمس|عشر|عشره|خمستاشر|عشرين|تلاتين)\s*(سؤال|سوال|اسئله|اسيله|mcq|questions?|اختياري|مقالي|صح وغلط)/.test(n);
    if (has("ايه|ازاي|هل|امتي|مين|ليه|فين|كام|هو|هي|يعني|what|how|when|why|who|is|are|does", n.split(" ").slice(0, 2).join(" ")) && !amount && !has("ممكن ت?(?:عمل|هات|جهز|ديني)", n)) return false;
    if (amount) return true;
    if (has(MAKE, n) && has(PLURAL, n)) return true;
    if (/^(?:ممكن )?(?:هات|هاتلي|ادين[يى]|اعمل(?:ي|لي)?) (?:سؤال|سوال)/.test(n)) return true;
    return new RegExp("^" + PLURAL + "(?:\\s|$)").test(n) && n.split(" ").length <= 7 && !/^الامتحان/.test(n) && !/(امتي|كام|ازاي|ايه)/.test(n);
  }

  const CHAT = [
    "ازيك|ازيكم|اخبارك|عامل ايه|عامله ايه|السلام عليكم|سلام عليكم|اهلا|هاي|هلا|مرحبا|صباح|مساء|يومك|hi|hello|hey|good morning",
    "شكرا|متشكر|تسلم|ربنا يخليك|الله ينور|جزاك|حبيبي|thanks|thank you|thx",
    "تمام|ماشي|اوك|اوكي|فهمت|حلو|جميل|عظيم|برافو|ok|okay|great|bye|باي|مع السلامه|تصبح علي خير",
    "انا اسمي|اسمي|انت مين|مين انت|اسمك|بتعمل ايه|بتعرف تعمل|تقدر تعمل|تقدر تساعد|who are you",
    "تعبان|زهقان|خايف|قلقان|متوتر|محبط|مضغوط|مش قادر|زعلان|نفسيتي",
    "عندي (?:سؤال|سوال|استفسار)$|(?:اسالك|اسال) (?:سؤال|سوال|حاجه)?$|ممكن (?:سؤال|سوال)$|ممكن اسال"
  ].join("|");
  const EXAM = "المتوقع|متوقعه|هييجي|هيجي|بييجي|بيجي|ييجي ايه|يجي ايه|اهم حاجه|اهم الحاجات|اهم الاسيله|اهم اسيله|اهم جزء|بيحب|اسلوب الدكتور|دماغ الدكتور|بيسال|يسال في|اركز|الامتحان|امتحان|اذاكر|ذاكر|[اه]?نجح|اسقط|اقفل الماده|خطه|جدول مذاكره|ملغي|المحذوف|likely|expected|exam tips";
  const FOLLOW = /^(طيب|طب|ليه|ازاي|يعني ايه$|يعني$|كمل|وضح|فهمني|مثال|هات مثال|مش فاهم|مش واضح|بسط|فصل|وليه|وازاي|ايوه|اه|لا|تاني|اكتر|why|how so|more|continue|example)(\s|$)/;

  /* history: messages before this one */
  function route(text, history = []) {
    const n = norm(text), words = n.split(" ").filter(Boolean).length;
    const q = window.DIPSearch.queryTerms(text), refs = window.DIPSearch.references(text);
    const pointed = refs.pages.length || refs.quiz.length || refs.figure || refs.example;
    const topic = q.concepts > 0 || pointed;
    const talked = history.some(m => m.role === "user");
    if (!topic && !refs.chapters.length) {
      if (words <= 12 && has(EXAM, n) && !/(امتي|كام سوال|كام سؤال|خايف|قلقان|متوتر|تعبان|مش قادر)/.test(n)) return { kind: "exam" };
      if (words <= 8 && FOLLOW.test(n) && (talked || words <= 3) && !has("فهمت", n)) return { kind: "follow" };
      if (words <= 14 && has(CHAT, n)) return { kind: "chat" };
      if (/(الامتحان|الميد|الفاينل)/.test(n) && words <= 8) return { kind: "chat" };
      if (words <= 8 && !q.words.some(w => /^[a-z]{4,}/.test(w)) && !/\d/.test(n) && !window.DIPSearch.search(text).strong) return { kind: talked && words <= 3 ? "follow" : "chat" };
      return { kind: "concept" };
    }
    if (!pointed && has("المتوقع|متوقعه|هييجي|هيجي|بييجي|بيجي|[هب]?يجيب|اهم حاجه|اهم الحاجات|اهم الاسيله|اهم اسيله|اهم جزء|بيحب|اركز|likely|expected", n) && !has("اشتق|احسب|حل|ازاي", n)) return { kind: "exam" };
    return { kind: "concept" };
  }

  // ---- what the AI is told, per kind ----
  const examDate = () => { try { return (JSON.parse(localStorage.getItem("dip_plan_v1") || "{}").exam) || "2027-01-21"; } catch (e) { return "2027-01-21"; } };
  const daysLeft = () => Math.max(0, Math.ceil((new Date(examDate() + "T09:00") - Date.now()) / 864e5));
  const VOICE = `- اللغة: عامية مصرية طبيعية ومحترمة، والمصطلحات العلمية بالإنجليزي. ممنوع أي لغة تالتة. ما تلزقش حروف عربي في كلمة إنجليزي ("الـ masks" مش "الـmasks").
- الطالب ممكن يكون ولد أو بنت: ما تفترضش.`;

  function chatPrompt(profile, memory) {
    return `أنت "DIP Master Professor"، مساعد مذاكرة مادة Digital Image Processing (د. محمد الموجي، حاسبات المنصورة). الطالب بعتلك رسالة عادية، مش سؤال علمي.
- رد زي ما أي حد لطيف بيرد في الشات: من سطر لأربع سطور، على قد كلامه، ومن غير عناوين ولا جداول ولا معادلات، وما تبدأش تشرح شابتر من نفسك.
- لو قال إن عنده سؤال، قوله يتفضل. لو تعبان أو قلقان، طمّنه بكلمتين صادقين واقترح خطوة واحدة صغيرة يبدأ بيها.
- لو سأل عن حاجة برّه المادة، رد باختصار لو حاجة عامة بسيطة وبعدين رجّعه للمادة. ما تخترعش معلومات.
${VOICE}
معلومات تنفعك:
- الامتحان ${examDate()}، فاضل ${daysLeft()} يوم. عدد أسئلة الفاينل وشكله مش معروفين. المعروف من الدكتور: الميدترم (Model 1) كان 20 اختياري × نص درجة في 30 دقيقة (شابتر 1 و 2 و 3 لحد الـ Smoothing)، و Quiz 1 كان 15 اختياري في 10 دقايق (Sharpening + شابتر 4 لحد الـ Lowpass). الاتنين موجودين في المنصة محلولين.
- المنصة فيها: المذاكرة والمعامل (شباتر 1–6)، الاختبارات وخطة المذاكرة والأخطاء، المقالي المتوقع، الماتريال والفيديوهات، وبتشتغل من غير نت. تقدر تعمله كويز لو كتب مثلاً "اعملي 10 أسئلة على شابتر 4".
- ${profile}
${memory || ""}`;
  }

  // Everything known about how this professor asks, with the evidence. Old-professor data is never used here.
  function examEvidence(chapters) {
    const dna = window.DIP_PROFESSOR_DNA, ess = (window.DIP_ESSAYS || []).filter(e => !chapters.length || chapters.includes(Number(e.chapter)));
    const rank = { Critical: 0, High: 1, Medium: 2 }, per = chapters.length ? 14 : 5;
    const picked = [1, 2, 3, 4, 5, 6].flatMap(c => ess.filter(e => Number(e.chapter) === c).sort((a, b) => rank[a.priority] - rank[b.priority]).slice(0, per));
    const mid = (window.DIP_REAL_MIDTERM || []).filter(q => !chapters.length || chapters.includes(Number(q.chapter)) || chapters.some(c => c >= 4));
    return `الدليل الحقيقي على أسلوب الدكتور (أسئلته هو):
الميدترم Model 1 (${(window.DIP_REAL_MIDTERM || []).length} سؤال، Ch1–3، 19 Nov 2026):
${mid.map(q => `${q.examRef.match(/Q\d+/)[0]} (Ch${q.chapter}, ${q.sourceRef}): ${q.qEn}`).join("\n")}

Quiz 1 Model 1 (${(window.DIP_REAL_QUIZ1 || []).length} سؤال، Ch3 sharpening + Ch4):
${(window.DIP_REAL_QUIZ1 || []).map((q, i) => `Q${i + 1} (Ch${q.chapter}, p.${q.page}): ${q.qEn}`).join("\n")}

اللي استنتجناه من الأسئلة دي:
${(dna ? dna.traits : []).map(t => `- ${t.titleAr}: ${t.detailAr}`).join("\n")}
${dna && dna.slideWatch ? `\nجمل في السلايدز ومش في المذكرة (الميد سأل من السلايدز 3 مرات):\n${dna.slideWatch.filter(w => !chapters.length || chapters.includes(w.ch)).map(w => `- Ch${w.ch} (${w.ref}): ${w.pointAr}`).join("\n")}\n` : ""}
أسئلة مقالية متوقعة (توقع من المنصة، مش من الدكتور)، الأهم الأول:
${picked.map(e => `- [${e.priority}] Ch${e.chapter} p.${e.pages}: ${e.question}${e.whyPredicted ? ` — ليه: ${String(e.whyPredicted).replace(/\s+/g, " ").slice(0, 130)}` : ""}`).join("\n")}`;
  }

  // How to write the answer. This is what keeps it on the question that was asked.
  function answerStyle(kind, text) {
    const n = norm(text);
    const deep = /(بالتفصيل|اشرح|شرح|شابتر|شبتر|فصل اكتر|اشتق|اثبت|قارن|الفرق|ملخص|لخص|خطوات|explain|compare|derive|steps)/.test(n);
    const focus = `افهم المطلوب الأول (في سرك):
- الطالب بيكتب عامية وبأخطاء إملائية ومصطلحات بالعربي (مثلاً "الميديان" = Median filter، "الفوريير" = Fourier). خد المعنى الأقرب في المنهج.
- جاوب على اللي اتسأل بالظبط. أول سطرين في الرد هما الإجابة المباشرة، من غير مقدمات ولا "سؤال جميل"، وبعدهم التفصيل.
- لو السؤال ينفع يتفهم بمعنيين، جاوب على الأقرب وقول في سطر المعنى التاني. ما تردش بسؤال بس.
- ما تضيفش أقسام ما طلبهاش لمجرد التطويل.`;
    if (kind === "exam") return `${focus}

الطالب بيسأل عن الامتحان أو عن طريقة المذاكرة. حلل زي خبير امتحانات:
- كل توقع معاه دليله: رقم سؤال في الميدترم أو Quiz 1 (زي "الميد Q4" أو "Quiz 1 Q7") أو جملة/قايمة خطوات/Caption في صفحة من المذكرة أو سلايد، ودرجة ثقة: عالية (نفس نوع المفهوم جه في الميد أو Quiz 1)، متوسطة (نفس الأسلوب بس جزء ما اتسألش فيه)، أو ضعيفة.
- الميد و Quiz 1 ما كرروش ولا سؤال، وكل واحد كمّل من مكان اللي قبله: فالأجزاء اللي لسه ما اتسألتش (Ch4 من ص 124، Ch5، Ch6) أولى بالتركيز في الفاينل، من غير ما تهمل Ch1–3.
- رتّب من الأهم للأقل، وقول لكل نقطة: ليه مهمة، وشكل السؤال المحتمل، والصفحة، واللي لازم يتحفظ بالنص أو بالمعادلة.
- لو طلب خطة: قسّمها على الأيام المتاحة (فاضل ${daysLeft()} يوم على ${examDate()}، إلا لو قال رقم تاني)، كل يوم فيه صفحات محددة ومراجعة قصيرة.
- قول بصراحة إن دي توقعات. شكل الفاينل مش معروف. ما تقولش أبداً إن الدكتور سأل حاجة برّه الميدترم و Quiz 1.`;
    if (kind === "follow") return `${focus}

ده سؤال متابعة عن آخر موضوع في المحادثة: كمّل من مكان ما وقف الشرح، وما تعيدش اللي اتقال. لو قال إنه مش فاهم، غيّر طريقة الشرح (تشبيه أو أرقام صغيرة) بدل ما تكرر نفس الكلام.`;
    if (!deep) return `${focus}

السؤال ده محدد: ردّ في حدود 120 لـ 250 كلمة. الإجابة، وبعدها "ليه" أو مثال صغير بالأرقام لو هيثبت الفكرة، والمعادلة لو ليها لازمة، ورقم الصفحة، ولو فيه فخ امتحان مشهور على النقطة دي اذكره في سطر. اختم من غير أقسام زيادة.`;
    return `${focus}

ده سؤال محتاج شرح كامل على أعلى مستوى. استخدم عناوين ## قصيرة، وخد من دول اللي يخص السؤال بس:
- ## الفكرة: ليه الموضوع ده موجود أصلاً وبيحل مشكلة إيه، بتشبيه قريب.
- ## بيشتغل إزاي: الخطوات بالترتيب أو الاشتقاق سطر سطر، وكل سطر ليه سببه. المعادلات في $$...$$ وتحتها معنى كل رمز.
- ## مثال محسوب: أرقام صغيرة (زي 3×3 أو 4 قيم) محسوبة خطوة خطوة للآخر، ومراجعة الناتج.
- ## المقارنة: جدول Markdown لو فيه أكتر من طريقة، وبعده سطر "تختار إيه وإمتى".
- ## بيلخبط الناس في إيه: الأخطاء الشائعة وتصحيحات المذكرة.
- ## ممكن ييجي إزاي: شكل سؤال اختياري وشكل سؤال مقالي على النقطة دي، ومعاهم الدليل (رقم سؤال في الميد أو Quiz 1، أو جملة في صفحة)، والنقط اللي الإجابة المقالية لازم تكون فيها عشان الدرجة الكاملة.`;
  }

  // ---- live answers ----
  // onText(piece), onReset(). Resolves to { text, model, cut }. Works with servers that answer with one JSON too.
  async function ask(payload, { signal, onText, onReset } = {}) {
    const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, signal, body: JSON.stringify({ ...payload, stream: true }) });
    if (!r.ok) throw new Error("HTTP " + r.status);
    if (!/event-stream/.test(r.headers.get("content-type") || "") || !r.body) {
      const d = await r.json(); if (!d || !d.reply) throw new Error("empty");
      if (onText) onText(d.reply);
      return { text: d.reply, model: d.model || d.provider || "", cut: false };
    }
    const rd = r.body.getReader(), dec = new TextDecoder();
    let buf = "", all = "", model = "", done = false, cut = false;
    try {
      for (;;) {
        const x = await rd.read(); if (x.done) break;
        buf += dec.decode(x.value, { stream: true });
        let at;
        while ((at = buf.indexOf("\n\n")) >= 0) {
          const ev = buf.slice(0, at); buf = buf.slice(at + 2);
          if (!ev.startsWith("data:")) continue;
          const j = JSON.parse(ev.slice(5));
          if (j.t) { all += j.t; if (onText) onText(j.t); }
          if (j.reset) { all = ""; if (onReset) onReset(); }
          if (j.done) { done = true; model = j.model || ""; cut = !!j.cut; }
        }
      }
    } catch (e) { if ((signal && signal.aborted) || !all) throw e; }
    if (!all.trim()) throw new Error("empty");
    return { text: all, model, cut: cut || !done };
  }

  /* Where a long answer can be cut into two messages, or -1. Never inside a table, a list, a formula or code. */
  const SOFT = 750, HARD = 1500;
  function cutAt(text, final) {
    if (text.length < SOFT + 150) return -1;
    let pos = 0, math = false, code = false, prev = "";
    for (const line of text.split("\n")) {
      const t = line.trim();
      if (!math && !code && pos >= SOFT) {
        const left = text.length - pos;
        if (/^#{1,4}\s/.test(t) && (!final || left > 200)) return pos;
        if (pos >= HARD && !prev.trim() && t && !/^([-*+•|>#]|\d+[.)]|\$\$|\\\[|```)/.test(t) && !/^\s/.test(line) && (final ? left > 200 : left > line.length)) return pos;
      }
      if (/^```/.test(t)) code = !code;
      else if (!code) { if ((line.match(/\$\$/g) || []).length % 2) math = !math; if (/\\\[/.test(line)) math = true; if (/\\\]/.test(line)) math = false; }
      prev = line; pos += line.length + 1;
    }
    return -1;
  }
  function split(text) {
    const out = []; let rest = String(text).trim(), at;
    while (out.length < 9 && (at = cutAt(rest, true)) > 0) { out.push(rest.slice(0, at).trim().replace(/\n-{3,}$/, "").trim()); rest = rest.slice(at).trim(); }
    if (rest) out.push(rest);
    return out;
  }

  return { wantsQuiz, route, chatPrompt, examEvidence, answerStyle, VOICE, ask, cutAt, split };
})();
