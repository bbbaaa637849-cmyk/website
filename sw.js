/* sw.js — DIP Master Hub service worker (offline-first for weak exam-week networks).
   - App shell (HTML/CSS/JS/vendor) is pre-cached and served from cache instantly. A new VERSION is the only way it changes.
   - Notes page images, lecture PDFs and fonts are cached the first time they're opened (or via "save for offline").
   - /api/* (AI chat, arena) always goes to the network; it is never cached.
   Bump VERSION on every deploy that changes shell files. Student data (localStorage/IndexedDB) is never touched. */
const VERSION = "2026-12-18b";
const SHELL = "dip-shell-" + VERSION;
const RUNTIME = "dip-runtime-v1"; // long-lived: page images, PDFs, fonts (not wiped on updates)

const SHELL_FILES = [
  "./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png",
  "css/styles.css", "css/mobile.css", "css/themes.css", "css/themes-plus.css", "css/agent-chat.css", "css/plus.css", "css/labs-456.css", "css/study-tools.css",
  "js/boot.js", "js/focus-view.js", "js/contact.js", "js/offline.js", "js/data-textbook-rag.js", "js/data-textbook-rag-ch456.js", "js/data-chapters.js",
  "js/data-questions.js", "js/data-quiz1-real.js", "js/data-midterm-real.js", "js/data-questions-ch456.js", "js/data-essays.js",
  "js/data-essays-ch123.js", "js/labs.js", "js/data-course-pack.js", "js/syllabus-search.js", "js/agent-brain.js", "js/agent-files.js", "js/agent.js", "js/arena.js", "js/app.js", "js/mobile-ux.js",
  "js/data-themes.js", "js/themes.js", "js/agent-ui.js", "js/print.js", "js/exam-plus.js", "js/materials.js", "js/video-player.js", "js/app-tab.js", "js/labs-456.js", "js/study-tools.js", "js/announce.js",
  "vendor/katex/katex.min.css", "vendor/katex/katex.min.js", "vendor/katex/contrib/auto-render.min.js",
  "vendor/katex/contrib/copy-tex.min.js", "vendor/icons/icons.css",
  "vendor/icons/solid.woff2", "vendor/icons/regular.woff2", "vendor/icons/brands.woff2", "materials/manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    // One by one so a single missing file never breaks the install
    await Promise.all(SHELL_FILES.map(u => cache.add(new Request(u, { cache: "no-cache" })).catch(() => {})));
    // First install: take over right away. Updates wait for the user's "update now" click.
    const clientsList = await self.clients.matchAll();
    if (!clientsList.length) self.skipWaiting();
  })());
});

self.addEventListener("message", e => { if (!e.data) return; if (e.data.type === "SKIP_WAITING") self.skipWaiting(); if (e.data.type === "HEAL") e.waitUntil(heal()); });

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("dip-shell-") && k !== SHELL) await caches.delete(k);
    await self.clients.claim();
    heal();
  })());
});

