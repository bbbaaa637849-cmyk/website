// Interactive Visual Digital Image Processing Labs (Chapters 2 & 3)
// Includes:
// 1. Storage, Resolution & Interactive Pixel Adjacency Grid (N4, ND, N8, 4/8/m-adjacency)
// 2. Live Image Intensity Transformation Studio (Negative, Log, Gamma, Threshold, Bit-Plane Slicing) + Histogram
// 3. Step-by-Step Histogram Equalization Table Solver (Textbook Table 3.1 + Custom Exam Problem Solver)
// 4. 3x3 Spatial Filter, Laplacian, Sobel Gradient & Order-Statistic (Median/Max/Min) Step-by-Step Calculator

window.DIPLabs = {
  adjGrid: [
    [0, 1, 1, 0, 0],
    [0, 1, 0, 0, 1],
    [0, 0, 1, 1, 1],
    [1, 0, 1, 0, 0],
    [1, 1, 0, 0, 1]
  ],
  selectedP: { r: 0, c: 1 },
  selectedQ: { r: 1, c: 2 },
  patch3x3: [10, 20, 20, 20, 15, 20, 20, 25, 100],
  histCounts: [790, 1023, 850, 656, 329, 245, 122, 81],
  uploadedLabImg: null,
  activeLabTab: "studio",

  init() {
    this.renderAllLabs();
  },

  switchLabTab(tabName) {
    this.activeLabTab = tabName;
    const root = document.getElementById("interactive-labs-root");
    if (!root) return;
    root.querySelectorAll(".lab-tab-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lab === tabName);
    });
    root.querySelectorAll(".lab-panel").forEach(panel => {
      panel.classList.toggle("active", panel.dataset.lab === tabName);
    });
    if (tabName === "studio") {
      this.updateImageStudio();
    }
    const activePanel = root.querySelector(`.lab-panel[data-lab="${tabName}"]`);
    if (window.DIPApp) window.DIPApp.typesetMath(activePanel || root);
  },

  renderAllLabs() {
    const container = document.getElementById("interactive-labs-root");
    if (!container) return;

    const act = this.activeLabTab || "studio";
    container.innerHTML = `
      <div class="lab-tabs-bar glass-card">
        <button class="lab-tab-btn ${act === 'studio' ? 'active' : ''}" data-lab="studio" onclick="DIPLabs.switchLabTab('studio')">
          <i class="fa-solid fa-wand-magic-sparkles"></i> استوديو تحويلات الشدة والصور
        </button>
        <button class="lab-tab-btn ${act === 'histeq' ? 'active' : ''}" data-lab="histeq" onclick="DIPLabs.switchLabTab('histeq')">
          <i class="fa-solid fa-chart-simple"></i> حلال Histogram Equalization
        </button>
        <button class="lab-tab-btn ${act === 'filters' ? 'active' : ''}" data-lab="filters" onclick="DIPLabs.switchLabTab('filters')">
          <i class="fa-solid fa-table-cells"></i> حاسبة الفلاتر 3×3
        </button>
        <button class="lab-tab-btn ${act === 'storage' ? 'active' : ''}" data-lab="storage" onclick="DIPLabs.switchLabTab('storage')">
          <i class="fa-solid fa-microchip"></i> حاسبة التخزين والمركز
        </button>
        <button class="lab-tab-btn ${act === 'adjacency' ? 'active' : ''}" data-lab="adjacency" onclick="DIPLabs.switchLabTab('adjacency')">
          <i class="fa-solid fa-diagram-project"></i> مستكشف الجيران والتجاور
        </button>
      </div>

      <div class="labs-single-stage">
        <!-- LAB 1: CHAPTER 3 LIVE IMAGE TRANSFORMATION & BIT-PLANE STUDIO -->
        <div class="lab-card glass-card lab-panel ${act === 'studio' ? 'active' : ''}" data-lab="studio">
          <div class="lab-header">
            <div>
              <span class="badge badge-amber"><i class="fa-solid fa-wand-magic-sparkles"></i> Chapter 3 Visual Studio</span>
              <h3>استوديو تحويلات الشدة والـ Bit-Planes الحي (Live Intensity Transformations & Histogram)</h3>
              <p class="text-muted">جرب بنفسك معادلات الكتاب (Negative, Log, Power-Law Gamma, Contrast Thresholding, Bit-Plane Slicing, Sobel, Laplacian) على صور قياسية أو ارفع أي صورة من جهازك!</p>
            </div>
          </div>

          <div class="studio-layout">
            <div class="studio-controls">
              <div class="control-group">
                <label>1. اختر صورة الاختبار أو ارفع صورتك (Test Image):</label>
                <div class="btn-group-wrap">
                  <button class="btn-chip active" onclick="DIPLabs.selectPresetImage('mri', this)">🦴 MRI Spine (Dark)</button>
                  <button class="btn-chip" onclick="DIPLabs.selectPresetImage('aerial', this)">✈️ Aerial (Washed-out)</button>
                  <button class="btn-chip" onclick="DIPLabs.selectPresetImage('spectrum', this)">✨ Fourier Spectrum</button>
                  <button class="btn-chip" onclick="DIPLabs.selectPresetImage('mammogram', this)">🔬 Mammogram</button>
                  <label class="btn-chip upload-chip">
                    <i class="fa-solid fa-upload"></i> ارفع صورة
                    <input type="file" accept="image/*" style="display:none" onchange="DIPLabs.handleImageUpload(event)">
                  </label>
                </div>
              </div>

              <div class="control-group">
                <label>2. اختر التحويل أو الفلتر (Transformation / Spatial Filter):</label>
                <select id="lab-transform-type" class="form-select" onchange="DIPLabs.updateImageStudio()">
                  <option value="negative">Image Negative: s = L - 1 - r (صـ 47)</option>
                  <option value="log">Log Transformation: s = c log(1 + r) (صـ 48)</option>
                  <option value="gamma" selected>Power-Law (Gamma): s = c r^γ (صـ 49)</option>
                  <option value="threshold">Thresholding / Contrast Stretching (صـ 53)</option>
                  <option value="bitplane">Bit-Plane Slicing: Planes 8..1 (صـ 56)</option>
                  <option value="histeq">Histogram Equalization: s_k = (L-1)∑p(r_j) (صـ 61)</option>
                  <option value="box">Box Lowpass Smoothing Filter 5×5 (صـ 71)</option>
                  <option value="laplacian">Laplacian Sharpening (Center -8, c = -1) (صـ 80)</option>
                  <option value="sobel">Sobel Gradient Edge Detector M(x,y) (صـ 87)</option>
                  <option value="median">Median Filter 3×3 (Removes Salt & Pepper) (صـ 90)</option>
                </select>
              </div>

              <div id="gamma-slider-wrap" class="control-group">
                <label>قيمة جاما (Gamma $\\gamma$): <strong id="gamma-val-label" class="accent-text">0.40</strong></label>
                <input type="range" id="lab-gamma-slider" min="0.1" max="5.0" step="0.05" value="0.4" oninput="DIPLabs.updateImageStudio()">
                <div class="slider-hints">
                  <span onclick="document.getElementById('lab-gamma-slider').value=0.4;DIPLabs.updateImageStudio()">γ = 0.4 (تفتيح MRI)</span>
                  <span onclick="document.getElementById('lab-gamma-slider').value=1.0;DIPLabs.updateImageStudio()">γ = 1.0 (Identity)</span>
                  <span onclick="document.getElementById('lab-gamma-slider').value=2.5;DIPLabs.updateImageStudio()">γ = 2.5 (CRT)</span>
                  <span onclick="document.getElementById('lab-gamma-slider').value=4.0;DIPLabs.updateImageStudio()">γ = 4.0 (Aerial)</span>
                </div>
              </div>

              <div id="bitplane-slider-wrap" class="control-group" style="display:none">
                <label>اختر مستوى البت (Bit Plane): <strong id="bitplane-val-label" class="accent-text">Plane 8 (MSB - Weight 128)</strong></label>
                <input type="range" id="lab-bitplane-slider" min="1" max="9" step="1" value="8" oninput="DIPLabs.updateImageStudio()">
                <small class="text-muted">المستوى 8 هو الأكثر أهمية (128..255)، والمستوى 1 هو الأقل أهمية (LSB)، و 9 يعرض إعادة البناء بأعلى 4 مستويات (8+7+6+5) التي توفر 50% من المساحة!</small>
              </div>

              <div id="threshold-slider-wrap" class="control-group" style="display:none">
                <label>عتبة الفصل (Threshold $k$): <strong id="threshold-val-label" class="accent-text">128</strong></label>
                <input type="range" id="lab-threshold-slider" min="1" max="254" step="1" value="128" oninput="DIPLabs.updateImageStudio()">
              </div>

              <div id="studio-formula-explain" class="formula-explain-box"></div>
            </div>

            <div class="studio-canvases">
              <div class="canvas-box">
                <span class="canvas-label">Input Image $f(x, y)$</span>
                <canvas id="lab-canvas-in" width="220" height="220"></canvas>
                <canvas id="lab-hist-in" width="220" height="70" class="hist-canvas"></canvas>
              </div>
              <div class="canvas-box">
                <span class="canvas-label">Processed Output $g(x, y)$</span>
                <canvas id="lab-canvas-out" width="220" height="220"></canvas>
                <canvas id="lab-hist-out" width="220" height="70" class="hist-canvas"></canvas>
              </div>
              <div class="canvas-box curve-box">
                <span class="canvas-label">Transformation / Kernel Info</span>
                <canvas id="lab-canvas-curve" width="200" height="200"></canvas>
                <div id="lab-stats-summary" class="mini-stats"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- LAB 2: HISTOGRAM EQUALIZATION STEP-BY-STEP SOLVER (TABLE 3.1) -->
        <div class="lab-card glass-card lab-panel ${act === 'histeq' ? 'active' : ''}" data-lab="histeq">
          <div class="lab-header">
            <span class="badge badge-indigo"><i class="fa-solid fa-chart-Simple"></i> Example 3.4 & Table 3.1 Solver</span>
            <h3>حلال مسائل تسوية الهيستوجرام بالخطوات (Histogram Equalization Solver)</h3>
            <p class="text-muted">محمل مسبقاً بمثال الكتاب الشهير (صـ 61-62: 3-bit image, $L=8$, $64\\times 64 = 4096$ pixels). يمكنك تعديل أعداد البكسلات $n_k$ لحل أي مسألة ميدتيرم فوراً!</p>
          </div>
          <div class="hist-solver-inputs" id="hist-solver-inputs"></div>
          <div class="btn-row" style="margin: 10px 0;">
            <button class="btn-secondary btn-sm" onclick="DIPLabs.resetHistTable31()"><i class="fa-solid fa-rotate-left"></i> استعادة أرقام مثال الكتاب (Table 3.1)</button>
          </div>
          <div class="table-responsive" id="hist-solver-output"></div>
        </div>

        <!-- LAB 3: 3x3 SPATIAL FILTER, LAPLACIAN, SOBEL & MEDIAN CALCULATOR -->
        <div class="lab-card glass-card lab-panel ${act === 'filters' ? 'active' : ''}" data-lab="filters">
          <div class="lab-header">
            <span class="badge badge-emerald"><i class="fa-solid fa-table-cells"></i> Chapter 3 Spatial Filtering Calculator</span>
            <h3>آلة حاسبة الفلاتر المكانية (Median / Max / Min / Laplacian / Sobel)</h3>
            <p class="text-muted">عدّل أرقام الجوار $3\\times 3$ (مثال صـ 91 محمل افتراضياً) وشاهد خطوات الترتيب وحسابات الفلاتر الخطية وغير الخطية بالتفصيل!</p>
          </div>
          <div class="patch-calc-layout">
            <div>
              <label class="small-label">مصفوفة الجوار $3\\times 3$ ($z_1 \\dots z_9$):</label>
              <div class="matrix-3x3-grid" id="patch-3x3-inputs"></div>
              <div class="btn-row" style="margin-top:8px;">
                <button class="btn-secondary btn-sm" onclick="DIPLabs.setPatchPreset([10,20,20,20,15,20,20,25,100])">مثال الكتاب صـ 91</button>
                <button class="btn-secondary btn-sm" onclick="DIPLabs.setPatchPreset([40,40,40,40,50,40,40,40,40])">مثال لابلاس</button>
                <button class="btn-secondary btn-sm" onclick="DIPLabs.setPatchPreset([10,10,10,10,10,10,50,50,50])">حافة أفقية (Sobel)</button>
              </div>
            </div>
            <div class="patch-results-box" id="patch-3x3-results"></div>
          </div>
        </div>

        <!-- LAB 4: CHAPTER 2 STORAGE, RESOLUTION & PIXEL ADJACENCY EXPLORER -->
        <div class="lab-card glass-card lab-panel ${act === 'storage' ? 'active' : ''}" data-lab="storage">
          <div class="lab-header">
            <span class="badge badge-emerald"><i class="fa-solid fa-microchip"></i> Chapter 2 Storage & Resolution</span>
            <h3>حاسبة مساحة تخزين الصور وإحداثيات المركز (Storage & Center Calculator)</h3>
            <p class="text-muted">احسب $L = 2^k$، عدد البتات $b = M \\times N \\times k$، الحجم بالبايت والكيلوبايت والميجابايت، وإحداثيات المركز $(\\lfloor M/2 \\rfloor, \\lfloor N/2 \\rfloor)$.</p>
          </div>
          <div class="storage-calc-grid">
            <div>
              <label>عدد الصفوف ($M$):</label>
              <input type="number" id="calc-M" class="form-input" value="1023" min="1" oninput="DIPLabs.updateStorageCalc()">
            </div>
            <div>
              <label>عدد الأعمدة ($N$):</label>
              <input type="number" id="calc-N" class="form-input" value="1024" min="1" oninput="DIPLabs.updateStorageCalc()">
            </div>
            <div>
              <label>عدد البتات لكل بكسل ($k$):</label>
              <select id="calc-k" class="form-select" onchange="DIPLabs.updateStorageCalc()">
                <option value="1">k = 1 bit (Binary: L = 2)</option>
                <option value="3">k = 3 bits (L = 8 levels)</option>
                <option value="4">k = 4 bits (L = 16 - False Contouring!)</option>
                <option value="6">k = 6 bits (L = 64 levels)</option>
                <option value="8" selected>k = 8 bits (Greyscale: L = 256)</option>
                <option value="10">k = 10 bits (L = 1024)</option>
                <option value="12">k = 12 bits (L = 4096)</option>
                <option value="16">k = 16 bits (L = 65,536)</option>
                <option value="24">k = 24 bits (True Color RGB: 3 Bytes)</option>
              </select>
            </div>
          </div>
          <div class="btn-row" style="margin:8px 0;">
            <button class="btn-chip" onclick="DIPLabs.setStoragePreset(1023,1024,8)">مثال المركز (1023×1024)</button>
            <button class="btn-chip" onclick="DIPLabs.setStoragePreset(1024,1024,8)">مثال 1MB (1024×1024)</button>
            <button class="btn-chip" onclick="DIPLabs.setStoragePreset(512,512,1)">512×512 Binary</button>
            <button class="btn-chip" onclick="DIPLabs.setStoragePreset(512,512,8)">512×512 Greyscale</button>
            <button class="btn-chip" onclick="DIPLabs.setStoragePreset(512,512,24)">512×512 RGB</button>
          </div>
          <div id="storage-calc-output" class="storage-output-box"></div>
        </div>

        <!-- LAB 5: INTERACTIVE PIXEL NEIGHBORHOOD & 4/8/m-ADJACENCY GRID -->
        <div class="lab-card glass-card lab-panel ${act === 'adjacency' ? 'active' : ''}" data-lab="adjacency">
          <div class="lab-header">
            <span class="badge badge-indigo"><i class="fa-solid fa-diagram-project"></i> Section 2.4 Pixel Relationships</span>
            <h3>مستكشف الجيران والتجاور التفاعلي ($N_4, N_D, N_8$ & 4 / 8 / m-Adjacency)</h3>
            <p class="text-muted">اضغط بزر الفأرة الأيسر لاختيار البكسل $p$ (أزرق)، وبزر الفأرة الأيمن (أو الوضع الثاني) لاختيار $q$ (برتقالي)، أو اضغط لتبديل قيمة البكسل بين 0 و 1 ($V = \\{1\\}$) لاختبار شروط الـ m-adjacency عملياً!</p>
          </div>
          <div class="adj-mode-bar">
            <button class="btn-chip active" id="adj-click-p" onclick="DIPLabs.setAdjClickMode('p')">تحديد البكسل p (الأول)</button>
            <button class="btn-chip" id="adj-click-q" onclick="DIPLabs.setAdjClickMode('q')">تحديد البكسل q (الثاني)</button>
            <button class="btn-chip" id="adj-click-toggle" onclick="DIPLabs.setAdjClickMode('toggle')">تغيير القيمة (0 ↔ 1)</button>
          </div>
          <div class="adj-explorer-layout">
            <div id="adj-grid-container" class="adj-grid-5x5"></div>
            <div id="adj-analysis-output" class="adj-analysis-box"></div>
          </div>
        </div>
      </div>
    `;

    this.currentPreset = "mri";
    this.adjClickMode = "p";
    this.renderHistInputs();
    this.solveHistEqualization();
    this.renderPatchInputs();
    this.solvePatch3x3();
    this.updateStorageCalc();
    this.renderAdjGrid();
    this.updateImageStudio();
    if (window.DIPApp) window.DIPApp.typesetMath(container);
  },

  // --- STUDIO PRESETS & IMAGE PROCESSING ---
  selectPresetImage(preset, btn) {
    this.currentPreset = preset;
    this.uploadedLabImg = null;
    if (btn) {
      btn.parentElement.querySelectorAll(".btn-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
    const sel = document.getElementById("lab-transform-type");
    const gSlider = document.getElementById("lab-gamma-slider");
    if (preset === "mri" && sel && gSlider) {
      sel.value = "gamma";
      gSlider.value = 0.4;
    } else if (preset === "aerial" && sel && gSlider) {
      sel.value = "gamma";
      gSlider.value = 4.0;
    } else if (preset === "spectrum" && sel) {
      sel.value = "log";
    } else if (preset === "mammogram" && sel) {
      sel.value = "negative";
    }
    this.updateImageStudio();
  },

  handleImageUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        this.uploadedLabImg = img;
        this.updateImageStudio();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  },

  drawSyntheticPreset(ctx, w, h, preset) {
    const imgData = ctx.createImageData(w, h);
    const data = imgData.data;
    const cx = w / 2, cy = h / 2;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let val = 0;
        const dx = (x - cx) / (w / 2);
        const dy = (y - cy) / (h / 2);
        const r2 = dx * dx + dy * dy;

        if (preset === "mri") {
          // Dark MRI spine simulation (mostly dark values 5..70 with subtle spine structures)
          const vert = Math.abs(Math.sin(y * 0.12)) * Math.exp(-dx * dx * 8);
          const cord = Math.exp(-Math.pow(dx - 0.1, 2) * 35) * 0.6;
          const fracture = (Math.abs(y - h * 0.45) < 6 && Math.abs(dx) < 0.25) ? 0.35 : 0;
          val = Math.min(255, Math.floor((vert * 55 + cord * 45 + fracture * 80 + Math.exp(-r2 * 2) * 20)));
        } else if (preset === "aerial") {
          // Washed-out bright aerial image with runway (values concentrated in 150..245)
          const base = 175 + 45 * Math.sin(x * 0.04) * Math.cos(y * 0.04);
          const runway1 = Math.abs((x - y) * 0.7) < 6 && x > 40 && x < 180 ? 235 : 0;
          const runway2 = Math.abs((x + y - w) * 0.7) < 5 && x > 50 && x < 170 ? 230 : 0;
          val = Math.min(255, Math.max(130, Math.floor(runway1 || runway2 || base)));
        } else if (preset === "spectrum") {
          // Fourier spectrum: bright center spike and very faint high-frequency stars/streaks
          const dist = Math.sqrt(dx * dx + dy * dy);
          const spike = Math.exp(-dist * 18) * 255;
          const cross = (Math.abs(dx) < 0.02 || Math.abs(dy) < 0.02) ? Math.exp(-dist * 3.5) * 65 : 0;
          const rings = Math.abs(Math.cos(dist * 25)) * Math.exp(-dist * 4) * 25;
          val = Math.min(255, Math.floor(spike + cross + rings));
        } else {
          // Mammogram: dark background with bright tissue & micro-lesion
          const tissue = dx < 0.3 ? Math.exp(-(dx + 0.5) * (dx + 0.5) * 2.5 - dy * dy * 1.8) * 180 : 8;
          const lesion = ((x - w * 0.35) ** 2 + (y - h * 0.42) ** 2 < 65) ? 235 : 0;
          val = Math.min(255, Math.floor(Math.max(tissue, lesion)));
        }

        const idx = (y * w + x) * 4;
        data[idx] = data[idx + 1] = data[idx + 2] = val;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  },

  updateImageStudio() {
    const cIn = document.getElementById("lab-canvas-in");
    const cOut = document.getElementById("lab-canvas-out");
    const cCurve = document.getElementById("lab-canvas-curve");
    const typeEl = document.getElementById("lab-transform-type");
    if (!cIn || !cOut || !typeEl) return;

    const mode = typeEl.value;
    document.getElementById("gamma-slider-wrap").style.display = mode === "gamma" ? "block" : "none";
    document.getElementById("bitplane-slider-wrap").style.display = mode === "bitplane" ? "block" : "none";
    document.getElementById("threshold-slider-wrap").style.display = mode === "threshold" ? "block" : "none";

    const ctxIn = cIn.getContext("2d");
    const ctxOut = cOut.getContext("2d");
    const w = cIn.width, h = cIn.height;

    if (this.uploadedLabImg) {
      ctxIn.drawImage(this.uploadedLabImg, 0, 0, w, h);
      // Convert to grayscale for clear DIP demonstration
      const raw = ctxIn.getImageData(0, 0, w, h);
      for (let i = 0; i < raw.data.length; i += 4) {
        const g = Math.round(0.299 * raw.data[i] + 0.587 * raw.data[i + 1] + 0.114 * raw.data[i + 2]);
        raw.data[i] = raw.data[i + 1] = raw.data[i + 2] = g;
      }
      ctxIn.putImageData(raw, 0, 0);
    } else {
      this.drawSyntheticPreset(ctxIn, w, h, this.currentPreset || "mri");
    }

    const srcData = ctxIn.getImageData(0, 0, w, h);
    const dstData = ctxOut.createImageData(w, h);
    const s = srcData.data;
    const d = dstData.data;

    const gamma = parseFloat(document.getElementById("lab-gamma-slider")?.value || 0.4);
    const bitplane = parseInt(document.getElementById("lab-bitplane-slider")?.value || 8, 10);
    const thresh = parseInt(document.getElementById("lab-threshold-slider")?.value || 128, 10);

    if (document.getElementById("gamma-val-label")) {
      document.getElementById("gamma-val-label").textContent = gamma.toFixed(2);
    }
    if (document.getElementById("bitplane-val-label")) {
      document.getElementById("bitplane-val-label").textContent =
        bitplane === 9
          ? "إعادة البناء بأعلى 4 مستويات (Planes 8+7+6+5)"
          : `Plane ${bitplane} (Weight 2^${bitplane - 1} = ${1 << (bitplane - 1)})`;
    }
    if (document.getElementById("threshold-val-label")) {
      document.getElementById("threshold-val-label").textContent = thresh;
    }

    // Build LUT for point processing or apply neighborhood filter
    const lut = new Uint8ClampedArray(256);
    if (mode === "negative") {
      for (let r = 0; r < 256; r++) lut[r] = 255 - r;
    } else if (mode === "log") {
      const c = 255 / Math.log(1 + 255);
      for (let r = 0; r < 256; r++) lut[r] = Math.round(c * Math.log(1 + r));
    } else if (mode === "gamma") {
      for (let r = 0; r < 256; r++) lut[r] = Math.round(255 * Math.pow(r / 255, gamma));
    } else if (mode === "threshold") {
      for (let r = 0; r < 256; r++) lut[r] = r >= thresh ? 255 : 0;
    } else if (mode === "bitplane") {
      for (let r = 0; r < 256; r++) {
        if (bitplane === 9) {
          lut[r] = r & 0b11110000; // Top 4 planes (8, 7, 6, 5)
        } else {
          const mask = 1 << (bitplane - 1);
          lut[r] = (r & mask) ? 255 : 0;
        }
      }
    } else if (mode === "histeq") {
      const counts = new Array(256).fill(0);
      const total = w * h;
      for (let i = 0; i < s.length; i += 4) counts[s[i]]++;
      let cdf = 0;
      for (let r = 0; r < 256; r++) {
        cdf += counts[r] / total;
        lut[r] = Math.round(255 * cdf);
      }
    }

    // Apply transformation
    if (["negative", "log", "gamma", "threshold", "bitplane", "histeq"].includes(mode)) {
      for (let i = 0; i < s.length; i += 4) {
        const v = lut[s[i]];
        d[i] = d[i + 1] = d[i + 2] = v;
        d[i + 3] = 255;
      }
    } else {
      // Spatial Neighborhood Filters (Box 5x5, Laplacian, Sobel, Median 3x3)
      const gray = new Uint8Array(w * h);
      for (let i = 0; i < w * h; i++) gray[i] = s[i * 4];
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          let outVal = gray[y * w + x];
          if (mode === "box") {
            let sum = 0;
            for (let dy = -2; dy <= 2; dy++) {
              for (let dx = -2; dx <= 2; dx++) {
                const yy = y + dy, xx = x + dx;
                if (yy >= 0 && yy < h && xx >= 0 && xx < w) sum += gray[yy * w + xx];
              }
            }
            outVal = Math.round(sum / 25); // Zero-padding shows textbook dark border!
          } else if (mode === "laplacian") {
            if (y > 0 && y < h - 1 && x > 0 && x < w - 1) {
              const center = gray[y * w + x];
              const lap =
                gray[(y - 1) * w + (x - 1)] + gray[(y - 1) * w + x] + gray[(y - 1) * w + (x + 1)] +
                gray[y * w + (x - 1)] - 8 * center + gray[y * w + (x + 1)] +
                gray[(y + 1) * w + (x - 1)] + gray[(y + 1) * w + x] + gray[(y + 1) * w + (x + 1)];
              outVal = Math.min(255, Math.max(0, center - lap));
            }
          } else if (mode === "sobel") {
            if (y > 0 && y < h - 1 && x > 0 && x < w - 1) {
              const z1 = gray[(y - 1) * w + (x - 1)], z2 = gray[(y - 1) * w + x], z3 = gray[(y - 1) * w + (x + 1)];
              const z4 = gray[y * w + (x - 1)], z6 = gray[y * w + (x + 1)];
              const z7 = gray[(y + 1) * w + (x - 1)], z8 = gray[(y + 1) * w + x], z9 = gray[(y + 1) * w + (x + 1)];
              const gx = (z7 + 2 * z8 + z9) - (z1 + 2 * z2 + z3);
              const gy = (z3 + 2 * z6 + z9) - (z1 + 2 * z4 + z7);
              outVal = Math.min(255, Math.round(Math.sqrt(gx * gx + gy * gy)));
            } else {
              outVal = 0;
            }
          } else if (mode === "median") {
            const vals = [];
            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                const yy = Math.min(h - 1, Math.max(0, y + dy));
                const xx = Math.min(w - 1, Math.max(0, x + dx));
                vals.push(gray[yy * w + xx]);
              }
            }
            vals.sort((a, b) => a - b);
            outVal = vals[4];
          }
          const idx = (y * w + x) * 4;
          d[idx] = d[idx + 1] = d[idx + 2] = outVal;
          d[idx + 3] = 255;
        }
      }
    }

    ctxOut.putImageData(dstData, 0, 0);
    this.drawHistogram("lab-hist-in", s);
    this.drawHistogram("lab-hist-out", d);
    this.drawCurveOrKernel(cCurve, mode, lut, gamma);
    this.updateStudioExplanation(mode, gamma, bitplane, thresh);
  },

  drawHistogram(canvasId, rgbaData) {
    const c = document.getElementById(canvasId);
    if (!c) return;
    const ctx = c.getContext("2d");
    const w = c.width, h = c.height;
    ctx.clearRect(0, 0, w, h);

    const bins = new Array(256).fill(0);
    for (let i = 0; i < rgbaData.length; i += 4) bins[rgbaData[i]]++;
    const maxBin = Math.max(...bins.slice(1, 255), 1);

    ctx.fillStyle = "rgba(99, 102, 241, 0.75)";
    for (let i = 0; i < 256; i++) {
      const x = (i / 255) * w;
      const barH = Math.min(h - 4, (bins[i] / maxBin) * (h - 6));
      ctx.fillRect(x, h - barH, Math.max(1, w / 256), barH);
    }
  },

  drawCurveOrKernel(c, mode, lut, gamma) {
    if (!c) return;
    const ctx = c.getContext("2d");
    const w = c.width, h = c.height;
    ctx.clearRect(0, 0, w, h);

    // Draw axes
    ctx.strokeStyle = "rgba(148, 163, 184, 0.3)";
    ctx.lineWidth = 1;
    ctx.strokeRect(20, 15, w - 35, h - 35);

    // Diagonal identity line
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(20, h - 20);
    ctx.lineTo(w - 15, 15);
    ctx.stroke();
    ctx.setLineDash([]);

    if (["negative", "log", "gamma", "threshold", "bitplane", "histeq"].includes(mode)) {
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let r = 0; r < 256; r++) {
        const px = 20 + (r / 255) * (w - 35);
        const py = (h - 20) - (lut[r] / 255) * (h - 35);
        if (r === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    } else {
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "bold 12px Inter, Cairo, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(mode.toUpperCase() + " 3×3 KERNEL", w / 2, h / 2 - 10);
      ctx.font = "11px Inter, Cairo, sans-serif";
      ctx.fillStyle = "#94a3b8";
      ctx.fillText("Neighborhood Operation", w / 2, h / 2 + 12);
    }
  },

  updateStudioExplanation(mode, gamma, bitplane, thresh) {
    const box = document.getElementById("studio-formula-explain");
    if (!box) return;
    const info = {
      negative: "<strong>Image Negative (صـ 47):</strong> <code>s = L - 1 - r = 255 - r</code>. تعكس الإضاءة لتوضيح التفاصيل البيضاء أو الرمادية المدفونة في مناطق مظلمة كبيرة (مثل الماموجرام).",
      log: "<strong>Log Transformation (صـ 48):</strong> <code>s = c log(1 + r)</code>. تمدد البكسلات المظلمة وتضغط القيم العالية جداً، وهي مثالية لضغط المدى الديناميكي لطيف فورييه (Fourier Spectrum).",
      gamma: `<strong>Power-Law Gamma (صـ 49):</strong> <code>s = c r^${gamma.toFixed(2)}</code>. ${gamma < 1 ? "بما أن γ < 1 فإنها تفتح المناطق المظلمة وتظهر تفاصيل كسر العمود الفقري في الـ MRI!" : gamma > 1 ? "بما أن γ > 1 فإنها تضغط القيم وتصلح الصور الفاتحة الباهتة (Washed-out aerial image)!" : "عند γ = 1 تكون الدالة خطية لا تغير الشدة (Identity)."}`,
      threshold: `<strong>Thresholding (صـ 47 & 53):</strong> عندما <code>r1 = r2 = ${thresh}</code> تتحول الصورة إلى صورة ثنائية (Binary: 0 أو 255).`,
      bitplane: `<strong>Bit-Plane Slicing (صـ 56):</strong> ${bitplane === 9 ? "إعادة البناء باستخدام أعلى 4 مستويات (Planes 8, 7, 6, 5) تحافظ على ملامح الصورة وتوفر 50% من مساحة التخزين!" : `عرض المستوى رقم ${bitplane} منفرداً (وزنه في إعادة البناء هو 2^${bitplane - 1} = ${1 << (bitplane - 1)}).`}`,
      histeq: "<strong>Histogram Equalization (صـ 61):</strong> <code>s_k = (L - 1) ∑ p_r(r_j)</code>. توزع مستويات الشدة تلقائياً لتغطي المدى الكامل وتعزز التباين لأقصى درجة.",
      box: "<strong>Box Smoothing Filter 5×5 (صـ 71):</strong> يحسب متوسط الجوار بالتساوي. لاحظ ظهور الإطار الداكن (Dark border artifact) حول الحواف بسبب الـ Zero-padding!",
      laplacian: "<strong>Laplacian Sharpening (صـ 80):</strong> <code>g(x,y) = f(x,y) - ∇²f(x,y)</code>. المشتقة الثانية تبرز التفاصيل الدقيقة والحواف مع الحفاظ على الخلفية.",
      sobel: "<strong>Sobel Gradient (صـ 87):</strong> <code>M(x,y) = √(gx² + gy²)</code>. المشتقة الأولى تكتشف الحواف وتلغي الخلفية ذات التدرج البطيء (مثال العدسة اللاصقة).",
      median: "<strong>Median Filter 3×3 (صـ 90):</strong> فلتر غير خطي يرتب بكسلات الجوار ويأخذ الوسيط (القيمة رقم 5)، وهو الأفضل لإزالة ضوضاء الملح والفلفل (Salt-and-Pepper)."
    };
    box.innerHTML = info[mode] || "";
  },

  // --- LAB 2: HISTOGRAM EQUALIZATION STEP-BY-STEP SOLVER ---
  renderHistInputs() {
    const wrap = document.getElementById("hist-solver-inputs");
    if (!wrap) return;
    wrap.innerHTML = this.histCounts.map((cnt, k) => `
      <div class="hist-input-item">
        <label>$r_${k} = ${k}$ ($n_${k}$)</label>
        <input type="number" class="form-input hist-nk-input" value="${cnt}" min="0" oninput="DIPLabs.onHistInputChange(${k}, this.value)">
      </div>
    `).join("");
  },

  onHistInputChange(k, val) {
    this.histCounts[k] = Math.max(0, parseInt(val || 0, 10));
    this.solveHistEqualization();
  },

  resetHistTable31() {
    this.histCounts = [790, 1023, 850, 656, 329, 245, 122, 81];
    this.renderHistInputs();
    this.solveHistEqualization();
  },

  solveHistEqualization() {
    const out = document.getElementById("hist-solver-output");
    if (!out) return;
    const L = this.histCounts.length;
    const MN = this.histCounts.reduce((a, b) => a + b, 0) || 1;
    let cumProb = 0;
    const rows = [];
    const newLevelCounts = new Array(L).fill(0);

    for (let k = 0; k < L; k++) {
      const nk = this.histCounts[k];
      const pr = nk / MN;
      cumProb += pr;
      const skExact = (L - 1) * cumProb;
      const skRound = Math.min(L - 1, Math.max(0, Math.round(skExact)));
      newLevelCounts[skRound] += nk;
      rows.push({ k, nk, pr, cumProb, skExact, skRound });
    }

    const distinctLevels = rows.map(r => r.skRound).filter((v, i, a) => a.indexOf(v) === i);

    out.innerHTML = `
      <table class="dip-table compact-table">
        <thead>
          <tr>
            <th>$r_k$</th>
            <th>$n_k$ (Pixels)</th>
            <th>$p_r(r_k) = n_k / ${MN}$</th>
            <th>CDF $\\sum_{j=0}^k p_r(r_j)$</th>
            <th>$s_k = ${L - 1} \\times \\text{CDF}$</th>
            <th>Rounded $s_k$</th>
            <th>New Count $n_{s_k}$</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              <td><strong>$r_${r.k} = ${r.k}$</strong></td>
              <td>${r.nk}</td>
              <td>${r.pr.toFixed(2)}</td>
              <td>${r.cumProb.toFixed(2)}</td>
              <td>${r.skExact.toFixed(2)}</td>
              <td><span class="badge badge-amber">${r.skRound}</span></td>
              <td>${newLevelCounts[r.skRound]} (${(newLevelCounts[r.skRound] / MN).toFixed(2)})</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="solver-note">
        <strong>النتيجة النهائية:</strong> إجمالي البكسلات $MN = ${MN}$، وعدد المستويات المتميزة الناتجة هو <strong>${distinctLevels.length} مستويات</strong> فقط: <code>{${distinctLevels.join(", ")}}</code>.
      </div>
    `;
    if (window.DIPApp) window.DIPApp.typesetMath(out);
  },

  // --- LAB 3: 3x3 SPATIAL FILTER & ORDER-STATISTIC CALCULATOR ---
  renderPatchInputs() {
    const wrap = document.getElementById("patch-3x3-inputs");
    if (!wrap) return;
    wrap.innerHTML = this.patch3x3.map((v, i) => `
      <div class="matrix-cell ${i === 4 ? 'center-cell' : ''}">
        <span class="z-tag">z<sub>${i + 1}</sub></span>
        <input type="number" value="${v}" oninput="DIPLabs.onPatchChange(${i}, this.value)">
      </div>
    `).join("");
  },

  onPatchChange(idx, val) {
    this.patch3x3[idx] = parseFloat(val || 0);
    this.solvePatch3x3();
  },

  setPatchPreset(arr) {
    this.patch3x3 = [...arr];
    this.renderPatchInputs();
    this.solvePatch3x3();
  },

  solvePatch3x3() {
    const res = document.getElementById("patch-3x3-results");
    if (!res) return;
    const z = this.patch3x3;
    const sorted = [...z].sort((a, b) => a - b);
    const median = sorted[4];
    const maxV = sorted[8];
    const minV = sorted[0];
    const boxAvg = (z.reduce((a, b) => a + b, 0) / 9).toFixed(2);

    // Laplacian 4-neighbor (center -4)
    const lap4 = (z[1] + z[3] + z[5] + z[7]) - 4 * z[4];
    const sharp4 = z[4] - lap4;

    // Laplacian 8-neighbor (center -8)
    const lap8 = (z[0] + z[1] + z[2] + z[3] + z[5] + z[6] + z[7] + z[8]) - 8 * z[4];
    const sharp8 = z[4] - lap8;

    // Sobel gx & gy
    const gx = (z[6] + 2 * z[7] + z[8]) - (z[0] + 2 * z[1] + z[2]);
    const gy = (z[2] + 2 * z[5] + z[8]) - (z[0] + 2 * z[3] + z[6]);
    const magExact = Math.sqrt(gx * gx + gy * gy).toFixed(2);
    const magApprox = Math.abs(gx) + Math.abs(gy);

    res.innerHTML = `
      <div class="calc-result-list">
        <div class="calc-item">
          <span class="calc-title">1. الترتيب التصاعدي (Sorted 9 Pixels):</span>
          <code>[${sorted.map((n, i) => i === 4 ? `<strong class="accent-text">${n}</strong>` : n).join(", ")}]</code>
        </div>
        <div class="calc-item">
          <span class="calc-title">2. Order-Statistic Nonlinear Filters (صـ 91):</span>
          <div>• <strong>Median (50th - 5th value):</strong> <span class="badge badge-emerald">${median}</span> | <strong>Max (100th):</strong> <code>${maxV}</code> | <strong>Min (0th):</strong> <code>${minV}</code></div>
        </div>
        <div class="calc-item">
          <span class="calc-title">3. Box Smoothing Filter (1/9 sum):</span>
          <div>• <strong>Average Response:</strong> <code>${boxAvg}</code></div>
        </div>
        <div class="calc-item">
          <span class="calc-title">4. Laplacian Sharpening (صـ 79-80, $c = -1$):</span>
          <div>• <strong>4-Neighbor ($-4$ center):</strong> $\\nabla^2 f = ${lap4} \\implies g = z_5 - \\nabla^2 f = \\mathbf{${sharp4}}$</div>
          <div>• <strong>8-Neighbor ($-8$ center):</strong> $\\nabla^2 f = ${lap8} \\implies g = z_5 - \\nabla^2 f = \\mathbf{${sharp8}}$</div>
        </div>
        <div class="calc-item">
          <span class="calc-title">5. Sobel Gradient Edge Operator (صـ 87):</span>
          <div>• $g_x = ${gx},\\; g_y = ${gy} \\implies M = \\sqrt{g_x^2+g_y^2} = \\mathbf{${magExact}}$ (Approx $|g_x|+|g_y| = \\mathbf{${magApprox}}$)</div>
        </div>
      </div>
    `;
    if (window.DIPApp) window.DIPApp.typesetMath(res);
  },

  // --- LAB 4: CHAPTER 2 STORAGE & RESOLUTION CALCULATOR ---
  setStoragePreset(M, N, k) {
    document.getElementById("calc-M").value = M;
    document.getElementById("calc-N").value = N;
    document.getElementById("calc-k").value = k;
    this.updateStorageCalc();
  },

  updateStorageCalc() {
    const out = document.getElementById("storage-calc-output");
    if (!out) return;
    const M = Math.max(1, parseInt(document.getElementById("calc-M")?.value || 512, 10));
    const N = Math.max(1, parseInt(document.getElementById("calc-N")?.value || 512, 10));
    const k = Math.max(1, parseInt(document.getElementById("calc-k")?.value || 8, 10));

    const L = k <= 20 ? Math.pow(2, k).toLocaleString() : "16,777,216 (2^24)";
    const totalPixels = M * N;
    const totalBits = totalPixels * k;
    const totalBytes = totalBits / 8;
    const kb1000 = (totalBytes / 1000).toFixed(3);
    const mb1000 = (totalBytes / 1000000).toFixed(3);
    const cx = Math.floor(M / 2);
    const cy = Math.floor(N / 2);

    out.innerHTML = `
      <div class="storage-metrics-row">
        <div class="s-metric">
          <span>إحداثيات المركز $(\\lfloor M/2 \\rfloor, \\lfloor N/2 \\rfloor)$</span>
          <strong>(${cx}, ${cy})</strong>
        </div>
        <div class="s-metric">
          <span>مستويات الشدة $L = 2^k$</span>
          <strong>${L}</strong>
        </div>
        <div class="s-metric">
          <span>عدد البتات $b = M \\times N \\times k$</span>
          <strong>${totalBits.toLocaleString()} bits</strong>
        </div>
        <div class="s-metric">
          <span>الحجم بالبايت والكيلوبايت</span>
          <strong>${totalBytes.toLocaleString()} B (${kb1000} KB / ${mb1000} MB)</strong>
        </div>
      </div>
      ${k <= 4 && k > 1 ? `<div class="alert-warning-mini"><i class="fa-solid fa-triangle-exclamation"></i> تنبيه من صفحة 34: استخدام $k=${k}$ بت ($L=${Math.pow(2, k)} \\le 16$ مستوى) يسبب ظاهرة الكنتور الكاذب الواضحة (Objectionable False Contouring) في المناطق الناعمة!</div>` : ""}
    `;
    if (window.DIPApp) window.DIPApp.typesetMath(out);
  },

  // --- LAB 5: PIXEL NEIGHBORHOOD & 4 / 8 / m-ADJACENCY EXPLORER ---
  setAdjClickMode(mode) {
    this.adjClickMode = mode;
    ["p", "q", "toggle"].forEach(m => {
      const btn = document.getElementById("adj-click-" + m);
      if (btn) btn.classList.toggle("active", m === mode);
    });
  },

  onAdjCellClick(r, c) {
    if (this.adjClickMode === "p") {
      this.selectedP = { r, c };
    } else if (this.adjClickMode === "q") {
      this.selectedQ = { r, c };
    } else {
      this.adjGrid[r][c] = this.adjGrid[r][c] === 1 ? 0 : 1;
    }
    this.renderAdjGrid();
  },

  renderAdjGrid() {
    const gridEl = document.getElementById("adj-grid-container");
    const outEl = document.getElementById("adj-analysis-output");
    if (!gridEl || !outEl) return;

    const p = this.selectedP;
    const q = this.selectedQ;

    const isN4 = (r1, c1, r2, c2) => Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
    const isND = (r1, c1, r2, c2) => Math.abs(r1 - r2) === 1 && Math.abs(c1 - c2) === 1;

    let html = "";
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const val = this.adjGrid[r][c];
        const isP = r === p.r && c === p.c;
        const isQ = r === q.r && c === q.c;
        const n4OfP = isN4(p.r, p.c, r, c);
        const ndOfP = isND(p.r, p.c, r, c);
        const sharedN4 = isN4(p.r, p.c, r, c) && isN4(q.r, q.c, r, c);

        let cls = `adj-cell val-${val}`;
        if (isP) cls += " cell-p";
        else if (isQ) cls += " cell-q";
        else if (sharedN4) cls += " cell-shared-n4";
        else if (n4OfP) cls += " cell-n4";
        else if (ndOfP) cls += " cell-nd";

        html += `
          <div class="${cls}" onclick="DIPLabs.onAdjCellClick(${r}, ${c})">
            <span class="coord-tag">(${r},${c})</span>
            <strong>${val}</strong>
            ${isP ? '<span class="pq-badge p-badge">p</span>' : ""}
            ${isQ ? '<span class="pq-badge q-badge">q</span>' : ""}
          </div>
        `;
      }
    }
    gridEl.innerHTML = html;

    // Check adjacency for V = {1}
    const pVal = this.adjGrid[p.r][p.c];
    const qVal = this.adjGrid[q.r][q.c];
    const bothInV = pVal === 1 && qVal === 1;
    const qInN4p = isN4(p.r, p.c, q.r, q.c);
    const qInNDp = isND(p.r, p.c, q.r, q.c);
    const qInN8p = qInN4p || qInNDp;

    // Find shared 4-neighbors N4(p) ∩ N4(q)
    const shared = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if (isN4(p.r, p.c, r, c) && isN4(q.r, q.c, r, c)) {
          shared.push({ r, c, val: this.adjGrid[r][c] });
        }
      }
    }
    const sharedHasV = shared.some(s => s.val === 1);

    const adj4 = bothInV && qInN4p;
    const adj8 = bothInV && qInN8p;
    const adjM = bothInV && (qInN4p || (qInNDp && !sharedHasV));

    outEl.innerHTML = `
      <div class="adj-status-list">
        <div><strong>البكسل الأول $p(${p.r},${p.c})$:</strong> القيمة = <code>${pVal}</code> | <strong>البكسل الثاني $q(${q.r},${q.c})$:</strong> القيمة = <code>${qVal}</code> (مع $V = \\{1\\}$)</div>
        <div>• <strong>العلاقة الهندسية:</strong> ${qInN4p ? "$q \\in N_4(p)$ (جار مباشر أفقي/رأسي)" : qInNDp ? "$q \\in N_D(p)$ (جار قطري Diagonal)" : "ليسا جيران مباشرين"}</div>
        ${qInNDp ? `<div>• <strong>تقاطع الجيران الأربعة $N_4(p) \\cap N_4(q)$:</strong> ${shared.map(s => `(${s.r},${s.c})=${s.val}`).join(" و ")} ${sharedHasV ? "⚠️ (يحتوي على 1 من $V$!)" : "✅ (خالٍ من عناصر $V$)"}</div>` : ""}
        <div class="adj-badges-row">
          <span class="badge ${adj4 ? 'badge-emerald' : 'badge-muted'}">4-Adjacency: ${adj4 ? "YES ✅" : "NO ❌"}</span>
          <span class="badge ${adj8 ? 'badge-emerald' : 'badge-muted'}">8-Adjacency: ${adj8 ? "YES ✅" : "NO ❌"}</span>
          <span class="badge ${adjM ? 'badge-emerald' : 'badge-amber'}">m-Adjacency: ${adjM ? "YES ✅" : "NO ❌"}</span>
        </div>
        <small class="text-muted">
          ${!bothInV ? "لكي يتحقق التجاور يجب أن تكون قيمة كل من p و q ضمن المجموعة V={1}." :
            qInNDp && sharedHasV ? "لاحظ لماذا فشل الـ m-adjacency هنا رغم أنهما 8-adjacent! لأن الجار المشترك في N4(p)∩N4(q) قيمته 1، فالـ m-adjacency يلغي المسار القطري المكرر لمنع الغموض (صـ 42)!" :
            adjM ? "البكسلان يحققان شروط الـ m-adjacency بنجاح!" : "البكسلان بعيدان عن بعضهما."}
        </small>
      </div>
    `;
    if (window.DIPApp) window.DIPApp.typesetMath(outEl);
  }
};
