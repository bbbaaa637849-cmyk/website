// server.js - Node server for Railway (or any Node host).
// Serves the static site and runs the same /api/chat handler used on Vercel (api/chat.js),
// plus the small in-memory /api/arena leaderboard that server.ps1 provides locally.
// No npm dependencies. Needs Node 18+ (built-in fetch).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import chatHandler from './api/chat.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 8765;
const MAX_BODY = 20 * 1024 * 1024; // chat requests can carry a base64 image

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp',
  '.ico': 'image/x-icon', '.pdf': 'application/pdf', '.woff': 'font/woff',
  '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.map': 'application/json',
  '.webmanifest': 'application/manifest+json; charset=utf-8'
};
const COMPRESSIBLE = /^(text\/|application\/(json|manifest\+json|javascript))|image\/svg/;

// Never serve secrets, backups, server code or helper scripts.
const BLOCKED = /(^|\/)(\.[^/]*|_backup[^/]*|node_modules|api|data|server\.js|server\.ps1|package(-lock)?\.json|[^/]*\.ps1|[^/]*\.bat)(\/|$)/i;

// ---- Persistent data (arena leaderboard) ----
// On Railway, attach a Volume and it is mounted at RAILWAY_VOLUME_MOUNT_PATH; DATA_DIR overrides it.
// Without a volume the file lives in ./data, which survives restarts but NOT redeploys.
const DATA_DIR = process.env.DATA_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH || path.join(ROOT, 'data');
const ARENA_FILE = path.join(DATA_DIR, 'arena.json');
const arenaCompetitors = new Map();
let arenaDirty = false;
try {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  for (const f of [ARENA_FILE, ARENA_FILE + '.bak']) {
    if (!fs.existsSync(f)) continue;
    try {
      const arr = JSON.parse(fs.readFileSync(f, 'utf8'));
      if (Array.isArray(arr)) { arr.forEach(e => { const c = cleanArenaEntry(e); if (c) arenaCompetitors.set(arenaKey(c), c); }); break; }
    } catch (e) { console.error('arena file unreadable, trying backup:', f); }
  }
  console.log(`Data dir: ${DATA_DIR} (${process.env.RAILWAY_VOLUME_MOUNT_PATH ? 'Railway volume' : 'local disk'}), arena entries: ${arenaCompetitors.size}`);
} catch (e) { console.error('data dir error:', e.message); }

// Atomic save: write a temp file, keep the previous file as .bak, then rename.
function saveArena() {
  if (!arenaDirty) return;
  arenaDirty = false;
  try {
    const tmp = ARENA_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify([...arenaCompetitors.values()]));
    if (fs.existsSync(ARENA_FILE)) fs.copyFileSync(ARENA_FILE, ARENA_FILE + '.bak');
    fs.renameSync(tmp, ARENA_FILE);
  } catch (e) { arenaDirty = true; console.error('arena save failed:', e.message); }
}
setInterval(saveArena, 5000).unref();
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => { saveArena(); process.exit(0); });

function readBody(req, max = MAX_BODY) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', c => {
      size += c.length;
      if (size > max) { reject(Object.assign(new Error('Body too large'), { status: 413 })); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function sendJson(res, status, obj) {
  if (res.headersSent) return;
  const body = JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(body) });
  res.end(body);
}

// Give Node's res the small Express/Vercel-style API that api/chat.js uses.
function vercelRes(res) {
  res.status = code => { res.statusCode = code; return res; };
  res.json = obj => { sendJson(res, res.statusCode || 200, obj); return res; };
  return res;
}

async function handleChat(req, res) {
  let body = {};
  if (req.method === 'POST') {
    try {
      const raw = await readBody(req);
      body = raw ? JSON.parse(raw) : {};
    } catch (e) {
      res.setHeader('Access-Control-Allow-Origin', '*');
      return sendJson(res, e.status || 400, { error: e.status === 413 ? 'Request too large' : 'Invalid JSON' });
    }
  }
  req.body = body;
  try {
    await chatHandler(req, vercelRes(res));
  } catch (e) {
    console.error('chat handler error:', e && e.message);
    sendJson(res, 500, { error: 'Server error', fallbackLocal: true });
  }
}

