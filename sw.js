/* sw.js — DIP Master Hub service worker (offline-first for weak exam-week networks).
   - App shell (HTML/CSS/JS/vendor) is pre-cached and served from cache instantly, refreshed in the background.
   - Notes page images, lecture PDFs and fonts are cached the first time they're opened (or via "save for offline").
   - /api/* (AI chat, arena) always goes to the network; it is never cached.
   Bump VERSION on every deploy that changes shell files. Student data (localStorage/IndexedDB) is never touched. */
const VERSION = "2026-12-10l";
const SHELL = "dip-shell-" + VERSION;
const RUNTIME = "dip-runtime-v1"; // long-lived: page images, PDFs, fonts (not wiped on updates)

const SHELL_FILES = [
  "./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png",
  "css/styles.css", "css/mobile.css", "css/themes.css", "css/themes-plus.css", "css/agent-chat.css", "css/plus.css", "css/labs-456.css", "css/study-tools.css",
  "js/offline.js", "js/data-textbook-rag.js", "js/data-textbook-rag-ch456.js", "js/data-chapters.js",
  "js/data-questions.js", "js/data-quiz1-real.js", "js/data-questions-ch456.js", "js/data-essays.js",
  "js/data-essays-ch123.js", "js/labs.js", "js/data-course-pack.js", "js/syllabus-search.js", "js/agent-files.js", "js/agent.js", "js/arena.js", "js/app.js", "js/mobile-ux.js",
  "js/data-themes.js", "js/themes.js", "js/agent-ui.js", "js/print.js", "js/exam-plus.js", "js/materials.js", "js/video-player.js", "js/app-tab.js", "js/labs-456.js", "js/study-tools.js",
  "vendor/katex/katex.min.css", "vendor/katex/katex.min.js", "vendor/katex/contrib/auto-render.min.js",
  "vendor/katex/contrib/copy-tex.min.js", "vendor/fontawesome/css/all.min.css",
  "vendor/fontawesome/webfonts/fa-solid-900.woff2", "vendor/fontawesome/webfonts/fa-regular-400.woff2",
  "vendor/fontawesome/webfonts/fa-brands-400.woff2", "materials/manifest.json"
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

self.addEventListener("message", e => { if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting(); });

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("dip-shell-") && k !== SHELL) await caches.delete(k);
    await self.clients.claim();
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
async function cacheFirst(req, cacheName) {
  const hit = await caches.match(req, { ignoreSearch: true });
  if (hit) return hit;
  try {
    const r = await fetch(req);
    if (r && (r.ok || r.type === "opaque")) (await caches.open(cacheName)).put(req, r.clone());
    return r;
  } catch (e) { return new Response("", { status: 504, statusText: "offline" }); }
}
// Page loads: try the network for up to 3.5 s (to get updates), else the cached copy.
async function navigate(req) {
  const cache = await caches.open(SHELL);
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3500);
    const r = await fetch(req, { signal: ctrl.signal });
    clearTimeout(t);
    if (r && r.ok) { cache.put("index.html", r.clone()); return r; }
    throw new Error("bad");
  } catch (e) {
    return (await cache.match("index.html")) || (await caches.match(req)) || new Response("<h1>Offline</h1>", { headers: { "Content-Type": "text/html; charset=utf-8" } });
  }
}

// Course videos: the page's <video> asks for /media/vstream/<drive id>; we read that range from the Drive API
// (the browser refuses the API's answer as a direct <video> source). Nothing passes through our server.
let driveKey = "";
async function videoStream(req, url) {
  try {
    if (!driveKey) driveKey = (await (await fetch("/api/config")).json()).driveKey || "";
    const id = url.pathname.split("/").pop(), size = +url.searchParams.get("size");
    const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get("range") || "bytes=0-");
    if (!driveKey || !size || !m || +m[1] >= size) return new Response("", { status: 404 });
    const from = +m[1], to = m[2] ? Math.min(+m[2], size - 1) : size - 1;
    const r = await fetch(`https://www.googleapis.com/drive/v3/files/${id}?alt=media&key=${encodeURIComponent(driveKey)}`,
      { headers: { Range: `bytes=${from}-${to}` }, credentials: "omit", cache: "no-store", signal: req.signal });
    if (r.status !== 206) { if (r.body) r.body.cancel(); return new Response("", { status: 502 }); }
    return new Response(r.body, { status: 206, headers: { "Content-Type": "video/mp4", "Accept-Ranges": "bytes", "Content-Length": String(to - from + 1), "Content-Range": `bytes ${from}-${to}/${size}` } });
  } catch (e) { return new Response("", { status: 502 }); }
}

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (url.pathname.startsWith("/media/vstream/")) return event.respondWith(videoStream(req, url));
    if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/media/") || url.pathname === "/healthz") return; // network only
    if (req.mode === "navigate") return event.respondWith(navigate(req));
    if (url.pathname.includes("/assets/pages/") || url.pathname.includes("/materials/") ) {
      if (url.pathname.endsWith("manifest.json")) return event.respondWith(fromCacheThenRefresh(req, SHELL, event));
      return event.respondWith(cacheFirst(req, RUNTIME));
    }
    // Study packs get rebuilt under the same name: cached copy first, refreshed in the background
    if (url.pathname.includes("/study_pdfs/") || url.pathname.includes("/study_html/")) return event.respondWith(fromCacheThenRefresh(req, RUNTIME, event));
    return event.respondWith(fromCacheThenRefresh(req, SHELL, event));
  }
  if (isFont(url) || isCdn(url)) return event.respondWith(cacheFirst(req, RUNTIME));
});
