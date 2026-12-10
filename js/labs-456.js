// Interactive labs per chapter (adds Chapters 1, 4, 5 and 6; Chapters 2 and 3 keep the original labs in labs.js).
// Every formula follows Prof. Elmogy's notes and cites its page:
//  Ch1: fundamental steps (pp. 15–18), EM spectrum (pp. 8–9)
//  Ch4: DFT pair (pp. 100, 102: forward has NO scaling, inverse has 1/MN), complex numbers (pp. 95–96),
//       the filtering steps with padding P=2M, Q=2N (p. 112), ILPF/GLPF/BLPF (pp. 113–121), highpass (pp. 124–128)
//  Ch5: mean filters (pp. 151–154), order-statistic filters (pp. 154–158), adaptive median (pp. 162–164),
//       inverse filtering (pp. 173–174), Wiener with constant K (pp. 174–177)
//  Ch6: Roberts/Prewitt/Sobel (pp. 190–191, Gx = difference between rows), Canny (pp. 192–195),
//       iterative global thresholding (pp. 196–197), region growing (pp. 198–199), split & merge (pp. 199–200)
(function () {
  "use strict";
  if (!window.DIPLabs) return;

  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"'`]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "`": "&#96;" })[c]);
  const fmt = (x, d = 2) => {
    if (!isFinite(x)) return "∞";
    const r = Math.round(x * Math.pow(10, d)) / Math.pow(10, d);
    return String(Object.is(r, -0) ? 0 : r);
  };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const $ = (id) => document.getElementById(id);

  // ---------------- FFT (radix-2, in place) ----------------
  function fft1(re, im, inv) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) {
      let bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
    }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = (2 * Math.PI / len) * (inv ? 1 : -1);
      const wr = Math.cos(ang), wi = Math.sin(ang);
      for (let i = 0; i < n; i += len) {
        let cr = 1, ci = 0;
        for (let k = 0; k < len / 2; k++) {
          const a = i + k, b = a + len / 2;
          const xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr;
          re[b] = re[a] - xr; im[b] = im[a] - xi;
          re[a] += xr; im[a] += xi;
          const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
        }
      }
    }
  }
  // 2-D transform of an n×n array. Forward: no scaling. Inverse: 1/MN (as in the notes, p. 102).
  function fft2(re, im, n, inv) {
    const r = new Float64Array(n), i = new Float64Array(n);
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) { r[x] = re[y * n + x]; i[x] = im[y * n + x]; }
      fft1(r, i, inv);
      for (let x = 0; x < n; x++) { re[y * n + x] = r[x]; im[y * n + x] = i[x]; }
    }
    for (let x = 0; x < n; x++) {
      for (let y = 0; y < n; y++) { r[y] = re[y * n + x]; i[y] = im[y * n + x]; }
      fft1(r, i, inv);
      for (let y = 0; y < n; y++) { re[y * n + x] = r[y]; im[y * n + x] = i[y]; }
    }
    if (inv) { const s = 1 / (n * n); for (let k = 0; k < n * n; k++) { re[k] *= s; im[k] *= s; } }
  }

  // ---------------- Test images (grayscale 0..255, size×size) ----------------
  const uploaded = {};
  function makeImage(kind, size) {
    if (kind === "upload" && uploaded[size]) return uploaded[size].slice();
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d");
    const s = size / 64;
    g.fillStyle = "#000"; g.fillRect(0, 0, size, size);
    if (kind === "rect") {
      g.fillStyle = "#fff"; g.fillRect(22 * s, 14 * s, 20 * s, 36 * s);
    } else if (kind === "text") {
      g.fillStyle = "#fff"; g.font = `bold ${26 * s}px Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("a b", 32 * s, 24 * s); g.font = `bold ${16 * s}px Arial, sans-serif`; g.fillText("DIP", 32 * s, 48 * s);
    } else if (kind === "circuit") {
      g.fillStyle = "#606060"; g.fillRect(0, 0, size, size);
      g.fillStyle = "#d8d8d8"; g.fillRect(6 * s, 6 * s, 22 * s, 14 * s); g.fillRect(36 * s, 30 * s, 20 * s, 24 * s);
      g.fillStyle = "#1c1c1c"; g.fillRect(8 * s, 34 * s, 18 * s, 18 * s);
      g.fillStyle = "#b0b0b0"; for (let k = 0; k < 5; k++) g.fillRect((34 + k * 5) * s, 8 * s, 2 * s, 16 * s);
    } else if (kind === "objects") {
      g.fillStyle = "#3a3a3a"; g.fillRect(0, 0, size, size);
      g.fillStyle = "#c8c8c8";
      [[18, 18, 10], [44, 22, 8], [24, 46, 9], [48, 48, 11]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x * s, y * s, r * s, 0, 7); g.fill(); });
    } else if (kind === "stripes") {
      for (let x = 0; x < 64; x += 8) { g.fillStyle = "#fff"; g.fillRect(x * s, 0, 4 * s, size); }
    } else { // "shapes" default
      g.fillStyle = "#909090"; g.fillRect(0, 0, size, size);
      g.fillStyle = "#f0f0f0"; g.fillRect(8 * s, 8 * s, 22 * s, 22 * s);
      g.fillStyle = "#202020"; g.beginPath(); g.arc(44 * s, 42 * s, 13 * s, 0, 7); g.fill();
      g.fillStyle = "#cfcfcf"; g.beginPath(); g.moveTo(10 * s, 56 * s); g.lineTo(30 * s, 36 * s); g.lineTo(30 * s, 56 * s); g.fill();
    }
    return toGray(g.getImageData(0, 0, size, size).data, size);
  }
  function toGray(d, size) {
    const out = new Float64Array(size * size);
    for (let k = 0; k < size * size; k++) out[k] = 0.299 * d[4 * k] + 0.587 * d[4 * k + 1] + 0.114 * d[4 * k + 2];
    return out;
  }
  function loadUpload(file, done) {
    const img = new Image();
    img.onload = () => {
      [64, 128].forEach((size) => {
        const c = document.createElement("canvas"); c.width = c.height = size;
        const g = c.getContext("2d");
        const m = Math.min(img.width, img.height);
        g.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, size, size);
        uploaded[size] = toGray(g.getImageData(0, 0, size, size).data, size);
      });
      URL.revokeObjectURL(img.src);
      done();
    };
    img.src = URL.createObjectURL(file);
  }
  // Draw a w×h float array. mode: "clip" (0..255), "scale" (min..max), "log" (log(1+|v|) scaled)
  function draw(canvasId, arr, w, h, mode = "clip") {
    const cv = $(canvasId); if (!cv) return;
    cv.width = w; cv.height = h;
    const g = cv.getContext("2d");
    const im = g.createImageData(w, h);
    let lo = 0, hi = 255, vals = arr;
    if (mode === "log") vals = Array.from(arr, (v) => Math.log(1 + Math.abs(v)));
    if (mode !== "clip") { lo = Infinity; hi = -Infinity; for (const v of vals) { if (v < lo) lo = v; if (v > hi) hi = v; } if (hi - lo < 1e-9) hi = lo + 1; }
    for (let k = 0; k < w * h; k++) {
      const v = mode === "clip" ? clamp(vals[k], 0, 255) : (255 * (vals[k] - lo)) / (hi - lo);
      im.data[4 * k] = im.data[4 * k + 1] = im.data[4 * k + 2] = v; im.data[4 * k + 3] = 255;
    }
    g.putImageData(im, 0, 0);
  }
  function mse(a, b) { let s = 0; for (let k = 0; k < a.length; k++) { const d = clamp(a[k], 0, 255) - b[k]; s += d * d; } return s / a.length; }
  // Gaussian random number (Box–Muller)
  function randn() { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

  const imgPicker = (lab, kinds, active) => `
    <div class="btn-group-wrap l456-chips">
      ${kinds.map(([k, label]) => `<button class="btn-chip ${k === active ? "active" : ""}" onclick="DIPLabs456.setImg('${lab}','${k}',this)">${label}</button>`).join("")}
      <label class="btn-chip upload-chip"><i class="fa-solid fa-upload"></i> صورتك
        <input type="file" accept="image/*" style="display:none" onchange="DIPLabs456.upload('${lab}',event)">
      </label>
    </div>`;
  const fig = (id, cap) => `<figure class="l456-fig"><canvas id="${id}" width="64" height="64"></canvas><figcaption>${cap}</figcaption></figure>`;
  const header = (badge, title, desc) => `
    <div class="lab-header"><div>
      <span class="badge badge-amber"><i class="fa-solid fa-flask"></i> ${badge}</span>
      <h3>${title}</h3>
      <p class="text-muted">${desc}</p>
    </div></div>`;
  const gridInputs = (lab, key, vals, cols, extraCls = "") => `
    <div class="l456-grid ${extraCls}" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">
      ${vals.map((v, i) => `<input type="number" inputmode="numeric" class="l456-cell" value="${Number(v)}" onchange="DIPLabs456.setCell('${lab}','${key}',${i},this.value)">`).join("")}
    </div>`;

  // ======================================================================
  const L = {
    active: { 1: "steps", 4: "freq", 5: "noise", 6: "edges" },
    img: { freq: "rect", noise: "circuit", wiener: "text", edges: "shapes", thresh: "objects" },

    labsFor(ch) {
      return ({
        1: [["steps", "fa-list-ol", "رتّب خطوات معالجة الصور"], ["spectrum", "fa-wave-square", "رتّب الطيف الكهرومغناطيسي"]],
        4: [["freq", "fa-filter", "فلاتر التردد وخطوات الفلترة"], ["dft", "fa-calculator", "حاسبة الـ DFT والأعداد المركبة"]],
        5: [["noise", "fa-broom", "الضوضاء وفلاتر الـ Restoration"], ["adaptive", "fa-table-cells-large", "حلال الـ Adaptive Median"], ["wiener", "fa-wand-sparkles", "Inverse مقابل Wiener"]],
        6: [["edges", "fa-border-all", "كشف الحواف و Canny"], ["thresh", "fa-chart-column", "الـ Global Thresholding خطوة بخطوة"], ["region", "fa-object-group", "Region Growing و Split & Merge"]]
      })[ch] || null;
    },

    render(container, ch) {
      const labs = this.labsFor(ch);
      const act = labs.some((l) => l[0] === this.active[ch]) ? this.active[ch] : labs[0][0];
      this.active[ch] = act;
      container.innerHTML = `
        <div class="lab-tabs-bar glass-card">
          ${labs.map(([id, icon, t]) => `<button class="lab-tab-btn ${id === act ? "active" : ""}" data-lab="${id}" onclick="DIPLabs456.switchTab(${ch},'${id}')"><i class="fa-solid ${icon}"></i> ${t}</button>`).join("")}
        </div>
        <div class="labs-single-stage">
          ${labs.map(([id]) => `<div class="lab-card glass-card lab-panel ${id === act ? "active" : ""}" data-lab="${id}">${this.panels[id].call(this)}</div>`).join("")}
        </div>`;
      this.run(act);
      if (window.DIPApp) window.DIPApp.typesetMath(container);
    },

    switchTab(ch, id) {
      this.active[ch] = id;
      const root = $("interactive-labs-root"); if (!root) return;
      root.querySelectorAll(".lab-tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.lab === id));
      root.querySelectorAll(".lab-panel").forEach((p) => p.classList.toggle("active", p.dataset.lab === id));
      this.run(id);
    },

    run(id) {
      const fn = { steps: () => this.drawOrder("steps"), spectrum: () => this.drawOrder("spectrum"), freq: () => this.updateFreq(), dft: () => this.updateDFT(),
        noise: () => this.updateNoise(), adaptive: () => this.updateAdaptive(), wiener: () => this.updateWiener(),
        edges: () => this.updateEdges(), thresh: () => this.updateThresh(), region: () => this.updateRegion() }[id];
      try { fn && fn(); } catch (e) { console.error("lab error", id, e); }
    },

    setImg(lab, kind, btn) {
      this.img[lab] = kind;
      if (btn) btn.parentElement.querySelectorAll(".btn-chip").forEach((b) => b.classList.toggle("active", b === btn));
      this.run(lab);
    },
    upload(lab, e) {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      loadUpload(f, () => { this.img[lab] = "upload"; this.run(lab); });
    },
    setCell(lab, key, i, v) {
      const n = Number(v);
      this[key][i] = isFinite(n) ? n : 0;
      this.run(lab);
    },

    panels: {},

    // ======================= CHAPTER 1: ordering games =======================
    orderData: {
      steps: {
        page: "صـ 15–18 (Fig. 1.7)",
        correct: ["Image Acquisition", "Image Enhancement", "Image Restoration", "Color Image Processing", "Wavelets & Other Image Transforms", "Compression & Watermarking", "Morphological Processing", "Segmentation", "Feature Extraction", "Image Pattern Classification"],
        hint: "أول 6 خطوات مخرجاتها صور، والـ Morphological processing هي بداية الانتقال لعمليات مخرجاتها Attributes. والـ Knowledge base بتوجه كل الخطوات."
      },
      spectrum: {
        page: "صـ 8–9",
        correct: ["Gamma rays", "X-rays", "Ultraviolet", "Visible", "Infrared", "Microwaves", "Radio waves"],
        hint: "من أعلى طاقة لأقل طاقة. الـ PET بيستخدم Gamma rays، والـ MRI بيستخدم Radio waves."
      }
    },
    order: {},
    shuffle(key) {
      const a = this.orderData[key].correct.slice();
      do { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } }
      while (a.every((v, i) => v === this.orderData[key].correct[i]));
      this.order[key] = a; this.checked = null; this.drawOrder(key);
    },
    move(key, i, d) {
      const a = this.order[key]; const j = i + d; if (j < 0 || j >= a.length) return;
      [a[i], a[j]] = [a[j], a[i]]; this.checked = null; this.drawOrder(key);
    },
    check(key) { this.checked = key; this.drawOrder(key); },
    drawOrder(key) {
      if (!this.order[key]) { this.shuffle(key); return; }
      const box = $(`l456-order-${key}`); if (!box) return;
      const ok = this.orderData[key].correct;
      const a = this.order[key];
      const showing = this.checked === key;
      const right = a.filter((v, i) => v === ok[i]).length;
      box.innerHTML = a.map((v, i) => `
        <div class="l456-order-item ${showing ? (v === ok[i] ? "ok" : "bad") : ""}">
          <span class="l456-order-n">${i + 1}</span><span class="l456-order-t" dir="ltr">${esc(v)}</span>
          <button class="btn-chip" aria-label="up" onclick="DIPLabs456.move('${key}',${i},-1)">▲</button>
          <button class="btn-chip" aria-label="down" onclick="DIPLabs456.move('${key}',${i},1)">▼</button>
        </div>`).join("");
      const res = $(`l456-order-res-${key}`);
      if (res) res.innerHTML = showing
        ? (right === ok.length ? `<div class="l456-ok">🎉 ممتاز! الترتيب كله صح (${right}/${ok.length}).</div>`
          : `<div class="alert-warning-mini">صح ${right} من ${ok.length}. الأخضر في مكانه، والأحمر محتاج يتحرك. ${esc(this.orderData[key].hint)}</div>`)
        : "";
    },

    // ======================= CHAPTER 4 =======================
    freq: { type: "ILPF", d0: 15, n: 2, pad: true },
    dftVals: [1, 2, 4, 4],
    dft2Vals: [1, 2, 3, 4],

    // H(u,v) as written in the notes. D = distance from the center (P/2, Q/2).
    H(type, D, d0, n) {
      switch (type) {
        case "ILPF": return D <= d0 ? 1 : 0;
        case "GLPF": return Math.exp(-(D * D) / (2 * d0 * d0));
        case "BLPF": return 1 / (1 + Math.pow(D / d0, 2 * n));
        case "IHPF": return D <= d0 ? 0 : 1;
        case "GHPF": return 1 - Math.exp(-(D * D) / (2 * d0 * d0));
        case "BHPF": return D === 0 ? 0 : 1 / (1 + Math.pow(d0 / D, 2 * n));
      }
      return 1;
    },

    updateFreq() {
      const st = this.freq;
      const M = 64, P = st.pad ? 128 : 64;
      const f = makeImage(this.img.freq, M);
      // Step 1–2: pad to P×Q with zeros (f_p)
      const re = new Float64Array(P * P), im = new Float64Array(P * P);
      for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) re[y * P + x] = f[y * M + x];
      const padded = re.slice();
      // Step 3: multiply by (-1)^(x+y) to center the transform
      for (let y = 0; y < P; y++) for (let x = 0; x < P; x++) if ((x + y) & 1) re[y * P + x] = -re[y * P + x];
      // Step 4: DFT
      fft2(re, im, P, false);
      const spec = new Float64Array(P * P);
      let total = 0, kept = 0;
      for (let k = 0; k < P * P; k++) { const p = re[k] * re[k] + im[k] * im[k]; spec[k] = Math.sqrt(p); total += p; }
      // Step 5–6: H centered at (P/2, Q/2), G = H F
      const Hm = new Float64Array(P * P);
      for (let v = 0; v < P; v++) for (let u = 0; u < P; u++) {
        const D = Math.hypot(u - P / 2, v - P / 2) * (P === 128 ? 1 : 2); // D0 is set for the padded size
        const h = this.H(st.type, D, st.d0 * (P === 128 ? 1 : 1), st.n);
        Hm[v * P + u] = h; const k = v * P + u;
        kept += h * h * (re[k] * re[k] + im[k] * im[k]);
        re[k] *= h; im[k] *= h;
      }
      // Step 7: g_p = real(IDFT(G)) × (-1)^(x+y)
      fft2(re, im, P, true);
      for (let y = 0; y < P; y++) for (let x = 0; x < P; x++) if ((x + y) & 1) re[y * P + x] = -re[y * P + x];
      // Step 8: crop the top-left M×N quadrant
      const g = new Float64Array(M * M);
      for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) g[y * M + x] = re[y * P + x];
      const hp = st.type.includes("HP");
      draw("l456-f-orig", f, M, M);
      draw("l456-f-pad", padded, P, P);
      draw("l456-f-spec", spec, P, P, "log");
      draw("l456-f-h", Hm, P, P, "scale");
      draw("l456-f-gp", re, P, P, hp ? "scale" : "clip");
      draw("l456-f-out", g, M, M, hp ? "scale" : "clip");
      const atD0 = { ILPF: "تقطع فجأة من 1 لـ 0", GLPF: "e^{-1/2} ≈ 0.607", BLPF: "0.5", IHPF: "تقطع فجأة من 0 لـ 1", GHPF: "1 − 0.607 ≈ 0.393", BHPF: "0.5" }[st.type];
      const ring = { ILPF: "Ringing واضح (الـ kernel شكله sinc).", GLPF: "مفيش Ringing خالص (الـ IDFT بتاع Gaussian هو Gaussian).", BLPF: st.n <= 1 ? "مفيش Ringing عند n = 1." : st.n <= 3 ? "Ringing مش ملحوظ تقريبًا (n = 2–3 أحسن حل وسط)." : "Ringing بيزيد مع n الكبير، ولما n تكبر قوي بيقرب من الـ ILPF.", IHPF: "نفس Ringing الـ ILPF (بقع جوه الحروف).", GHPF: "أنضف نتيجة من غير Ringing.", BHPF: st.n <= 3 ? "Ringing قليل، وما بين الاتنين." : "n كبير: بيقرب من الـ IHPF والـ Ringing بيزيد." }[st.type];
      const formula = { ILPF: "H(u,v)=\\begin{cases}1 & D(u,v)\\le D_0\\\\0 & D(u,v)>D_0\\end{cases}", GLPF: "H(u,v)=e^{-D^2(u,v)/2D_0^2}", BLPF: "H(u,v)=\\dfrac{1}{1+[D(u,v)/D_0]^{2n}}",
        IHPF: "H(u,v)=\\begin{cases}0 & D(u,v)\\le D_0\\\\1 & D(u,v)>D_0\\end{cases}", GHPF: "H(u,v)=1-e^{-D^2(u,v)/2D_0^2}", BHPF: "H(u,v)=\\dfrac{1}{1+[D_0/D(u,v)]^{2n}}" }[st.type];
      const info = $("l456-f-info");
      if (info) {
        info.innerHTML = `
          <div class="calc-item"><span class="calc-title">المعادلة (${hp ? "صـ 124–128" : "صـ 113–121"}):</span><div class="l456-math">$$${formula}$$</div>
          <small>$D(u,v)=\\big[(u-P/2)^2+(v-Q/2)^2\\big]^{1/2}$ و $D_0=${st.d0}$${st.type[0] === "B" ? ` و $n=${st.n}$` : ""}</small></div>
          <div class="storage-metrics-row">
            <div class="s-metric"><span>قيمة H عند D = D₀</span><strong dir="ltr">${atD0}</strong></div>
            <div class="s-metric"><span>${hp ? "الطاقة اللي فضلت" : "الطاقة جوه الفلتر (Power ratio)"}</span><strong dir="ltr">${fmt((100 * kept) / total, 1)}%</strong></div>
          </div>
          <div class="calc-item"><span class="calc-title">الـ Ringing:</span>${ring}</div>
          ${st.pad ? "" : `<div class="alert-warning-mini">من غير Padding: الـ DFT بيعتبر الصورة دورية، فالضرب في التردد بيعمل Circular convolution والفترات المتجاورة بتتداخل (Wraparound error، صـ 108). بص على أطراف الصورة الناتجة.</div>`}
          ${hp ? `<div class="alert-warning-mini">كل الـ Highpass بتخلي الـ dc term = 0، فالصورة بتفقد درجات الرمادي وبيبقى فيها قيم سالبة. عشان كده النتيجة هنا متعملها Scaling.</div>` : ""}`;
        if (window.DIPApp) window.DIPApp.typesetMath(info);
      }
      const lbl = $("l456-f-d0v"); if (lbl) lbl.textContent = st.d0;
      const nl = $("l456-f-nv"); if (nl) nl.textContent = st.n;
      const nw = $("l456-f-nwrap"); if (nw) nw.style.display = st.type[0] === "B" ? "" : "none";
      this.drawProfile();
    },

    drawProfile() {
      const cv = $("l456-f-prof"); if (!cv) return;
      const st = this.freq;
      const W = 320, Hh = 150; cv.width = W; cv.height = Hh;
      const g = cv.getContext("2d");
      g.clearRect(0, 0, W, Hh);
      const css = getComputedStyle(document.body);
      const txt = css.getPropertyValue("--text-secondary").trim() || "#94a3b8";
      g.strokeStyle = txt; g.globalAlpha = 0.4; g.beginPath(); g.moveTo(30, 10); g.lineTo(30, 130); g.lineTo(W - 8, 130); g.stroke(); g.globalAlpha = 1;
      const maxD = Math.max(64, st.d0 * 3);
      const hp = st.type.includes("HP");
      const types = hp ? ["IHPF", "GHPF", "BHPF"] : ["ILPF", "GLPF", "BLPF"];
      const colors = ["#f59e0b", "#10b981", "#818cf8"];
      types.forEach((t, k) => {
        g.strokeStyle = colors[k]; g.lineWidth = t === st.type ? 3 : 1.3; g.beginPath();
        for (let px = 0; px <= W - 40; px++) {
          const D = (px / (W - 40)) * maxD; const y = 130 - 115 * this.H(t, D, st.d0, st.n);
          px ? g.lineTo(30 + px, y) : g.moveTo(30 + px, y);
        }
        g.stroke();
        g.fillStyle = colors[k]; g.font = "11px sans-serif"; g.fillText(t, W - 60, 16 + k * 14);
      });
      const xd0 = 30 + (st.d0 / maxD) * (W - 40);
      g.setLineDash([4, 3]); g.strokeStyle = txt; g.beginPath(); g.moveTo(xd0, 12); g.lineTo(xd0, 130); g.stroke(); g.setLineDash([]);
      g.fillStyle = txt; g.font = "11px sans-serif"; g.fillText("D₀", xd0 - 6, 144); g.fillText("1", 18, 18); g.fillText("0", 18, 132); g.fillText("D(u,v)", W - 48, 144);
    },

    setFreq(k, v) {
      this.freq[k] = k === "type" ? v : (k === "pad" ? !!v : Number(v));
      if (k === "type") document.querySelectorAll(".l456-ftype").forEach((b) => b.classList.toggle("active", b.dataset.t === v));
      this.updateFreq();
    },

    updateDFT() {
      const out = $("l456-dft-out"); if (!out) return;
      const f = this.dftVals, M = f.length;
      const rows = [];
      const F = [];
      for (let u = 0; u < M; u++) {
        let R = 0, I = 0; const terms = [];
        for (let x = 0; x < M; x++) {
          const a = (2 * Math.PI * u * x) / M;
          const c = Math.cos(a), s = -Math.sin(a);
          R += f[x] * c; I += f[x] * s;
          terms.push(`${f[x]}\\,e^{-j2\\pi(${u})(${x})/${M}}`);
        }
        F.push([R, I]);
        const mag = Math.hypot(R, I), ph = Math.atan2(I, R);
        rows.push(`<tr><td>$F(${u})$</td><td dir="ltr">${fmt(R)} ${I < -1e-9 ? "−" : "+"} j${fmt(Math.abs(I))}</td><td>${fmt(mag)}</td><td>${fmt((ph * 180) / Math.PI, 1)}°</td><td>${fmt(mag * mag)}</td></tr>
          <tr class="l456-sub"><td colspan="5" dir="ltr"><small>$=${terms.join("+")}$</small></td></tr>`);
      }
      // Inverse check with the 1/M factor (notes p. 100)
      const back = f.map((_, x) => {
        let R = 0; for (let u = 0; u < M; u++) { const a = (2 * Math.PI * u * x) / M; R += F[u][0] * Math.cos(a) - F[u][1] * Math.sin(a); }
        return fmt(R / M);
      });
      const sum = f.reduce((a, b) => a + b, 0);
      // 2-D: F(0,0) = MN × average (the dc term)
      const g2 = this.dft2Vals, N2 = 2;
      const F2 = [];
      for (let v = 0; v < N2; v++) for (let u = 0; u < N2; u++) {
        let R = 0, I = 0;
        for (let y = 0; y < N2; y++) for (let x = 0; x < N2; x++) { const a = 2 * Math.PI * (u * x / N2 + v * y / N2); R += g2[y * N2 + x] * Math.cos(a); I -= g2[y * N2 + x] * Math.sin(a); }
        F2.push(`${fmt(R)}${Math.abs(I) > 1e-9 ? ` ${I < 0 ? "−" : "+"} j${fmt(Math.abs(I))}` : ""}`);
      }
      const avg2 = g2.reduce((a, b) => a + b, 0) / 4;
      out.innerHTML = `
        <div class="calc-item"><span class="calc-title">الـ DFT الأمامي (صـ 100): سالب في الأس ومن غير أي Scaling</span>
          <div class="l456-math">$$F(u)=\\sum_{x=0}^{M-1}f(x)\\,e^{-j2\\pi ux/M},\\qquad e^{-j\\theta}=\\cos\\theta-j\\sin\\theta$$</div></div>
        <div class="l456-table-wrap" dir="ltr"><table class="dip-table l456-table">
          <thead><tr><th>u</th><th>$F(u)=R+jI$</th><th>$|F(u)|$</th><th>$\\phi(u)$</th><th>$P(u)=|F|^2$</th></tr></thead>
          <tbody>${rows.join("")}</tbody></table></div>
        <div class="calc-item"><span class="calc-title">الأعداد المركبة (صـ 95–96):</span>
          $|F|=\\sqrt{R^2+I^2}$ و $\\phi=\\tan^{-1}(I/R)$، والـ Power spectrum $P=|F|^2=R^2+I^2$.</div>
        <div class="calc-item"><span class="calc-title">تأكيد بالـ IDFT (الـ $\\frac{1}{M}$ هنا في العكسي، صـ 100):</span>
          $f(x)=\\frac{1}{M}\\sum_{u}F(u)\\,e^{j2\\pi ux/M}$ ⇐ رجّعت: <strong dir="ltr">[${back.join(", ")}]</strong> ✅</div>
        <div class="calc-item"><span class="calc-title">لاحظ:</span> $F(0)=\\sum f(x)=${fmt(sum)}$ (الـ dc term = M × المتوسط).</div>
        <div class="alert-warning-mini">⚠️ فخ Quiz 1 (سؤال 15): في المذكرة الـ $\\frac{1}{MN}$ بتاع الـ 2-D في الـ <b>Inverse</b> مش في الـ Forward (صـ 102). في كتب وفيديوهات بتحطه في الأمامي، فاكتب بطريقة المذكرة.</div>
        <div class="calc-item"><span class="calc-title">2-D DFT لصورة 2×2 (صـ 102):</span>
          <div class="l456-2x2">
            ${gridInputs("dft", "dft2Vals", g2, 2, "l456-grid-sm")}
            <span class="l456-arrow">⇦ DFT ⇦</span>
            <div class="l456-grid l456-grid-sm l456-ro" style="grid-template-columns:repeat(2,minmax(0,1fr))" dir="ltr">${F2.map((t) => `<div class="l456-cell">${t}</div>`).join("")}</div>
          </div>
          <small>$F(0,0)=MN\\times\\bar f=4\\times${fmt(avg2)}=${fmt(avg2 * 4)}$</small></div>`;
      if (window.DIPApp) window.DIPApp.typesetMath(out);
    },
    setDFTLen(n) {
      const a = this.dftVals.slice(0, n); while (a.length < n) a.push(0);
      this.dftVals = a;
      const box = $("l456-dft-in"); if (box) box.innerHTML = gridInputs("dft", "dftVals", a, n);
      document.querySelectorAll(".l456-dftlen").forEach((b) => b.classList.toggle("active", Number(b.dataset.n) === n));
      this.updateDFT();
    },

    // ======================= CHAPTER 5 =======================
    nz: { noise: "sp", sigma: 20, p: 0.1, filter: "median", Q: 1.5, d: 2 },
    patch: [120, 125, 255, 118, 0, 122, 121, 255, 119],
    ad5: [
      100, 102, 255, 101, 99,
      103, 0, 255, 255, 100,
      98, 255, 255, 0, 104,
      101, 255, 0, 255, 97,
      100, 99, 103, 102, 101],
    adSmax: 5,

    applyMeanFamily(vals, type, Q, d) {
      const mn = vals.length; const s = vals.slice().sort((a, b) => a - b);
      switch (type) {
        case "arith": return vals.reduce((a, b) => a + b, 0) / mn;
        case "geo": return Math.exp(vals.reduce((a, b) => a + Math.log(Math.max(b, 1e-6)), 0) / mn) * (vals.some((v) => v <= 0) ? 0 : 1);
        case "harm": return vals.some((v) => v <= 0) ? 0 : mn / vals.reduce((a, b) => a + 1 / b, 0);
        case "contra": { let num = 0, den = 0; for (const v of vals) { const b = Math.max(v, 1e-6); num += Math.pow(b, Q + 1); den += Math.pow(b, Q); } return den ? num / den : 0; }
        case "median": return s[(mn - 1) >> 1];
        case "max": return s[mn - 1];
        case "min": return s[0];
        case "mid": return (s[0] + s[mn - 1]) / 2;
        case "alpha": { const h = Math.floor(d / 2); const r = s.slice(h, mn - h); return r.reduce((a, b) => a + b, 0) / r.length; }
      }
      return vals[(mn - 1) >> 1];
    },
    adaptiveAt(get, x, y, Smax, trace) {
      for (let S = 3; S <= Smax; S += 2) {
        const r = (S - 1) / 2; const w = [];
        for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) w.push(get(x + dx, y + dy));
        w.sort((a, b) => a - b);
        const zmin = w[0], zmax = w[w.length - 1], zmed = w[(w.length - 1) >> 1], zxy = get(x, y);
        if (zmin < zmed && zmed < zmax) {
          const keep = zmin < zxy && zxy < zmax;
          if (trace) trace.push({ S, zmin, zmax, zmed, zxy, A: true, B: keep, out: keep ? zxy : zmed });
          return keep ? zxy : zmed;
        }
        if (trace) trace.push({ S, zmin, zmax, zmed, zxy, A: false, grow: S + 2 <= Smax, out: S + 2 <= Smax ? null : zmed });
        if (S + 2 > Smax) return zmed;
      }
      return get(x, y);
    },

    updateNoise() {
      const st = this.nz, M = 128;
      const f = makeImage(this.img.noise, M);
      const g = new Float64Array(M * M);
      for (let k = 0; k < M * M; k++) {
        let v = f[k];
        if (st.noise === "gauss") v += st.sigma * randn();
        else if (st.noise === "uniform") v += st.sigma * Math.sqrt(3) * (2 * Math.random() - 1);
        else { const r = Math.random(); const pa = st.noise === "pepper" ? st.p : st.noise === "sp" ? st.p / 2 : 0; const pb = st.noise === "salt" ? st.p : st.noise === "sp" ? st.p / 2 : 0; if (r < pa) v = 0; else if (r < pa + pb) v = 255; }
        g[k] = clamp(Math.round(v), 0, 255);
      }
      const get = (x, y) => g[clamp(y, 0, M - 1) * M + clamp(x, 0, M - 1)];
      const out = new Float64Array(M * M);
      for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) {
        if (st.filter === "adaptive") { out[y * M + x] = this.adaptiveAt(get, x, y, 7); continue; }
        const w = []; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) w.push(get(x + dx, y + dy));
        out[y * M + x] = this.applyMeanFamily(w, st.filter, st.Q, st.d);
      }
      draw("l456-n-orig", f, M, M); draw("l456-n-noisy", g, M, M); draw("l456-n-out", out, M, M);
      this.drawHist("l456-n-hist", g);
      const m1 = mse(g, f), m2 = mse(out, f);
      const advice = {
        gauss: "للضوضاء العشوائية زي Gaussian و Uniform: الـ Arithmetic والـ Geometric (خصوصًا Geometric) والـ Midpoint (صـ 153، 157).",
        uniform: "للضوضاء العشوائية زي Gaussian و Uniform: الـ Arithmetic والـ Geometric والـ Midpoint (صـ 153، 157).",
        salt: "Salt: الـ Contraharmonic بـ Q سالب، أو الـ Min، أو الـ Harmonic (صـ 152–156).",
        pepper: "Pepper: الـ Contraharmonic بـ Q موجب، أو الـ Max (صـ 152–156). الـ Harmonic بيفشل مع الـ Pepper.",
        sp: "Salt & Pepper مع بعض: الـ Median، وأحسن منه الـ Adaptive median (صـ 156، 162). الـ Contraharmonic مينفعش يشيل الاتنين في نفس الوقت."
      }[st.noise];
      const info = $("l456-n-info");
      if (info) info.innerHTML = `
        <div class="storage-metrics-row">
          <div class="s-metric"><span>MSE قبل الفلتر</span><strong>${fmt(m1, 0)}</strong></div>
          <div class="s-metric"><span>MSE بعد الفلتر</span><strong>${fmt(m2, 0)}</strong></div>
        </div>
        <div class="calc-item"><span class="calc-title">نصيحة المذكرة:</span>${advice}</div>
        ${st.filter === "contra" && ((st.noise === "salt" && st.Q > 0) || (st.noise === "pepper" && st.Q < 0)) ? `<div class="alert-warning-mini">⚠️ إشارة Q غلط! ده بالظبط اللي في Fig. 5.9: Q بالإشارة الغلط بيبوظ الصورة.</div>` : ""}`;
      const qw = $("l456-n-qwrap"); if (qw) qw.style.display = st.filter === "contra" ? "" : "none";
      const dw = $("l456-n-dwrap"); if (dw) dw.style.display = st.filter === "alpha" ? "" : "none";
      const sw = $("l456-n-swrap"); if (sw) sw.style.display = ["gauss", "uniform"].includes(st.noise) ? "" : "none";
      const pw = $("l456-n-pwrap"); if (pw) pw.style.display = ["gauss", "uniform"].includes(st.noise) ? "none" : "";
      ["sigma", "p", "Q", "d"].forEach((k) => { const e = $(`l456-n-${k}v`); if (e) e.textContent = st[k]; });
      this.updatePatch();
    },
    setNz(k, v) {
      this.nz[k] = ["noise", "filter"].includes(k) ? v : Number(v);
      this.updateNoise();
    },
    updatePatch() {
      const out = $("l456-p-out"); if (!out) return;
      const w = this.patch, Q = this.nz.Q, d = this.nz.d;
      const s = w.slice().sort((a, b) => a - b);
      const sum = w.reduce((a, b) => a + b, 0);
      const r = (t) => fmt(this.applyMeanFamily(w, t, Q, d), 2);
      const zero = w.some((v) => v <= 0);
      out.innerHTML = `
        <div class="calc-item"><span class="calc-title">الترتيب (Sorted):</span><span dir="ltr">[${s.join(", ")}]</span></div>
        <div class="calc-item"><span class="calc-title">Arithmetic mean (صـ 151):</span>$\\frac{1}{mn}\\sum g = ${sum}/9 = ${r("arith")}$</div>
        <div class="calc-item"><span class="calc-title">Geometric mean (صـ 151):</span>$\\big[\\prod g\\big]^{1/9} = ${r("geo")}$ ${zero ? "<small>(فيه 0 في الضرب ⇐ الناتج 0: عشان كده الـ Geometric وحش مع الـ Pepper)</small>" : ""}</div>
        <div class="calc-item"><span class="calc-title">Harmonic mean (صـ 152):</span>$\\dfrac{mn}{\\sum 1/g} = ${r("harm")}$ ${zero ? "<small>(فيه 0 ⇐ بيفشل مع الـ Pepper)</small>" : ""}</div>
        <div class="calc-item"><span class="calc-title">Contraharmonic، Q = ${Q} (صـ 152):</span>$\\dfrac{\\sum g^{Q+1}}{\\sum g^{Q}} = ${r("contra")}$ <small>(Q = 0 ⇐ Arithmetic، Q = −1 ⇐ Harmonic)</small></div>
        <div class="calc-item"><span class="calc-title">Median / Max / Min (صـ 154–156):</span>${r("median")} / ${r("max")} / ${r("min")}</div>
        <div class="calc-item"><span class="calc-title">Midpoint (صـ 157):</span>$\\frac{1}{2}(${s[8]}+${s[0]}) = ${r("mid")}$</div>
        <div class="calc-item"><span class="calc-title">Alpha-trimmed، d = ${d} (صـ 157):</span>شيل ${Math.floor(d / 2)} من تحت و ${Math.floor(d / 2)} من فوق واحسب متوسط الباقي = ${r("alpha")}</div>`;
      if (window.DIPApp) window.DIPApp.typesetMath(out);
    },

    updateAdaptive() {
      const out = $("l456-ad-out"); if (!out) return;
      const v = this.ad5, n = 5;
      const get = (x, y) => v[clamp(y, 0, n - 1) * n + clamp(x, 0, n - 1)];
      const trace = [];
      const res = this.adaptiveAt(get, 2, 2, this.adSmax, trace);
      out.innerHTML = `
        <div class="l456-table-wrap" dir="ltr"><table class="dip-table l456-table"><thead><tr><th>$S_{xy}$</th><th>$z_{min}$</th><th>$z_{med}$</th><th>$z_{max}$</th><th>Level A: $z_{min}\\lt z_{med}\\lt z_{max}$؟</th><th>Level B: $z_{min}\\lt z_{xy}\\lt z_{max}$؟</th></tr></thead>
        <tbody>${trace.map((t) => `<tr><td>${t.S}×${t.S}</td><td>${t.zmin}</td><td>${t.zmed}</td><td>${t.zmax}</td>
          <td class="l456-wrap-td" dir="rtl">${t.A ? "✅ أيوه ⇐ روح Level B" : t.grow ? "❌ لأ ⇐ كبّر الشباك" : `❌ لأ و $S_{xy}>S_{max}$ ⇐ اطلع بـ $z_{med}=${t.zmed}$`}</td>
          <td class="l456-wrap-td" dir="rtl">${t.A ? (t.B ? `✅ ⇐ اطلع بـ $z_{xy}=${t.zxy}$` : `❌ ⇐ اطلع بـ $z_{med}=${t.zmed}$`) : "—"}</td></tr>`).join("")}</tbody></table></div>
        <div class="l456-ok">الناتج عند المركز: <strong>${res}</strong> (القيمة الأصلية $z_{xy}=${get(2, 2)}$)</div>
        <div class="calc-item"><span class="calc-title">ليه Level A؟</span>نتأكد إن الـ Median نفسه مش Impulse. <span class="calc-title">وليه Level B؟</span>نتأكد إن البكسل نفسه مش Impulse، ولو مش Impulse نسيبه زي ما هو، وده اللي بيقلل التشويه (صـ 163).</div>
        ${trace.length && !trace[trace.length - 1].A ? `<div class="alert-warning-mini">الشباك وصل لـ $S_{max}$ من غير ما Level A تنجح، فالناتج $z_{med}$ <b>مش مضمون</b> إنه مش Impulse (صـ 163).</div>` : ""}`;
      if (window.DIPApp) window.DIPApp.typesetMath(out);
    },
    setAdPreset(kind) {
      const presets = {
        grow: [100, 102, 255, 101, 99, 103, 0, 255, 255, 100, 98, 255, 255, 0, 104, 101, 255, 0, 255, 97, 100, 99, 103, 102, 101],
        keep: [10, 12, 11, 13, 10, 11, 14, 15, 12, 11, 12, 13, 16, 14, 12, 10, 15, 13, 255, 11, 12, 0, 11, 12, 13],
        impulse: [20, 22, 21, 23, 20, 21, 24, 25, 22, 21, 22, 23, 255, 24, 22, 20, 25, 23, 21, 21, 22, 20, 21, 22, 23],
        fail: [0, 255, 0, 255, 0, 255, 0, 255, 0, 255, 0, 255, 255, 255, 0, 255, 0, 255, 0, 255, 0, 255, 0, 255, 0]
      };
      this.ad5 = presets[kind].slice();
      const box = $("l456-ad-in"); if (box) box.innerHTML = gridInputs("adaptive", "ad5", this.ad5, 5, "l456-grid-5");
      this.updateAdaptive();
    },

    wn: { blur: "turb", k: 0.02, sigma: 2, method: "wiener", K: 0.01, radius: 40 },
    updateWiener() {
      const st = this.wn, N = 128;
      const f = makeImage(this.img.wiener, N);
      // Degradation in the frequency domain: G = H F + N (eq. 5-2), centered with (-1)^(x+y)
      const Fr = new Float64Array(N * N), Fi = new Float64Array(N * N);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) Fr[y * N + x] = f[y * N + x] * ((x + y) & 1 ? -1 : 1);
      fft2(Fr, Fi, N, false);
      const H = new Float64Array(N * N);
      for (let v = 0; v < N; v++) for (let u = 0; u < N; u++) {
        const D2 = (u - N / 2) ** 2 + (v - N / 2) ** 2;
        H[v * N + u] = st.blur === "turb" ? Math.exp(-st.k * Math.pow(D2, 5 / 6)) : Math.exp(-D2 / (2 * 12 * 12));
      }
      const Gr = new Float64Array(N * N), Gi = new Float64Array(N * N);
      for (let k = 0; k < N * N; k++) { Gr[k] = H[k] * Fr[k]; Gi[k] = H[k] * Fi[k]; }
      fft2(Gr, Gi, N, true);
      const g = new Float64Array(N * N);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) g[y * N + x] = clamp(Gr[y * N + x] * ((x + y) & 1 ? -1 : 1) + st.sigma * randn(), 0, 255);
      // Restore
      const Rr = new Float64Array(N * N), Ri = new Float64Array(N * N);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) Rr[y * N + x] = g[y * N + x] * ((x + y) & 1 ? -1 : 1);
      fft2(Rr, Ri, N, false);
      for (let v = 0; v < N; v++) for (let u = 0; u < N; u++) {
        const k = v * N + u, h = Math.max(H[k], 1e-12);
        let w;
        if (st.method === "inverse") w = 1 / h;
        else if (st.method === "cutoff") { const D = Math.hypot(u - N / 2, v - N / 2); w = (1 / h) * (1 / (1 + Math.pow(D / st.radius, 20))); }
        else w = (1 / h) * ((h * h) / (h * h + st.K));
        Rr[k] *= w; Ri[k] *= w;
      }
      fft2(Rr, Ri, N, true);
      const r = new Float64Array(N * N);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) r[y * N + x] = Rr[y * N + x] * ((x + y) & 1 ? -1 : 1);
      draw("l456-w-orig", f, N, N); draw("l456-w-deg", g, N, N); draw("l456-w-out", r, N, N); draw("l456-w-h", H, N, N, "scale");
      const formula = { inverse: "\\hat F(u,v)=\\frac{G(u,v)}{H(u,v)}=F(u,v)+\\frac{N(u,v)}{H(u,v)}",
        cutoff: "\\hat F=\\frac{G}{H}\\ \\text{only near the origin (Butterworth LPF, order 10, radius } " + st.radius + ")",
        wiener: "\\hat F(u,v)=\\left[\\frac{1}{H(u,v)}\\,\\frac{|H(u,v)|^2}{|H(u,v)|^2+K}\\right]G(u,v),\\quad K=" + st.K }[st.method];
      const note = { inverse: "حتى لو H معروفة بالظبط، الـ N(u,v) مش معروفة. وبعيد عن المركز H بتصغر قوي فالـ N/H بتطغى على الصورة (Fig. 5.22(a)، صـ 173).",
        cutoff: "الحل في Example 5.7: نقسم على H قرب المركز بس. نصف قطر صغير ⇐ الصورة مغبشة، ≈ 70 في المذكرة أحسن نتيجة، والكبير بيرجّع الضوضاء (صـ 174). هنا الصورة أصغر فالرقم المناسب أصغر.",
        wiener: "K ثابت بنختاره بالتجربة لأفضل نتيجة (صـ 177). K = 0 يرجعنا للـ Inverse filter، و K كبير يغبّش." }[st.method];
      const info = $("l456-w-info");
      if (info) {
        info.innerHTML = `<div class="calc-item"><div class="l456-math">$$${formula}$$</div></div>
          <div class="storage-metrics-row"><div class="s-metric"><span>MSE للصورة المتدهورة</span><strong>${fmt(mse(g, f), 0)}</strong></div>
          <div class="s-metric"><span>MSE بعد الترميم</span><strong>${fmt(mse(r, f), 0)}</strong></div></div>
          <div class="calc-item">${note}</div>`;
        if (window.DIPApp) window.DIPApp.typesetMath(info);
      }
      ["k", "sigma", "K", "radius"].forEach((k) => { const e = $(`l456-w-${k}v`); if (e) e.textContent = st[k]; });
      const kw = $("l456-w-Kwrap"); if (kw) kw.style.display = st.method === "wiener" ? "" : "none";
      const rw = $("l456-w-rwrap"); if (rw) rw.style.display = st.method === "cutoff" ? "" : "none";
    },
    setWn(k, v) {
      this.wn[k] = ["blur", "method"].includes(k) ? v : Number(v);
      if (k === "method") document.querySelectorAll(".l456-wm").forEach((b) => b.classList.toggle("active", b.dataset.m === v));
      this.updateWiener();
    },

    // ======================= CHAPTER 6 =======================
    ep: [10, 10, 10, 10, 10, 10, 50, 50, 50],
    ed: { op: "sobel", T: 30, canny: false, lo: 20, hi: 50, sigma: 1 },
    masks: {
      roberts: { gx: [[-1, 0], [0, 1]], gy: [[0, -1], [1, 0]], page: "صـ 190 (Fig. 6.9)" },
      prewitt: { gx: [[-1, -1, -1], [0, 0, 0], [1, 1, 1]], gy: [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]], page: "صـ 191 (Fig. 6.10)" },
      sobel: { gx: [[-1, -2, -1], [0, 0, 0], [1, 2, 1]], gy: [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]], page: "صـ 191 (Fig. 6.11)" }
    },
    gradAt(get, x, y, op) {
      const m = this.masks[op]; let gx = 0, gy = 0;
      const n = m.gx.length, o = n === 3 ? 1 : 0;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = get(x + j - o, y + i - o); gx += m.gx[i][j] * v; gy += m.gy[i][j] * v; }
      return [gx, gy];
    },
    updateEdges() {
      const st = this.ed, N = 128;
      let f = makeImage(this.img.edges, N);
      const get0 = (a) => (x, y) => a[clamp(y, 0, N - 1) * N + clamp(x, 0, N - 1)];
      draw("l456-e-orig", f, N, N);
      if (st.canny) {
        // 1) Gaussian smoothing
        const r = Math.ceil(2 * st.sigma), ker = []; let ks = 0;
        for (let i = -r; i <= r; i++) { const w = Math.exp(-(i * i) / (2 * st.sigma * st.sigma)); ker.push(w); ks += w; }
        const tmp = new Float64Array(N * N), sm = new Float64Array(N * N);
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0; for (let i = -r; i <= r; i++) s += ker[i + r] * f[y * N + clamp(x + i, 0, N - 1)]; tmp[y * N + x] = s / ks; }
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0; for (let i = -r; i <= r; i++) s += ker[i + r] * tmp[clamp(y + i, 0, N - 1) * N + x]; sm[y * N + x] = s / ks; }
        // 2) gradient magnitude and angle (Sobel)
        const mag = new Float64Array(N * N), ang = new Float64Array(N * N), gs = get0(sm);
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const [gx, gy] = this.gradAt(gs, x, y, "sobel"); mag[y * N + x] = Math.hypot(gx, gy); ang[y * N + x] = Math.atan2(gx, gy); }
        // 3) non-maximum suppression (keep local maxima along the gradient direction)
        const nms = new Float64Array(N * N);
        for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
          let a = (ang[y * N + x] * 180) / Math.PI; if (a < 0) a += 180;
          let dx, dy;
          if (a < 22.5 || a >= 157.5) { dx = 1; dy = 0; } else if (a < 67.5) { dx = 1; dy = 1; } else if (a < 112.5) { dx = 0; dy = 1; } else { dx = -1; dy = 1; }
          const m = mag[y * N + x];
          if (m >= mag[(y + dy) * N + x + dx] && m >= mag[(y - dy) * N + x - dx]) nms[y * N + x] = m;
        }
        // 4) double threshold + hysteresis (weak kept only if 8-connected to strong)
        const outE = new Float64Array(N * N), stack = [];
        for (let k = 0; k < N * N; k++) if (nms[k] >= st.hi) { outE[k] = 255; stack.push(k); }
        while (stack.length) {
          const k = stack.pop(), x = k % N, y = (k / N) | 0;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= N || yy >= N) continue;
            const kk = yy * N + xx; if (!outE[kk] && nms[kk] >= st.lo) { outE[kk] = 255; stack.push(kk); }
          }
        }
        draw("l456-e-c1", sm, N, N); draw("l456-e-c2", mag, N, N, "scale"); draw("l456-e-c3", nms, N, N, "scale"); draw("l456-e-c4", outE, N, N);
      } else {
        const mag = new Float64Array(N * N), bin = new Float64Array(N * N), g = get0(f);
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
          const [gx, gy] = this.gradAt(g, x, y, st.op); const m = Math.abs(gx) + Math.abs(gy);
          mag[y * N + x] = m; bin[y * N + x] = m > st.T * 4 ? 255 : 0;
        }
        draw("l456-e-mag", mag, N, N, "scale"); draw("l456-e-bin", bin, N, N);
      }
      ["T", "lo", "hi", "sigma"].forEach((k) => { const e = $(`l456-e-${k}v`); if (e) e.textContent = st[k]; });
      const cw = $("l456-e-canny"), sw = $("l456-e-simple");
      if (cw) cw.style.display = st.canny ? "" : "none";
      if (sw) sw.style.display = st.canny ? "none" : "";
      this.updateEdgePatch();
    },
    updateEdgePatch() {
      const out = $("l456-ep-out"); if (!out) return;
      const p = this.ep; const get = (x, y) => p[clamp(y, 0, 2) * 3 + clamp(x, 0, 2)];
      const mat = (m) => `\\begin{bmatrix}${m.map((r) => r.join("&")).join("\\\\")}\\end{bmatrix}`;
      const rows = ["roberts", "prewitt", "sobel"].map((op) => {
        const [gx, gy] = op === "roberts" ? this.gradAt((x, y) => get(x + 1, y + 1), 0, 0, op) : this.gradAt(get, 1, 1, op);
        const th = (Math.atan2(gy, gx) * 180) / Math.PI;
        return `<div class="calc-item"><span class="calc-title">${op[0].toUpperCase() + op.slice(1)} — ${this.masks[op].page}</span>
          <div class="l456-math">$$G_x=${mat(this.masks[op].gx)}\\ \\ G_y=${mat(this.masks[op].gy)}$$</div>
          <div class="l456-lines" dir="ltr">
            <div>$G_x=${fmt(gx)},\\quad G_y=${fmt(gy)}$</div>
            <div>$|\\nabla f|=\\sqrt{G_x^2+G_y^2}=${fmt(Math.hypot(gx, gy))}$</div>
            <div>$|\\nabla f|\\approx|G_x|+|G_y|=${fmt(Math.abs(gx) + Math.abs(gy))}$</div>
            <div>$\\theta=\\tan^{-1}(G_y/G_x)=${fmt(th, 1)}^\\circ$</div>
          </div>
          ${op === "roberts" ? "<br><small>الـ Roberts 2×2 فبيتحسب على $z_5,z_6,z_8,z_9$ (المربع اللي تحت ويمين المركز).</small>" : ""}</div>`;
      });
      out.innerHTML = rows.join("") + `<div class="alert-warning-mini">في المذكرة: $G_x$ (فرق بين الصفوف) بيكشف الحواف <b>الأفقية</b>، و $G_y$ بيكشف <b>الرأسية</b>. وكل Mask مجموعه 0. والـ Sobel فيه وزن 2 في النص فبيعمل Smoothing أكتر من الـ Prewitt (صـ 191).</div>`;
      if (window.DIPApp) window.DIPApp.typesetMath(out);
    },
    setEd(k, v) {
      this.ed[k] = k === "op" ? v : k === "canny" ? !!v : Number(v);
      if (k === "op") document.querySelectorAll(".l456-eop").forEach((b) => b.classList.toggle("active", b.dataset.op === v));
      if (k === "canny") document.querySelectorAll(".l456-emode").forEach((b) => b.classList.toggle("active", (b.dataset.c === "1") === !!v));
      this.updateEdges();
    },

    tg: [12, 15, 14, 200, 210, 205, 13, 11, 16, 198, 202, 207, 14, 12, 180, 190, 199, 204, 10, 30, 170, 185, 195, 201],
    th: { T0: 1, start: "mean" },
    iterThresh(vals, T, T0) {
      const steps = [];
      for (let it = 1; it <= 50; it++) {
        const G1 = vals.filter((v) => v > T), G2 = vals.filter((v) => v <= T);
        const m1 = G1.length ? G1.reduce((a, b) => a + b, 0) / G1.length : 0;
        const m2 = G2.length ? G2.reduce((a, b) => a + b, 0) / G2.length : 0;
        const Tn = (m1 + m2) / 2;
        steps.push({ it, T, n1: G1.length, n2: G2.length, m1, m2, Tn, dT: Math.abs(Tn - T) });
        if (Math.abs(Tn - T) < T0) { T = Tn; break; }
        T = Tn;
      }
      return { T, steps };
    },
    updateThresh() {
      const out = $("l456-t-out"); if (!out) return;
      const v = this.tg; const st = this.th;
      const T0start = st.start === "mean" ? v.reduce((a, b) => a + b, 0) / v.length : (Math.min(...v) + Math.max(...v)) / 2;
      const { T, steps } = this.iterThresh(v, T0start, st.T0);
      out.innerHTML = `
        <div class="l456-table-wrap" dir="ltr"><table class="dip-table l456-table"><thead><tr><th>#</th><th>T</th><th>$G_1$ (&gt; T)</th><th>$G_2$ (≤ T)</th><th>$m_1$</th><th>$m_2$</th><th>$T=\\frac{m_1+m_2}{2}$</th><th>$\\Delta T$</th></tr></thead>
        <tbody>${steps.map((s) => `<tr><td>${s.it}</td><td>${fmt(s.T)}</td><td>${s.n1}</td><td>${s.n2}</td><td>${fmt(s.m1)}</td><td>${fmt(s.m2)}</td><td>${fmt(s.Tn)}</td><td>${fmt(s.dT)} ${s.dT < st.T0 ? "✅" : ""}</td></tr>`).join("")}</tbody></table></div>
        <div class="l456-ok">الـ T النهائي = <strong>${fmt(T)}</strong> بعد ${steps.length} لفة (وقفنا لما $\\Delta T\\lt T_0=${st.T0}$).</div>
        <div class="l456-grid l456-ro" dir="ltr" style="grid-template-columns:repeat(6,minmax(0,1fr))">${v.map((x) => `<div class="l456-cell ${x > T ? "on" : ""}">${x > T ? 1 : 0}</div>`).join("")}</div>
        <small>$g(x,y)=1$ لو $f(x,y)>T$ و $0$ لو $f(x,y)\\le T$ (صـ 196).</small>`;
      if (window.DIPApp) window.DIPApp.typesetMath(out);
      // Image version
      const N = 128; const f = makeImage(this.img.thresh, N);
      const noisy = f.map((x) => clamp(x + 18 * randn(), 0, 255));
      const r = this.iterThresh(Array.from(noisy), noisy.reduce((a, b) => a + b, 0) / noisy.length, 0.5);
      draw("l456-t-img", noisy, N, N);
      draw("l456-t-bin", noisy.map((x) => (x > r.T ? 255 : 0)), N, N);
      this.drawHist("l456-t-hist", noisy, r.T);
      const lab = $("l456-t-imgT"); if (lab) lab.textContent = `T = ${fmt(r.T, 1)} (${r.steps.length} لفات)`;
    },
    setTh(k, v) { this.th[k] = k === "start" ? v : Number(v); this.updateThresh(); },

    drawHist(id, arr, T) {
      const cv = $(id); if (!cv) return;
      const W = 256, H = 90; cv.width = W; cv.height = H;
      const g = cv.getContext("2d"); g.clearRect(0, 0, W, H);
      const h = new Array(256).fill(0); for (const v of arr) h[clamp(Math.round(v), 0, 255)]++;
      const mx = Math.max(...h.slice(1, 255), 1);
      g.fillStyle = "#818cf8";
      for (let i = 0; i < 256; i++) { const bh = Math.min(H, (h[i] / mx) * (H - 4)); g.fillRect(i, H - bh, 1, bh); }
      if (T != null) { g.strokeStyle = "#f59e0b"; g.lineWidth = 2; g.beginPath(); g.moveTo(T, 0); g.lineTo(T, H); g.stroke(); }
    },

    rg: [
      10, 12, 11, 40, 42, 41, 90, 92,
      11, 13, 12, 41, 43, 40, 91, 93,
      12, 11, 14, 39, 44, 45, 92, 90,
      50, 52, 13, 12, 46, 43, 89, 91,
      51, 53, 54, 11, 12, 47, 88, 92,
      52, 50, 51, 55, 13, 12, 90, 89,
      53, 51, 52, 54, 50, 14, 13, 91,
      50, 54, 53, 52, 51, 12, 11, 90],
    rgState: { seed: 0, t: 5, mode: "grow", splitT: 6 },
    updateRegion() {
      const box = $("l456-r-grid"); if (!box) return;
      const n = 8, v = this.rg, st = this.rgState;
      if (st.mode === "grow") {
        // Region growing from one seed, predicate Q: |f(x,y) − f(seed)| ≤ t, 8-connectivity (pp. 198–199)
        const s = v[st.seed], order = new Array(n * n).fill(0), q = [st.seed]; order[st.seed] = 1; let step = 1;
        while (q.length) {
          const k = q.shift(), x = k % n, y = (k / n) | 0;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= n || yy >= n) continue;
            const kk = yy * n + xx; if (!order[kk] && Math.abs(v[kk] - s) <= st.t) { order[kk] = ++step; q.push(kk); }
          }
        }
        const size = order.filter(Boolean).length;
        box.innerHTML = v.map((x, k) => `<button class="l456-cell l456-rcell ${k === st.seed ? "seed" : order[k] ? "in" : ""}" onclick="DIPLabs456.setSeed(${k})">${x}${order[k] && k !== st.seed ? `<sup>${order[k]}</sup>` : ""}</button>`).join("");
        $("l456-r-out").innerHTML = `<div class="l456-ok">الـ Region فيها <strong>${size}</strong> بكسل (البذرة = ${s}، الشرط $|f(x,y)-${s}|\\le ${st.t}$، 8-connectivity).</div>
          <div class="calc-item">البكسل بيدخل الـ Region لو: (1) مش متخصص لـ Region تانية، (2) جار للـ Region، (3) الـ Region الجديدة لسه Uniform (صـ 198). الرقم الصغير فوق كل خانة = ترتيب دخولها.</div>
          <div class="alert-warning-mini">مشاكل الـ Region growing (صـ 199): اختيار البذور، واختيار معيار التشابه، والتكلفة الحسابية العالية. والـ Split & Merge جه يحل التكلفة.</div>`;
      } else {
        // Split & merge: split a region into quadrants while Q(R) = FALSE, Q = (max − min ≤ t); then merge adjacent leaves if Q(Ri ∪ Rj) = TRUE
        const leaves = [];
        const Q = (cells) => { let lo = Infinity, hi = -Infinity; for (const k of cells) { lo = Math.min(lo, v[k]); hi = Math.max(hi, v[k]); } return hi - lo <= st.splitT; };
        const cellsOf = (x, y, s) => { const c = []; for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) c.push((y + j) * n + x + i); return c; };
        let splits = 0;
        const split = (x, y, s) => {
          if (s === 1 || Q(cellsOf(x, y, s))) { leaves.push({ x, y, s, cells: cellsOf(x, y, s) }); return; }
          splits++; const h = s / 2; split(x, y, h); split(x + h, y, h); split(x, y + h, h); split(x + h, y + h, h);
        };
        split(0, 0, n);
        const lab = new Array(n * n); leaves.forEach((l, i) => l.cells.forEach((k) => (lab[k] = i)));
        const parent = leaves.map((_, i) => i), members = leaves.map((l) => l.cells.slice());
        const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
        let merges = 0, changed = true;
        while (changed) {
          changed = false;
          for (let k = 0; k < n * n; k++) {
            const x = k % n, y = (k / n) | 0;
            for (const [dx, dy] of [[1, 0], [0, 1]]) {
              if (x + dx >= n || y + dy >= n) continue;
              const a = find(lab[k]), b = find(lab[(y + dy) * n + x + dx]);
              if (a !== b && Q(members[a].concat(members[b]))) { parent[b] = a; members[a] = members[a].concat(members[b]); members[b] = []; merges++; changed = true; }
            }
          }
        }
        const roots = [...new Set(leaves.map((_, i) => find(i)))];
        const palette = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#06b6d4", "#a855f7", "#84cc16", "#ec4899", "#f97316", "#14b8a6", "#eab308", "#3b82f6"];
        box.innerHTML = v.map((x, k) => {
          const leaf = leaves[lab[k]], c = palette[roots.indexOf(find(lab[k])) % palette.length];
          const cx = k % n, cy = (k / n) | 0;
          const bl = cx === leaf.x ? "3px" : "1px", bt = cy === leaf.y ? "3px" : "1px";
          return `<div class="l456-cell l456-rcell" style="background:${c}33;border-left-width:${bl};border-top-width:${bt};border-color:${c}">${x}</div>`;
        }).join("");
        $("l456-r-out").innerHTML = `<div class="l456-ok">Split: ${splits} مرة ⇐ ${leaves.length} مربع (الحدود التخينة = الـ Quadtree). Merge: ${merges} مرة ⇐ <strong>${roots.length}</strong> Regions (كل لون Region).</div>
          <div class="calc-item">الشرط $Q(R)$ = TRUE لو $\\max-\\min\\le ${st.splitT}$. (1) قسّم أي $R_i$ لأربع أرباع لو $Q(R_i)$ = FALSE. (2) ادمج أي $R_j,R_k$ متجاورين لو $Q(R_j\\cup R_k)$ = TRUE. (3) وقف لما مفيش تقسيم أو دمج ممكن (صـ 199–200).</div>`;
      }
      if (window.DIPApp) window.DIPApp.typesetMath($("l456-r-out"));
      ["t", "splitT"].forEach((k) => { const e = $(`l456-r-${k}v`); if (e) e.textContent = st[k]; });
      const gw = $("l456-r-gwrap"), sw = $("l456-r-swrap");
      if (gw) gw.style.display = st.mode === "grow" ? "" : "none";
      if (sw) sw.style.display = st.mode === "grow" ? "none" : "";
    },
    setSeed(k) { this.rgState.seed = k; this.updateRegion(); },
    setRg(k, v) {
      this.rgState[k] = k === "mode" ? v : Number(v);
      if (k === "mode") document.querySelectorAll(".l456-rmode").forEach((b) => b.classList.toggle("active", b.dataset.m === v));
      this.updateRegion();
    },
    randomRegion() { this.rg = this.rg.map(() => [10, 40, 50, 90][Math.floor(Math.random() * 4)] + Math.floor(Math.random() * 6)); this.updateRegion(); }
  };

  // ---------------- Panel templates ----------------
  const slider = (id, label, min, max, step, val, on) => `
    <div class="control-group"><label>${label}: <strong id="${id}" class="accent-text">${val}</strong></label>
    <input type="range" min="${min}" max="${max}" step="${step}" value="${val}" oninput="${on}"></div>`;

  L.panels.steps = function () {
    return header("Chapter 1 · صـ 15–18", "رتّب الخطوات الأساسية لمعالجة الصور (Fig. 1.7)", "حرّك كل خطوة بالأسهم لحد ما الترتيب يبقى زي المذكرة، وبعدين دوس «صحّح».") + `
      <div id="l456-order-steps" class="l456-order"></div>
      <div class="btn-row l456-btns"><button class="btn-primary" onclick="DIPLabs456.check('steps')"><i class="fa-solid fa-check"></i> صحّح</button>
      <button class="btn-chip" onclick="DIPLabs456.shuffle('steps')"><i class="fa-solid fa-shuffle"></i> لخبطهم تاني</button></div>
      <div id="l456-order-res-steps"></div>`;
  };
  L.panels.spectrum = function () {
    return header("Chapter 1 · صـ 8–9", "رتّب الطيف الكهرومغناطيسي من أعلى طاقة لأقل طاقة", "كل Photon بيشيل طاقة. رتّب الأنواع من الأعلى للأقل.") + `
      <div id="l456-order-spectrum" class="l456-order"></div>
      <div class="btn-row l456-btns"><button class="btn-primary" onclick="DIPLabs456.check('spectrum')"><i class="fa-solid fa-check"></i> صحّح</button>
      <button class="btn-chip" onclick="DIPLabs456.shuffle('spectrum')"><i class="fa-solid fa-shuffle"></i> لخبطهم تاني</button></div>
      <div id="l456-order-res-spectrum"></div>`;
  };
  L.panels.freq = function () {
    const st = this.freq;
    return header("Chapter 4 · صـ 109–128", "معمل فلاتر التردد: الـ 8 خطوات على صورة حقيقية", "اختار الفلتر وحرّك D₀ و n، وشوف كل خطوة من خطوات المذكرة (صـ 112): Padding ⇐ Centering ⇐ DFT ⇐ H ⇐ G = HF ⇐ IDFT ⇐ Crop.") + `
      ${imgPicker("freq", [["rect", "▮ مستطيل"], ["text", "🔤 حروف"], ["stripes", "▥ خطوط"], ["shapes", "◼ أشكال"]], this.img.freq)}
      <div class="btn-group-wrap l456-chips">
        ${["ILPF", "GLPF", "BLPF", "IHPF", "GHPF", "BHPF"].map((t) => `<button class="btn-chip l456-ftype ${t === st.type ? "active" : ""}" data-t="${t}" onclick="DIPLabs456.setFreq('type','${t}')">${t}</button>`).join("")}
      </div>
      <div class="l456-controls">
        ${slider("l456-f-d0v", "نصف القطر D₀", 2, 80, 1, st.d0, "DIPLabs456.setFreq('d0',this.value)")}
        <div id="l456-f-nwrap">${slider("l456-f-nv", "الـ Order n", 1, 20, 1, st.n, "DIPLabs456.setFreq('n',this.value)")}</div>
        <label class="l456-check"><input type="checkbox" ${st.pad ? "checked" : ""} onchange="DIPLabs456.setFreq('pad',this.checked)"> استخدم Padding (P = 2M, Q = 2N)</label>
      </div>
      <div class="l456-figs">
        ${fig("l456-f-orig", "1) f(x,y) الأصلية M×N")}
        ${fig("l456-f-pad", "2) f_p بعد الـ Padding P×Q")}
        ${fig("l456-f-spec", "3–4) |F(u,v)| بعد (−1)^{x+y} والـ DFT")}
        ${fig("l456-f-h", "5) H(u,v) في النص عند (P/2, Q/2)")}
        ${fig("l456-f-gp", "6–7) g_p = real(IDFT(HF))·(−1)^{x+y}")}
        ${fig("l456-f-out", "8) g(x,y): الربع اللي فوق شمال")}
      </div>
      <canvas id="l456-f-prof" class="l456-prof" width="320" height="150"></canvas>
      <div id="l456-f-info" class="calc-result-list"></div>`;
  };
  L.panels.dft = function () {
    return header("Chapter 4 · صـ 95–102", "حاسبة الـ DFT خطوة بخطوة", "اكتب قيم f(x) وشوف F(u) بالجزء الحقيقي والتخيلي، والـ Magnitude والزاوية والـ Power spectrum، والتأكيد بالـ IDFT.") + `
      <div class="btn-group-wrap l456-chips">
        ${[2, 3, 4, 6, 8].map((n) => `<button class="btn-chip l456-dftlen ${n === this.dftVals.length ? "active" : ""}" data-n="${n}" onclick="DIPLabs456.setDFTLen(${n})">M = ${n}</button>`).join("")}
      </div>
      <div id="l456-dft-in" dir="ltr">${gridInputs("dft", "dftVals", this.dftVals, this.dftVals.length)}</div>
      <div id="l456-dft-out" class="calc-result-list"></div>`;
  };
  L.panels.noise = function () {
    const st = this.nz;
    return header("Chapter 5 · صـ 143–158", "معمل الضوضاء وفلاتر الـ Restoration", "ضيف نوع ضوضاء، واختار الفلتر، وقارن الـ MSE. وتحت فيه حلال لكل الفلاتر على شبكة 3×3 زي مسائل الامتحان.") + `
      ${imgPicker("noise", [["circuit", "🔌 Circuit"], ["shapes", "◼ أشكال"], ["text", "🔤 حروف"]], this.img.noise)}
      <div class="l456-controls">
        <div class="control-group"><label>نوع الضوضاء:</label>
          <select class="form-select" onchange="DIPLabs456.setNz('noise',this.value)">
            ${[["gauss", "Gaussian (صـ 144)"], ["uniform", "Uniform (صـ 146)"], ["salt", "Salt (صـ 146)"], ["pepper", "Pepper (صـ 146)"], ["sp", "Salt & Pepper (Impulse)"]].map(([k, t]) => `<option value="${k}" ${k === st.noise ? "selected" : ""}>${t}</option>`).join("")}
          </select></div>
        <div id="l456-n-swrap">${slider("l456-n-sigmav", "الانحراف σ", 2, 60, 1, st.sigma, "DIPLabs456.setNz('sigma',this.value)")}</div>
        <div id="l456-n-pwrap">${slider("l456-n-pv", "الاحتمال P", 0.02, 0.5, 0.01, st.p, "DIPLabs456.setNz('p',this.value)")}</div>
        <div class="control-group"><label>الفلتر (3×3):</label>
          <select class="form-select" onchange="DIPLabs456.setNz('filter',this.value)">
            ${[["arith", "Arithmetic mean (صـ 151)"], ["geo", "Geometric mean (صـ 151)"], ["harm", "Harmonic mean (صـ 152)"], ["contra", "Contraharmonic (صـ 152)"], ["median", "Median (صـ 154)"], ["max", "Max (صـ 155)"], ["min", "Min (صـ 156)"], ["mid", "Midpoint (صـ 157)"], ["alpha", "Alpha-trimmed (صـ 157)"], ["adaptive", "Adaptive median, Smax = 7 (صـ 162)"]].map(([k, t]) => `<option value="${k}" ${k === st.filter ? "selected" : ""}>${t}</option>`).join("")}
          </select></div>
        <div id="l456-n-qwrap">${slider("l456-n-Qv", "Q", -3, 3, 0.5, st.Q, "DIPLabs456.setNz('Q',this.value)")}</div>
        <div id="l456-n-dwrap">${slider("l456-n-dv", "d", 0, 8, 2, st.d, "DIPLabs456.setNz('d',this.value)")}</div>
      </div>
      <div class="l456-figs">
        ${fig("l456-n-orig", "الأصلية f")}${fig("l456-n-noisy", "g = f + η")}${fig("l456-n-out", "بعد الفلتر f̂")}
        <figure class="l456-fig l456-fig-wide"><canvas id="l456-n-hist" width="256" height="90"></canvas><figcaption>هيستوجرام g (شكل الضوضاء بيبان فيه)</figcaption></figure>
      </div>
      <div id="l456-n-info" class="calc-result-list"></div>
      <h4 class="l456-h4">حلال مسائل 3×3 (نفس Q و d اللي فوق)</h4>
      <div dir="ltr">${gridInputs("noise", "patch", this.patch, 3, "l456-grid-sm")}</div>
      <div id="l456-p-out" class="calc-result-list"></div>`;
  };
  L.panels.adaptive = function () {
    return header("Chapter 5 · صـ 162–164", "حلال الـ Adaptive Median خطوة بخطوة (Level A / Level B)", "عدّل الشبكة 5×5، والحل بيتحسب للبكسل اللي في النص بشبابيك 3×3 ثم 5×5 (S_max = 5).") + `
      <div class="btn-group-wrap l456-chips">
        <button class="btn-chip" onclick="DIPLabs456.setAdPreset('grow')">الشباك بيكبر</button>
        <button class="btn-chip" onclick="DIPLabs456.setAdPreset('keep')">البكسل بيفضل زي ما هو</button>
        <button class="btn-chip" onclick="DIPLabs456.setAdPreset('impulse')">المركز Impulse</button>
        <button class="btn-chip" onclick="DIPLabs456.setAdPreset('fail')">Level A بتفشل للآخر</button>
      </div>
      <div id="l456-ad-in" dir="ltr">${gridInputs("adaptive", "ad5", this.ad5, 5, "l456-grid-5")}</div>
      <div id="l456-ad-out" class="calc-result-list"></div>`;
  };
  L.panels.wiener = function () {
    const st = this.wn;
    return header("Chapter 5 · صـ 170–177", "Inverse filtering مقابل Wiener", "الصورة بتتغبش بـ H (Turbulence زي Example 5.7) وبيتضاف عليها ضوضاء. جرّب الـ Inverse الكامل، والـ Inverse بنصف قطر، والـ Wiener بـ K.") + `
      ${imgPicker("wiener", [["text", "🔤 حروف"], ["shapes", "◼ أشكال"], ["circuit", "🔌 Circuit"]], this.img.wiener)}
      <div class="btn-group-wrap l456-chips">
        ${[["inverse", "Inverse كامل"], ["cutoff", "Inverse بنصف قطر"], ["wiener", "Wiener (K)"]].map(([m, t]) => `<button class="btn-chip l456-wm ${m === st.method ? "active" : ""}" data-m="${m}" onclick="DIPLabs456.setWn('method','${m}')">${t}</button>`).join("")}
      </div>
      <div class="l456-controls">
        ${slider("l456-w-kv", "شدة الـ Turbulence k", 0.005, 0.05, 0.005, st.k, "DIPLabs456.setWn('k',this.value)")}
        ${slider("l456-w-sigmav", "الضوضاء σ", 0, 20, 0.5, st.sigma, "DIPLabs456.setWn('sigma',this.value)")}
        <div id="l456-w-Kwrap">${slider("l456-w-Kv", "K", 0, 0.2, 0.001, st.K, "DIPLabs456.setWn('K',this.value)")}</div>
        <div id="l456-w-rwrap">${slider("l456-w-radiusv", "نصف القطر", 5, 64, 1, st.radius, "DIPLabs456.setWn('radius',this.value)")}</div>
      </div>
      <div class="l456-figs">
        ${fig("l456-w-orig", "الأصلية f")}${fig("l456-w-h", "H(u,v) = e^{−k[(u−M/2)²+(v−N/2)²]^{5/6}}")}${fig("l456-w-deg", "المتدهورة g")}${fig("l456-w-out", "بعد الترميم f̂")}
      </div>
      <div id="l456-w-info" class="calc-result-list"></div>`;
  };
  L.panels.edges = function () {
    const st = this.ed;
    return header("Chapter 6 · صـ 189–195", "كشف الحواف: Roberts و Prewitt و Sobel و Canny", "جرّب الـ Masks على صورة، أو شغّل Canny وشوف خطواته الخمسة (صـ 192). وتحت حلال على شبكة 3×3 زي الامتحان.") + `
      ${imgPicker("edges", [["shapes", "◼ أشكال"], ["text", "🔤 حروف"], ["circuit", "🔌 Circuit"]], this.img.edges)}
      <div class="btn-group-wrap l456-chips">
        <button class="btn-chip l456-emode ${!st.canny ? "active" : ""}" data-c="0" onclick="DIPLabs456.setEd('canny',0)">Masks</button>
        <button class="btn-chip l456-emode ${st.canny ? "active" : ""}" data-c="1" onclick="DIPLabs456.setEd('canny',1)">Canny (5 خطوات)</button>
      </div>
      <div id="l456-e-simple">
        <div class="btn-group-wrap l456-chips">${["roberts", "prewitt", "sobel"].map((o) => `<button class="btn-chip l456-eop ${o === st.op ? "active" : ""}" data-op="${o}" onclick="DIPLabs456.setEd('op','${o}')">${o[0].toUpperCase() + o.slice(1)}</button>`).join("")}</div>
        ${slider("l456-e-Tv", "الـ Threshold", 2, 100, 1, st.T, "DIPLabs456.setEd('T',this.value)")}
        <div class="l456-figs">${fig("l456-e-orig", "الأصلية")}${fig("l456-e-mag", "|G_x| + |G_y|")}${fig("l456-e-bin", "بعد الـ Threshold")}</div>
      </div>
      <div id="l456-e-canny">
        <div class="l456-controls">
          ${slider("l456-e-sigmav", "σ بتاع الـ Gaussian", 0.5, 3, 0.25, st.sigma, "DIPLabs456.setEd('sigma',this.value)")}
          ${slider("l456-e-lov", "Low threshold", 5, 150, 1, st.lo, "DIPLabs456.setEd('lo',this.value)")}
          ${slider("l456-e-hiv", "High threshold", 10, 300, 1, st.hi, "DIPLabs456.setEd('hi',this.value)")}
        </div>
        <div class="l456-figs">${fig("l456-e-c1", "1) Gaussian smoothing")}${fig("l456-e-c2", "2) Gradient magnitude")}${fig("l456-e-c3", "3) Non-maximum suppression")}${fig("l456-e-c4", "4) Double threshold ثم 5) Hysteresis")}</div>
        <div class="calc-item">ليه كل مرحلة؟ الـ Gaussian عشان الـ Gradient بيكبّر الضوضاء. الـ NMS عشان الحافة تبقى بكسل واحد (Single response). والـ Hysteresis: الحواف القوية أكيدة، والضعيفة بتتساب بس لو متوصلة بقوية (صـ 193–195).</div>
      </div>
      <h4 class="l456-h4">حلال 3×3 (z1 … z9)</h4>
      <div dir="ltr">${gridInputs("edges", "ep", this.ep, 3, "l456-grid-sm")}</div>
      <div id="l456-ep-out" class="calc-result-list"></div>`;
  };
  L.panels.thresh = function () {
    return header("Chapter 6 · صـ 196–197", "الـ Basic Global Thresholding التكراري", "عدّل الأرقام واتفرج على الخوارزمية بتحسب m₁ و m₂ و T الجديدة لحد ما ΔT يبقى أصغر من T₀.") + `
      <div class="l456-controls">
        <div class="control-group"><label>بداية T:</label><select class="form-select" onchange="DIPLabs456.setTh('start',this.value)">
          <option value="mean" ${this.th.start === "mean" ? "selected" : ""}>متوسط الصورة (زي المذكرة)</option>
          <option value="mid" ${this.th.start === "mid" ? "selected" : ""}>(min + max) / 2</option></select></div>
        ${slider("l456-t-T0v", "T₀", 0.1, 10, 0.1, this.th.T0, "DIPLabs456.setTh('T0',this.value);document.getElementById('l456-t-T0v').textContent=this.value")}
      </div>
      <div dir="ltr">${gridInputs("thresh", "tg", this.tg, 6, "l456-grid-6")}</div>
      <div id="l456-t-out" class="calc-result-list"></div>
      <h4 class="l456-h4">نفس الخوارزمية على صورة (هيستوجرام Bimodal، Fig. 6.14)</h4>
      ${imgPicker("thresh", [["objects", "⚪ أجسام"], ["shapes", "◼ أشكال"], ["text", "🔤 حروف"]], this.img.thresh)}
      <div class="l456-figs">${fig("l456-t-img", "الصورة")}${fig("l456-t-bin", "g(x,y) بعد الـ Threshold")}
        <figure class="l456-fig l456-fig-wide"><canvas id="l456-t-hist" width="256" height="90"></canvas><figcaption id="l456-t-imgT">T</figcaption></figure></div>`;
  };
  L.panels.region = function () {
    const st = this.rgState;
    return header("Chapter 6 · صـ 198–200", "Region Growing و Split & Merge على شبكة أرقام", "في الـ Region growing دوس على أي خانة عشان تبقى البذرة (Seed). وفي الـ Split & Merge شوف الـ Quadtree والـ Regions بعد الدمج.") + `
      <div class="btn-group-wrap l456-chips">
        <button class="btn-chip l456-rmode ${st.mode === "grow" ? "active" : ""}" data-m="grow" onclick="DIPLabs456.setRg('mode','grow')">Region Growing</button>
        <button class="btn-chip l456-rmode ${st.mode === "split" ? "active" : ""}" data-m="split" onclick="DIPLabs456.setRg('mode','split')">Split & Merge</button>
        <button class="btn-chip" onclick="DIPLabs456.randomRegion()"><i class="fa-solid fa-dice"></i> أرقام جديدة</button>
      </div>
      <div id="l456-r-gwrap">${slider("l456-r-tv", "معيار التشابه t", 0, 40, 1, st.t, "DIPLabs456.setRg('t',this.value)")}</div>
      <div id="l456-r-swrap">${slider("l456-r-splitTv", "Q(R): max − min ≤", 0, 60, 1, st.splitT, "DIPLabs456.setRg('splitT',this.value)")}</div>
      <div id="l456-r-grid" class="l456-grid l456-grid-8" dir="ltr" style="grid-template-columns:repeat(8,minmax(0,1fr))"></div>
      <div id="l456-r-out" class="calc-result-list"></div>`;
  };

  window.DIPLabs456 = L;

  // ---------------- Hook into the existing labs ----------------
  const CH23 = { 2: ["storage", "adjacency"], 3: ["studio", "histeq", "filters"] };
  const origRender = window.DIPLabs.renderAllLabs.bind(window.DIPLabs);
  window.DIPLabs.renderAllLabs = function () {
    const container = document.getElementById("interactive-labs-root");
    if (!container) return;
    const ch = Number((window.DIPApp && window.DIPApp.selectedChapterId) || 1);
    if (L.labsFor(ch)) { L.render(container, ch); return; }
    const allowed = CH23[ch];
    if (allowed && !allowed.includes(this.activeLabTab)) this.activeLabTab = allowed[0];
    origRender();
    if (allowed) {
      container.querySelectorAll(".lab-tab-btn").forEach((b) => { if (!allowed.includes(b.dataset.lab)) b.remove(); });
      container.querySelectorAll(".lab-panel").forEach((p) => { if (!allowed.includes(p.dataset.lab)) p.remove(); });
    }
  };

  // When the chapter changes while the labs sub-tab is open, the root is re-created empty: fill it again.
  if (window.DIPApp && typeof window.DIPApp.renderStudyHub === "function") {
    const origHub = window.DIPApp.renderStudyHub;
    window.DIPApp.renderStudyHub = function () {
      const r = origHub.apply(this, arguments);
      if (this.currentStudySubTab === "labs") {
        const root = document.getElementById("interactive-labs-root");
        if (root && !root.children.length) window.DIPLabs.init();
      }
      return r;
    };
  }
})();