// Only plain, short text and clamped numbers are stored, so nothing stored can run as HTML.
function cleanArenaEntry(e) {
  if (!e || typeof e !== 'object') return null;
  const txt = (v, n) => (typeof v === 'string' || typeof v === 'number') ? String(v).replace(/[<>&"'`\\]/g, '').slice(0, n).trim() : '';
  const num = (v, lo, hi) => { const x = Number(v); return Number.isFinite(x) ? Math.min(hi, Math.max(lo, Math.round(x))) : 0; };
  const id = txt(e.id, 40);
  if (!id) return null;
  return { id, score: num(e.score, 0, 100000), accuracy: num(e.accuracy, 0, 100), timeSec: num(e.timeSec, 0, 86400),
    room: txt(e.room, 40), chapter: txt(e.chapter, 40), badge: txt(e.badge, 40), ts: num(e.ts, 0, 4102444800000) };
}

// One entry per student, room and chapters: the best result stays.
function arenaKey(e) { return [e.id, e.room, e.chapter].join('|'); }

async function handleArena(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.writeHead(200); return res.end(); }
  if (req.method === 'POST') {
    if (tooMany('arena', req, 3000)) return sendJson(res, 429, { ok: false });   // a whole class may share one IP
    try {
      const entry = cleanArenaEntry(JSON.parse(await readBody(req, 4096)));
      const key = entry && arenaKey(entry), prev = entry && arenaCompetitors.get(key);
      if (entry && (prev ? entry.score > prev.score : arenaCompetitors.size < 5000)) {
        arenaCompetitors.set(key, entry);
        arenaDirty = true;
      }
    } catch {}
    return sendJson(res, 200, { ok: true });
  }
  return sendJson(res, 200, [...arenaCompetitors.values()]);
}

function serveStatic(req, res, urlPath) {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  let rel;
  try { rel = decodeURIComponent(urlPath); } catch { res.writeHead(400); return res.end(); }
  rel = rel.replace(/\\/g, '/').replace(/^\/+/, '');
  if (rel === '') rel = 'index.html';
  if (BLOCKED.test(rel)) { res.writeHead(404); return res.end('Not found'); }

  let file = path.resolve(ROOT, rel);
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end(); }

  let stat = fs.existsSync(file) ? fs.statSync(file) : null;
  if (stat && stat.isDirectory()) { file = path.join(file, 'index.html'); stat = fs.existsSync(file) ? fs.statSync(file) : null; }
  if (!stat && !path.extname(file) && fs.existsSync(file + '.html')) { file += '.html'; stat = fs.statSync(file); } // cleanUrls
  if (!stat || !stat.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Not found'); }

  const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
  const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
  const longCache = rel.startsWith('assets/') || rel.startsWith('vendor/') || rel.startsWith('icons/') || /^materials\/.+\.pdf$/i.test(rel);
  const headers = {
    'Content-Type': type,
    'Cache-Control': rel === 'sw.js' ? 'no-cache, no-store' : longCache ? 'public, max-age=2592000' : 'no-cache',
    'ETag': etag,
    'Vary': 'Accept-Encoding'
  };
  if (req.headers['if-none-match'] === etag) { res.writeHead(304, headers); return res.end(); }
  // Compress text files (JS data files shrink ~4x) — a big win on weak mobile networks
  const ae = String(req.headers['accept-encoding'] || '');
  const enc = COMPRESSIBLE.test(type) && stat.size > 1024 ? (/\bbr\b/.test(ae) ? 'br' : /\bgzip\b/.test(ae) ? 'gzip' : null) : null;
  if (enc) {
    const buf = compressedCache(file, stat, enc);
    headers['Content-Encoding'] = enc;
    headers['Content-Length'] = buf.length;
    res.writeHead(200, headers);
    return res.end(req.method === 'HEAD' ? undefined : buf);
  }
  headers['Content-Length'] = stat.size;
  res.writeHead(200, headers);
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
}

// Compressed copies are kept in memory (keyed by file + mtime), so each file is compressed once.
const zcache = new Map();
function compressedCache(file, stat, enc) {
  const key = `${enc}:${file}:${stat.mtimeMs}:${stat.size}`;
  let buf = zcache.get(key);
  if (!buf) {
    const raw = fs.readFileSync(file);
    buf = enc === 'br'
      ? zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9 } })
      : zlib.gzipSync(raw, { level: 9 });
    if (zcache.size > 400) zcache.clear();
    zcache.set(key, buf);
  }
  return buf;
}

