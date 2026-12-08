// server.js - Node server for Railway (or any Node host).
// Serves the static site and runs the same /api/chat handler used on Vercel (api/chat.js),
// plus the small in-memory /api/arena leaderboard that server.ps1 provides locally.
// No npm dependencies. Needs Node 18+ (built-in fetch).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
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
  '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.map': 'application/json'
};

// Never serve secrets, backups, server code or helper scripts.
const BLOCKED = /(^|\/)(\.[^/]*|_backup[^/]*|node_modules|api|server\.js|server\.ps1|package(-lock)?\.json|[^/]*\.ps1|[^/]*\.bat)(\/|$)/i;

const arenaCompetitors = new Map();

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', c => {
      size += c.length;
      if (size > MAX_BODY) { reject(Object.assign(new Error('Body too large'), { status: 413 })); req.destroy(); return; }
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

async function handleArena(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.writeHead(200); return res.end(); }
  if (req.method === 'POST') {
    try {
      const entry = JSON.parse(await readBody(req));
      if (entry && entry.id && arenaCompetitors.size < 5000) arenaCompetitors.set(String(entry.id), entry);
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

  const headers = {
    'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
    'Content-Length': stat.size,
    'Cache-Control': rel.startsWith('assets/') ? 'public, max-age=31536000, immutable' : 'no-cache'
  };
  res.writeHead(200, headers);
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const urlPath = new URL(req.url, 'http://localhost').pathname;
  try {
    if (urlPath === '/api/chat') return await handleChat(req, res);
    if (urlPath === '/api/arena') return await handleArena(req, res);
    if (urlPath === '/healthz') return sendJson(res, 200, { ok: true });
    return serveStatic(req, res, urlPath);
  } catch (e) {
    console.error('request error:', e && e.message);
    if (!res.headersSent) sendJson(res, 500, { error: 'Server error' });
  }
});

// Chat calls can take up to ~55 s while models are tried in turn.
server.requestTimeout = 120000;
server.listen(PORT, '0.0.0.0', () => console.log(`DIP Master Hub running on port ${PORT}`));
