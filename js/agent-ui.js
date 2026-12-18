/* ==========================================================================
   DIP MASTER HUB — AI PROFESSOR CHAT UI (ChatGPT-style)
   Loaded after themes.js. Works on top of window.DIPAgent (agent.js).
   - Focus / full-screen mode, collapsible sidebar drawer (localStorage dip_agent_sidebar)
   - Auto-growing textarea: Enter = send, Shift+Enter = new line; Send button turns into Stop
   - "Jump to latest" button, scroll to the start of each new answer
   - Per-message actions: copy (raw Markdown + LaTeX, no KaTeX duplicates), share, regenerate,
     simpler / deeper follow-ups
   - New chat (old one is archived), export (.md / .txt / print-PDF / copy), archived chats list
   ========================================================================== */
(function () {
  "use strict";

  const ARCHIVE_KEY = "dip_agent_archives_v1";
  const CURRENT_KEY = "dip_agent_current_conv_v1";
  const MEMORY_KEY = "dip_agent_memory_v1";
  const MAX_MEMORY = 40;
  const MEMORY_RE = /\[\[\s*MEMORY\s*:\s*([^\]\n]{2,220}?)\s*\]\]/gi;

  const QUICK_PROMPTS = [
    { group: "📝 امتحني", items: [
      { icon: "fa-solid fa-circle-check", label: "الميدترم الحقيقي بتاع د. الموجي (20 سؤال)", prompt: "عاوز اسئلة الميد الحقيقي" },
      { icon: "fa-solid fa-circle-check", label: "Quiz 1 الحقيقي بتاع د. الموجي (15 سؤال)", prompt: "عاوز اسئلة الكويز الحقيقي" },
      { icon: "fa-solid fa-book", label: "10 أسئلة شابتر 1 (نظري)", prompt: "اعملي 10 أسئلة من شابتر 1 على النظري فقط" },
      { icon: "fa-solid fa-calculator", label: "10 أسئلة شابتر 2 (مسائل)", prompt: "اعملي 10 أسئلة من شابتر 2 مسائل وقوانين" },
      { icon: "fa-solid fa-chart-column", label: "10 أسئلة شابتر 3 (Histogram & Filters)", prompt: "اعملي 10 أسئلة من شابتر 3 على الـ Histogram والـ Spatial Filtering" }
    ] },
    { group: "💡 اشرحلي", items: [
      { icon: "fa-solid fa-layer-group", label: "مستويات المعالجة و Enhancement vs Restoration", prompt: "اشرح لي الفرق بين Low-level و Mid-level و High-level والفرق بين Enhancement و Restoration" },
      { icon: "fa-solid fa-link", label: "الـ 4/8/m-adjacency و Boundary vs Edge", prompt: "اشرح لي الفرق بين 4-adjacency و 8-adjacency و m-adjacency والفرق بين Boundary و Edge" },
      { icon: "fa-solid fa-chart-simple", label: "مسألة Histogram Equalization و Convolution", prompt: "اشرح لي خطوات حل مسألة Histogram Equalization (Table 3.1) والفرق بين Correlation و Convolution" },
      { icon: "fa-solid fa-bolt", label: "المشتقات و Laplacian و Sobel و Median", prompt: "قارن لي بين المشتقة الأولى والمشتقة الثانية، وفلتر Laplacian و Sobel و Median filter" }
    ] },
    { group: "✍️ شباتر 4–6 (مقالي)", items: [
      { icon: "fa-solid fa-wave-square", label: "خطوات الفلترة الترددية و ILPF/GLPF/BLPF", prompt: "اشرح لي خطوات الفلترة في المجال الترددي (الـ 8 خطوات) وقارن بين ILPF و GLPF و BLPF ومشكلة الـ Ringing" },
      { icon: "fa-solid fa-screwdriver-wrench", label: "Inverse vs Wiener وأنسب فلتر لكل Noise", prompt: "قارن بين Inverse filtering و Wiener filtering، وإيه أنسب فلتر لكل نوع Noise في شابتر 5" },
      { icon: "fa-solid fa-puzzle-piece", label: "Canny و Thresholding و Region growing", prompt: "اشرح لي خطوات Canny edge detector و Basic global thresholding و Region growing من شابتر 6" },
      { icon: "fa-solid fa-bullseye", label: "أهم المقالي المتوقع والحاجات الملغية", prompt: "إيه أهم الأسئلة المقالية المتوقعة Critical في شباتر 4 و 5 و 6، وإيه الحاجات الملغية اللي مش في المذكرة؟" }
    ] }
  ];
  const SIDEBAR_KEY = "dip_agent_sidebar";
  const MAX_ARCHIVES = 25;
  const isDrawerMode = () => window.matchMedia("(max-width: 1024px)").matches;
  const agent = () => window.DIPAgent;
  const $ = id => document.getElementById(id);

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function stamp(ts) {
    const d = new Date(ts || Date.now());
    const p = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}`;
  }
  function niceDate(ts) {
    try {
      return new Date(ts).toLocaleString("ar-EG", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    } catch (e) { return new Date(ts).toLocaleString(); }
  }

  // ---------- text conversions (from the raw Markdown the model wrote) ----------
  function mdToPlain(md) {
    return String(md || "")
      .replace(/```[^\n]*\n([\s\S]*?)```/g, "$1")
      .replace(/^#{1,6}\s+(.*)$/gm, "$1")
      .replace(/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/gm, "")
      .replace(/^\s*\|(.*)\|\s*$/gm, (m, row) => row.split("|").map(c => c.trim()).join("  |  "))
      .replace(/\*\*([^*]+?)\*\*/g, "$1")
      .replace(/__([^_\n]+?)__/g, "$1")
      .replace(/(^|[^*\w])\*(?!\s)([^*\n]+?)\*(?!\*)/g, "$1$2")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/^\s*>\s?/gm, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }
  // WhatsApp / Telegram formatting: *bold*, _italic_, ```code```
  function mdToWhatsApp(md) {
    const B = "\u0002";
    return String(md || "")
      .replace(/^#{1,6}\s+(.*)$/gm, (m, t) => `${B}${t.replace(/\*\*/g, "")}${B}`)
      .replace(/\*\*([^*]+?)\*\*/g, `${B}$1${B}`)
      .replace(/(^|[^*\w])\*(?!\s)([^*\n]+?)\*(?!\*)/g, "$1_$2_")
      .replace(new RegExp(B, "g"), "*")
      .replace(/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/gm, "")
      .replace(/^\s*\|(.*)\|\s*$/gm, (m, row) => "• " + row.split("|").map(c => c.trim()).join(" | "))
      .replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => "```" + t.trim() + "```")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function download(name, text, mime) {
    const blob = new Blob(["﻿" + text], { type: `${mime};charset=utf-8` });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    ta.remove();
    return ok;
  }

  function flash(btn, html, ms = 1700) {
    if (!btn) return;
    if (!btn.dataset.orig) btn.dataset.orig = btn.innerHTML;
    btn.innerHTML = html;
    btn.classList.add("is-done");
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { btn.innerHTML = btn.dataset.orig; btn.classList.remove("is-done"); }, ms);
  }

  const UI = {
    // ---------- setup ----------
    init() {
      const ta = $("agent-chat-input");
      if (ta && !ta.dataset.bound) {
        ta.dataset.bound = "1";
        ta.addEventListener("keydown", e => {
          if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229) {
            e.preventDefault();
            if (!(agent() && agent().isGenerating)) this.onSendClick();
          }
        });
        ta.addEventListener("input", () => this.autoResize());
        const setPh = () => {
          ta.placeholder = window.matchMedia("(max-width: 768px)").matches
            ? "اسأل البروفيسور..."
            : "اسأل البروفيسور في أي حاجة في الـ 6 شباتر... (Enter للإرسال، Shift+Enter لسطر جديد)";
        };
        setPh();
        window.addEventListener("resize", setPh);
        this.autoResize();
      }
      // vertical mouse wheel scrolls the chips row sideways (its scrollbar is hidden)
      const chips = $("agent-quick-chips");
      if (chips && !chips.dataset.wheel) {
        chips.dataset.wheel = "1";
        chips.addEventListener("wheel", e => {
          if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && chips.scrollWidth > chips.clientWidth) {
            chips.scrollLeft -= e.deltaY;   // RTL row
            e.preventDefault();
          }
        }, { passive: false });
      }
      const list = $("agent-messages-list");
      if (list && !list.dataset.bound) {
        list.dataset.bound = "1";
        list.addEventListener("scroll", () => this.updateScrollBtn(), { passive: true });
      }
      // sidebar state: drawer closed on phones; desktop remembers the last choice (open by default)
      let saved = null;
      try { saved = localStorage.getItem(SIDEBAR_KEY); } catch (e) {}
      this.setSidebar(!isDrawerMode() && saved !== "closed", false);

      document.querySelectorAll(".agent-sidebar .btn-chip").forEach(b => {
        b.addEventListener("click", () => { if (isDrawerMode() || document.body.classList.contains("agent-focus")) this.toggleSidebar(false); });
      });
      document.addEventListener("click", e => {
        if (!e.target.closest(".agent-menu-wrap") && !e.target.closest("#agent-float-menu") && !e.target.closest(".msg-act") && !e.target.closest(".agent-quick-wrap")) this.closeMenus();
      });
      document.addEventListener("keydown", e => {
        if (e.key !== "Escape") return;
        if (document.querySelector(".agent-menu:not([hidden]), #agent-float-menu:not([hidden]), #agent-quick-menu:not([hidden])")) { this.closeMenus(); return; }
        if (document.body.classList.contains("agent-sb-open") && (isDrawerMode() || document.body.classList.contains("agent-focus"))) { this.toggleSidebar(false); return; }
        if (document.body.classList.contains("agent-focus")) this.toggleFocus(false);
      });
      const measure = () => {
        const h = document.querySelector(".top-navbar");
        document.documentElement.style.setProperty("--hdr-h", `${h ? h.offsetHeight : 0}px`);
        // real height of the phone bottom bar (it grows with the reading-size setting)
        const bn = document.querySelector(".mobile-bottom-nav");
        if (bn && getComputedStyle(bn).display !== "none" && bn.offsetHeight) {
          const safe = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--safe-b")) || 0;
          document.documentElement.style.setProperty("--nav-h", `${Math.max(0, bn.offsetHeight - safe)}px`);
        }
      };
      measure();
      window.addEventListener("resize", () => { measure(); this.updateScrollBtn(); });
      if (window.ResizeObserver) {
        const ro = new ResizeObserver(measure);
        [".top-navbar", ".mobile-bottom-nav"].forEach(sel => { const el = document.querySelector(sel); if (el) ro.observe(el); });
      }

      // leaving the tab ends focus mode
      const app = window.DIPApp;
      if (app && !app._agentUiWrapped) {
        app._agentUiWrapped = true;
        const orig = app.switchTab.bind(app);
        app.switchTab = (tab, ...rest) => {
          if (tab !== "agent") { this.toggleFocus(false); this.closeMenus(); if (isDrawerMode()) this.toggleSidebar(false); }
          return orig(tab, ...rest);
        };
      }
      this.renderArchives();
      this.renderMemory();
      this.setGenerating(!!(agent() && agent().isGenerating));
    },

    // ---------- input ----------
    autoResize() {
      const ta = $("agent-chat-input");
      if (!ta) return;
      const cs = getComputedStyle(ta);
      const lh = parseFloat(cs.lineHeight) || 24;
      const pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
      const max = Math.round(lh * 5 + pad);
      ta.style.height = "auto";
      if (!ta.value) { ta.style.height = "44px"; ta.style.overflowY = "hidden"; return; }
      const h = Math.min(ta.scrollHeight + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth), max);
      ta.style.height = `${Math.max(h, 44)}px`;
      ta.style.overflowY = ta.scrollHeight > max ? "auto" : "hidden";
    },

    onSendClick() {
      const a = agent();
      if (!a) return;
      if (a.isGenerating) { a.stopGeneration(); return; }
      a.sendMessage();
    },

    setGenerating(on) {
      const btn = $("agent-send-btn");
      if (!btn) return;
      btn.classList.toggle("is-stop", !!on);
      btn.setAttribute("aria-label", on ? "إيقاف التوليد" : "إرسال");
      btn.title = on ? "إيقاف التوليد" : "إرسال (Enter)";
      btn.innerHTML = on
        ? '<i class="fa-solid fa-stop"></i> <span class="send-label">إيقاف</span>'
        : '<i class="fa-solid fa-paper-plane"></i> <span class="send-label">إرسال</span>';
      document.querySelectorAll(".msg-act[data-needs-idle]").forEach(b => { b.disabled = !!on; });
    },

    // ---------- scrolling ----------
    updateScrollBtn() {
      const list = $("agent-messages-list"), btn = $("agent-scroll-down");
      if (!list || !btn) return;
      const away = list.scrollHeight - list.scrollTop - list.clientHeight > 280;
      btn.hidden = !away;
    },

    scrollToMessage(id) {
      const list = $("agent-messages-list");
      if (!list) return;
      setTimeout(() => {
        const el = list.querySelector(`[data-msg-id="${id}"]`);
        if (!el) return;
        const top = el.getBoundingClientRect().top - list.getBoundingClientRect().top + list.scrollTop - 8;
        list.scrollTo({ top, behavior: "smooth" });
        setTimeout(() => this.updateScrollBtn(), 400);
      }, 80);
    },

    // ---------- layout ----------
    setSidebar(open, save = true) {
      document.body.classList.toggle("agent-sb-open", !!open);
      const t = $("agent-sidebar-toggle");
      if (t) t.setAttribute("aria-expanded", open ? "true" : "false");
      if (save && !isDrawerMode() && !document.body.classList.contains("agent-focus")) {
        try { localStorage.setItem(SIDEBAR_KEY, open ? "open" : "closed"); } catch (e) {}
      }
    },

    toggleSidebar(force) {
      const open = typeof force === "boolean" ? force : !document.body.classList.contains("agent-sb-open");
      this.setSidebar(open);
      if (open) this.renderArchives();
    },

    toggleFocus(force) {
      const on = typeof force === "boolean" ? force : !document.body.classList.contains("agent-focus");
      if (on === document.body.classList.contains("agent-focus")) return;
      // Move the chat (and its drawer) to <body> while in focus mode, so no parent box
      // (animations, blur, stacking) can clip it or let the page show through.
      const parts = [document.querySelector(".agent-chat-card"), document.querySelector(".agent-drawer-backdrop"), document.getElementById("agent-sidebar")].filter(Boolean);
      this._homes = this._homes || new Map();
      if (on) {
        parts.forEach(el => {
          if (el.parentNode === document.body) return;
          const ph = document.createComment("agent-focus-home");
          el.parentNode.insertBefore(ph, el);
          this._homes.set(el, ph);
          document.body.appendChild(el);
        });
      } else {
        parts.forEach(el => {
          const ph = this._homes.get(el);
          if (ph && ph.parentNode) { ph.parentNode.insertBefore(el, ph); ph.remove(); }
          this._homes.delete(el);
        });
      }
      document.body.classList.toggle("agent-focus", on);
      document.documentElement.classList.toggle("agent-focus-root", on);
      const b = $("agent-focus-btn");
      if (b) {
        b.innerHTML = on ? '<i class="fa-solid fa-compress"></i><span class="tool-label">خروج</span>' : '<i class="fa-solid fa-expand"></i>';
        b.title = on ? "الخروج من ملء الشاشة (Esc)" : "ملء الشاشة";
        b.setAttribute("aria-label", b.title);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      }
      // the drawer starts closed in focus mode; desktop sidebar state is restored when leaving
      if (on) this.setSidebar(false, false);
      else {
        let saved = null;
        try { saved = localStorage.getItem(SIDEBAR_KEY); } catch (e) {}
        this.setSidebar(!isDrawerMode() && saved !== "closed", false);
      }
      if (agent()) agent().scrollToBottom(true);
      setTimeout(() => { const ta = $("agent-chat-input"); if (on && ta && !isDrawerMode()) ta.focus(); }, 60);
    },

    // ---------- menus & toast ----------
    closeMenus() {
      document.querySelectorAll(".agent-menu").forEach(m => {
        m.hidden = true;
        const b = m.parentElement && m.parentElement.querySelector("[aria-haspopup]");
        if (b) b.setAttribute("aria-expanded", "false");
      });
      const f = $("agent-float-menu");
      if (f) f.hidden = true;
      const q = $("agent-quick-menu");
      if (q && !q.hidden) {
        q.hidden = true;
        const qb = $("agent-quick-btn");
        if (qb) qb.setAttribute("aria-expanded", "false");
      }
    },

    // ---------- quick prompts menu (next to Send) ----------
    renderQuickMenu() {
      const m = $("agent-quick-menu");
      if (!m || m.dataset.built) return;
      m.dataset.built = "1";
      let k = 0;
      m.innerHTML = '<div class="aq-head"><i class="fa-solid fa-bolt"></i> طلبات سريعة</div>' + QUICK_PROMPTS.map(g => `
        <div class="aq-group">
          <div class="aq-group-title">${esc(g.group)}</div>
          ${g.items.map(it => `<button type="button" role="menuitem" class="aq-item" data-k="${k++}"><i class="${it.icon}"></i><span>${esc(it.label)}</span></button>`).join("")}
        </div>`).join("");
      const flat = QUICK_PROMPTS.flatMap(g => g.items);
      m.querySelectorAll(".aq-item").forEach(b => b.addEventListener("click", ev => {
        ev.stopPropagation();
        this.closeMenus();
        if (agent() && !agent().isGenerating) agent().sendQuickPrompt(flat[Number(b.dataset.k)].prompt);
      }));
    },

    toggleQuickMenu() {
      const m = $("agent-quick-menu"), b = $("agent-quick-btn");
      if (!m) return;
      this.renderQuickMenu();
      const willOpen = m.hidden;
      this.closeMenus();
      m.hidden = !willOpen;
      if (b) b.setAttribute("aria-expanded", willOpen ? "true" : "false");
      if (willOpen) { const first = m.querySelector(".aq-item"); if (first) first.focus({ preventScroll: true }); }
    },

    toggleMenu(id, btn) {
      const m = $(id);
      if (!m) return;
      const willOpen = m.hidden;
      this.closeMenus();
      m.hidden = !willOpen;
      if (btn) btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    },

    floatMenu(anchor, items) {
      let m = $("agent-float-menu");
      if (!m) {
        m = document.createElement("div");
        m.id = "agent-float-menu";
        m.className = "agent-menu agent-float-menu";
        m.setAttribute("role", "menu");
        document.body.appendChild(m);
      }
      m.innerHTML = items.map((it, i) => `<button type="button" role="menuitem" data-i="${i}"><i class="${it.icon}"></i> ${esc(it.label)}</button>`).join("");
      m.querySelectorAll("button").forEach(b => b.addEventListener("click", ev => {
        ev.stopPropagation();
        const it = items[Number(b.dataset.i)];
        m.hidden = true;
        it.run(b);
      }));
      m.hidden = false;
      const r = anchor.getBoundingClientRect();
      const mw = m.offsetWidth, mh = m.offsetHeight;
      let left = Math.min(Math.max(8, r.right - mw), window.innerWidth - mw - 8);
      let top = r.bottom + 6;
      if (top + mh > window.innerHeight - 8) top = r.top - mh - 6;
      top = Math.min(Math.max(8, top), Math.max(8, window.innerHeight - mh - 8));
      m.style.left = `${left}px`;
      m.style.top = `${top}px`;
      const first = m.querySelector("button");
      if (first) first.focus({ preventScroll: true });
    },

    toast(text) {
      let t = $("agent-toast");
      if (!t) {
        t = document.createElement("div");
        t.id = "agent-toast";
        t.className = "agent-toast";
        t.setAttribute("role", "status");
        document.body.appendChild(t);
      }
      t.textContent = text;
      t.classList.add("show");
      clearTimeout(t._t);
      t._t = setTimeout(() => t.classList.remove("show"), 2600);
    },

    // ---------- message actions ----------
    // The last part of a long answer stands for the whole answer (copy, share, save)
    msg(id) { const m = agent() ? agent().findMessage(id) : null; return m && m.part && !m.more ? { ...m, text: agent().fullText(id) } : m; },

    async copyMessage(id, btn) {
      const m = this.msg(id);
      if (!m) return;
      const ok = await copyText(m.text || "");
      flash(btn, ok ? '<i class="fa-solid fa-check"></i><span>✅ تم النسخ</span>' : '<i class="fa-solid fa-xmark"></i><span>النسخ ما نفعش</span>');
    },

    shareText(m) {
      const q = agent() && m.role === "assistant" ? agent().questionFor(m.id) : null;
      const head = q ? `❓ ${q.text.replace(/\s+/g, " ").slice(0, 200)}\n\n` : "";
      return `${head}${mdToWhatsApp(m.text)}\n\n— من DIP Master Agent (مذكرة د. محمد الموجي)`;
    },

    async shareMessage(id, btn) {
      const m = this.msg(id);
      if (!m) return;
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      if (navigator.share && coarse) {
        try {
          await navigator.share({ title: "شرح من DIP Master Agent", text: this.shareText(m) });
          return;
        } catch (e) {
          if (e && e.name === "AbortError") return;
        }
      }
      const items = [
        { icon: "fa-brands fa-whatsapp", label: "نسخ منسّق للواتساب / تليجرام", run: async b => { const ok = await copyText(this.shareText(m)); this.toast(ok ? "✅ اتنسخ، الصقه في الشات" : "النسخ ما نفعش"); } },
        { icon: "fa-brands fa-markdown", label: "تحميل الرد كملف ‎.md", run: () => download(`DIP-Agent-reply_${stamp(m.timestamp)}.md`, this.messageMarkdown(m), "text/markdown") },
        { icon: "fa-regular fa-file-lines", label: "تحميل الرد كملف ‎.txt", run: () => download(`DIP-Agent-reply_${stamp(m.timestamp)}.txt`, mdToPlain(this.messageMarkdown(m)), "text/plain") },
        { icon: "fa-solid fa-print", label: "طباعة / حفظ كـ PDF", run: () => this.printMessages([m]) }
      ];
      if (navigator.share) items.unshift({ icon: "fa-solid fa-share-nodes", label: "مشاركة عن طريق الجهاز", run: () => navigator.share({ title: "شرح من DIP Master Agent", text: this.shareText(m) }).catch(() => {}) });
      this.floatMenu(btn, items);
    },

    messageMarkdown(m) {
      const q = agent() && m.role === "assistant" ? agent().questionFor(m.id) : null;
      return (q ? `> **السؤال:** ${q.text.replace(/\n/g, " ")}\n\n` : "") + (m.text || "") + "\n";
    },

    regenerate(id) {
      if (agent() && !agent().isGenerating) agent().regenerate(id);
    },

    followUp(id, kind) {
      if (agent() && !agent().isGenerating) agent().followUp(id, kind);
    },

    // ---------- whole conversation ----------
    conversation() {
      return (agent() ? agent().history : []).filter(m => m && m.text);
    },

    conversationMarkdown() {
      const msgs = this.conversation();
      const lines = [`# محادثة مع DIP Master Agent`, ``, `_${niceDate(Date.now())} — مذكرة د. محمد الموجي (Chapters 1–6)_`, ``];
      msgs.forEach(m => {
        lines.push(m.role === "user" ? `## 🧑‍🎓 أنا` : `## 🤖 البروفيسور`);
        lines.push("");
        lines.push(m.text.trim());
        lines.push("");
        lines.push("---");
        lines.push("");
      });
      return lines.join("\n");
    },

    async copyConversation() {
      this.closeMenus();
      const ok = await copyText(this.conversationMarkdown());
      this.toast(ok ? "✅ اتنسخت المحادثة كلها" : "النسخ ما نفعش");
    },

    downloadConversation(kind) {
      this.closeMenus();
      const md = this.conversationMarkdown();
      if (kind === "txt") download(`DIP-Agent-chat_${stamp()}.txt`, mdToPlain(md), "text/plain");
      else download(`DIP-Agent-chat_${stamp()}.md`, md, "text/markdown");
    },

    printConversation() {
      this.closeMenus();
      this.printMessages(this.conversation());
    },

    // Prints rendered messages (KaTeX already typeset in the page) through a hidden iframe
    printMessages(msgs) {
      const blocks = msgs.map(m => {
        const node = document.querySelector(`[data-msg-id="${m.id}"] .chat-text`);
        const body = node ? node.innerHTML : esc(m.text).replace(/\n/g, "<br>");
        const who = m.role === "user" ? "🧑‍🎓 السؤال" : "🤖 البروفيسور";
        return `<section class="${m.role}"><h2>${who}</h2><div class="md-body">${body}</div></section>`;
      }).join("");
      const katexCss = [...document.querySelectorAll('link[rel="stylesheet"]')].map(l => l.href).filter(h => /katex/.test(h));
      const html = `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>DIP Master Agent</title>
        ${katexCss.map(h => `<link rel="stylesheet" href="${h}">`).join("")}
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&display=swap">
        <style>
          body{font-family:'IBM Plex Sans Arabic','Segoe UI',Tahoma,sans-serif;color:#111;line-height:1.85;margin:24px;font-size:14px}
          h1{font-size:18px;margin:0 0 4px} .sub{color:#555;font-size:12px;margin-bottom:16px}
          section{border:1px solid #ddd;border-radius:10px;padding:12px 16px;margin:0 0 12px;break-inside:avoid-page}
          section.user{background:#f3f7f5} h2{font-size:13px;margin:0 0 6px;color:#444}
          table{border-collapse:collapse;width:100%;margin:8px 0} th,td{border:1px solid #ccc;padding:6px 8px;text-align:start}
          th{background:#f1f1f6} blockquote{border-inline-start:3px solid #999;margin:8px 0;padding:4px 10px;color:#333}
          pre{background:#f6f6f6;padding:8px;border-radius:6px;overflow:auto;direction:ltr;text-align:left} code{font-family:Consolas,monospace}
          .md-table-wrap{overflow:visible} .katex-display{overflow:visible}
          @page{margin:14mm}
        </style></head><body>
        <h1>DIP Master Agent — مذكرة د. محمد الموجي</h1><div class="sub">${esc(niceDate(Date.now()))}</div>${blocks}</body></html>`;
      const old = $("agent-print-frame");
      if (old) old.remove();
      const f = document.createElement("iframe");
      f.id = "agent-print-frame";
      f.setAttribute("aria-hidden", "true");
      f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden";
      document.body.appendChild(f);
      const doc = f.contentWindow.document;
      doc.open();
      doc.write(html);
      doc.close();
      let printed = false;
      const go = () => {
        if (printed) return;
        printed = true;
        try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { this.toast("الطباعة ما اشتغلتش في المتصفح ده"); }
      };
      f.onload = () => setTimeout(go, 300);
      setTimeout(go, 2500);
    },

    // ---------- new chat & archives ----------
    readArchives() {
      try { return JSON.parse(localStorage.getItem(ARCHIVE_KEY) || "[]") || []; } catch (e) { return []; }
    },

    writeArchives(list) {
      let arr = list.slice(0, MAX_ARCHIVES);
      while (arr.length) {
        try { localStorage.setItem(ARCHIVE_KEY, JSON.stringify(arr)); return true; } catch (e) { arr = arr.slice(0, -1); }
      }
      try { localStorage.removeItem(ARCHIVE_KEY); } catch (e) {}
      return false;
    },

    currentConvId() {
      let c = null;
      try { c = JSON.parse(localStorage.getItem(CURRENT_KEY) || "null"); } catch (e) {}
      if (!c || !c.id) {
        c = { id: "conv_" + Date.now() };
        try { localStorage.setItem(CURRENT_KEY, JSON.stringify(c)); } catch (e) {}
      }
      return c.id;
    },

    setCurrentConvId(id) {
      try { localStorage.setItem(CURRENT_KEY, JSON.stringify({ id: id || ("conv_" + Date.now()) })); } catch (e) {}
    },

    // Saves the current chat into the conversations list (same id = updated in place). Images are dropped.
    archiveCurrent(manual) {
      this.closeMenus();
      const msgs = this.conversation();
      const firstQ = msgs.find(m => m.role === "user");
      if (!firstQ) { if (manual) this.toast("لسه مفيش أسئلة في المحادثة دي"); return false; }
      const id = this.currentConvId();
      const old = this.readArchives().find(x => x.id === id);
      const slim = msgs.map(m => ({ ...m, image: null, sourceImage: null, hadImage: !!(m.image || m.sourceImage), ...(m.files ? { files: window.DIPFiles.slim(m.files) } : {}) }));
      const entry = {
        id,
        ts: Date.now(),
        title: (old && old.customTitle) || firstQ.text.replace(/\s+/g, " ").slice(0, 70),
        customTitle: old ? old.customTitle : undefined,
        count: slim.length,
        messages: slim
      };
      const ok = this.writeArchives([entry, ...this.readArchives().filter(x => x.id !== id)]);
      this.renderArchives();
      if (manual) this.toast(ok ? "✅ اتحفظت في «محادثاتك»" : "المساحة مش كفاية للحفظ");
      return ok;
    },

    async newChat() {
      this.closeMenus();
      const a = agent();
      if (!a) return;
      const had = this.archiveCurrent(false);
      this.setCurrentConvId(null);
      await a.clearConversation();
      this.renderArchives();
      this.toast(had ? "محادثة جديدة ✨ (القديمة في «محادثاتك»)" : "محادثة جديدة ✨");
      if (isDrawerMode() || document.body.classList.contains("agent-focus")) this.toggleSidebar(false);
      const ta = $("agent-chat-input");
      if (ta && !isDrawerMode()) ta.focus();
    },

    async openArchive(id) {
      if (id === this.currentConvId()) { if (isDrawerMode() || document.body.classList.contains("agent-focus")) this.toggleSidebar(false); return; }
      const entry = this.readArchives().find(x => x.id === id);
      if (!entry || !agent()) return;
      this.archiveCurrent(false);
      this.setCurrentConvId(entry.id);
      await agent().restoreConversation(entry.messages);
      this.renderArchives();
      if (isDrawerMode() || document.body.classList.contains("agent-focus")) this.toggleSidebar(false);
      this.toast("✅ رجعت المحادثة");
    },

    async deleteArchive(id) {
      const isCurrent = id === this.currentConvId();
      this.writeArchives(this.readArchives().filter(x => x.id !== id));
      if (isCurrent && agent()) {
        this.setCurrentConvId(null);
        await agent().clearConversation();
        this.toast("اتمسحت المحادثة");
      }
      this.renderArchives();
    },

    renderArchives() {
      const box = $("agent-archive-list");
      if (!box) return;
      const curId = this.currentConvId();
      const msgs = this.conversation();
      const firstQ = msgs.find(m => m.role === "user");
      const list = this.readArchives().filter(x => x.id !== curId);
      const rows = [];
      rows.push(`
        <div class="agent-archive-item is-current">
          <button type="button" class="agent-archive-open" aria-current="true" onclick="DIPAgentUI.openArchive('${curId}')">
            <span class="aa-title" dir="auto">${firstQ ? esc(firstQ.text.replace(/\s+/g, " ").slice(0, 70)) : "محادثة جديدة"}</span>
            <span class="aa-meta">المحادثة الحالية · ${msgs.length} رسالة</span>
          </button>
          ${firstQ ? `<button type="button" class="agent-archive-del" onclick="DIPAgentUI.deleteArchive('${curId}')" aria-label="حذف المحادثة الحالية" title="حذف"><i class="fa-regular fa-trash-can"></i></button>` : ""}
        </div>`);
      list.forEach(x => rows.push(`
        <div class="agent-archive-item">
          <button type="button" class="agent-archive-open" onclick="DIPAgentUI.openArchive('${x.id}')" title="افتح المحادثة دي">
            <span class="aa-title" dir="auto">${esc(x.title)}</span>
            <span class="aa-meta">${esc(niceDate(x.ts))} · ${x.count} رسالة</span>
          </button>
          <button type="button" class="agent-archive-del" onclick="DIPAgentUI.deleteArchive('${x.id}')" aria-label="حذف المحادثة" title="حذف"><i class="fa-regular fa-trash-can"></i></button>
        </div>`));
      box.innerHTML = rows.join("");
      const cnt = $("agent-conv-count");
      if (cnt) cnt.textContent = String(list.length + (firstQ ? 1 : 0) || "");
    },

    // ---------- long-term memory (survives new chats) ----------
    readMemory() {
      let m = null;
      try { m = JSON.parse(localStorage.getItem(MEMORY_KEY) || "null"); } catch (e) {}
      if (!m || !Array.isArray(m.items)) m = { enabled: true, items: [] };
      return m;
    },

    writeMemory(m) {
      m.items = m.items.slice(-MAX_MEMORY);
      try { localStorage.setItem(MEMORY_KEY, JSON.stringify(m)); } catch (e) {}
      this.renderMemory();
    },

    addMemory(text, source = "manual") {
      const t = String(text || "").replace(/\s+/g, " ").trim().slice(0, 220);
      if (t.length < 2) return false;
      const m = this.readMemory();
      const norm = x => x.replace(/[\s.،,!؟?]+/g, "").toLowerCase();
      if (m.items.some(it => norm(it.text) === norm(t))) return false;
      m.items.push({ id: "mem_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6), text: t, ts: Date.now(), source });
      this.writeMemory(m);
      return true;
    },

    addMemoryFromInput(e) {
      if (e) e.preventDefault();
      const inp = $("agent-memory-input");
      if (!inp) return;
      if (this.addMemory(inp.value, "manual")) { inp.value = ""; this.toast("🧠 اتحفظت في الذاكرة"); }
    },

    deleteMemory(id) {
      const m = this.readMemory();
      m.items = m.items.filter(it => it.id !== id);
      this.writeMemory(m);
    },

    clearMemory() {
      const m = this.readMemory();
      if (!m.items.length) return;
      const box = $("agent-memory-list");
      if (box && !box.dataset.confirm) {
        box.dataset.confirm = "1";
        this.toast("اضغط «امسحها كلها» تاني عشان تأكد");
        setTimeout(() => { delete box.dataset.confirm; }, 4000);
        return;
      }
      if (box) delete box.dataset.confirm;
      m.items = [];
      this.writeMemory(m);
      this.toast("اتمسحت الذاكرة");
    },

    setMemoryEnabled(on) {
      const m = this.readMemory();
      m.enabled = !!on;
      this.writeMemory(m);
      this.toast(on ? "🧠 الذاكرة شغالة" : "الذاكرة متوقفة (مش هيستخدمها ولا يحفظ جديد)");
    },

    renderMemory() {
      const box = $("agent-memory-list");
      const m = this.readMemory();
      const tg = $("agent-memory-toggle");
      if (tg) tg.checked = m.enabled !== false;
      const cnt = $("agent-mem-count");
      if (cnt) cnt.textContent = m.items.length ? String(m.items.length) : "";
      if (!box) return;
      box.classList.toggle("is-off", m.enabled === false);
      box.innerHTML = m.items.length
        ? m.items.slice().reverse().map(it => `
            <div class="agent-memory-item">
              <span dir="auto">${esc(it.text)}</span>
              <button type="button" class="agent-memory-del" onclick="DIPAgentUI.deleteMemory('${it.id}')" aria-label="امسح المعلومة دي" title="امسح"><i class="fa-solid fa-xmark"></i></button>
            </div>`).join("")
        : '<p class="text-muted agent-archive-empty">لسه فاضية.</p>';
    },

    // Block added to the system prompt: what the professor remembers + recent topics
    memoryPromptBlock() {
      const m = this.readMemory();
      const lines = [];
      if (m.enabled !== false) {
        if (m.items.length) {
          lines.push("ذاكرة الطالب (معلومات قالها لك قبل كده، استخدمها بشكل طبيعي في الشرح من غير ما تعيدها كل شوية):");
          m.items.slice(-25).forEach(it => lines.push(`- ${it.text}`));
        }
        const cur = this.currentConvId();
        const topics = this.readArchives().filter(x => x.id !== cur).slice(0, 6).map(x => x.title);
        if (topics.length) lines.push("مواضيع سأل عنها في محادثات قبل كده: " + topics.map(t => `«${t}»`).join("، "));
        lines.push("- الذاكرة: لو الطالب قالك معلومة جديدة عن نفسه تستاهل تتفتكر (اسمه، مستواه، الحاجات اللي بتلخبطه، طريقة الشرح اللي بيحبها، ميعاد امتحانه) أو قالك «افتكر ...»، ضيف في آخر ردك سطر لوحده بالشكل ده بالظبط: [[MEMORY: المعلومة في جملة قصيرة]]. ما تكتبش السطر ده غير لو فيه معلومة جديدة فعلاً، وما تذكرهوش في الكلام.");
      }
      return lines.join("\n");
    },

    // Pulls [[MEMORY: ...]] lines out of a reply and saves them. Also saves explicit "افتكر إن ..." requests.
    extractMemory(text, userText) {
      const saved = [];
      const m = this.readMemory();
      let clean = String(text || "").replace(MEMORY_RE, (all, fact) => {
        if (m.enabled !== false && this.addMemory(fact, "auto")) saved.push(fact.trim());
        return "";
      }).replace(/\n{3,}/g, "\n\n").trim();
      if (m.enabled !== false && !saved.length && userText) {
        const em = String(userText).match(/^\s*(?:من فضلك\s+)?(?:افتكر|إفتكر|اِفتكر|فاكر|احفظ|خلي في بالك|خلّي في بالك)\s+(?:إن|ان|انّ|إنّ)?\s*(.{3,200})$/);
        if (em && this.addMemory(em[1], "auto")) saved.push(em[1].trim());
      }
      return { text: clean, saved };
    }
  };

  window.DIPAgentUI = UI;
  if (window.DIPReady) UI.init(); else window.addEventListener("dip-ready", () => UI.init());
})();
