/* video-player.js — plays the Materials tab videos inside the site.
   Order: our own copy (with a download button) if it is on the server, else YouTube's embedded player, else YouTube.
   Works on the links that js/materials.js renders, so that file stays unchanged. Loaded after materials.js.
   Our own copies exist only for channels that gave permission; server.js serves them from the volume (/api/videos). */
(function () {
  "use strict";
  // The channel switched off playback on other sites (checked 2026-12-10), so these still open on YouTube.
  const YOUTUBE_ONLY = new Set(["rwmPhfPoPWI", "DjXJyyMox_o", "mCWxpKlcpQY", "7f1nnAvSSAk", "c0SqOYlzWq8", "Xnzt5i4YHac", "4x3mcT5shrY", "6KqnwUCvBYg", "0sDP7NgbpiI", "L--DjVU31tE"]);
  const info = a => { try { const u = new URL(a.href); return { id: u.searchParams.get("v") || "", t: parseInt(u.searchParams.get("t"), 10) || 0 }; } catch (e) { return { id: "", t: 0 }; } };

  let hosted = {};   // YouTube id → size in MB
  let box = null;
  function dialog() {
    if (box) return box;
    box = document.createElement("dialog");
    box.className = "vid-player";
    box.setAttribute("aria-labelledby", "vid-player-title");
    box.innerHTML = `<header><b id="vid-player-title" dir="auto"></b><button type="button" aria-label="قفل الفيديو"><i class="fa-solid fa-xmark"></i></button></header>
      <div class="vid-frame"></div>
      <p></p>`;
    box.querySelector("button").onclick = () => box.close();
    box.addEventListener("click", e => { if (e.target === box) box.close(); });
    box.addEventListener("close", () => { box.querySelector(".vid-frame").innerHTML = ""; });   // stops the sound
    document.body.appendChild(box);
    return box;
  }
  function open(a) {
    const { id, t } = info(a), d = dialog();
    d.querySelector("#vid-player-title").textContent = a.querySelector("b")?.textContent || "فيديو";
    const p = d.querySelector("p"), link = (href, text, cls) => { const x = document.createElement("a"); x.href = href; x.textContent = text; if (cls) x.className = cls; return x; };
    const yt = link(a.href, "القناة على يوتيوب"); yt.target = "_blank"; yt.rel = "noopener";
    const by = a.querySelector(".vid-body small")?.textContent.split("•")[0].trim();
    if (hosted[id]) {
      const v = document.createElement("video");
      v.controls = true; v.autoplay = true; v.playsInline = true; v.preload = "metadata";
      v.src = `/media/videos/${id}.mp4${t ? `#t=${t}` : ""}`;
      d.querySelector(".vid-frame").replaceChildren(v);
      const dl = link(`/media/videos/${id}.mp4?dl=1`, `⬇ نزّل الفيديو (${hosted[id]} ميجا)`, "btn-primary"); dl.setAttribute("download", "");
      p.replaceChildren(dl, ` الشرح: ${by || "صاحب القناة"} · `, yt);
      d.showModal();
      return;
    }
    p.replaceChildren("عاوز تتفرج من غير نت؟ افتحه في تطبيق يوتيوب ودوس «تنزيل» هناك، لو متاح في حسابك. ", yt);
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1${t ? `&start=${t}` : ""}`;
    f.title = d.querySelector("#vid-player-title").textContent;
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    d.querySelector(".vid-frame").replaceChildren(f);
    d.showModal();
  }
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a.vid-card");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const { id } = info(a);
    if (!/^[\w-]{11}$/.test(id) || (YOUTUBE_ONLY.has(id) && !hosted[id])) return;
    e.preventDefault();
    if (!navigator.onLine) { if (window.DIPOffline) window.DIPOffline.toast("✈️ الفيديوهات محتاجة نت."); return; }
    open(a);
  });

  // Says on each card where it will play
  const root = document.getElementById("materials-root");
  const label = () => root.querySelectorAll("a.vid-card:not([data-where])").forEach(a => {
    const id = info(a).id, own = hosted[id], only = !own && YOUTUBE_ONLY.has(id);
    a.dataset.where = only ? "youtube" : "site";
    const s = document.createElement("small");
    s.className = "vid-where";
    s.textContent = only ? "↗ بيفتح في يوتيوب (القناة قافلة التشغيل بره)" : own ? `▶ بيشتغل هنا، وتقدر تنزله (${own} ميجا)` : "▶ بيشتغل هنا";
    a.querySelector(".vid-body")?.appendChild(s);
  });
  if (root) { new MutationObserver(label).observe(root, { childList: true, subtree: true }); label(); }
  fetch("/api/videos").then(r => r.ok ? r.json() : {}).then(h => {
    hosted = h || {};
    document.querySelectorAll("a.vid-card[data-where]").forEach(a => { a.removeAttribute("data-where"); a.querySelector(".vid-where")?.remove(); });
    if (root) label();
  }).catch(() => {});
})();
