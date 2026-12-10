// Mobile-first reading & navigation helpers for DIP Master Hub
// - DIPReader: A- / A+ reading size (saved in localStorage)
// - DIPLightbox: full-screen page viewer with pinch / double-tap / button zoom and swipe navigation
// - Agent tab: quick-prompt chips above the input, keyboard-aware chat height (visualViewport)
// - Small glue: body[data-tab], closing the essays sheet when leaving the tab

(function () {
  "use strict";

  // ---------------- Reading size (A- / A+) ----------------
  const READER_LEVELS = [0.88, 0.94, 1, 1.06, 1.12, 1.2, 1.28];
  const READER_KEY = "dip_reader_scale_idx";

  window.DIPReader = {
    idx: 2,
    init() {
      let saved = null;
      try { saved = localStorage.getItem(READER_KEY); } catch (e) {}
      const n = parseInt(saved, 10);
      this.idx = Number.isFinite(n) ? Math.min(READER_LEVELS.length - 1, Math.max(0, n)) : 2;
      this.apply();
    },
    step(delta) {
      this.idx = Math.min(READER_LEVELS.length - 1, Math.max(0, this.idx + delta));
      try { localStorage.setItem(READER_KEY, String(this.idx)); } catch (e) {}
      this.apply();
    },
    apply() {
      const scale = READER_LEVELS[this.idx];
      document.documentElement.style.setProperty("--reader-scale", String(scale));
      document.querySelectorAll("[data-reader-label]").forEach(el => {
        el.textContent = `${Math.round(scale * 100)}%`;
      });
      document.querySelectorAll("[data-reader-dec]").forEach(b => { b.disabled = this.idx === 0; });
      document.querySelectorAll("[data-reader-inc]").forEach(b => { b.disabled = this.idx === READER_LEVELS.length - 1; });
    }
  };

  // ---------------- Full-screen page lightbox ----------------
  const MIN_Z = 1, MAX_Z = 5;

  window.DIPLightbox = {
    zoom: 1,
    pinch: null,
    swipe: null,
    lastTap: 0,

    stage() { return document.getElementById("lb-stage"); },
    img() { return document.getElementById("modal-page-img"); },

    setZoom(z, cx, cy) {
      const stage = this.stage(), img = this.img();
      if (!stage || !img) return;
      const old = this.zoom;
      z = Math.min(MAX_Z, Math.max(MIN_Z, z));
      if (Math.abs(z - old) < 0.001) return;
      // keep the point under (cx, cy) fixed while zooming
      const rect = stage.getBoundingClientRect();
      const px = (cx == null ? rect.width / 2 : cx - rect.left);
      const py = (cy == null ? rect.height / 2 : cy - rect.top);
      const contentX = stage.scrollLeft + px, contentY = stage.scrollTop + py;
      this.zoom = z;
      img.style.width = `${z * 100}%`;
      stage.classList.toggle("is-zoomed", z > 1.01);
      const ratio = z / old;
      stage.scrollLeft = contentX * ratio - px;
      stage.scrollTop = contentY * ratio - py;
      const lbl = document.getElementById("lb-zoom-label");
      if (lbl) lbl.textContent = `${Math.round(z * 100)}%`;
    },
    zoomBy(d) { this.setZoom(this.zoom + d); },
    reset() {
      const stage = this.stage(), img = this.img();
      this.zoom = 1;
      if (img) img.style.width = "100%";
      if (stage) { stage.classList.remove("is-zoomed"); stage.scrollTop = 0; stage.scrollLeft = 0; }
      const lbl = document.getElementById("lb-zoom-label");
      if (lbl) lbl.textContent = "100%";
    },

    onOpen() {
      document.body.classList.add("lb-open");
      this.reset();
    },
    onClose() {
      document.body.classList.remove("lb-open");
    },

    bind() {
      const stage = this.stage();
      if (!stage || stage.dataset.bound) return;
      stage.dataset.bound = "1";
      const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

      stage.addEventListener("touchstart", (ev) => {
        if (ev.touches.length === 2) {
          this.pinch = { d: dist(ev.touches), z: this.zoom };
          this.swipe = null;
        } else if (ev.touches.length === 1) {
          const t = ev.touches[0];
          this.swipe = { x: t.clientX, y: t.clientY, time: Date.now() };
          const now = Date.now();
          if (now - this.lastTap < 300) {            // double tap: toggle zoom
            ev.preventDefault();
            this.setZoom(this.zoom > 1.2 ? 1 : 2.5, t.clientX, t.clientY);
            this.lastTap = 0;
            this.swipe = null;
          } else {
            this.lastTap = now;
          }
        }
      }, { passive: false });

      stage.addEventListener("touchmove", (ev) => {
        if (this.pinch && ev.touches.length === 2) {
          ev.preventDefault();
          const cx = (ev.touches[0].clientX + ev.touches[1].clientX) / 2;
          const cy = (ev.touches[0].clientY + ev.touches[1].clientY) / 2;
          this.setZoom(this.pinch.z * dist(ev.touches) / this.pinch.d, cx, cy);
        }
      }, { passive: false });

      stage.addEventListener("touchend", (ev) => {
        if (ev.touches.length < 2) this.pinch = null;
        if (this.swipe && ev.changedTouches.length && this.zoom <= 1.01) {
          const t = ev.changedTouches[0];
          const dx = t.clientX - this.swipe.x, dy = t.clientY - this.swipe.y;
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && Date.now() - this.swipe.time < 600) {
            window.DIPApp && window.DIPApp.stepModalPage(dx < 0 ? 1 : -1);
          }
        }
        this.swipe = null;
      });

      // Ctrl + wheel / trackpad pinch on desktop
      stage.addEventListener("wheel", (ev) => {
        if (ev.ctrlKey) {
          ev.preventDefault();
          this.setZoom(this.zoom * (ev.deltaY < 0 ? 1.12 : 0.89), ev.clientX, ev.clientY);
        }
      }, { passive: false });

      stage.addEventListener("dblclick", (ev) => {
        this.setZoom(this.zoom > 1.2 ? 1 : 2.5, ev.clientX, ev.clientY);
      });

      document.addEventListener("keydown", (ev) => {
        if (!document.body.classList.contains("lb-open")) return;
        if (ev.key === "Escape") window.DIPApp && window.DIPApp.closePageModal();
        else if (ev.key === "ArrowLeft") window.DIPApp && window.DIPApp.stepModalPage(1);
        else if (ev.key === "ArrowRight") window.DIPApp && window.DIPApp.stepModalPage(-1);
        else if (ev.key === "+" || ev.key === "=") this.zoomBy(0.5);
        else if (ev.key === "-") this.zoomBy(-0.5);
      });
    }
  };

  // ---------------- Agent tab: chips row + keyboard-aware height ----------------
  function buildAgentChips() {
    const row = document.getElementById("agent-quick-chips");
    if (!row || row.dataset.built) return;
    const src = document.querySelectorAll(".agent-sidebar .btn-chip");
    src.forEach(btn => {
      const c = btn.cloneNode(true);
      c.removeAttribute("style");
      c.classList.add("agent-chip");
      row.appendChild(c);
    });
    row.dataset.built = "1";
  }

  function updateViewportVars() {
    const vv = window.visualViewport;
    const h = vv ? vv.height : window.innerHeight;
    document.documentElement.style.setProperty("--app-vh", `${Math.round(h)}px`);
    document.documentElement.style.setProperty("--vv-top", `${Math.round(vv ? vv.offsetTop : 0)}px`);
    // keyboard is open when the visual viewport is much shorter than the layout viewport
    const kb = vv ? (window.innerHeight - vv.height > 150) : false;
    document.body.classList.toggle("kb-open", kb);
  }

  // ---------------- Floating reader control + strips that follow the active item ----------------
  function buildReaderFab() {
    if (document.querySelector(".reader-fab")) return;
    const fab = document.createElement("div");
    fab.className = "reader-size-ctrl reader-fab";
    fab.setAttribute("title", "حجم خط القراءة");
    fab.innerHTML = '<button type="button" class="reader-btn fab-toggle" aria-label="حجم الخط" aria-expanded="false">Aa</button>' +
      '<button type="button" class="reader-btn" data-reader-dec aria-label="تصغير الخط">A-</button>' +
      '<span class="reader-label" data-reader-label>100%</span>' +
      '<button type="button" class="reader-btn" data-reader-inc aria-label="تكبير الخط">A+</button>';
    fab.querySelector("[data-reader-dec]").addEventListener("click", () => window.DIPReader.step(-1));
    fab.querySelector("[data-reader-inc]").addEventListener("click", () => window.DIPReader.step(1));
    const tg = fab.querySelector(".fab-toggle");
    tg.addEventListener("click", () => tg.setAttribute("aria-expanded", String(fab.classList.toggle("open"))));
    document.body.appendChild(fab);
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        document.body.classList.toggle("page-scrolled", window.scrollY > 220);
        ticking = false;
      });
    }, { passive: true });
  }

  function centerActiveIn(scrollerSel, activeSel) {
    document.querySelectorAll(scrollerSel).forEach(sc => {
      const act = sc.querySelector(activeSel);
      if (!act || sc.scrollWidth <= sc.clientWidth + 2) return;
      const a = act.getBoundingClientRect(), b = sc.getBoundingClientRect();
      sc.scrollLeft += (a.left + a.width / 2) - (b.left + b.width / 2);
    });
  }
  function followActiveStrips() {
    centerActiveIn(".chapters-nav-grid", ".active-chapter-card");
    centerActiveIn(".subnav-buttons", ".subnav-btn.active");
    centerActiveIn(".tb-pages-jumper", ".btn-chip.active");
  }

  const isPhone = () => window.matchMedia && window.matchMedia("(max-width: 768px)").matches;

  // ---------------- Glue ----------------
  function wrapSwitchTab() {
    const app = window.DIPApp;
    if (!app || app.__mobileWrapped) return;
    const orig = app.switchTab.bind(app);
    app.switchTab = function (tabId) {
      if (tabId !== "essays" && app.closeEssaySheet) app.closeEssaySheet();
      document.body.dataset.tab = tabId;
      orig(tabId);
      if (tabId === "agent" && window.DIPAgent && window.DIPAgent.scrollToBottom) {
        setTimeout(() => window.DIPAgent.scrollToBottom(), 60);
      }
    };
    const origOpen = app.openPageModal.bind(app);
    app.openPageModal = function (pNum) {
      origOpen(pNum);
      window.DIPLightbox.onOpen();
    };
    const origClose = app.closePageModal.bind(app);
    app.closePageModal = function () {
      origClose();
      window.DIPLightbox.onClose();
    };
    const origStudy = app.renderStudyHub.bind(app);
    app.renderStudyHub = function () {
      origStudy();
      requestAnimationFrame(followActiveStrips);
    };
    const origQuiz = app.startQuizSession.bind(app);
    app.startQuizSession = function (questions, title, mode) {
      origQuiz(questions, title, mode);
      if (isPhone()) {
        setTimeout(() => {
          const st = document.getElementById("active-quiz-stage");
          if (st && st.firstElementChild) window.scrollTo({ top: st.getBoundingClientRect().top + window.scrollY - 8, behavior: "smooth" });
        }, 80);
      }
    };
    app.__mobileWrapped = true;
    document.body.dataset.tab = app.currentTab || "study";
  }

  window.addEventListener("DOMContentLoaded", () => {
    buildReaderFab();
    window.DIPReader.init();
    window.DIPLightbox.bind();
    buildAgentChips();
    wrapSwitchTab();
    followActiveStrips();
    updateViewportVars();
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", updateViewportVars);
      window.visualViewport.addEventListener("scroll", updateViewportVars);
    }
    window.addEventListener("resize", updateViewportVars);
    window.addEventListener("orientationchange", updateViewportVars);
  });
})();