const isFont = url => /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
const isCdn = url => /(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/.test(url.hostname);

async function fromCacheThenRefresh(req, cacheName, event) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req, { ignoreSearch: true });
  const net = fetch(req).then(r => { if (r && (r.ok || r.type === "opaque")) cache.put(req, r.clone()); return r; }).catch(() => null);
  if (hit) { event.waitUntil(net); return hit; }
  const r = await net;
  return r || new Response("", { status: 504, statusText: "offline" });
}
// ignoreSearch stays off for Google Fonts: the font family is in the query
async function cacheFirst(req, cacheName, ignoreSearch = true) {
  const hit = await caches.match(req, { ignoreSearch });
  if (hit) return hit;
  try {
    const r = await fetch(req);
    if (r && r.status !== 206 && (r.ok || r.type === "opaque")) (await caches.open(cacheName)).put(req, r.clone());
    return r;
  } catch (e) { return new Response("", { status: 504, statusText: "offline" }); }
}
// Site files come from this version's cache with no network at all: one VERSION = one consistent set of files.
async function shellFile(req) {
  const cache = await caches.open(SHELL);
  const hit = await cache.match(req, { ignoreSearch: true });
  if (hit) return hit;
  try {
    const r = await fetch(req);
    if (r && r.ok && r.status === 200) cache.put(req, r.clone());
    return r;
  } catch (e) { return new Response("", { status: 504, statusText: "offline" }); }
}
// The site itself: the saved page at once. Only the real index.html is ever stored under that name.
async function openApp() {
  const cache = await caches.open(SHELL);
  const hit = await cache.match("index.html");
  if (hit && /text\/html/.test(hit.headers.get("Content-Type") || "")) return hit;
  try {
    const r = await fetch("index.html", { cache: "no-cache" });
    if (r.ok) cache.put("index.html", r.clone());
    return r;
  } catch (e) { return offlinePage(); }
}
// Any other page or file opened in a tab (PDFs, study packs): its own copy, never in place of the site.
async function openOther(req, url, event) {
  if (/\/(materials|assets)\//.test(url.pathname)) return orOffline(await cacheFirst(req, RUNTIME));
  if (/\/study_(pdfs|html)\//.test(url.pathname)) return orOffline(await fromCacheThenRefresh(req, RUNTIME, event));
  try { return await fetch(req); } catch (e) { return (await caches.match(req, { ignoreSearch: true })) || offlinePage(); }
}
const orOffline = r => r.status === 504 ? offlinePage() : r;
const offlinePage = () => new Response(`<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>من غير نت</title>
<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1220;color:#e2e8f0;font:18px/1.9 system-ui;text-align:center;padding:20px;box-sizing:border-box"><div>الملف ده مش محفوظ على جهازك، ومحتاج نت عشان يفتح.<br><br><a href="/" style="display:inline-block;background:#4f46e5;color:#fff;padding:12px 24px;border-radius:12px;text-decoration:none">افتح المنصة</a></div>`,
  { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });

// Completes whatever the first visit could not save (a cut connection), and keeps the site's fonts for offline use.
const FONTS = "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Cairo:wght@400;600;700;800;900&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap";
const LATER_FILES = ["KaTeX_AMS-Regular", "KaTeX_Caligraphic-Bold", "KaTeX_Caligraphic-Regular", "KaTeX_Fraktur-Bold", "KaTeX_Fraktur-Regular", "KaTeX_Main-Bold", "KaTeX_Main-BoldItalic", "KaTeX_Main-Italic", "KaTeX_Main-Regular", "KaTeX_Math-BoldItalic", "KaTeX_Math-Italic", "KaTeX_SansSerif-Bold", "KaTeX_SansSerif-Italic", "KaTeX_SansSerif-Regular", "KaTeX_Script-Regular", "KaTeX_Size1-Regular", "KaTeX_Size2-Regular", "KaTeX_Size3-Regular", "KaTeX_Size4-Regular", "KaTeX_Typewriter-Regular"].map(f => `vendor/katex/fonts/${f}.woff2`);   // formula fonts
let healed = false;
async function heal() {
  if (healed) return; healed = true;
  try {
    const shell = await caches.open(SHELL), run = await caches.open(RUNTIME);
    for (const u of [...SHELL_FILES, ...LATER_FILES]) if (!(await shell.match(u))) await shell.add(new Request(u, { cache: "no-cache" }));
    let css = await run.match(FONTS);
    if (!css || css.type === "opaque") { css = await fetch(FONTS, { mode: "cors", credentials: "omit" }); if (!css.ok) throw 0; await run.put(FONTS, css.clone()); }
    const text = await css.text();
    for (const [, name, url] of text.matchAll(/\/\* ([\w-]+) \*\/[^}]*?url\((https:[^)]+)\)/g))
      if ((name === "arabic" || name === "latin") && !(await run.match(url))) { const r = await fetch(url, { mode: "cors", credentials: "omit" }); if (r.ok) await run.put(url, r); }
  } catch (e) { healed = false; }
}

