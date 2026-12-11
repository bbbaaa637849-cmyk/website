/* contact.js — DIPContact: students write to the admin, and read the reply here.
   Each device makes a random box key (dip_contact_box_v1); only that key opens its messages.
   The admin side needs the server's secret. It is typed once and kept on that device only, under a name that does NOT
   start with "dip_", so it never enters the student's exported backup. */
(function () {
  "use strict";
  const BOX = "dip_contact_box_v1", SEEN = "dip_contact_seen_v1", DRAFT = "dip_contact_draft_v1", ADMIN = "hub_admin_key", OWNER = "PIXEL-DCE";
  const TOPICS = { general: "عام", ch1: "شابتر 1", ch2: "شابتر 2", ch3: "شابتر 3", ch4: "شابتر 4", ch5: "شابتر 5", ch6: "شابتر 6", exam: "الاختبارات", video: "فيديو", ai: "البروفيسور AI", site: "مشكلة في الموقع", idea: "اقتراح" };
  const get = k => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } };
  const put = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const when = t => new Date(t).toLocaleString("ar-EG", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
  const toast = (m, ms) => window.DIPOffline && DIPOffline.toast(m, ms);
  const myId = () => (window.DIPApp && DIPApp.student && DIPApp.student.id) || "";
  let dlg = null, mine = [], inbox = [], unread = 0, known = null, filter = "new", timer = 0;

  async function call(path, { body, admin } = {}) {
    const headers = admin ? { "x-admin-key": encodeURIComponent(get(ADMIN)) } : { "x-box": get(BOX) };
    if (body) headers["Content-Type"] = "application/json";
    let r;
    try { r = await fetch("/api/contact" + path, { method: body ? "POST" : "GET", headers, body: body && JSON.stringify(body), cache: "no-store" }); }
    catch (e) { throw new Error("✈️ مفيش نت دلوقتي. كلامك محفوظ، ابعته لما النت يرجع."); }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.error || "حصل خطأ. جرب تاني بعد شوية."), { status: r.status });
    return j;
  }

  const C = {
    TOPICS,
    get isAdmin() { return !!get(ADMIN); },
    async refresh() {
      if (!navigator.onLine) return;
      try {
        if (this.isAdmin) {
          inbox = await call("/admin", { admin: true });
          const fresh = inbox.filter(x => !x.seen);
          unread = fresh.length;
          if (known) { const n = fresh.filter(x => !known.has(x.id)); if (n.length) this.notify(n); }
          known = new Set(inbox.map(x => x.id));
        } else if (get(BOX)) {
          mine = await call("");
          const seen = Number(get(SEEN)) || 0;
          unread = mine.filter(x => x.replies.some(r => r.ts > seen)).length;
        }
      } catch (e) { if (e.status === 401 && this.isAdmin) { put(ADMIN, ""); known = null; unread = 0; toast("المفتاح اتغير على السيرفر. اكتبه تاني.", 6000); } }
      this.badges();
    },
    async notify(list) {
      const text = list.length === 1 ? `${TOPICS[list[0].topic] || ""}: ${list[0].text.slice(0, 90)}` : `${list.length} رسايل جديدة`;
      toast("📩 " + text, 6000);
      try {
        if (!("Notification" in window) || Notification.permission !== "granted") return;
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) await reg.showNotification("رسالة جديدة من طالب", { body: text, icon: "icons/icon-192.png", tag: "dip-contact", dir: "rtl", lang: "ar" });
      } catch (e) {}
    },
    badges() {
      document.querySelectorAll('[data-tab="dashboard"].nav-btn, [data-tab="dashboard"].mob-nav-item, [data-contact-open]').forEach(b => {
        let n = b.querySelector(".ct-badge");
        if (!unread) { if (n) n.remove(); return; }
        if (!n) { n = document.createElement("span"); n.className = "ct-badge"; b.appendChild(n); }
        n.textContent = unread > 99 ? "99+" : unread; n.setAttribute("aria-label", `${unread} جديد`);
      });
    },
    card() {
      const root = document.getElementById("student-dashboard-root");
      if (!root || root.querySelector(".ct-card")) return;
      root.insertAdjacentHTML("afterbegin", `<div class="glass-card ct-card"><div><b>${this.isAdmin ? "رسايل الطلبة" : "تواصل مع الأدمن"}</b>
        <p>${this.isAdmin ? "اقرا الأسئلة ورد عليها من هنا." : "عندك سؤال أو مشكلة أو اقتراح؟ اكتبه، والرد هيوصلك هنا."}</p></div>
        <button type="button" class="btn-primary" data-contact-open onclick="DIPContact.open()">${this.isAdmin ? "افتح الرسايل" : "اكتب رسالة"}</button></div>`);
      this.badges();
    },
    open() {
      if (!dlg) {
        dlg = document.createElement("dialog"); dlg.className = "ct-dialog"; dlg.dir = "rtl"; dlg.setAttribute("aria-labelledby", "ct-title");
        document.body.appendChild(dlg);
      }
      if (!dlg.open) dlg.showModal();
      this.draw();
      this.refresh().then(() => { if (dlg.open && !this.typing()) this.draw(); });
    },
    typing() { const a = document.activeElement; return a && dlg.contains(a) && /TEXTAREA|INPUT|SELECT/.test(a.tagName); },
    frame(title, body) {
      dlg.innerHTML = `<div class="ct-head"><h3 id="ct-title">${title}</h3><button type="button" class="btn-chip" aria-label="اقفل" onclick="this.closest('dialog').close()"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div><div class="ct-body">${body}</div>`;
    },
    thread(x, admin) {
      return `<article class="ct-item${admin && !x.seen ? " is-new" : ""}" data-id="${esc(x.id)}"><small><b class="ct-topic">${esc(TOPICS[x.topic] || "عام")}</b> ${x.ref ? esc(x.ref) + " • " : ""}${admin && x.who ? `<bdi>${esc(x.who)}</bdi> • ` : ""}${esc(when(x.ts))}</small>
        <p dir="auto">${esc(x.text)}</p>${x.replies.map(r => `<div class="ct-reply"><small>رد الأدمن • ${esc(when(r.ts))}</small><p dir="auto">${esc(r.text)}</p></div>`).join("")}
        ${admin ? `<form data-reply><textarea rows="2" maxlength="2000" required aria-label="الرد" placeholder="اكتب الرد..."></textarea><button class="btn-primary btn-sm">ابعت الرد</button></form>` : x.replies.length ? "" : `<small>لسه مفيش رد.</small>`}</article>`;
    },
    draw() {
      if (this.isAdmin) return this.drawAdmin();
      const owner = myId() === OWNER || location.hash === "#admin", vids = (window.DIPVideos && DIPVideos.list) || [];
      let d = {}; try { d = JSON.parse(get(DRAFT) || "{}"); } catch (e) {}
      this.frame("تواصل مع الأدمن", `
        <form data-send><label>الرسالة عن إيه؟<select name="topic">${Object.entries(TOPICS).map(([k, t]) => `<option value="${k}"${d.topic === k ? " selected" : ""}>${t}</option>`).join("")}</select></label>
          <label data-ref hidden>أنهي فيديو؟<select name="ref"><option value="">مش محدد</option>${vids.map(v => `<option>${esc(v.title)}</option>`).join("")}</select></label>
          <label>رسالتك<textarea name="text" rows="4" maxlength="1000" required>${esc(d.text || "")}</textarea></label>
          <p class="ct-note">بيوصل للأدمن رسالتك واسمك المستعار <bdi>${esc(myId())}</bdi> بس. ما تكتبش بيانات شخصية. الرد بيظهر على الجهاز ده.</p>
          <button class="btn-primary">ابعت</button><p class="ct-msg" role="status"></p></form>
        ${mine.length ? `<h4>رسايلك</h4>${[...mine].sort((a, b) => b.ts - a.ts).map(x => this.thread(x)).join("")}` : ""}
        ${owner ? `<form data-key class="ct-key"><label>دخول الأدمن<input type="password" autocomplete="off" placeholder="مفتاح المراجعة" required></label><button class="btn-secondary">ادخل</button><p class="ct-msg" role="status"></p></form>` : ""}`);
      const f = dlg.querySelector("[data-send]"), ref = f.querySelector("[data-ref]");
      const sync = () => { ref.hidden = f.topic.value !== "video"; put(DRAFT, f.text.value ? JSON.stringify({ topic: f.topic.value, text: f.text.value }) : ""); };
      f.oninput = sync; sync();
      f.onsubmit = e => { e.preventDefault(); this.send(f); };
      const k = dlg.querySelector("[data-key]"); if (k) k.onsubmit = e => { e.preventDefault(); this.login(k); };
      if (mine.length) { put(SEEN, String(Math.max(Number(get(SEEN)) || 0, ...mine.flatMap(x => x.replies.map(r => r.ts))))); unread = 0; this.badges(); }
    },
    async send(f) {
      const msg = f.querySelector(".ct-msg"), b = f.querySelector("button"); if (b.disabled) return;
      if (!get(BOX)) put(BOX, [...crypto.getRandomValues(new Uint8Array(24))].map(x => x.toString(16).padStart(2, "0")).join(""));
      b.disabled = true; msg.textContent = "بيتبعت...";
      try {
        await call("", { body: { topic: f.topic.value, ref: f.topic.value === "video" ? f.ref.value : "", text: f.text.value, who: myId() } });
        put(DRAFT, ""); f.text.value = ""; mine = await call("").catch(() => mine);
        this.draw(); dlg.querySelector("[data-send] .ct-msg").textContent = "✅ وصلت. الرد هيظهر هنا.";
      } catch (e) { msg.textContent = e.message; b.disabled = false; }
    },
    async login(k) {
      const i = k.querySelector("input"), msg = k.querySelector(".ct-msg");
      put(ADMIN, i.value.trim()); i.value = ""; known = null;
      try { inbox = await call("/admin", { admin: true }); known = new Set(inbox.map(x => x.id)); unread = inbox.filter(x => !x.seen).length; this.loop(); this.badges(); this.draw(); }
      catch (e) { put(ADMIN, ""); msg.textContent = e.message; }
    },
    logout() { put(ADMIN, ""); inbox = []; known = null; unread = 0; this.badges(); this.draw(); },
    drawAdmin() {
      const open = inbox.filter(x => !x.replies.length), list = (filter === "new" ? open : inbox).slice().sort((a, b) => b.ts - a.ts);
      const ask = "Notification" in window && Notification.permission === "default";
      this.frame("رسايل الطلبة", `<div class="ct-tools"><button type="button" class="btn-chip" data-f="new" aria-pressed="${filter === "new"}">مستنية رد (${open.length})</button><button type="button" class="btn-chip" data-f="all" aria-pressed="${filter === "all"}">الكل (${inbox.length})</button>
        ${ask ? `<button type="button" class="btn-chip" data-notify>فعّل الإشعارات</button>` : ""}<button type="button" class="btn-chip" data-out>خروج</button></div>
        <p class="ct-note">الإشعارات بتوصل والموقع مفتوح بس، حتى لو في تبويب تاني.</p><p class="ct-msg" role="status"></p>${list.map(x => this.thread(x, true)).join("") || "<p>مفيش رسايل هنا.</p>"}`);
      dlg.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { filter = b.dataset.f; this.draw(); });
      const n = dlg.querySelector("[data-notify]"); if (n) n.onclick = async () => { await Notification.requestPermission(); this.draw(); };
      dlg.querySelector("[data-out]").onclick = () => this.logout();
      dlg.querySelectorAll("[data-reply]").forEach(f => f.onsubmit = async e => {
        e.preventDefault(); const b = f.querySelector("button"), id = f.closest("article").dataset.id; b.disabled = true;
        try { const x = await call("/reply", { admin: true, body: { id, text: f.querySelector("textarea").value } }); inbox = inbox.map(y => y.id === id ? x : y); this.draw(); toast("✅ الرد اتبعت"); }
        catch (err) { b.disabled = false; dlg.querySelector(".ct-msg").textContent = err.message; toast(err.message, 5000); }
      });
      const ids = list.filter(x => !x.seen).map(x => x.id);
      if (ids.length) call("/seen", { admin: true, body: { ids } }).then(() => { inbox.forEach(x => { if (ids.includes(x.id)) x.seen = true; }); unread = inbox.filter(x => !x.seen).length; this.badges(); }).catch(() => {});
    },
    loop() {
      clearInterval(timer);
      // The admin is also told in a background tab; a student's page asks only while it is on screen
      timer = setInterval(() => { if (this.isAdmin || !document.hidden) this.refresh(); }, this.isAdmin ? 60000 : 180000);
    },
    init() {
      const app = window.DIPApp, orig = app.renderDashboard;
      app.renderDashboard = function () { const r = orig.apply(this, arguments); C.card(); return r; };
      if (app.currentTab === "dashboard") this.card();
      if (this.isAdmin || get(BOX)) this.refresh();
      this.loop();
    }
  };
  window.DIPContact = C;
  if (window.DIPReady) C.init(); else addEventListener("dip-ready", () => C.init());
})();
