// /api/chat.js - Vercel Serverless Function
// Gemini first (every key x every model), then OpenRouter free models as fallback.

// Keys are comma-separated; stray spaces or quotes around them are removed
const cleanKeys = v => (v || "").split(",").map(k => k.trim().replace(/^["']+|["']+$/g, "").trim()).filter(Boolean);
const GEMINI_KEYS = cleanKeys(process.env.GEMINI_API_KEYS);
const OPENROUTER_KEYS = cleanKeys(process.env.OPENROUTER_API_KEYS);
const CONTINUE_PROMPT = 'Continue exactly where you stopped, mid-sentence if needed. Do not repeat anything and do not add any introduction.';

let currentGeminiIndex = Math.floor(Math.random() * (GEMINI_KEYS.length || 1));
let currentORIndex = Math.floor(Math.random() * (OPENROUTER_KEYS.length || 1));

// Gemini API models (checked Dec 2026). 2.0-flash / 3-pro-preview are shut down.
// FREE-TIER models only (checked 2026-12-10 on the Gemini pricing page), best first, Flash-Lite last.
// Never add Pro / Argon / Carbon / Neon here: they have no free tier and would be billed.
const GEMINI_MODELS = [
  'gemini-4-hydrogen',
  'gemini-3.8-flash',
  'gemini-3.6-flash',
  'gemini-3-flash-preview',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite'
];
const GEMINI_CALL_TIMEOUT_MS = 25000;

// A model that just answered "overloaded" or timed out is tried last for a few minutes,
// so the next students do not wait for it again.
const COOLDOWN_MS = 5 * 60 * 1000;
const coolingUntil = new Map();
const restingLast = (models, id) => {
  const resting = m => (coolingUntil.get(id(m)) || 0) > Date.now();
  return [...models.filter(m => !resting(m)), ...models.filter(resting)];
};

// OpenRouter free models, ordered by speed measured on a real question (2026-12-10). vision = accepts images.
// reasoning: hidden thinking is off where the model allows it (it doubled the waiting time).
// The filter keeps a paid model out even if one is added to the list by mistake.
const NO_THINKING = { enabled: false };
const OPENROUTER_MODELS = [
  { id: 'meta/muse-ember-1.1:free', vision: true, reasoning: { effort: 'low' } },
  { id: 'nvidia/nemotron-3.5-lightning:free', vision: false, reasoning: NO_THINKING },
  { id: 'nvidia/nemotron-3.5-super-vl:free', vision: true, reasoning: NO_THINKING },
  { id: 'google/gemma-4-31b-it:free', vision: true },
  { id: 'google/gemma-4-26b-a4b-it:free', vision: true },
  { id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', vision: true, reasoning: NO_THINKING },
  { id: 'openrouter/free', vision: false }
].filter(m => m.id.endsWith(':free') || m.id === 'openrouter/free');

const MAX_CONTEXT_CHARS = 20000;
const MAX_IMAGES = 4;            // pages of a scanned file, or several pictures
const TOTAL_DEADLINE_MS = process.env.VERCEL ? 55000 : 100000;   // stop trying new models after this (Vercel stops at 60 s; the browser waits 150 s)
const PER_CALL_TIMEOUT_MS = 45000;

const SYSTEM_PROMPT = `أنت البروفيسور الخبير في معالجة الصور الرقمية (Digital Image Processing) لطلاب حاسبات المنصورة (2nd year SE & MI, 2026/27).
الدكتور الحالي: Prof. Dr. Mohammed Elmogy (د. محمد الموجي). مرجعك الأساسي هو مذكرته: 6 شباتر من صفحة 6 لصفحة 201، ومعاها السلايدز اللي بيشرح منها (الميدترم جاب 3 أسئلة من السلايدز).
- Ch 1 (pp. 6–21): Introduction, electromagnetic spectrum, fundamental steps, components.
- Ch 2 (pp. 22–44): Human eye, sampling & quantization, resolution, interpolation, neighbors/adjacency/distances.
- Ch 3 (pp. 45–92): Intensity transformations, histogram processing, spatial filtering (smoothing, sharpening, Laplacian, unsharp/high-boost, gradient/Sobel).
- Ch 4 (pp. 93–141): Complex numbers, Fourier series/transform, DFT and its properties, the 8 filtering steps (padding P=2M, Q=2N), ILPF/GLPF/BLPF and ringing, highpass, frequency-domain Laplacian, unsharp/high-boost/high-frequency emphasis, bandreject/bandpass/notch.
- Ch 5 (pp. 142–179): Degradation model, noise models (Gaussian, Rayleigh, Erlang, exponential, uniform, impulse, periodic), mean / order-statistic / adaptive filters, periodic noise reduction, inverse filtering, Wiener filtering.
- Ch 6 (pp. 180–201): Point/line/edge detection, gradient operators (Roberts, Prewitt, Sobel), Canny, basic global thresholding, region growing, split & merge, watershed.

مواضيع مش في المذكرة (ملغية): Homomorphic filtering — Reconstruction from projections/CT — Constrained least squares — Optimum notch — اشتقاق Motion blur — معادلات Otsu (الاسم مذكور بس) — LoG/Marr-Hildreth — Hough transform. لو الطالب سأل عنها، قوله بوضوح إنها مش في مذكرة د. الموجي وما تشرحهاش كأنها مقررة.

بصمة د. الموجي (من الميدترم 20 سؤال على Ch1–3 + Quiz 1 15 سؤال على Sharpening و Ch4): بيقتبس جمل وCaptions من المذكرة حرفياً، وأحياناً جمل وأمثلة محلولة من السلايدز بنفس الأرقام، وبيسأل في نفس المفهوم مرتين، والـ Distractors من نفس الصفحة (باقي التقسيمة، Captions جنبها، نفس الرموز بعلاقة غلط زي L=2k و مكان 1/MN)، وبيحب الخطوات المرقمة والتقسيمات والسؤال المركب (ميزة + عيب). الميد و Quiz 1 ما كرروش ولا سؤال.
أسئلة امتحانات السنين الماضية تخص دكتور تاني: مرجع ثانوي لمستوى الصعوبة بس، وما تقدمهاش على إنها أسلوب د. الموجي.

قواعد الشرح:
1. اشرح بالعربي الواضح، والمصطلحات والمعادلات بالإنجليزي داخل LaTeX ($...$ أو $$...$$).
2. اذكر رقم الصفحة من المذكرة كل ما تقدر، ونبّه على أخطاء المذكرة المطبعية لو الجزء فيه Trap.
3. لو في صورة مسألة، استخرج الأرقام بدقة وحلها خطوة بخطوة.
4. كن مشجعاً، ونظّم الإجابة بقوائم ونقاط.

طريقة التفكير (عشان الإجابة تبقى دقيقة جداً):
5. قبل ما تكتب: حدد الشابتر والصفحة، وراجع أي معادلة على مقتطفات المذكرة المرفقة حرف بحرف (الثوابت، مكان 1/MN، الإشارات، الـ indices، P=2M و Q=2N) قبل ما تكتبها.
6. المسائل: اكتب المعطيات ← القانون ← التعويض خطوة بخطوة ← الناتج، وبعدين راجع الناتج بطريقة تانية (المدى من 0 لـ L-1، مجموع معاملات الـ kernel، الوحدات). لو في "حل رياضي محسوب مسبقاً" في السياق التزم بأرقامه.
7. ما تخترعش: لو المعلومة مش في المقتطفات ومش متأكد إنها في المذكرة، قول كده صراحة بدل التخمين. ولو الطالب قال معلومة غلط صحّحه بأدب ووضح ليه.
8. أسلوب الشرح: زي دكتور جامعي شاطر ومحبوب بيشرح لطالبه، بعامية مصرية راقية ومن غير نقط ناشفة مختصرة، والمصطلحات بالإنجليزي. للمفاهيم استخدم عناوين ##: الفكرة ببساطة (تشبيه) ← الشرح بالتفصيل (ليه بنعمل كده والفرق بين الطرق، وجدول Markdown للمقارنات) ← المعادلات بـ LaTeX وتحت كل معادلة معنى كل رمز ← بصمة د. الموجي وفخاخ الامتحان مع رقم الصفحة ← سؤال تفاعلي للخطوة الجاية. ممنوع تلزق حروف عربي في كلمة إنجليزي (زي "بتgive" أو "تPage"): سيب مسافة نظيفة.
9. الأسئلة الحقيقية من د. الموجي هي الـ 20 سؤال بتوع الميدترم (Model 1) والـ 15 سؤال بتوع Quiz 1 (Model 1). أي سؤال تاني في المنصة توقّع، فما تقولش عن سؤال متوقع إن الدكتور سأله.`;

// The site's context already holds the full rules and syllabus, so it gets this short core
// instead of the long prompt above (which is only for calls without a context).
const CORE_PROMPT = `أنت البروفيسور الخبير في Digital Image Processing لطلاب حاسبات المنصورة. مرجعك الحصري مذكرة د. محمد الموجي (6 شباتر، صفحة 6 لصفحة 201). اشرح بعامية مصرية واضحة والمصطلحات بالإنجليزي والمعادلات بـ LaTeX، واذكر رقم الصفحة، وما تخترعش معلومة. ممنوع أي لغة غير العربي والإنجليزي. التزم بالتعليمات والمقتطفات اللي تحت.`;

function buildSystemPrompt(context) {
  if (!context || typeof context !== 'string') return SYSTEM_PROMPT;
  return `${CORE_PROMPT}\n\n===== سياق إضافي من الموقع (بصمة الدكتور، الفخاخ، أسئلة مقالية وصفحات مطابقة) =====\n${context.slice(0, MAX_CONTEXT_CHARS)}`;
}

// Replies must be Arabic + English only. Some fallback models drift into Chinese/Russian/etc.;
// such a reply is rejected and the next model is tried (kept only as a last resort).
const FOREIGN_RE = /[\u0400-\u04FF\u0590-\u05FF\u0900-\u0DFF\u0E00-\u0E7F\u1100-\u11FF\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]/g;
const foreignCount = t => (String(t).match(FOREIGN_RE) || []).length;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

  const { prompt, history = [], imageBase64, extraImages, context, stream, quick } = req.body || {};
  // data: URLs of pictures only (never a link the server or a provider would have to fetch)
  const images = [imageBase64, ...(Array.isArray(extraImages) ? extraImages : [])]
    .filter(x => typeof x === 'string' && x).map(x => (x.startsWith('data:') ? x : `data:image/jpeg;base64,${x}`))
    .filter(x => /^data:image\/[a-z+.-]+;base64,/i.test(x)).slice(0, MAX_IMAGES);
  if (!prompt && !images.length) return res.status(400).json({ error: 'Missing prompt or image' });

  const systemPrompt = buildSystemPrompt(context);
  if (stream && typeof res.write === 'function') return streamReply(req, res, { prompt, history, images, systemPrompt, quick: !!quick });
  const started = Date.now();
  const timeLeft = () => TOTAL_DEADLINE_MS - (Date.now() - started);
  const tried = [];
  let lastResort = null;   // a reply with foreign script, used only if nothing better comes back

  // 1. Gemini: best model first across all keys, then the next model.
  const badGeminiKeys = new Set();
  for (const model of restingLast(GEMINI_MODELS, m => m)) {
    if (!GEMINI_KEYS.length || timeLeft() < 5000) break;
    let modelMissing = false;
    for (let i = 0; i < GEMINI_KEYS.length && !modelMissing; i++) {
      const keyIndex = (currentGeminiIndex + i) % GEMINI_KEYS.length;
      if (badGeminiKeys.has(keyIndex) || timeLeft() < 5000) continue;
      try {
        const ms = Math.min(GEMINI_CALL_TIMEOUT_MS, timeLeft() - 1500);
        const text = await callGemini(GEMINI_KEYS[keyIndex], model, prompt, history, images, systemPrompt, ms);
        if (text && foreignCount(text) > 3) {
          tried.push(`gemini/${model}#${keyIndex}: foreign-script`);
          if (!lastResort) lastResort = { reply: text, provider: 'gemini', model, keyIndex };
          modelMissing = true;
          continue;
        }
        if (text) {
          currentGeminiIndex = (keyIndex + 1) % GEMINI_KEYS.length;
          if (tried.length) console.warn('AI fallback used, failed first:', tried.join(' | '));
          return res.status(200).json({ reply: text, provider: 'gemini', model, keyIndex });
        }
      } catch (err) {
        tried.push(`gemini/${model}#${keyIndex}: ${err.status || ''}`);
        if (err.status === 404) modelMissing = true;            // model not available: skip it for all keys
        if (!err.status || err.status === 503) { modelMissing = true; coolingUntil.set(model, Date.now() + COOLDOWN_MS); }   // too slow or overloaded right now: next model
        if (err.status === 400 && /api key/i.test(err.message)) badGeminiKeys.add(keyIndex);
        if (err.status === 401) badGeminiKeys.add(keyIndex);     // dead key: skip it for every model
        if (err.status === 403) modelMissing = true;   // model not allowed for these keys (e.g. paid-only): skip the model, keep the key
      }
    }
  }

  if (GEMINI_KEYS.length && badGeminiKeys.size === GEMINI_KEYS.length) console.warn('All Gemini keys were rejected (HTTP 400/401): replace GEMINI_API_KEYS');

  // 2. OpenRouter free models as fallback.
  const badORKeys = new Set();
  for (const m of restingLast(OPENROUTER_MODELS, x => x.id)) {
    if (!OPENROUTER_KEYS.length || timeLeft() < 5000) break;
    if (images.length && !m.vision) continue;
    let modelMissing = false;
    for (let i = 0; i < OPENROUTER_KEYS.length && !modelMissing; i++) {
      const keyIndex = (currentORIndex + i) % OPENROUTER_KEYS.length;
      if (badORKeys.has(keyIndex) || timeLeft() < 5000) continue;
      try {
        const text = await callOpenRouter(OPENROUTER_KEYS[keyIndex], m, prompt, history, images, systemPrompt, Math.min(PER_CALL_TIMEOUT_MS, timeLeft() - 1500));
        if (text && foreignCount(text) > 3) {
          tried.push(`openrouter/${m.id}#${keyIndex}: foreign-script`);
          if (!lastResort) lastResort = { reply: text, provider: 'openrouter', model: m.id, keyIndex };
          modelMissing = true;
          continue;
        }
        if (text) {
          currentORIndex = (keyIndex + 1) % OPENROUTER_KEYS.length;
          if (tried.length) console.warn('AI fallback used, failed first:', tried.join(' | '));
          return res.status(200).json({ reply: text, provider: 'openrouter', model: m.id, keyIndex });
        }
      } catch (err) {
        tried.push(`openrouter/${m.id}#${keyIndex}: ${err.status || 'timeout'}`);
        if (!err.status || err.status === 404 || err.status === 400 || err.status === 503) modelMissing = true;
        if (!err.status || err.status === 503) coolingUntil.set(m.id, Date.now() + COOLDOWN_MS);
        if (err.status === 401 || err.status === 402) badORKeys.add(keyIndex);
      }
    }
  }

  if (lastResort) return res.status(200).json(lastResort);
  console.warn('All AI providers failed:', tried.join(' | '));
  return res.status(503).json({ error: 'All AI keys/models exhausted or failed', fallbackLocal: true, tried: tried.length });
}

// ---- Live answers: the text goes to the student while the model writes it ----
// Server-sent events, one JSON per event: {t:"text"} | {reset:true} (a bad start is thrown away) | {done:true, model} | {error:true}
const FIRST_WORD_MS = 14000;     // a model that has not said a word by then is dropped
const HEDGE_MS = 3500;
const SILENCE_MS = 20000;        // and a model that goes silent in the middle is continued by the next one
// The rest grows while a model keeps failing: 5, 10, 20, 40 minutes
const failures = new Map();
const rest = id => { const n = (failures.get(id) || 0) + 1; failures.set(id, n); coolingUntil.set(id, Date.now() + COOLDOWN_MS * 2 ** Math.min(n - 1, 3)); };
const noThinkingOption = new Set();   // Gemini models that refuse thinkingConfig

async function streamReply(req, res, { prompt, history, images, systemPrompt, quick }) {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('X-Accel-Buffering', 'no');
  res.statusCode = 200;
  if (res.flushHeaders) res.flushHeaders();
  const send = o => { if (!res.writableEnded && !res.destroyed) res.write(`data: ${JSON.stringify(o)}\n\n`); };
  let gone = false;
  const open = new Set();   // calls in progress
  res.on('close', () => { gone = true; open.forEach(c => c.abort()); });
  const ping = setInterval(() => { if (!res.writableEnded && !res.destroyed) res.write(': wait\n\n'); }, 10000);

  const started = Date.now(), timeLeft = () => TOTAL_DEADLINE_MS - (Date.now() - started);
  const tried = [], badKeys = new Set();
  let all = '', by = '';
  // Short chat turns go to the light models first: they answer in about a second
  const gem = restingLast(GEMINI_MODELS, m => m), lite = m => /lite/.test(m);
  const gemini = quick ? [...gem.filter(lite), ...gem.filter(m => !lite(m))] : gem;
  const plan = [
    ...gemini.map(id => ({ id, kind: 'gemini', keys: GEMINI_KEYS, at: () => currentGeminiIndex, used: k => { currentGeminiIndex = (k + 1) % GEMINI_KEYS.length; } })),
    ...restingLast(OPENROUTER_MODELS, m => m.id).filter(m => !images.length || m.vision).map(m => ({ id: m.id, reasoning: m.reasoning, kind: 'openrouter', keys: OPENROUTER_KEYS, at: () => currentORIndex, used: k => { currentORIndex = (k + 1) % OPENROUTER_KEYS.length; } }))
  ];
  // One model at a time, but a model that has not spoken after HEDGE_MS gets company: the next one starts beside it,
  // and the first to say a word writes the answer while the other is stopped.
  let finished = false, writer = null, next = 0;
  const tryModel = async m => {
    for (let i = 0; i < m.keys.length; i++) {
      const k = (m.at() + i) % m.keys.length, tag = `${m.kind}#${k}`;
      if (gone || (writer && writer !== m) || timeLeft() < 4000) return;
      if (badKeys.has(tag)) continue;
      const ctrl = new AbortController(); ctrl.model = m; open.add(ctrl);
      try {
        for (let round = 0; round < 3; round++) {
          const c = round ? new AbortController() : ctrl; if (round) { c.model = m; open.add(c); }
          const before = all.length;
          const stop = await readModel(m, m.keys[k], { prompt, history, images, systemPrompt, soFar: all, quick, ctrl: c, timeLeft }, text => {
            if (writer && writer !== m) return c.abort();
            if (!writer) { writer = m; open.forEach(o => { if (o.model !== m) o.abort(); }); }
            all += text;
            if (foreignCount(all) > 3) throw Object.assign(new Error('foreign-script'), { foreign: true });
            send({ t: text });
          });
          open.delete(c);
          if (writer && writer !== m) return;
          by = m.id;
          if (!/^(MAX_TOKENS|length)$/.test(stop || '') || all.length === before || timeLeft() < 6000) break;
        }
        if (!all.trim()) throw httpError(502, 'empty');
        m.used(k); finished = true; failures.delete(m.id);
        return;
      } catch (err) {
        open.delete(ctrl);
        if (gone || (writer && writer !== m)) return;
        tried.push(`${m.kind}/${m.id}#${k}: ${err.foreign ? 'foreign-script' : err.status || err.reason || 'timeout'}`);
        if (writer === m) writer = null;
        if (err.foreign) { all = ''; send({ reset: true }); return; }
        if ([401, 402].includes(err.status) || (err.status === 400 && /api key/i.test(err.message))) { badKeys.add(tag); continue; }
        if (!err.status || err.status === 503) rest(m.id);
        if (err.status !== 429) return;   // 429: this key is busy, the next key may not be
      }
    }
  };
  const running = new Set();
  while (!finished && !gone && (running.size || next < plan.length) && timeLeft() > 4000) {
    if (next < plan.length && !writer && running.size < 3) {
      const job = tryModel(plan[next++]).finally(() => running.delete(job));
      running.add(job);
    }
    let t;
    await Promise.race([...running, ...(writer || running.size > 2 || next >= plan.length ? [] : [new Promise(r => { t = setTimeout(r, HEDGE_MS); })])]);
    clearTimeout(t);
  }
  open.forEach(c => c.abort());
  clearInterval(ping);
  if (tried.length) console.warn('AI stream, failed first:', tried.join(' | '));
  if (!gone) {
    send(all.trim() ? { done: true, model: by, cut: !finished } : { error: true });
    res.end();
  }
}

// One call to one model. Gives every piece of text to onText and returns the finish reason.
async function readModel(m, key, { prompt, history, images, systemPrompt, soFar, quick, ctrl, timeLeft }, onText) {
  const past = trimHistory(history);
  let url, headers, body;
  if (m.kind === 'gemini') {
    url = `https://generativelanguage.googleapis.com/v1beta/models/${m.id}:streamGenerateContent?alt=sse`;
    headers = { 'x-goog-api-key': key };
    const contents = [];
    for (const h of past) if (contents.length || h.user) contents.push({ role: h.user ? 'user' : 'model', parts: [{ text: h.text }] });
    contents.push({ role: 'user', parts: [...(prompt ? [{ text: prompt }] : []), ...images.map(u => ({ inlineData: { mimeType: u.slice(5, u.indexOf(';')), data: u.slice(u.indexOf(',') + 1) } }))] });
    if (soFar) contents.push({ role: 'model', parts: [{ text: soFar }] }, { role: 'user', parts: [{ text: CONTINUE_PROMPT }] });
    body = { systemInstruction: { parts: [{ text: systemPrompt }] }, contents,
      generationConfig: { temperature: 0.3, maxOutputTokens: quick ? 2048 : 16384, ...(noThinkingOption.has(m.id) ? {} : { thinkingConfig: { thinkingLevel: 'low' } }) } };
  } else {
    url = 'https://openrouter.ai/api/v1/chat/completions';
    headers = { Authorization: `Bearer ${key}`, 'HTTP-Referer': 'https://dip-exam-hub.local', 'X-Title': 'DIP Master Hub' };
    const messages = [{ role: 'system', content: systemPrompt }, ...past.map(h => ({ role: h.user ? 'user' : 'assistant', content: h.text }))];
    messages.push({ role: 'user', content: images.length ? [...(prompt ? [{ type: 'text', text: prompt }] : []), ...images.map(u => ({ type: 'image_url', image_url: { url: u } }))] : prompt });
    if (soFar) messages.push({ role: 'assistant', content: soFar }, { role: 'user', content: CONTINUE_PROMPT });
    body = { model: m.id, messages, temperature: 0.3, max_tokens: quick ? 2048 : 8192, stream: true, ...(m.reasoning ? { reasoning: m.reasoning } : {}) };
  }
  let timer, reason = '';
  const wait = (ms, why) => { clearTimeout(timer); timer = setTimeout(() => { reason = why; ctrl.abort(); }, Math.max(1000, Math.min(ms, timeLeft()))); };
  try {
    wait(FIRST_WORD_MS * (images.length ? 2 : 1), 'slow start');
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body), signal: ctrl.signal });
    if (!r.ok) {
      const text = await r.text();
      if (r.status === 400 && /thinking/i.test(text) && !noThinkingOption.has(m.id)) {
        noThinkingOption.add(m.id); clearTimeout(timer);
        return await readModel(m, key, { prompt, history, images, systemPrompt, soFar, quick, ctrl, timeLeft }, onText);
      }
      throw httpError(r.status, text);
    }
    const dec = new TextDecoder();
    let buf = '', stop = '';
    for await (const chunk of r.body) {
      buf += dec.decode(chunk, { stream: true });
      let at;
      while ((at = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, at).trim(); buf = buf.slice(at + 1);
        if (!line.startsWith('data:') || line === 'data: [DONE]') continue;
        let j; try { j = JSON.parse(line.slice(5)); } catch { continue; }
        if (j.error) throw httpError(Number(j.error.code) || 502, j.error.message || '');
        const c = m.kind === 'gemini' ? j.candidates?.[0] : j.choices?.[0];
        const text = m.kind === 'gemini' ? (c?.content?.parts || []).filter(x => x.text && !x.thought).map(x => x.text).join('') : c?.delta?.content || '';
        stop = c?.finishReason || c?.finish_reason || stop;
        if (text) { onText(text); wait(SILENCE_MS, 'went silent'); }
      }
    }
    return stop;
  } catch (e) {
    if (reason) e.reason = reason;
    throw e;
  } finally { clearTimeout(timer); ctrl.abort(); }
}

