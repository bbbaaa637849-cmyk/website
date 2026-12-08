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
// Smartest first: Gemini 4 Argon (flagship reasoning), then the smartest Flash, then Pro,
// then the other Flash models, and the Flash-Lite models only as a last resort.
const GEMINI_MODELS = [
  'gemini-4-argon',
  'gemini-3.8-flash',
  'gemini-3.1-pro-preview',
  'gemini-3.6-flash',
  'gemini-3-flash-preview',
  'gemini-2.5-pro',
  'gemini-2.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-2.5-flash-lite'
];
// Reasoning models think longer: give them more time, and skip them on a timeout.
const HEAVY_MODELS = new Set(['gemini-4-argon', 'gemini-3.1-pro-preview', 'gemini-2.5-pro']);
const HEAVY_CALL_TIMEOUT_MS = 30000;

// OpenRouter free models (checked Dec 2026). vision = accepts images.
const OPENROUTER_MODELS = [
  { id: 'nvidia/nemotron-3.5-super-vl:free', vision: true },
  { id: 'google/gemma-4-31b-it:free', vision: true },
  { id: 'nvidia/nemotron-3-ultra-550b-a55b:free', vision: false },
  { id: 'google/gemma-4-26b-a4b-it:free', vision: true },
  { id: 'baidu/ernie-5.5-flash-preview:free', vision: false },
  { id: 'nvidia/nemotron-3.5-lightning:free', vision: false },
  { id: 'particle-ai/particle-1:free', vision: true },
  { id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', vision: true },
  { id: 'openrouter/free', vision: false }
];

const MAX_CONTEXT_CHARS = 16000;
const TOTAL_DEADLINE_MS = 55000;   // stop trying new models after this (Vercel maxDuration is 60 s)
const PER_CALL_TIMEOUT_MS = 40000;

const SYSTEM_PROMPT = `أنت البروفيسور الخبير في معالجة الصور الرقمية (Digital Image Processing) لطلاب حاسبات المنصورة (2nd year SE & MI, 2026/27).
الدكتور الحالي: Prof. Dr. Mohammed Elmogy (د. محمد الموجي). مرجعك الحصري هو مذكرته: 6 شباتر من صفحة 6 لصفحة 201.
- Ch 1 (pp. 6–21): Introduction, electromagnetic spectrum, fundamental steps, components.
- Ch 2 (pp. 22–44): Human eye, sampling & quantization, resolution, interpolation, neighbors/adjacency/distances.
- Ch 3 (pp. 45–92): Intensity transformations, histogram processing, spatial filtering (smoothing, sharpening, Laplacian, unsharp/high-boost, gradient/Sobel).
- Ch 4 (pp. 93–141): Complex numbers, Fourier series/transform, DFT and its properties, the 8 filtering steps (padding P=2M, Q=2N), ILPF/GLPF/BLPF and ringing, highpass, frequency-domain Laplacian, unsharp/high-boost/high-frequency emphasis, bandreject/bandpass/notch.
- Ch 5 (pp. 142–179): Degradation model, noise models (Gaussian, Rayleigh, Erlang, exponential, uniform, impulse, periodic), mean / order-statistic / adaptive filters, periodic noise reduction, inverse filtering, Wiener filtering.
- Ch 6 (pp. 180–201): Point/line/edge detection, gradient operators (Roberts, Prewitt, Sobel), Canny, basic global thresholding, region growing, split & merge, watershed.

مواضيع مش في المذكرة (ملغية): Homomorphic filtering — Reconstruction from projections/CT — Constrained least squares — Optimum notch — اشتقاق Motion blur — معادلات Otsu (الاسم مذكور بس) — LoG/Marr-Hildreth — Hough transform. لو الطالب سأل عنها، قوله بوضوح إنها مش في مذكرة د. الموجي وما تشرحهاش كأنها مقررة.

بصمة د. الموجي (من Quiz 1، 15 سؤال): بيقتبس جمل وCaptions من المذكرة حرفياً، وبيسأل في نفس المفهوم مرتين، والـ Distractors معادلات قريبة جداً من الصح (مكان 1/MN، P=2M)، وبيحب الخطوات المرقمة والحالات الخاصة.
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
9. الأسئلة الحقيقية الوحيدة من د. الموجي هي الـ 15 سؤال بتوع Quiz 1 (Model 1). أي سؤال تاني في المنصة توقّع، فما تقولش عن سؤال متوقع إن الدكتور سأله.`;

function buildSystemPrompt(context) {
  if (!context || typeof context !== 'string') return SYSTEM_PROMPT;
  return `${SYSTEM_PROMPT}\n\n===== سياق إضافي من الموقع (بصمة الدكتور، الفخاخ، أسئلة مقالية وصفحات مطابقة) =====\n${context.slice(0, MAX_CONTEXT_CHARS)}`;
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

  const { prompt, history = [], imageBase64, context } = req.body || {};
  if (!prompt && !imageBase64) return res.status(400).json({ error: 'Missing prompt or image' });

  const systemPrompt = buildSystemPrompt(context);
  const started = Date.now();
  const timeLeft = () => TOTAL_DEADLINE_MS - (Date.now() - started);
  const tried = [];
  let lastResort = null;   // a reply with foreign script, used only if nothing better comes back

  // 1. Gemini: best model first across all keys, then the next model.
  const badGeminiKeys = new Set();
  for (const model of GEMINI_MODELS) {
    if (!GEMINI_KEYS.length || timeLeft() < 5000) break;
    let modelMissing = false;
    for (let i = 0; i < GEMINI_KEYS.length && !modelMissing; i++) {
      const keyIndex = (currentGeminiIndex + i) % GEMINI_KEYS.length;
      if (badGeminiKeys.has(keyIndex) || timeLeft() < 5000) continue;
      try {
        const ms = Math.min(HEAVY_MODELS.has(model) ? HEAVY_CALL_TIMEOUT_MS : PER_CALL_TIMEOUT_MS, timeLeft() - 1500);
        const text = await callGemini(GEMINI_KEYS[keyIndex], model, prompt, history, imageBase64, systemPrompt, ms);
        if (text && foreignCount(text) > 3) {
          tried.push(`gemini/${model}#${keyIndex}: foreign-script`);
          if (!lastResort) lastResort = { reply: text, provider: 'gemini', model, keyIndex };
          modelMissing = true;
          continue;
        }
        if (text) {
          currentGeminiIndex = (keyIndex + 1) % GEMINI_KEYS.length;
          return res.status(200).json({ reply: text, provider: 'gemini', model, keyIndex });
        }
      } catch (err) {
        tried.push(`gemini/${model}#${keyIndex}: ${err.status || ''}`);
        if (err.status === 404) modelMissing = true;            // model not available: skip it for all keys
        if (!err.status && HEAVY_MODELS.has(model)) modelMissing = true;   // too slow right now: go to a faster model
        if (err.status === 400 && /api key/i.test(err.message)) badGeminiKeys.add(keyIndex);
        if (err.status === 401 || err.status === 403) modelMissing = true;   // model not allowed for these keys (e.g. paid-only): skip the model, keep the key
      }
    }
  }

  // 2. OpenRouter free models as fallback.
  const badORKeys = new Set();
  for (const m of OPENROUTER_MODELS) {
    if (!OPENROUTER_KEYS.length || timeLeft() < 5000) break;
    if (imageBase64 && !m.vision) continue;
    let modelMissing = false;
    for (let i = 0; i < OPENROUTER_KEYS.length && !modelMissing; i++) {
      const keyIndex = (currentORIndex + i) % OPENROUTER_KEYS.length;
      if (badORKeys.has(keyIndex) || timeLeft() < 5000) continue;
      try {
        const text = await callOpenRouter(OPENROUTER_KEYS[keyIndex], m.id, prompt, history, imageBase64, systemPrompt, Math.min(PER_CALL_TIMEOUT_MS, timeLeft() - 1500));
        if (text && foreignCount(text) > 3) {
          tried.push(`openrouter/${m.id}#${keyIndex}: foreign-script`);
          if (!lastResort) lastResort = { reply: text, provider: 'openrouter', model: m.id, keyIndex };
          modelMissing = true;
          continue;
        }
        if (text) {
          currentORIndex = (keyIndex + 1) % OPENROUTER_KEYS.length;
          return res.status(200).json({ reply: text, provider: 'openrouter', model: m.id, keyIndex });
        }
      } catch (err) {
        tried.push(`openrouter/${m.id}#${keyIndex}: ${err.status || ''}`);
        if (err.status === 404 || err.status === 400) modelMissing = true;
        if (err.status === 401 || err.status === 402) badORKeys.add(keyIndex);
      }
    }
  }

  if (lastResort) return res.status(200).json(lastResort);
  console.warn('All AI providers failed:', tried.join(' | '));
  return res.status(503).json({ error: 'All AI keys/models exhausted or failed', fallbackLocal: true, tried: tried.length });
}

async function fetchWithTimeout(url, options, ms = PER_CALL_TIMEOUT_MS) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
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

async function callOpenRouter(apiKey, model, prompt, history, imageBase64, systemPrompt, timeoutMs = PER_CALL_TIMEOUT_MS) {
  const messages = [{ role: 'system', content: systemPrompt }];
  for (const h of trimHistory(history)) messages.push({ role: h.user ? 'user' : 'assistant', content: h.text });

  if (imageBase64) {
    const content = [];
    if (prompt) content.push({ type: 'text', text: prompt });
    const imageUrl = imageBase64.startsWith('data:') ? imageBase64 : `data:image/jpeg;base64,${imageBase64}`;
    content.push({ type: 'image_url', image_url: { url: imageUrl } });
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
      body: JSON.stringify({ model, messages, temperature: 0.3, max_tokens: 8192 })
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

async function callGemini(apiKey, model, prompt, history, imageBase64, systemPrompt, timeoutMs = PER_CALL_TIMEOUT_MS) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const contents = [];
  for (const h of trimHistory(history)) {
    if (!contents.length && !h.user) continue;   // Gemini wants the conversation to start with a user turn
    contents.push({ role: h.user ? 'user' : 'model', parts: [{ text: h.text }] });
  }

  const parts = [];
  if (prompt) parts.push({ text: prompt });
  if (imageBase64) {
    let mimeType = 'image/jpeg';
    let data = imageBase64;
    const match = imageBase64.match(/^data:([^;]+);base64,(.+)$/);
    if (match) { mimeType = match[1]; data = match[2]; }
    parts.push({ inlineData: { mimeType, data } });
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
      headers: { 'Content-Type': 'application/json' },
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