// ---- Midterm recall box ----
// Students write what they remember from the midterm; the owner reviews it in recall-admin.html.
// Nothing here is shown to students. No names or IP addresses are stored.
const RECALL_FILE = path.join(DATA_DIR, 'recall.json');
const RECALL_MAX = 3000;
let recallItems = [];
let recallReady = true;
for (const f of [RECALL_FILE, RECALL_FILE + '.bak']) {
  if (!fs.existsSync(f)) continue;
  try { const a = JSON.parse(fs.readFileSync(f, 'utf8')); if (Array.isArray(a)) { recallItems = a; recallReady = true; break; } } catch { /* try the backup */ }
  recallReady = false;   // a file exists but cannot be read: never overwrite it
  console.error('recall file unreadable:', f);
}
function saveRecall(items) {
  const tmp = RECALL_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(items));
  if (fs.existsSync(RECALL_FILE)) fs.copyFileSync(RECALL_FILE, RECALL_FILE + '.bak');
  fs.renameSync(tmp, RECALL_FILE);
  recallItems = items;
}
// Counters live in memory only. Many students share one university IP, so the limit is not tight.
const hits = new Map();
function tooMany(kind, req, limit, add = true) {
  const ip = String(req.headers['x-real-ip'] || '').trim() || String(req.headers['x-forwarded-for'] || '').split(',').pop().trim() || req.socket.remoteAddress || '?';
  const now = Date.now(), key = kind + ':' + ip, recent = (hits.get(key) || []).filter(t => now - t < 3600000);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > 3600000) hits.delete(k);
  if (recent.length >= limit) return true;
  if (add) hits.set(key, [...recent, now]);
  return false;
}
function isAdmin(req) {
  const h = s => crypto.createHash('sha256').update(String(s)).digest();
  return crypto.timingSafeEqual(h(req.headers['x-admin-key'] || ''), h(encodeURIComponent(process.env.RECALL_ADMIN_KEY.trim())));
}
// Returns [code, message] when the caller is not the owner, else null
function adminRefusal(req) {
  if (!process.env.RECALL_ADMIN_KEY || process.env.RECALL_ADMIN_KEY.length < 8) return [503, 'لسه مفيش مفتاح مراجعة. ضيف RECALL_ADMIN_KEY (8 حروف على الأقل) في Railway.'];
  if (tooMany('admin', req, 10, false)) return [429, 'محاولات غلط كتير. جرب بعد ساعة.'];
  if (!isAdmin(req)) { tooMany('admin', req, 10); return [401, 'المفتاح غلط.']; }
  return null;
}
const plainText = v => (typeof v === 'string' ? v : '').replace(/<\/?[a-z][^>]*>/gi, ' ').replace(/[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').trim();

// ---- Messages to the admin ----
// A student's device makes a random box key. Only its hash is stored, and only that key reads the box.
// The profile name sent with a message is a label, never proof of who wrote it.
const CONTACT_FILE = path.join(DATA_DIR, 'contact.json');
const CONTACT_MAX = 5000;
const CONTACT_TOPICS = ['general', 'ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'exam', 'video', 'ai', 'site', 'idea'];
let contactItems = [];
let contactReady = true;
for (const f of [CONTACT_FILE, CONTACT_FILE + '.bak']) {
  if (!fs.existsSync(f)) continue;
  try { const a = JSON.parse(fs.readFileSync(f, 'utf8')); if (Array.isArray(a)) { contactItems = a; contactReady = true; break; } } catch { /* try the backup */ }
  contactReady = false;   // never overwrite a file that cannot be read
  console.error('contact file unreadable:', f);
}
function saveContact(items) {
  const tmp = CONTACT_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(items));
  if (fs.existsSync(CONTACT_FILE)) fs.copyFileSync(CONTACT_FILE, CONTACT_FILE + '.bak');
  fs.renameSync(tmp, CONTACT_FILE);
  contactItems = items;
}
async function handleContact(req, res, action) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = (code, error) => sendJson(res, code, { error });
  const post = req.method === 'POST';
  if (!post && req.method !== 'GET') return fail(405, 'Method not allowed');
  const owner = action !== '';
  if (owner) { const no = adminRefusal(req); if (no) return fail(...no); }
  let b = {};
  if (post) {
    try { b = JSON.parse(await readBody(req, 250000)); if (!b || typeof b !== 'object') throw new Error('bad'); }
    catch (e) { return fail(e.status === 413 ? 413 : 400, 'الرسالة مش مفهومة. جرب تاني.'); }
  }
  const save = items => { if (!contactReady) return false; try { saveContact(items); return true; } catch (e) { console.error('contact save failed:', e.message); return false; } };
  const NOT_SAVED = 'ما اتحفظش. جرب تاني بعد شوية.';
  const show = ({ box, ...x }) => x;   // the box hash never leaves the server

  if (owner) {
    if (action === 'admin' && !post) return sendJson(res, 200, contactItems.map(show));
    if (action === 'seen' && post) {
      const ids = new Set(Array.isArray(b.ids) ? b.ids : []);
      return save(contactItems.map(x => ids.has(x.id) ? { ...x, seen: true } : x)) ? sendJson(res, 200, { ok: true }) : fail(503, NOT_SAVED);
    }
    if (action === 'reply' && post) {
      const text = plainText(b.text), old = contactItems.find(x => x.id === b.id);
      if (!old) return fail(404, 'الرسالة مش موجودة.');
      if (!text || text.length > 2000) return fail(400, 'الرد لازم يكون من حرف لـ 2000 حرف.');
      if (old.replies.length >= 20) return fail(400, 'وصلت لأقصى عدد ردود على الرسالة دي.');
      const x = { ...old, seen: true, replies: [...old.replies, { text, ts: Date.now() }] };
      return save(contactItems.map(y => y.id === x.id ? x : y)) ? sendJson(res, 200, show(x)) : fail(503, NOT_SAVED);
    }
    return fail(405, 'Method not allowed');
  }

  const key = String(req.headers['x-box'] || '');
  if (!/^[0-9a-f]{48}$/.test(key)) return fail(400, 'الصندوق مش معروف.');
  const box = crypto.createHash('sha256').update(key).digest('hex');
  if (!post) return sendJson(res, 200, contactItems.filter(x => x.box === box).map(x => { const { seen, ...y } = show(x); return y; }));
  const text = plainText(b.text);
  if (text.length < 3) return fail(400, 'اكتب رسالتك الأول.');
  if (text.length > 1000) return fail(400, 'الرسالة أطول من 1000 حرف. قسمها على مرتين.');
  if (!contactReady || contactItems.length >= CONTACT_MAX) return fail(503, 'الصندوق مش متاح دلوقتي.');
  if (contactItems.filter(x => x.box === box && Date.now() - x.ts < 3600000).length >= 8 || tooMany('contact', req, 40)) return fail(429, 'بعتوا كتير في وقت قصير. جربوا بعد ساعة.');
  const item = { id: crypto.randomUUID(), box, who: /^[A-Z]{2,10}-[0-9A-Z]{1,8}$/.test(b.who) ? b.who : '', topic: CONTACT_TOPICS.includes(b.topic) ? b.topic : 'general',
    ref: b.topic === 'video' ? plainText(b.ref).slice(0, 80) : '', text, ts: Date.now(), seen: false, replies: [] };
  return save([...contactItems, item]) ? sendJson(res, 200, { ok: true }) : fail(503, NOT_SAVED);
}

async function handleRecall(req, res, review) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = (code, error) => sendJson(res, code, { error });
  const body = async () => { const b = JSON.parse(await readBody(req, 20000)); if (!b || typeof b !== 'object') throw new Error('bad'); return b; };

  if (req.method === 'POST' && !review) {
    let b;
    try { b = await body(); } catch (e) { return fail(e.status === 413 ? 413 : 400, 'الرسالة مش مفهومة. جرب تاني.'); }
    const raw = typeof b.text === 'string' ? b.text : '';
    const text = raw.replace(/<\/?[a-z][^>]*>/gi, ' ').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim();
    if (text.length < 3) return fail(400, 'اكتب اللي فاكره الأول.');
    if (text.length > 1000) return fail(400, 'النص أطول من 1000 حرف. قسمه على مرتين.');
    if (!recallReady || recallItems.length >= RECALL_MAX) return fail(503, 'الصندوق مش متاح دلوقتي.');
    if (tooMany('recall', req, 20)) return fail(429, 'بعتوا كتير في وقت قصير. جربوا بعد ساعة.');
    const chapter = Number(b.chapter);
    const item = { id: crypto.randomUUID(), text, chapter: Number.isInteger(chapter) && chapter >= 1 && chapter <= 6 ? chapter : null, ts: Date.now(), status: 'pending' };
    try { saveRecall([...recallItems, item]); } catch (e) { console.error('recall save failed:', e.message); return fail(503, 'ما اتحفظش. جرب تاني بعد شوية.'); }
    return sendJson(res, 200, { ok: true });
  }
  if (!(review ? req.method === 'POST' : req.method === 'GET')) return fail(405, 'Method not allowed');

  // Owner only from here
  const no = adminRefusal(req);
  if (no) return fail(...no);
  if (!review) return sendJson(res, 200, recallItems);
  let b;
  try { b = await body(); } catch { return fail(400, 'الطلب مش مفهوم.'); }
  if (!['pending', 'approved', 'rejected'].includes(b.status)) return fail(400, 'حالة مش معروفة.');
  if (!recallItems.some(x => x.id === b.id)) return fail(404, 'الرسالة مش موجودة.');
  try { saveRecall(recallItems.map(x => x.id === b.id ? { ...x, status: b.status } : x)); } catch (e) { console.error('recall save failed:', e.message); return fail(503, 'ما اتحفظش. جرب تاني.'); }
  return sendJson(res, 200, { ok: true });
}