// Course videos: the page's <video> asks for /media/vstream/<drive id>; we read that range from the Drive API
// (the browser refuses the API's answer as a direct <video> source). Nothing passes through our server.
// "head" (materials/vidhead, made by tools/video_heads.py) is a small index placed before the file, so the video starts
// at once and jumps anywhere with one request. Positions below count from the start of head + file.
let driveKey = "";
const heads = new Map();   // youtube id → Uint8Array
async function videoHead(id, size) {
  if (heads.has(id)) return heads.get(id);
  const r = await cacheFirst(new Request(`/materials/vidhead/${id}.vhd.gz`), RUNTIME);
  if (!r.ok) throw new Error("head");
  const b = new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
  if (b.length !== size) { (await caches.open(RUNTIME)).delete(`/materials/vidhead/${id}.vhd.gz`); throw new Error("head"); }
  if (heads.size > 2) heads.clear();
  heads.set(id, b);
  return b;
}
async function videoStream(req, url) {
  try {
    const q = url.searchParams, file = url.pathname.split("/").pop(), size = +q.get("size"), hs = +q.get("head") || 0, total = hs + size;
    const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get("range") || "bytes=0-");
    if (!size || !m || +m[1] >= total) return new Response("", { status: 404 });
    const from = +m[1], to = m[2] ? Math.min(+m[2], total - 1) : total - 1;
    const head = hs && from < hs ? (await videoHead(q.get("id"), hs)).slice(from, to + 1) : null;
    let body = null;
    if (to >= hs) {
      if (!driveKey) driveKey = (await (await fetch("/api/config")).json()).driveKey || "";
      const r = await fetch(`https://www.googleapis.com/drive/v3/files/${file}?alt=media&key=${encodeURIComponent(driveKey)}`,
        { headers: { Range: `bytes=${Math.max(from, hs) - hs}-${to - hs}` }, credentials: "omit", cache: "no-store", signal: req.signal });
      if (r.status !== 206) { if (r.body) r.body.cancel(); return new Response("", { status: 502 }); }
      body = r.body;
    }
    if (head && body) {
      const rd = body.getReader();
      body = new ReadableStream({ start(c) { c.enqueue(head); }, async pull(c) { const x = await rd.read(); if (x.done) c.close(); else c.enqueue(x.value); }, cancel(e) { return rd.cancel(e); } });
    }
    return new Response(body || head, { status: 206, headers: { "Content-Type": "video/mp4", "Accept-Ranges": "bytes", "Content-Length": String(to - from + 1), "Content-Range": `bytes ${from}-${to}/${total}` } });
  } catch (e) { return new Response("", { status: 502 }); }
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (url.pathname.startsWith("/media/vstream/")) return event.respondWith(videoStream(req, url));
    if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/media/") || url.pathname === "/healthz") return; // network only
    if (req.mode === "navigate") {
      const app = url.pathname === "/" || url.pathname === "/index.html";
      if (app) event.waitUntil(heal());
      return event.respondWith(app ? openApp() : openOther(req, url, event));
    }
    if (url.pathname.includes("/assets/pages/") || url.pathname.includes("/materials/") ) {
      if (url.pathname.endsWith("manifest.json")) return event.respondWith(fromCacheThenRefresh(req, SHELL, event));
      return event.respondWith(cacheFirst(req, RUNTIME));
    }
    // Study packs get rebuilt under the same name: cached copy first, refreshed in the background
    if (url.pathname.includes("/study_pdfs/") || url.pathname.includes("/study_html/")) return event.respondWith(fromCacheThenRefresh(req, RUNTIME, event));
    return event.respondWith(shellFile(req));
  }
  if (isFont(url) || isCdn(url)) return event.respondWith(cacheFirst(req, RUNTIME, !isFont(url)));
});

// Tap on "new message" (js/contact.js): bring the open site forward, or open it
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => l[0] ? l[0].focus() : self.clients.openWindow("/")));
});