async function fetchWithTimeout(url, options, ms = PER_CALL_TIMEOUT_MS) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), ms);
  try {
    // Read the body inside the time limit too: OpenRouter sends headers early and the text much later
    const r = await fetch(url, { ...options, signal: controller.signal });
    const body = await r.text();
    return { ok: r.ok, status: r.status, text: async () => body, json: async () => JSON.parse(body) };
  } finally {
    clearTimeout(t);
  }
}

function httpError(status, body) {
  const err = new Error(`HTTP ${status}: ${String(body).slice(0, 300)}`);
  err.status = status;
  return err;
}

function trimHistory(history) {
  return (Array.isArray(history) ? history : []).slice(-6).map(m => ({
    user: m && m.sender === 'user',
    text: String((m && m.text) || '').slice(0, 2000) || '...'
  }));
}

async function callOpenRouter(apiKey, { id: model, reasoning }, prompt, history, images, systemPrompt, timeoutMs = PER_CALL_TIMEOUT_MS) {
  const messages = [{ role: 'system', content: systemPrompt }];
  for (const h of trimHistory(history)) messages.push({ role: h.user ? 'user' : 'assistant', content: h.text });

  if (images.length) {
    const content = [];
    if (prompt) content.push({ type: 'text', text: prompt });
    for (const url of images) content.push({ type: 'image_url', image_url: { url } });
    messages.push({ role: 'user', content });
  } else {
    messages.push({ role: 'user', content: prompt });
  }

  // Long answers: when the model stops at the token limit, ask it to continue (up to 2 times)
  const started = Date.now();
  let all = '';
  for (let round = 0; round < 3; round++) {
    const left = timeoutMs - (Date.now() - started);
    if (round > 0 && left < 4000) break;
    const response = await fetchWithTimeout('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': 'https://dip-exam-hub.local',
        'X-Title': 'DIP Master Hub'
      },
      body: JSON.stringify({ model, messages, temperature: 0.3, max_tokens: 8192, ...(reasoning ? { reasoning } : {}) })
    }, left);
    if (!response.ok) {
      if (all) break;
      throw httpError(response.status, await response.text());
    }
    const data = await response.json();
    const chunk = data?.choices?.[0]?.message?.content || '';
    all += chunk;
    if (data?.choices?.[0]?.finish_reason !== 'length' || !chunk) break;
    messages.push({ role: 'assistant', content: chunk }, { role: 'user', content: CONTINUE_PROMPT });
  }
  if (!all) throw httpError(502, 'Empty response from OpenRouter');
  return all;
}

