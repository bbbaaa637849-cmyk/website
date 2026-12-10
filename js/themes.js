/* ==========================================================================
   DIP MASTER HUB — APPEARANCE: 15 themes + readable Arabic fonts
   Loaded after mobile-ux.js. Replaces DIPApp.toggleTheme with a panel.
   Saved in localStorage: dip_theme, dip_font.
   ========================================================================== */
(function () {
  "use strict";
  const THEMES = [
 {
  "id": "midnight",
  "label": "Midnight (الافتراضي)",
  "light": false,
  "bg": "#0b1220",
  "card": "#111827",
  "accent": "#6366f1",
  "accent2": "#8b5cf6",
  "text": "#e6ebf2"
 },
 {
  "id": "light",
  "label": "Light",
  "light": true,
  "bg": "#f4f5f7",
  "card": "#ffffff",
  "accent": "#6366f1",
  "accent2": "#8b5cf6",
  "text": "#1f2937"
 },
 {
  "id": "paper",
  "label": "Paper — ورق (سيبيا)",
  "light": true,
  "bg": "#f4ecd8",
  "card": "#fbf6ea",
  "accent": "#9a5b13",
  "accent2": "#b0702a",
  "text": "#3b2f22"
 },
 {
  "id": "solarized-light",
  "label": "Solarized Light",
  "light": true,
  "bg": "#fdf6e3",
  "card": "#fffbf0",
  "accent": "#268bd2",
  "accent2": "#6c71c4",
  "text": "#073642"
 },
 {
  "id": "github-light",
  "label": "GitHub Light",
  "light": true,
  "bg": "#f6f8fa",
  "card": "#ffffff",
  "accent": "#0969da",
  "accent2": "#8250df",
  "text": "#1f2328"
 },
 {
  "id": "catppuccin-latte",
  "label": "Catppuccin Latte",
  "light": true,
  "bg": "#eff1f5",
  "card": "#fafafc",
  "accent": "#8839ef",
  "accent2": "#1e66f5",
  "text": "#4c4f69"
 },
 {
  "id": "solarized-dark",
  "label": "Solarized Dark",
  "light": false,
  "bg": "#002b36",
  "card": "#073642",
  "accent": "#268bd2",
  "accent2": "#2aa198",
  "text": "#eee8d5"
 },
 {
  "id": "github-dark",
  "label": "GitHub Dark Dimmed",
  "light": false,
  "bg": "#22272e",
  "card": "#2d333b",
  "accent": "#539bf5",
  "accent2": "#986ee2",
  "text": "#d1d9e0"
 },
 {
  "id": "dracula",
  "label": "Dracula",
  "light": false,
  "bg": "#282a36",
  "card": "#343746",
  "accent": "#bd93f9",
  "accent2": "#ff79c6",
  "text": "#f8f8f2"
 },
 {
  "id": "nord",
  "label": "Nord",
  "light": false,
  "bg": "#2e3440",
  "card": "#3b4252",
  "accent": "#88c0d0",
  "accent2": "#81a1c1",
  "text": "#eceff4"
 },
 {
  "id": "one-dark",
  "label": "One Dark",
  "light": false,
  "bg": "#21252b",
  "card": "#282c34",
  "accent": "#61afef",
  "accent2": "#c678dd",
  "text": "#dcdfe4"
 },
 {
  "id": "gruvbox",
  "label": "Gruvbox Dark",
  "light": false,
  "bg": "#282828",
  "card": "#32302f",
  "accent": "#fe8019",
  "accent2": "#fabd2f",
  "text": "#ebdbb2"
 },
 {
  "id": "catppuccin-mocha",
  "label": "Catppuccin Mocha",
  "light": false,
  "bg": "#1e1e2e",
  "card": "#242538",
  "accent": "#cba6f7",
  "accent2": "#89b4fa",
  "text": "#cdd6f4"
 },
 {
  "id": "tokyo-night",
  "label": "Tokyo Night",
  "light": false,
  "bg": "#1a1b26",
  "card": "#24283b",
  "accent": "#7aa2f7",
  "accent2": "#bb9af7",
  "text": "#c0caf5"
 },
 {
  "id": "high-contrast",
  "label": "High Contrast — تباين عالي",
  "light": false,
  "bg": "#000000",
  "card": "#0d0d0d",
  "accent": "#ffd60a",
  "accent2": "#00e5ff",
  "text": "#ffffff"
 }
].concat(window.DIP_THEMES_PLUS || []);   // the blended and animated ones: tools/themes_gen.py
  const FONTS = [
    { id: "plex",   name: "IBM Plex Sans Arabic", family: "'IBM Plex Sans Arabic'", gf: "IBM+Plex+Sans+Arabic:wght@400;500;600;700", note: "الأوضح للقراءة الطويلة (الافتراضي)" },
    { id: "cairo",  name: "Cairo",                family: "'Cairo'",                gf: "Cairo:wght@400;600;700;800",              note: "الخط القديم للموقع" },
    { id: "tajawal",name: "Tajawal",              family: "'Tajawal'",              gf: "Tajawal:wght@400;500;700;800",            note: "خفيف وبسيط" },
    { id: "almarai",name: "Almarai",              family: "'Almarai'",              gf: "Almarai:wght@400;700;800",                note: "عريض وواضح على الموبايل" },
    { id: "readex", name: "Readex Pro",           family: "'Readex Pro'",           gf: "Readex+Pro:wght@400;500;600;700",         note: "حديث ومريح" },
    { id: "kufi",   name: "Noto Kufi Arabic",     family: "'Noto Kufi Arabic'",     gf: "Noto+Kufi+Arabic:wght@400;500;700",       note: "كوفي هادي" },
    { id: "naskh",  name: "Noto Naskh Arabic",    family: "'Noto Naskh Arabic'",    gf: "Noto+Naskh+Arabic:wght@400;500;700",      note: "نسخ — زي الكتب", naskh: true }
  ];
  const DEFAULT_THEME = "midnight";
  const DEFAULT_FONT = "plex";
  const loadedFonts = new Set(["plex", "cairo"]);   // already in index.html

  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  function ensureFont(f) {
    if (loadedFonts.has(f.id)) return;
    loadedFonts.add(f.id);
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = `https://fonts.googleapis.com/css2?family=${f.gf}&display=swap`;
    document.head.appendChild(l);
  }

  const Appearance = {
    themes: THEMES,
    fonts: FONTS,
    themeId: DEFAULT_THEME,
    fontId: DEFAULT_FONT,

    init() {
      const t = read("dip_theme");
      const f = read("dip_font");
      this.themeId = THEMES.some(x => x.id === t) ? t : DEFAULT_THEME;
      this.fontId = FONTS.some(x => x.id === f) ? f : DEFAULT_FONT;
      this.applyTheme(this.themeId, false);
      this.applyFont(this.fontId, false);
    },

    applyTheme(id, save = true) {
      const th = THEMES.find(x => x.id === id) || THEMES[0];
      this.themeId = th.id;
      const b = document.body;
      b.setAttribute("data-theme", th.id);
      b.classList.toggle("light-theme", !!th.light);
      if (window.DIPApp) window.DIPApp.theme = th.light ? "light" : "dark";
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", th.bg);
      const icon = document.querySelector("#theme-toggle-btn i");
      if (icon) icon.className = "fa-solid fa-palette";
      if (save) store("dip_theme", th.id);
      this.markActive();
    },

    applyFont(id, save = true) {
      const f = FONTS.find(x => x.id === id) || FONTS[0];
      this.fontId = f.id;
      ensureFont(f);
      document.documentElement.style.setProperty("--font-ui", f.family);
      document.body.classList.toggle("font-naskh", !!f.naskh);
      if (save) store("dip_font", f.id);
      this.markActive();
    },

    markActive() {
      document.querySelectorAll(".ap-theme").forEach(el => {
        const on = el.dataset.theme === this.themeId;
        el.classList.toggle("is-active", on);
        el.setAttribute("aria-pressed", on ? "true" : "false");
      });
      document.querySelectorAll(".ap-font").forEach(el => {
        const on = el.dataset.font === this.fontId;
        el.classList.toggle("is-active", on);
        el.setAttribute("aria-pressed", on ? "true" : "false");
      });
    },

    themeCard(t) {
      return `<button type="button" class="ap-theme" data-theme="${t.id}" onclick="DIPAppearance.applyTheme('${t.id}')" aria-pressed="false">
          <span class="ap-swatch ${t.stops ? "is-blend" : ""} ${t.group === "animated" ? "is-live" : ""}" style="background-color:${t.bg}${t.stops ? `;--sw:${t.stops.join(",")}` : ""}">
            <span class="sw-card" style="background:${t.card};color:${t.text}">Aa أ</span>
            <span class="sw-dot" style="background:${t.accent}"></span>
            <span class="sw-dot" style="background:${t.accent2}"></span>
          </span>
          <span class="ap-theme-name"><span>${esc(t.label)}</span><i class="fa-solid fa-${t.light ? "sun" : "moon"}"></i></span>
        </button>`;
    },

    build() {
      if (document.getElementById("appearance-panel")) return;
      const back = document.createElement("div");
      back.className = "appearance-backdrop";
      back.addEventListener("click", () => this.close());
      const p = document.createElement("div");
      p.className = "appearance-panel";
      p.id = "appearance-panel";
      p.setAttribute("role", "dialog");
      p.setAttribute("aria-modal", "true");
      p.setAttribute("aria-label", "المظهر والخط");
      const groups = [
        ["wand-magic-sparkles", "متحركة — ألوان بتتحرك بهدوء", t => t.group === "animated"],
        ["swatchbook", "متدرجة — لونين واضحين داخلين في بعض", t => t.group === "gradient"],
        ["leaf", "هادئة — غامقة ومريحة للعين", t => t.group === "calm"],
        ["sun", "فاتحة متدرجة — للنهار", t => t.group === "light"],
        ["sun", "كلاسيك فاتح", t => !t.group && t.light],
        ["moon", "كلاسيك غامق", t => !t.group && !t.light]
      ];
      p.innerHTML = `
        <div class="ap-head">
          <h3><i class="fa-solid fa-palette"></i> المظهر والخط</h3>
          <button type="button" class="ap-close" onclick="DIPAppearance.close()" aria-label="إغلاق"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="ap-body">
          <div class="ap-section-title">الثيم <small>(${THEMES.length} ثيم — اختار اللي يريح عينك)</small></div>
          ${groups.map(([icon, name, pick]) => `<div class="ap-group-label"><i class="fa-solid fa-${icon}"></i> ${name}</div>
          <div class="ap-themes">${THEMES.filter(pick).map(t => this.themeCard(t)).join("")}</div>`).join("")}

          <div class="ap-section-title" style="margin-top:18px">خط القراءة</div>
          <div class="ap-fonts">
            ${FONTS.map(f => `<button type="button" class="ap-font" data-font="${f.id}" onclick="DIPAppearance.applyFont('${f.id}')" aria-pressed="false">
                <span class="f-name">${esc(f.name)} — ${esc(f.note)}</span>
                <span class="f-sample" style="font-family:${f.family}, sans-serif">الـ Histogram Equalization بيوزّع الشدة على كل المدى.</span>
              </button>`).join("")}
          </div>

          <div class="ap-section-title" style="margin-top:18px">حجم الخط</div>
          <div class="ap-size-row">
            <div class="reader-size-ctrl" title="حجم خط القراءة">
              <button type="button" class="reader-btn" data-reader-dec onclick="DIPReader.step(-1)" aria-label="تصغير الخط">A-</button>
              <span class="reader-label" data-reader-label>100%</span>
              <button type="button" class="reader-btn" data-reader-inc onclick="DIPReader.step(1)" aria-label="تكبير الخط">A+</button>
            </div>
            <span class="text-muted" style="font-size:0.85rem">بيتحفظ على جهازك</span>
          </div>

          <div class="ap-preview">
            <p><strong>معاينة:</strong> الـ <span dir="ltr">Laplacian</span> بيبرز التفاصيل الدقيقة، وبنجمع نتيجته على الصورة الأصلية عشان نعمل <span dir="ltr">sharpening</span>.</p>
            <p dir="ltr" style="text-align:left">g(x, y) = f(x, y) + c[∇²f(x, y)]</p>
            <span class="badge badge-real">✅ سؤال حقيقي</span> <span class="badge badge-predicted">🔮 سؤال متوقع</span> <button type="button" class="btn-chip active">زرار</button>
          </div>
          <button type="button" class="btn-secondary ap-reset" onclick="DIPAppearance.reset()"><i class="fa-solid fa-rotate-left"></i> رجّع الافتراضي</button>
        </div>`;
      document.body.appendChild(back);
      document.body.appendChild(p);
      this.markActive();
      if (window.DIPReader && typeof window.DIPReader.apply === "function") window.DIPReader.apply();
    },

    open() {
      this.build();
      document.body.classList.add("appearance-open");
      if (window.DIPReader && typeof window.DIPReader.apply === "function") window.DIPReader.apply();
      setTimeout(() => {
        const a = document.querySelector(".ap-theme.is-active");
        if (a) { a.focus({ preventScroll: true }); a.scrollIntoView({ block: "center" }); }
      }, 50);
    },

    close() {
      document.body.classList.remove("appearance-open");
      const btn = document.getElementById("theme-toggle-btn");
      if (btn) btn.focus({ preventScroll: true });
    },

    reset() {
      this.applyTheme(DEFAULT_THEME);
      this.applyFont(DEFAULT_FONT);
    }
  };

  window.DIPAppearance = Appearance;

  // Theme button now opens the panel; applyTheme keeps the saved theme
  if (window.DIPApp) {
    window.DIPApp.toggleTheme = function () { Appearance.open(); };
    window.DIPApp.applyTheme = function () { Appearance.applyTheme(Appearance.themeId, false); };
  }
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && document.body.classList.contains("appearance-open")) Appearance.close();
  });
  // Apply as early as possible to avoid a flash of the default theme
  if (document.body) Appearance.init();
  window.addEventListener("DOMContentLoaded", () => {
    Appearance.init();
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) { btn.title = "المظهر: الثيمات والخطوط"; btn.setAttribute("aria-label", "المظهر: الثيمات والخطوط"); }
  });
})();
