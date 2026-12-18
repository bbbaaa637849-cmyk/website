/* announce.js — one-time notices. Each notice shows once per device (localStorage key), after the page has loaded.
   To add a new notice later: give it a new key; old keys are simply never shown again. */
(function () {
  "use strict";
  const KEY = "dip_notice_midterm_model1_v1";
  try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }

  function close() {
    const el = document.getElementById("dip-notice");
    if (el) el.remove();
    document.removeEventListener("keydown", onKey);
  }
  function onKey(e) { if (e.key === "Escape") close(); }
  function seen() { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} }

  function show() {
    if (document.getElementById("dip-notice")) return;
    // Don't cover another open window; try again a bit later
    const busy = [...document.querySelectorAll(".modal-overlay")].some(m => m.style.display !== "none" && m.offsetParent !== null);
    if (busy) { setTimeout(show, 4000); return; }
    seen();
    const wrap = document.createElement("div");
    wrap.id = "dip-notice";
    wrap.className = "modal-overlay";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-labelledby", "dip-notice-title");
    wrap.innerHTML = `
      <div class="modal-box glass-card notice-box" dir="rtl">
        <h3 id="dip-notice-title">📢 اتضافت أسئلة الميدترم الحقيقية</h3>
        <p>اتضاف امتحان الميدترم بتاع د. محمد الموجي (19 نوفمبر 2026)، <b><bdi dir="ltr">Model (1)</bdi></b>، وفيه 20 سؤال، محلولين بالشرح ورقم الصفحة أو السلايد اللي جه منها.</p>
        <div class="notice-warn">
          <b>⚠️ خد بالك:</b> الموديلات التانية ما كانتش نسخة من <b><bdi dir="ltr">Model (1)</bdi></b>. معظم الأسئلة مشتركة، بس فيه أسئلة اختلفت، وفيه أسئلة جت بالعكس (نفس الفكرة، بس المطلوب عكس اللي في <bdi dir="ltr">Model (1)</bdi>).
          فما تعتمدش إن الموديلين كانوا نفس الحاجة، وما تحفظش ترتيب الإجابات: افهم فكرة كل سؤال.
        </div>
        <div class="btn-row notice-btns">
          <button type="button" class="btn-primary" id="dip-notice-go"><i class="fa-solid fa-circle-check"></i> حل أسئلة الميد</button>
          <button type="button" class="btn-secondary" id="dip-notice-ok">تمام</button>
        </div>
      </div>`;
    wrap.addEventListener("click", e => { if (e.target === wrap) close(); });
    document.body.appendChild(wrap);
    document.getElementById("dip-notice-ok").onclick = close;
    document.getElementById("dip-notice-go").onclick = () => {
      close();
      if (window.DIPApp && DIPApp.startRealMidterm) DIPApp.startRealMidterm("practice");
    };
    document.addEventListener("keydown", onKey);
    document.getElementById("dip-notice-ok").focus();
  }

  const start = () => setTimeout(show, 1500);
  if (document.readyState === "complete") start(); else addEventListener("load", start, { once: true });
})();