// ---- Course videos ----
// Hosted only with the channels' permission. Files live on the volume (DATA_DIR/videos/<YouTube id>.mp4), never in Git.
const VIDEO_DIR = path.join(DATA_DIR, 'videos');
function listVideos(res) {
  const out = {};
  try {
    for (const f of fs.readdirSync(VIDEO_DIR)) {
      const m = /^([\w-]{11})\.mp4$/.exec(f);
      if (m) out[m[1]] = Math.round(fs.statSync(path.join(VIDEO_DIR, f)).size / 1048576);
    }
  } catch { /* no videos uploaded yet */ }
  res.setHeader('Cache-Control', 'no-cache');
  return sendJson(res, 200, out);
}
// Range requests let the player seek and let a broken download resume
function serveVideo(req, res, id, download) {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405); return res.end(); }
  const file = path.join(VIDEO_DIR, id + '.mp4');
  let stat;
  try { stat = fs.statSync(file); } catch { res.writeHead(404); return res.end('Not found'); }
  const headers = { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Cache-Control': 'public, max-age=604800',
    'Last-Modified': stat.mtime.toUTCString() };
  if (download) headers['Content-Disposition'] = `attachment; filename="DIP-${id}.mp4"`;
  let start = 0, end = stat.size - 1, status = 200;
  const m = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range || ''));
  if (m && (m[1] || m[2])) {
    start = m[1] ? Number(m[1]) : Math.max(0, stat.size - Number(m[2]));
    if (m[1] && m[2]) end = Math.min(end, Number(m[2]));
    if (start > end) { res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` }); return res.end(); }
    status = 206;
    headers['Content-Range'] = `bytes ${start}-${end}/${stat.size}`;
  }
  headers['Content-Length'] = end - start + 1;
  res.writeHead(status, headers);
  if (req.method === 'HEAD') return res.end();
  const stream = fs.createReadStream(file, { start, end });
  stream.on('error', () => res.destroy());
  res.on('close', () => stream.destroy());   // the student closed the player: stop reading
  stream.pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const urlPath = url.pathname;
  try {
    if (urlPath === '/api/chat') return await handleChat(req, res);
    if (urlPath === '/api/arena') return await handleArena(req, res);
    if (urlPath === '/api/recall' || urlPath === '/api/recall/review') return await handleRecall(req, res, urlPath.endsWith('/review'));
    const ct = /^\/api\/contact(?:\/(admin|reply|seen))?$/.exec(urlPath);
    if (ct) return await handleContact(req, res, ct[1] || '');
    if (urlPath === '/api/videos') return listVideos(res);
    if (urlPath === '/api/config') {
      // A browser key for the Drive API: visible to visitors by design, so it must be limited to this site and to the Drive API
      const k = (process.env.DRIVE_WEB_KEY || '').trim();
      res.setHeader('Cache-Control', 'no-cache');
      return sendJson(res, 200, { driveKey: /^[\w-]{20,80}$/.test(k) ? k : null });
    }
    const vid = /^\/media\/videos\/([\w-]{11})\.mp4$/.exec(urlPath);
    if (vid) return serveVideo(req, res, vid[1], url.searchParams.has('dl'));
    if (urlPath === '/healthz') return sendJson(res, 200, { ok: true, arena: arenaCompetitors.size, persistent: !!process.env.RAILWAY_VOLUME_MOUNT_PATH || !!process.env.DATA_DIR });
    return serveStatic(req, res, urlPath);
  } catch (e) {
    console.error('request error:', e && e.message);
    if (!res.headersSent) sendJson(res, 500, { error: 'Server error' });
  }
});

// Chat calls can take up to ~55 s while models are tried in turn.
server.requestTimeout = 120000;
server.listen(PORT, '0.0.0.0', () => console.log(`DIP Master Hub running on port ${PORT}`));