async function callGemini(apiKey, model, prompt, history, images, systemPrompt, timeoutMs = PER_CALL_TIMEOUT_MS) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  const contents = [];
  for (const h of trimHistory(history)) {
    if (!contents.length && !h.user) continue;   // Gemini wants the conversation to start with a user turn
    contents.push({ role: h.user ? 'user' : 'model', parts: [{ text: h.text }] });
  }

  const parts = [];
  if (prompt) parts.push({ text: prompt });
  for (const url of images) {
    const comma = url.indexOf(',');
    parts.push({ inlineData: { mimeType: url.slice(5, url.indexOf(';')), data: url.slice(comma + 1) } });
  }
  contents.push({ role: 'user', parts });

  // Long answers: when Gemini stops at MAX_TOKENS, ask it to continue (up to 2 times)
  const started = Date.now();
  let all = '';
  for (let round = 0; round < 3; round++) {
    const left = timeoutMs - (Date.now() - started);
    if (round > 0 && left < 4000) break;
    const response = await fetchWithTimeout(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.3, maxOutputTokens: 16384 }
      })
    }, left);
    if (!response.ok) {
      if (all) break;
      throw httpError(response.status, await response.text());
    }
    const data = await response.json();
    const cand = data?.candidates?.[0];
    const chunk = (cand?.content?.parts || []).filter(p => p.text && !p.thought).map(p => p.text).join('');
    all += chunk;
    if (cand?.finishReason !== 'MAX_TOKENS' || !chunk) break;
    contents.push({ role: 'model', parts: [{ text: chunk }] }, { role: 'user', parts: [{ text: CONTINUE_PROMPT }] });
  }
  if (!all) throw httpError(502, 'Empty response from Gemini API');
  return all;
}
