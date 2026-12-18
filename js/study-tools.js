// Study tools for the final exam (2027-01-21): study plan, mistakes notebook, flashcards (spaced repetition),
// "catch the trap", timed quiz simulation, and the "what came in the midterm?" box.
// Content comes from study_src/*.md and night.md (checked against Prof. Elmogy's notes, page numbers cited).
// All state lives in dip_* localStorage keys, so the existing backup/export covers it. No outside network calls.
(function () {
  "use strict";
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"'`]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "`": "&#96;" })[c]);
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { if (window.DIPOffline && DIPOffline.toast) DIPOffline.toast("المساحة مليانة، الحفظ ما تمّش"); } };
  const DAY = 86400000;
  const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const dayT = (iso) => new Date(iso + "T00:00:00").getTime();
  const isoDay = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };   // local date, not UTC
  const tex = (el) => { if (el && window.DIPApp && DIPApp.typesetMath) DIPApp.typesetMath(el); };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const K = { plan: "dip_plan_v1", mistakes: "dip_mistakes_v2", flash: "dip_flash_v1", traps: "dip_traps_v1", sim: "dip_sim_history_v1", recall: "dip_recall_sent_v1" };
  const EXAM_DEFAULT = "2027-01-21";

  // ---------------------------------------------------------------- Flashcards
  const R = String.raw;
  const CARDS = [
    [1, "15–18", "إيه الفرق بين Enhancement و Restoration؟", R`Enhancement **subjective** (الحكم للمشاهد). Restoration **objective** (نموذج رياضي أو احتمالي للتدهور).`],
    [1, "17", "أنهي خطوة بتبدأ الانتقال من عمليات مخرجاتها صور لعمليات مخرجاتها Attributes؟", "Morphological processing."],
    [1, "17", "أصعب مهمة في الـ DIP حسب المذكرة؟", "Autonomous segmentation."],
    [1, "20", "التلات أنواع للـ Mass storage؟", "Short-term (أثناء المعالجة)، On-line (استرجاع سريع)، Archival (وصول نادر)."],
    [2, "26", "Sampling ولا Quantization: أنهي للإحداثيات وأنهي للقيمة؟", "Sampling = digitizing the **coordinates**. Quantization = digitizing the **amplitude**."],
    [2, "31", "عدد البتات اللازمة لتخزين صورة $M\\times N$ بـ $k$ bits؟", R`$b=M\times N\times k$ و $L=2^k$`],
    [2, "41", "$N_4(p)$ و $N_D(p)$ و $N_8(p)$؟", R`$N_4$: فوق وتحت ويمين وشمال. $N_D$: القطريين الأربعة. $N_8=N_4\cup N_D$.`],
    [2, "42", "ليه عملنا الـ m-adjacency؟", "عشان نشيل الغموض (ambiguity) في المسارات اللي بتظهر مع الـ 8-adjacency."],
    [3, "47", "معادلة الـ Image negative؟", R`$s=L-1-r$`],
    [3, "48–49", "الـ Log والـ Power-law؟ وإمتى $\\gamma<1$؟", R`$s=c\log(1+r)$ ، $s=cr^{\gamma}$. $\gamma<1$ بيفتّح (يوسّع القيم الغامقة).`],
    [3, "61", "معادلة الـ Histogram equalization؟", R`$s_k=(L-1)\sum_{j=0}^{k}p_r(r_j)$`],
    [3, "79–80", "الـ Laplacian (المركز −4) وإزاي بنستخدمه في الـ sharpening؟", R`$\nabla^2 f=f(x+1,y)+f(x-1,y)+f(x,y+1)+f(x,y-1)-4f(x,y)$ ، $g=f+c\nabla^2 f$ و $c=-1$ لو المركز سالب.`],
    [3, "82–83", "Unsharp masking و High-boost؟", R`$g=f+k(f-\bar f)$. $k=1$ unsharp ، $k>1$ highboost ، $k<1$ يقلل مساهمة الماسك.`],
    [3, "85–88", "الـ Gradient magnitude؟", R`$M(x,y)=\sqrt{g_x^2+g_y^2}\approx|g_x|+|g_y|$ (وهي nonlinear).`],
    [3, "90", "الـ Median filter بيشيل أنهي نوع ضوضاء أحسن؟", "Salt-and-pepper (impulse) noise."],
    [4, "95–96", "الـ Magnitude والزاوية لعدد مركب $C=R+jI$؟", R`$|C|=\sqrt{R^2+I^2}$ ، $\theta=\tan^{-1}(I/R)$ ، $C=|C|e^{j\theta}$`],
    [4, "100", "الـ 1-D DFT والـ IDFT؟", R`$F(u)=\sum_{x}f(x)e^{-j2\pi ux/M}$ ، $f(x)=\frac{1}{M}\sum_u F(u)e^{j2\pi ux/M}$`],
    [4, "102", "الـ $\\frac{1}{MN}$ في الـ 2-D DFT مكانها فين في المذكرة؟", "في الـ **Inverse** بس. والـ forward أسه **سالب** ومن غير scaling (سؤال 15 في Quiz 1)."],
    [4, "106", "الـ dc term $F(0,0)$ بيساوي إيه؟", R`$F(0,0)=MN\bar f$ (MN في متوسط الصورة).`],
    [4, "105", "Spectrum ولا Power spectrum؟", R`Spectrum $|F|=\sqrt{R^2+I^2}$ ، Power $P=|F|^2=R^2+I^2$.`],
    [4, "110", "ليه بنضرب في $(-1)^{x+y}$؟", R`عشان نحرك الـ transform لمركز المستطيل $(M/2,N/2)$.`],
    [4, "112", "حجم الـ Padding؟", R`$P=2M$ و $Q=2N$ (عشان نتجنب الـ wraparound error).`],
    [4, "112", "الـ 8 خطوات للفلترة في التردد باختصار؟", R`Pad ← $f_p$ ← $(-1)^{x+y}$ ← DFT ← $H$ ← $G=HF$ ← real IDFT × $(-1)^{x+y}$ ← الربع اللي فوق شمال.`],
    [4, "117–119", "قيمة الـ GLPF عند $D=D_0$؟", R`$e^{-1/2}\approx 0.607$ (والـ BLPF = 0.5).`],
    [4, "118–121، 124", "الـ BLPF والـ BHPF؟", R`LP: $\frac{1}{1+[D/D_0]^{2n}}$ ، HP: $\frac{1}{1+[D_0/D]^{2n}}$ (مقلوبين).`],
    [4, "115–120", "Ringing: ILPF ولا GLPF ولا BLPF؟", "ILPF: ringing واضح. GLPF: مفيش. BLPF: حسب n (n = 2–3 أحسن حل وسط)."],
    [4, "133", "High-frequency emphasis؟", R`$g=\mathfrak{F}^{-1}\{[k_1+k_2H_{HP}]F\}$ و $k_1$ بيحافظ على الـ dc.`],
    [4, "137", "أكتر Selective filter مفيد حسب المذكرة؟", "Notch filters."],
    [5, "142–143", "نموذج التدهور؟", R`$g=h\star f+\eta$ ، $G=HF+N$ (linear, position-invariant).`],
    [5, "146–147", "قيمة الـ salt في صورة 8-bit؟", R`$2^k-1=255$ (مش 128: غلطة مطبعية في المذكرة).`],
    [5, "152", "الـ Contraharmonic؟ وإمتى Q موجب؟", R`$\frac{\sum g^{Q+1}}{\sum g^{Q}}$. $Q>0$ للـ pepper ، $Q<0$ للـ salt. $Q=0$ arithmetic و $Q=-1$ harmonic.`],
    [5, "152", "الـ Harmonic mean بيفشل مع إيه؟", "مع الـ **pepper** (وكويس للـ salt والـ Gaussian)."],
    [5, "156–157", "الـ Alpha-trimmed: d = 0 و d = mn − 1؟", "d = 0 ← arithmetic mean ، d = mn − 1 ← median."],
    [5, "160", "الـ Adaptive local noise filter؟", R`$\hat f=g-\frac{\sigma_\eta^2}{\sigma_S^2}(g-\bar z_S)$ والنسبة بحد أقصى 1.`],
    [5, "162", "الـ Adaptive median: Level A و Level B؟", R`A: لو $z_{min}\lt z_{med}\lt z_{max}$ روح B وإلا كبّر الشباك. B: لو $z_{min}\lt z_{xy}\lt z_{max}$ اطلع $z_{xy}$ وإلا $z_{med}$.`],
    [5, "173", "ليه الـ Inverse filter بيفشل؟", R`$\hat F=F+\frac{N}{H}$: الـ N مش معروفة، ولما H صغيرة الـ N/H بتطغى.`],
    [5, "177", "Wiener بـ K ثابت؟", R`$\hat F=\left[\frac{1}{H}\frac{|H|^2}{|H|^2+K}\right]G$ و $K=0$ يرجعنا للـ inverse.`],
    [6, "180", "شروط الـ Segmentation (d) و (e)؟", R`(d) $Q(R_i)=$ TRUE ، (e) $Q(R_i\cup R_j)=$ FALSE لأي جيران.`],
    [6, "190–191", "الـ Sobel $G_x$؟", R`$\begin{bmatrix}-1&-2&-1\\0&0&0\\1&2&1\end{bmatrix}$ (الفرق بين الصفوف ← حواف أفقية).`],
    [6, "191", "ليه Sobel أحسن من Prewitt مع الضوضاء؟", "الوزن 2 في النص بيعمل smoothing أكتر."],
    [6, "192", "خطوات Canny؟", "Smooth (Gaussian) ← Gradient ← Non-maximum suppression ← Double threshold ← Hysteresis."],
    [6, "196–197", "الـ Iterative global thresholding؟", R`$T$ مبدئي ← $G_1 (>T)$ و $G_2 (\le T)$ ← $m_1,m_2$ ← $T=\frac{m_1+m_2}{2}$ ← كرر لحد $\Delta T\lt T_0$.`],
    [6, "199", "مشاكل الـ Region growing؟", "اختيار البذور، اختيار معيار التشابه، والتكلفة الحسابية العالية (والـ Split & Merge جه يحلها)."],
    [6, "200", "في الـ Watershed، المناطق الغامقة اسمها إيه؟", "Catchment basins (مش watershed: غلطة في المذكرة)."]
  ].map(([ch, page, q, a], i) => ({ id: "fc" + (i + 1), ch, page, q, a }));

  // ---------------------------------------------------------------- Trap pairs (one right, one near-miss)
  const TRAPS = [
    [4, "102", "الـ 2-D DFT الأمامي في مذكرة د. الموجي:", R`$F(u,v)=\sum_{x}\sum_{y}f(x,y)e^{-j2\pi(ux/M+vy/N)}$`, R`$F(u,v)=\frac{1}{MN}\sum_{x}\sum_{y}f(x,y)e^{-j2\pi(ux/M+vy/N)}$`, "الـ 1/MN في الـ inverse بس (سؤال 15)."],
    [4, "102", "الـ 2-D IDFT:", R`$f(x,y)=\frac{1}{MN}\sum_u\sum_v F(u,v)e^{j2\pi(ux/M+vy/N)}$`, R`$f(x,y)=\frac{1}{MN}\sum_u\sum_v F(u,v)e^{-j2\pi(ux/M+vy/N)}$`, "الـ inverse أسه موجب."],
    [4, "112", "حجم الـ padding:", R`$P=2M,\ Q=2N$`, R`$P=2M-1,\ Q=2N-1$`, R`المذكرة بتقول $P=2M$ و $Q=2N$ (الحد الأدنى النظري $M+M-1$ بس المذكرة بتختار 2M).`],
    [4, "110", "التوسيط قبل الـ DFT:", R`$f(x,y)(-1)^{x+y}$`, R`$f(x,y)(-1)^{x-y+1}$`, R`$(-1)^{x+y}$ بيحرك المركز لـ $(M/2,N/2)$.`],
    [4, "118–121", "الـ BLPF:", R`$\frac{1}{1+[D/D_0]^{2n}}$`, R`$\frac{1}{1+[D_0/D]^{2n}}$`, R`اللي فيها $D_0/D$ دي الـ BHPF. عوّض بـ $D=0$: الـ lowpass لازم يطلع 1.`],
    [4, "116–121", "الـ GLPF:", R`$e^{-D^2/2D_0^2}$`, R`$e^{-D/2D_0^2}$`, "D متربعة."],
    [4, "105", "الـ Power spectrum:", R`$P=R^2+I^2$`, R`$P=\sqrt{R^2+I^2}$`, "الجذر ده الـ spectrum (magnitude) مش الـ power."],
    [4, "106", "الـ dc term:", R`$F(0,0)=MN\bar f$`, R`$F(0,0)=\bar f$`, "MN مضروبة في المتوسط (والمذكرة فيها غلطة مطبعية: كاتبة |f| بدل المتوسط)."],
    [4, "96", "زاوية العدد المركب:", R`$\theta=\tan^{-1}(I/R)$`, R`$\theta=\tan^{-1}(R/I)$`, "التخيلي على الحقيقي."],
    [4, "124", "الـ Highpass من الـ Lowpass:", R`$H_{HP}=1-H_{LP}$`, R`$H_{HP}=1/H_{LP}$`, "طرح مش قسمة."],
    [3, "61", "الـ Histogram equalization:", R`$s_k=(L-1)\sum_{j=0}^{k}p_r(r_j)$`, R`$s_k=L\sum_{j=0}^{k}p_r(r_j)$`, "L − 1 مش L."],
    [3, "79", "الـ Laplacian 4-neighbor:", R`$f_{\uparrow}+f_{\downarrow}+f_{\leftarrow}+f_{\rightarrow}-4f$`, R`$f_{\uparrow}+f_{\downarrow}+f_{\leftarrow}+f_{\rightarrow}-8f$`, "−8 للـ 8-neighbor بس."],
    [3, "80", "Sharpening بالـ Laplacian لو المركز سالب:", R`$g=f-\nabla^2 f$ ($c=-1$)`, R`$g=f+\nabla^2 f$`, "c = −1 لما مركز الـ kernel سالب."],
    [3, "83", "الـ High-boost:", R`$k>1$`, R`$k<1$`, "k < 1 بيقلل مساهمة الماسك (والمذكرة كاتبة k = 1 غلط)."],
    [3, "49", "عشان تفتّح صورة غامقة بالـ Power-law:", R`$\gamma<1$`, R`$\gamma>1$`, "γ أقل من 1 بيوسّع القيم الغامقة."],
    [2, "31", "عدد البتات:", R`$b=M\times N\times k$`, R`$b=M\times N\times L$`, "k (bits per pixel) مش L (عدد المستويات)."],
    [5, "152", "الـ Contraharmonic اللي بيشيل pepper:", R`$Q>0$`, R`$Q<0$`, "Q موجب للـ pepper، والإشارة الغلط بتبوظ الصورة (Fig. 5.9)."],
    [5, "146", "قيمة الـ salt في 8-bit:", R`$255=2^k-1$`, R`$128=2^{k-1}$`, "غلطة مطبعية في المذكرة صـ 146."],
    [5, "177", "Wiener بـ K:", R`$\frac{1}{H}\frac{|H|^2}{|H|^2+K}G$`, R`$\frac{1}{H}\frac{|H|^2+K}{|H|^2}G$`, "K في المقام."],
    [5, "160", "الـ Adaptive local filter:", R`$g-\frac{\sigma_\eta^2}{\sigma_S^2}(g-\bar z_S)$`, R`$g-\frac{\sigma_S^2}{\sigma_\eta^2}(g-\bar z_S)$`, "تباين الضوضاء فوق."],
    [6, "196", "الـ Global threshold الجديد:", R`$T=\frac{m_1+m_2}{2}$`, R`$T=\frac{P_1+P_2}{2}$ في كل لفة`, R`$P_1,P_2$ للـ bimodal البسيط بس، والتكراري بيستخدم المتوسطات $m_1,m_2$.`],
    [6, "190", "حساسية Roberts للضوضاء:", "عالية (الـ kernel صغير)", "محدودة", "المذكرة كاتبة limited وده غلط."],
    [6, "192", "اللي بيعمل Smoothing أكتر:", "Sobel", "Prewitt", "جملة صـ 192 عن Prewitt غلط، والـ Sobel هو اللي فيه وزن 2."],
    [6, "200", "المناطق الغامقة في الـ Watershed:", "Catchment basins", "Watershed lines", "غلطة في المذكرة صـ 200."]
  ].map(([ch, page, q, right, wrong, why], i) => ({ id: "tp" + (i + 1), ch, page, q, right, wrong, why }));

  // Chapter weights for the plan: pages in the notes × importance. Midterm = Ch1–3 (to smoothing), Quiz 1 = Ch3 sharpening + Ch4 to p.123;
  // Ch5, Ch6 and the end of Ch4 were never examined yet, so they get a bit more weight.
  const CHAPTERS = [
    { ch: 1, pages: [6, 21], w: 0.6, title: "Introduction" },
    { ch: 2, pages: [22, 44], w: 0.9, title: "Digital Image Fundamentals" },
    { ch: 3, pages: [45, 92], w: 1.3, title: "Intensity Transformations & Spatial Filtering" },
    { ch: 4, pages: [93, 141], w: 1.6, title: "Filtering in the Frequency Domain" },
    { ch: 5, pages: [142, 179], w: 1.45, title: "Image Restoration" },
    { ch: 6, pages: [180, 201], w: 1.3, title: "Image Segmentation" }
  ];

  const T = {
    view: null,
    CARDS, TRAPS,

    // ============================================================ hub
    hubHTML() {
      const due = this.dueCards().length, mist = this.mistakeItems().length;
      const left = this.daysLeft();
      const tile = (v, icon, title, sub) => `<button type="button" class="st-tile ${this.view === v ? "active" : ""}" onclick="DIPStudy.open('${v}')"><i class="fa-solid ${icon}"></i><b>${title}</b><small>${sub}</small></button>`;
      return `<div class="glass-card st-hub" id="st-hub">
        <div class="st-hub-head">
          <h3><i class="fa-solid fa-graduation-cap"></i> أدوات المذاكرة للفاينل</h3>
          <span class="badge badge-amber">${left > 0 ? `فاضل ${left} يوم على الامتحان` : left === 0 ? "الامتحان النهاردة! 💪" : "الامتحان عدّى"}</span>
        </div>
        <div class="st-tiles">
          ${tile("plan", "fa-calendar-check", "خطة المذاكرة", this.planTile())}
          ${tile("mistakes", "fa-book-medical", "كراسة الغلطات", mist ? `${mist} محتاج مراجعة` : "مفيش غلطات لسه")}
          ${tile("flash", "fa-layer-group", "فلاش كاردز", due ? `${due} كارت النهاردة` : "خلصت كروت النهاردة ✅")}
          ${tile("traps", "fa-triangle-exclamation", "امسك الفخ", `${TRAPS.length} فخ من المذكرة`)}
          ${tile("sim", "fa-stopwatch", "محاكاة الامتحان", "زي الميد أو Quiz 1 بالوقت")}
          <button type="button" class="st-tile" onclick="DIPApp.startRealMidterm('timed')"><i class="fa-solid fa-file-circle-check"></i><b>الميدترم الحقيقي</b><small>20 سؤال بتوع د. الموجي، محلولين</small></button>
        </div>
        <div id="st-stage" class="st-stage" ${this.view ? "" : "hidden"}></div>
      </div>`;
    },
    mount() {
      const root = document.getElementById("exams-center-root"); if (!root) return;
      let hub = document.getElementById("st-hub");
      const html = this.hubHTML();
      if (hub) hub.outerHTML = html; else root.insertAdjacentHTML("afterbegin", html);
      if (this.view) this.renderView();
    },
    open(v) {
      this.view = this.view === v ? null : v;
      if (this.view !== "sim" && this.simTimer) { clearInterval(this.simTimer); this.simTimer = null; }
      this.mount();
      const st = document.getElementById("st-stage"); if (st && this.view) st.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    stage() { return document.getElementById("st-stage"); },
    renderView() {
      const st = this.stage(); if (!st) return;
      if (this.view === "sim" && this.sim && !this.sim.done && !this.simTimer) {   // back from another tool: the clock kept running
        if (Date.now() >= this.sim.end) return this.finishSim(true);
        this.simTimer = setInterval(() => this.tick(), 1000);
      }
      st.hidden = false;
      st.innerHTML = ({ plan: () => this.planHTML(), mistakes: () => this.mistakesHTML(), flash: () => this.flashHTML(), traps: () => this.trapsHTML(), sim: () => this.simHTML(), recall: () => this.simHTML() }[this.view] || (() => ""))();
      tex(st);
    },
    refreshTiles() { const hub = document.getElementById("st-hub"); if (!hub) return; const v = this.view; const tmp = document.createElement("div"); tmp.innerHTML = this.hubHTML(); hub.querySelector(".st-tiles").innerHTML = tmp.querySelector(".st-tiles").innerHTML; this.view = v; },

    // ============================================================ plan
    // start: first day of the plan (fixed once the student opens it). covered: pages finished before the last re-plan.
    planState() { return Object.assign({ exam: EXAM_DEFAULT, hours: 2, done: {}, start: null, covered: [] }, load(K.plan, {})); },
    daysLeft() { const s = this.planState(); return Math.round((dayT(s.exam) - today0()) / DAY); },
    chapterAccuracy() {
      const ans = (window.DIPApp && DIPApp.student && DIPApp.student.answeredQuestions) || {};
      const byId = {}; (window.DIP_QUESTIONS || []).forEach((q) => (byId[q.id] = q));
      const acc = {};
      Object.keys(ans).forEach((id) => { const q = byId[id]; if (!q || typeof q.chapter !== "number") return; const a = (acc[q.chapter] = acc[q.chapter] || { ok: 0, n: 0 }); a.n++; if (ans[id].correct) a.ok++; });
      return acc;
    },
    buildPlan() {
      const s = this.planState(), startT = s.start ? dayT(s.start) : today0();
      const total = Math.round((dayT(s.exam) - startT) / DAY);   // days before the exam day
      if (!(total > 0)) return [];
      const at = (d) => { const x = new Date(startT); x.setDate(x.getDate() + d); return x.getTime(); };
      const covered = new Set(s.covered), pages = [];
      [4, 5, 3, 6, 2, 1].forEach((ch) => {   // the most exam-relevant chapters first
        const c = CHAPTERS[ch - 1];
        for (let p = c.pages[0]; p <= c.pages[1]; p++) if (!covered.has(p)) pages.push({ p, ch, w: c.w });
      });
      const finalBlock = pages.length ? Math.min(7, Math.max(1, Math.floor(total * 0.25))) : total;
      const studyDays = total - finalBlock;
      // Spread the remaining pages over the study days; heavier chapters get fewer pages a day
      const buckets = Array.from({ length: studyDays }, () => []);
      const sum = pages.reduce((a, x) => a + x.w, 0); let cum = 0;
      if (studyDays) pages.forEach((x) => { buckets[Math.min(studyDays - 1, Math.floor(((cum + x.w / 2) / sum) * studyDays))].push(x); cum += x.w; });
      const lastOf = {}; pages.forEach((x) => (lastOf[x.ch] = x.p));
      const days = buckets.map((b, d) => {
        const runs = [];
        b.forEach((x) => { const r = runs[runs.length - 1]; if (r && r.ch === x.ch && r.b === x.p - 1) r.b = x.p; else runs.push({ ch: x.ch, a: x.p, b: x.p }); });
        const parts = runs.map((r) => `شابتر ${r.ch} صـ ${r.a === r.b ? r.a : r.a + "–" + r.b}`);
        const ends = [...new Set(b.filter((x) => lastOf[x.ch] === x.p).map((x) => x.ch))];
        return { t: at(d), kind: "study", pages: b.map((x) => x.p), short: parts.join(" + ") || "مراجعة حرة",
          text: parts.length ? `ذاكر ${parts.join(" + ")} من المذكرة${ends.length ? `، وبعدها امتحان شابتر ${ends.join(" و")} (15 سؤال) والمقالي المتوقع` : ""}` : "مراجعة حرة من كراسة الغلطات",
          extra: ends.length ? "افتح معمل الشابتر وجرّب كل حاجة" : `${Math.max(5, Math.round(s.hours * 6))} فلاش كارد` };
      });
      // Final block: weakest chapters first, simulations, traps, night-before sheet
      const acc = this.chapterAccuracy();
      const weak = CHAPTERS.map((c) => ({ ch: c.ch, r: acc[c.ch] && acc[c.ch].n >= 5 ? acc[c.ch].ok / acc[c.ch].n : 0.8 - c.w / 4 })).sort((a, b) => a.r - b.r).map((x) => x.ch);
      for (let k = 0; k < finalBlock; k++) {
        const lastDay = k === finalBlock - 1, ch = weak[k % weak.length];
        days.push({ t: at(studyDays + k), kind: lastDay ? "night" : "review", pages: [],
          text: lastDay ? "ورقة ليلة الامتحان + «امسك الفخ» كله + نوم بدري" : `مراجعة شابتر ${ch} + كراسة الغلطات + محاكاة كويز`,
          extra: lastDay ? "ماتذاكرش حاجة جديدة" : "محاكاة (15 سؤال)", short: lastDay ? "ليلة الامتحان" : `مراجعة شابتر ${ch}` });
      }
      return days;
    },
    planToday() { const t = today0(); return this.buildPlan().find((x) => x.t === t) || null; },
    planTile() {
      const s = this.planState(); if (!s.start) return "ابدأ خطتك";
      const p = this.planToday(); if (p) return (s.done[p.t] ? "✅ " : "") + esc(p.short);
      return this.daysLeft() > 0 ? "خلصت النهاردة ✅" : "غيّر تاريخ الامتحان";
    },
    planHTML() {
      let s = this.planState();
      if (!s.start && this.daysLeft() > 0) { s.start = isoDay(today0()); save(K.plan, s); s = this.planState(); }
      const days = this.buildPlan(), t = today0(), left = this.daysLeft();
      const fmtD = (ms) => new Date(ms).toLocaleDateString("ar-EG", { weekday: "short", day: "numeric", month: "short" });
      const todayItem = days.find((x) => x.t === t);
      const doneN = days.filter((x) => s.done[x.t]).length;
      const missed = days.filter((x) => x.t < t && !s.done[x.t]).length;
      const perHour = Math.max(0, ...days.map((x) => x.pages.length)) / s.hours;
      return `<div class="st-panel">
        <div class="st-row">
          <label>تاريخ الامتحان <input type="date" class="form-input" value="${esc(s.exam)}" onchange="DIPStudy.setPlan('exam',this.value)"></label>
          <label>ساعات المذاكرة في اليوم <select class="form-select" onchange="DIPStudy.setPlan('hours',this.value)">${[1, 2, 3, 4, 5, 6].map((h) => `<option ${h == s.hours ? "selected" : ""}>${h}</option>`).join("")}</select></label>
        </div>
        ${left < 0 ? `<div class="alert-warning-mini">التاريخ ده عدّى. غيّره لتاريخ امتحانك.</div>` : left === 0 ? `<div class="alert-warning-mini">الامتحان النهاردة. راجع ورقة ليلة الامتحان بس، وربنا يوفقك 💪</div>` : ""}
        ${perHour > 8 ? `<div class="alert-warning-mini">الخطة مزنوقة: لحد ${Math.ceil(perHour)} صفحة في الساعة. زوّد الساعات لو تقدر، أو ركز على شابتر 4 الأول.</div>` : ""}
        ${todayItem ? `<div class="st-today"><span class="badge badge-emerald">النهاردة</span><b>${esc(todayItem.text)}</b><small>${esc(todayItem.extra)}</small>
          <button type="button" class="btn-primary btn-sm" onclick="DIPStudy.toggleDay(${todayItem.t})">${s.done[todayItem.t] ? "✅ خلصتها" : "علّم إنها خلصت"}</button></div>` : ""}
        ${days.length ? `<p class="st-meta">خلصت ${doneN} من ${days.length} يوم${s.covered.length ? ` • وقبلهم ${s.covered.length} صفحة` : ""}${missed ? ` • فاتك ${missed} يوم: <button type="button" class="btn-chip" onclick="DIPStudy.replan()">وزّع اللي فاضل من النهاردة</button>` : ""}</p>
        <details class="st-days" ${this.planOpen ? "open" : ""} ontoggle="DIPStudy.planOpen=this.open"><summary>الخطة كاملة (${days.length} يوم)</summary>
          <ol>${days.map((x) => `<li class="${x.t === t ? "today" : ""} ${s.done[x.t] ? "done" : ""} k-${x.kind}">
            <label><input type="checkbox" ${s.done[x.t] ? "checked" : ""} onchange="DIPStudy.toggleDay(${x.t})"> <span class="st-date">${fmtD(x.t)}</span> <span>${esc(x.text)}</span></label></li>`).join("")}</ol>
        </details>
        <p class="st-note">الترتيب بيبدأ بشابتر 4، وشابتر 5 و 6 واخدين وقت أكتر شوية لأنهم ما اتسألوش لا في الميد ولا في Quiz 1. والأيام الأخيرة مراجعة لأضعف شباترك حسب إجاباتك في المنصة.</p>` : ""}
      </div>`;
    },
    setPlan(k, v) {
      if (k === "exam" && !/^\d{4}-\d\d-\d\d$/.test(v)) return;
      if (k === "exam") return this.replan(v);   // the days change, so keep the finished pages and spread the rest
      const s = this.planState(); s[k] = Number(v); save(K.plan, s); this.mount();
    },
    toggleDay(t) { const s = this.planState(); if (s.done[t]) delete s.done[t]; else s.done[t] = 1; save(K.plan, s); this.mount(); },
    replan(exam) {
      const s = this.planState(), t = today0();
      const finished = this.buildPlan().filter((x) => s.done[x.t]);
      s.covered = [...new Set([...s.covered, ...finished.flatMap((x) => x.pages)])];
      const next = new Date(t); if (s.done[t]) next.setDate(next.getDate() + 1);   // today is already finished
      s.start = isoDay(next.getTime()); s.done = {}; if (exam) s.exam = exam;
      save(K.plan, s); this.mount();
    },

    // ============================================================ mistakes notebook
    mistakesState() {
      // Mistakes made before this notebook existed, or in a chat quiz, are only in the app's own bank: bring them in
      const m = load(K.mistakes, {}), bank = (window.DIPApp && DIPApp.student && DIPApp.student.mistakesBank) || [];
      const missing = bank.filter((id) => !m[id]);
      if (missing.length) { missing.forEach((id) => (m[id] = { wrong: 1, streak: 0, last: Date.now() })); save(K.mistakes, m); }
      return m;
    },
    chName(ch) { return typeof ch === "number" ? "شابتر " + ch : "أرشيف الدكتور القديم"; },
    recordMCQ(q, ok) {
      if (!q || !q.id) return;
      const m = this.mistakesState();
      if (!ok) m[q.id] = { wrong: ((m[q.id] && m[q.id].wrong) || 0) + 1, streak: 0, last: Date.now(), ch: q.chapter };
      else if (m[q.id]) { m[q.id].streak = (m[q.id].streak || 0) + 1; m[q.id].last = Date.now(); if (m[q.id].streak >= 2) delete m[q.id]; }
      save(K.mistakes, m);
      // Keep the app's own mistakes bank in step: an item leaves it only after 2 correct answers in a row
      const app = window.DIPApp;
      if (app && app.student && Array.isArray(app.student.mistakesBank)) {
        const bank = app.student.mistakesBank, at = bank.indexOf(q.id);
        if (m[q.id] && at < 0) bank.push(q.id); else if (!m[q.id] && at >= 0) bank.splice(at, 1); else return;
        if (app.saveStudentProfile) app.saveStudentProfile();
      }
    },
    mistakeItems() {
      const m = this.mistakesState(), byId = {}; (window.DIP_QUESTIONS || []).forEach((q) => (byId[q.id] = q));
      const mcq = Object.keys(m).filter((id) => byId[id]).map((id) => ({ k: "m", q: byId[id], s: m[id] }));
      const scores = load("dip_essay_scores_v1", {});
      const ess = (window.DIP_ESSAYS || []).filter((e) => scores[e.id] != null && scores[e.id] < 1).map((e) => ({ k: "e", e, sc: scores[e.id] }));
      return mcq.concat(ess);
    },
    mistakesHTML() {
      const items = this.mistakeItems();
      if (!items.length) return `<div class="st-panel"><div class="l456-ok">كراستك فاضية 👌 أي سؤال اختياري تغلط فيه، أو مقالي تدي نفسك فيه أقل من الدرجة الكاملة، هيتسجل هنا لوحده، ومش هيخرج غير لما تحله صح مرتين ورا بعض.</div></div>`;
      const byCh = {}; items.forEach((it) => { const ch = it.k === "m" ? it.q.chapter : it.e.chapter; (byCh[ch] = byCh[ch] || []).push(it); });
      const mcqN = items.filter((i) => i.k === "m").length;
      return `<div class="st-panel">
        <div class="btn-row">${mcqN ? `<button type="button" class="btn-primary" onclick="DIPStudy.retestMistakes()"><i class="fa-solid fa-rotate"></i> اختبرني في الاختياري (${mcqN})</button>` : ""}</div>
        ${Object.keys(byCh).sort().map((ch) => `<h4 class="l456-h4">${this.chName(isNaN(ch) ? ch : Number(ch))}</h4><div class="st-mlist">${byCh[ch].map((it) => it.k === "m" ? `
          <div class="st-mitem">${it.q.source === "past_exam" ? `<span class="badge badge-danger">⚠️ دكتور السنة اللي فاتت</span>` : `<span class="badge badge-indigo">صـ ${esc(it.q.page)}</span>`} <b dir="ltr">${esc(it.q.qEn)}</b>
            <small>غلطت فيه ${it.s.wrong} مرة${it.s.streak ? ` • صح ${it.s.streak} من 2` : ""}</small>
            <details><summary>الإجابة والشرح</summary><p dir="ltr">✅ ${esc(it.q.optionsEn[it.q.answer])}</p><p>${esc(it.q.expAr || "")}</p></details></div>` : `
          <div class="st-mitem"><span class="badge badge-amber">مقالي</span> <b dir="ltr">${esc(it.e.question)}</b><small>درجتك: ${it.sc === 0.5 ? "نص" : "صفر"} • صـ ${esc(it.e.pages)}</small>
            <details><summary>الإجابة النموذجية</summary><div class="st-model" dir="ltr">${window.DIPApp && DIPApp.renderEssayMarkdown ? DIPApp.renderEssayMarkdown(it.e.modelAnswer) : esc(it.e.modelAnswer)}</div></details></div>`).join("")}</div>`).join("")}
      </div>`;
    },
    retestMistakes() {
      const m = this.mistakesState(); const pool = (window.DIP_QUESTIONS || []).filter((q) => m[q.id]);
      if (!pool.length || !window.DIPApp) return;
      this.view = null; this.mount();
      DIPApp.startQuizSession(shuffle(pool), `كراسة الغلطات (${pool.length} سؤال) — لازم تحل كل سؤال صح مرتين`, "practice");
    },

    // ============================================================ flashcards (Leitner boxes)
    flashState() { return load(K.flash, {}); },
    dueCards() {   // cards that came back first, then new ones
      const s = this.flashState(), now = Date.now(), due = (c) => (s[c.id] ? s[c.id].due : Infinity);
      return CARDS.filter((c) => !s[c.id] || s[c.id].due <= now).sort((a, b) => (due(a) === due(b) ? 0 : due(a) - due(b)));
    },
    flashFilter: 0,
    flashHTML() {
      const s = this.flashState();
      const due = this.dueCards().filter((c) => !this.flashFilter || c.ch === this.flashFilter);
      const learned = CARDS.filter((c) => s[c.id] && s[c.id].box >= 4).length;
      const c = due[0];
      return `<div class="st-panel">
        <div class="btn-group-wrap l456-chips">${[0, 1, 2, 3, 4, 5, 6].map((ch) => `<button type="button" class="btn-chip ${this.flashFilter === ch ? "active" : ""}" onclick="DIPStudy.flashFilter=${ch};DIPStudy.renderView()">${ch ? "شابتر " + ch : "الكل"}</button>`).join("")}</div>
        <p class="st-meta">فاضل النهاردة: <b>${due.length}</b> • اتحفظ كويس: ${learned} من ${CARDS.length}</p>
        ${c ? `<div class="st-card" id="st-card">
            <span class="badge badge-indigo">شابتر ${c.ch} • صـ ${esc(c.page)}</span>
            <div class="st-card-q">${this.md(c.q)}</div>
            <div class="st-card-a" hidden>${this.md(c.a)}</div>
            <div class="btn-row st-card-btns">
              <button type="button" class="btn-primary" id="st-show" onclick="DIPStudy.showAnswer()">اعرض الإجابة</button>
              <span class="st-grade" hidden>
                <button type="button" class="btn-chip st-bad" onclick="DIPStudy.gradeCard('${c.id}',0)">❌ ماعرفتهاش</button>
                <button type="button" class="btn-chip" onclick="DIPStudy.gradeCard('${c.id}',1)">🤔 بصعوبة</button>
                <button type="button" class="btn-chip st-good" onclick="DIPStudy.gradeCard('${c.id}',2)">✅ عرفتها</button>
              </span>
            </div>
          </div>` : `<div class="l456-ok">🎉 خلصت كروت النهاردة${this.flashFilter ? " في الشابتر ده" : ""}. ارجع بكرة، والكروت اللي غلطت فيها هترجعلك الأول.</div>`}
      </div>`;
    },
    md(s) { return esc(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>"); },
    showAnswer() {
      const card = document.getElementById("st-card"); if (!card) return;
      card.querySelector(".st-card-a").hidden = false; card.querySelector(".st-grade").hidden = false;
      const b = document.getElementById("st-show"); if (b) b.style.display = "none";
      tex(card);
    },
    gradeCard(id, g) {
      const s = this.flashState(); const cur = s[id] || { box: 0 };
      const box = g === 0 ? 1 : g === 1 ? Math.max(1, cur.box) : Math.min(5, Math.max(2, cur.box + 1));
      const wait = g === 1 ? 1 : [0, 0, 2, 4, 8, 14][box];   // days; a missed card comes back after 10 minutes
      s[id] = { box, due: g === 0 ? Date.now() + 10 * 60000 : today0() + wait * DAY };
      save(K.flash, s);
      this.renderView(); this.refreshTiles();
    },

    // ============================================================ catch the trap
    trapIdx: 0, trapOrder: null, trapSide: null,
    trapsHTML() {
      if (!this.trapOrder) { this.trapOrder = shuffle(TRAPS.map((_, i) => i)); this.trapIdx = 0; this.trapScore = 0; this.trapSide = TRAPS.map(() => Math.random() < 0.5); }
      const st = load(K.traps, { best: 0 });
      if (this.trapIdx >= TRAPS.length) {
        const sc = this.trapScore; if (sc > st.best) save(K.traps, { best: sc });
        return `<div class="st-panel"><div class="l456-ok">النتيجة: <b>${sc} / ${TRAPS.length}</b> ${sc === TRAPS.length ? "🏆 مفيش فخ عدّى عليك!" : ""} • أحسن نتيجة: ${Math.max(sc, st.best)}</div>
          <button type="button" class="btn-primary" onclick="DIPStudy.trapOrder=null;DIPStudy.renderView()">العب تاني</button></div>`;
      }
      const t = TRAPS[this.trapOrder[this.trapIdx]], flip = this.trapSide[this.trapOrder[this.trapIdx]];
      const opts = flip ? [["r", t.right], ["w", t.wrong]] : [["w", t.wrong], ["r", t.right]];
      return `<div class="st-panel">
        <p class="st-meta">فخ ${this.trapIdx + 1} من ${TRAPS.length} • النتيجة: ${this.trapScore}</p>
        <div class="st-card"><span class="badge badge-indigo">شابتر ${t.ch} • صـ ${esc(t.page)}</span>
          <div class="st-card-q">${esc(t.q)} أنهي الصح؟</div>
          <div class="st-trap-opts" id="st-trap-opts">${opts.map(([k, v]) => `<button type="button" class="st-trap-opt" data-k="${k}" onclick="DIPStudy.pickTrap(this)">${this.md(v)}</button>`).join("")}</div>
          <div class="st-trap-why" id="st-trap-why" hidden></div>
        </div></div>`;
    },
    pickTrap(btn) {
      const box = document.getElementById("st-trap-opts"); if (!box || box.dataset.done) return;
      box.dataset.done = "1";
      const t = TRAPS[this.trapOrder[this.trapIdx]], ok = btn.dataset.k === "r";
      if (ok) this.trapScore++;
      box.querySelectorAll(".st-trap-opt").forEach((b) => b.classList.add(b.dataset.k === "r" ? "ok" : "bad"));
      const why = document.getElementById("st-trap-why");
      why.hidden = false;
      why.innerHTML = `${ok ? "✅ صح!" : "❌ ده الفخ."} ${this.md(t.why)}<div class="btn-row"><button type="button" class="btn-primary btn-sm" onclick="DIPStudy.trapIdx++;DIPStudy.renderView()">اللي بعده</button></div>`;
      tex(why);
    },

    // ============================================================ quiz simulation
    sim: null, simTimer: null, simScope: "final",
    simPool(scope) {
      const app = window.DIPApp;
      return (window.DIP_QUESTIONS || []).filter((q) => !(app && (app.isRealQuiz(q) || app.isPastExam(q))) && q.source !== "real_quiz" && q.source !== "past_exam" && q.optionsEn.length === 4 && typeof q.chapter === "number"
        && (scope === "quiz1" ? (q.chapter === 4 || (q.chapter === 3 && /sharpen|laplac|unsharp|boost|gradient|sobel|derivative/i.test((q.topic || "") + " " + (q.section || "") + " " + q.qEn))) : true));
    },
    startSim(scope) {
      this.simScope = scope;
      const pool = this.simPool(scope);
      let qs;
      if (scope === "mid") {
        const take = (ch, n) => shuffle(pool.filter((q) => q.chapter === ch)).slice(0, n);
        qs = shuffle(take(1, 5).concat(take(2, 5), take(3, 10)));
      } else if (scope === "quiz1") {
        const c4 = shuffle(pool.filter((q) => q.chapter === 4)).slice(0, 10), c3 = shuffle(pool.filter((q) => q.chapter === 3)).slice(0, 5);
        qs = shuffle(c3.concat(c4));
        if (qs.length < 15) qs = qs.concat(shuffle(pool.filter((q) => !qs.includes(q))).slice(0, 15 - qs.length));
      } else {
        const per = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 3, 6: 2 };
        qs = [];
        Object.keys(per).forEach((ch) => { qs = qs.concat(shuffle(pool.filter((q) => q.chapter === Number(ch))).slice(0, per[ch])); });
        qs = shuffle(qs);
      }
      const dur = (scope === "mid" ? 30 : 10) * 60000;
      this.sim = { qs, ans: qs.map(() => null), i: 0, end: Date.now() + dur, dur, done: false, scope };
      if (this.simTimer) clearInterval(this.simTimer);
      this.simTimer = setInterval(() => this.tick(), 1000);
      this.renderView();
    },
    clock() { const s = Math.max(0, Math.round((this.sim.end - Date.now()) / 1000)); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; },
    tick() {
      if (!this.sim || this.sim.done) { clearInterval(this.simTimer); this.simTimer = null; return; }
      const left = this.sim.end - Date.now();
      const el = document.getElementById("st-timer");
      if (el) { const s = Math.max(0, Math.round(left / 1000)); el.textContent = this.clock(); el.classList.toggle("low", s <= 60); }
      if (left <= 0) this.finishSim(true);
    },
    simHTML() {
      const s = this.sim;
      if (!s) return `<div class="st-panel"><p>امتحان بوقت، ومن غير ما تشوف الإجابة لحد الآخر. الأسئلة كلها 🔮 متوقعة من المنصة (مش أسئلة الدكتور الحقيقية ولا أسئلة الدكتور القديم)، ومختلفة كل مرة. شكل الفاينل الحقيقي مش معروف، فدي تدريب على أسلوب الميد و Quiz 1. الأسئلة الحقيقية نفسها موجودة في مركز الاختبارات.</p>
        <div class="btn-row"><button type="button" class="btn-primary" onclick="DIPStudy.startSim('final')"><i class="fa-solid fa-play"></i> محاكاة الفاينل (الـ 6 شباتر)</button>
        <button type="button" class="btn-secondary" onclick="DIPStudy.startSim('quiz1')">بنفس توزيع Quiz 1 (5 Sharpening + 10 شابتر 4)</button>
        <button type="button" class="btn-secondary" onclick="DIPStudy.startSim('mid')">بنفس شكل الميد (20 سؤال في 30 دقيقة: 5 + 5 + 10 من Ch1–3)</button></div>
        ${this.simHistoryHTML()}</div>`;
      if (s.done) return this.simResultHTML();
      const q = s.qs[s.i];
      const ar = window.DIPApp && DIPApp.langMode === "ar";
      return `<div class="st-panel">
        <div class="st-simbar"><span>سؤال ${s.i + 1} / ${s.qs.length}</span><span class="st-timer" id="st-timer">${this.clock()}</span><span>اتحل ${s.ans.filter((a) => a !== null).length}</span></div>
        <div class="st-card"><div class="st-card-q" dir="ltr">${esc(q.qEn)}</div>${ar && q.qAr ? `<div class="st-card-ar">${esc(q.qAr)}</div>` : ""}
          <div class="st-sim-opts">${q.optionsEn.map((o, k) => `<button type="button" class="st-trap-opt ${s.ans[s.i] === k ? "sel" : ""}" dir="ltr" onclick="DIPStudy.simPick(${k})"><b>${"ABCD"[k]}.</b> ${esc(o)}</button>`).join("")}</div></div>
        <div class="st-simnav">${s.qs.map((_, k) => `<button type="button" class="st-dot ${k === s.i ? "cur" : ""} ${s.ans[k] !== null ? "ans" : ""}" onclick="DIPStudy.simGo(${k})">${k + 1}</button>`).join("")}</div>
        <div class="btn-row"><button type="button" class="btn-secondary" onclick="DIPStudy.simGo(${s.i - 1})" ${s.i ? "" : "disabled"}>السابق</button>
          <button type="button" class="btn-secondary" onclick="DIPStudy.simGo(${s.i + 1})" ${s.i < s.qs.length - 1 ? "" : "disabled"}>التالي</button>
          <button type="button" class="btn-primary" onclick="DIPStudy.finishSim(false)">سلّم</button></div>
      </div>`;
    },
    simPick(k) { if (!this.sim || this.sim.done) return; this.sim.ans[this.sim.i] = k; if (this.sim.i < this.sim.qs.length - 1) this.sim.i++; this.renderView(); this.tick(); },
    simGo(i) { if (!this.sim || i < 0 || i >= this.sim.qs.length) return; this.sim.i = i; this.renderView(); this.tick(); },
    finishSim(timeout) {
      const s = this.sim; if (!s || s.done) return;
      s.done = true; s.timeout = timeout; s.used = Math.min((s.dur || 600000) / 1000, Math.round((Date.now() - (s.end - (s.dur || 600000))) / 1000));
      if (this.simTimer) { clearInterval(this.simTimer); this.simTimer = null; }
      s.score = s.qs.filter((q, k) => s.ans[k] === q.answer).length;
      // Feed the mistakes notebook and the app's answer history
      const app = window.DIPApp;
      s.qs.forEach((q, k) => {
        if (s.ans[k] === null) return;
        const ok = s.ans[k] === q.answer;
        this.recordMCQ(q, ok);
        if (app && app.student) { const prev = app.student.answeredQuestions[q.id] || { attempts: 0 }; app.student.answeredQuestions[q.id] = { correct: ok, attempts: prev.attempts + 1, lastChosen: s.ans[k], ts: Date.now() }; }
      });
      if (app && app.saveStudentProfile) app.saveStudentProfile();
      const h = load(K.sim, []); h.push({ t: Date.now(), scope: s.scope, score: s.score, n: s.qs.length, used: s.used }); save(K.sim, h.slice(-30));
      this.renderView(); this.refreshTiles();
    },
    simResultHTML() {
      const s = this.sim;
      const byCh = {}; s.qs.forEach((q, k) => { const b = (byCh[q.chapter] = byCh[q.chapter] || { ok: 0, n: 0 }); b.n++; if (s.ans[k] === q.answer) b.ok++; });
      const wrong = s.qs.map((q, k) => ({ q, a: s.ans[k] })).filter((x) => x.a !== x.q.answer);
      const pct = Math.round((100 * s.score) / s.qs.length);
      return `<div class="st-panel">
        <div class="l456-ok">النتيجة: <b>${s.score} / ${s.qs.length}</b> (${pct}%) ${s.timeout ? "• الوقت خلص ⏰" : `• في ${Math.floor(s.used / 60)}:${String(s.used % 60).padStart(2, "0")} دقيقة`}</div>
        <div class="st-chbars">${Object.keys(byCh).sort().map((ch) => `<div><span>شابتر ${ch}</span><div class="st-bar"><i style="width:${Math.round((100 * byCh[ch].ok) / byCh[ch].n)}%"></i></div><small>${byCh[ch].ok}/${byCh[ch].n}</small></div>`).join("")}</div>
        ${wrong.length ? `<h4 class="l456-h4">راجع الصفحات دي (${wrong.length})</h4>${wrong.map(({ q, a }) => `<div class="st-mitem"><span class="badge badge-indigo">شابتر ${q.chapter} • صـ ${esc(q.page)}</span>
          <b dir="ltr">${esc(q.qEn)}</b><small dir="ltr">${a === null ? "ماجاوبتش" : "إجابتك: " + esc(q.optionsEn[a])} • ✅ ${esc(q.optionsEn[q.answer])}</small><p>${esc(q.expAr || "")}</p></div>`).join("")}` : ""}
        <p class="st-note">الغلطات اتسجلت في كراسة الغلطات.</p>
        <div class="btn-row"><button type="button" class="btn-primary" onclick="DIPStudy.startSim('${s.scope}')">محاكاة تانية</button><button type="button" class="btn-secondary" onclick="DIPStudy.sim=null;DIPStudy.renderView()">رجوع</button></div>
      </div>`;
    },
    simHistoryHTML() {
      const h = load(K.sim, []); if (!h.length) return "";
      return `<h4 class="l456-h4">آخر محاولاتك</h4><div class="st-hist">${h.slice(-8).reverse().map((x) => `<span class="badge ${x.score / x.n >= 0.8 ? "badge-emerald" : x.score / x.n >= 0.6 ? "badge-amber" : "badge-muted"}">${x.score}/${x.n} • ${x.scope === "quiz1" ? "Quiz 1" : x.scope === "mid" ? "ميد" : "فاينل"} • ${new Date(x.t).toLocaleDateString("ar-EG", { day: "numeric", month: "short" })}</span>`).join("")}</div>`;
    },

    // ============================================================ midterm recall box
    recallHTML() {
      const sent = load(K.recall, 0);
      return `<div class="st-panel">
        <p>الميد مش معانا، فأي حاجة فاكرها منه (سؤال، موضوع، شكل السؤال، حتى كلمة) هتفرق جامد في التوقعات. اكتبها هنا من غير اسمك، وصاحب المنصة هيراجعها قبل ما تتستخدم.</p>
        <label>الشابتر <select id="st-rc-ch" class="form-select"><option value="">مش متأكد</option>${[1, 2, 3, 4, 5, 6].map((c) => `<option value="${c}">شابتر ${c}</option>`).join("")}</select></label>
        <textarea id="st-rc-text" class="form-input st-rc-text" rows="5" maxlength="1000" placeholder="مثال: جه سؤال يقارن بين ILPF و GLPF، وسؤال اختيار عن مكان 1/MN…"></textarea>
        <div class="btn-row"><button type="button" class="btn-primary" id="st-rc-send" onclick="DIPStudy.sendRecall()"><i class="fa-solid fa-paper-plane"></i> ابعت</button></div>
        <div id="st-rc-msg"></div>
        ${sent ? `<p class="st-note">بعت ${sent} مرة قبل كده. شكراً 🙏</p>` : ""}
      </div>`;
    },
    async sendRecall() {
      const ta = document.getElementById("st-rc-text"), msg = document.getElementById("st-rc-msg"), btn = document.getElementById("st-rc-send");
      const text = (ta && ta.value || "").trim(), chapter = (document.getElementById("st-rc-ch") || {}).value || null;
      if (text.length < 3) { msg.innerHTML = `<div class="alert-warning-mini">اكتب حاجة الأول.</div>`; return; }
      if (navigator.onLine === false) { msg.innerHTML = `<div class="alert-warning-mini">محتاج نت عشان تبعت. اللي كتبته لسه في الخانة.</div>`; return; }
      btn.disabled = true;
      try {
        const r = await fetch("/api/recall", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text, chapter: chapter ? Number(chapter) : null }) });
        let data = {}; try { data = await r.json(); } catch (e) {}
        if (r.ok) { ta.value = ""; save(K.recall, load(K.recall, 0) + 1); msg.innerHTML = `<div class="l456-ok">وصلت، شكراً جداً 🙏 لو افتكرت حاجة تانية ابعتها.</div>`; }
        else if (r.status === 404 || r.status === 405 || r.status === 501) msg.innerHTML = `<div class="alert-warning-mini">الصندوق لسه مش متفعّل على السيرفر. جرّب كمان شوية.</div>`;
        else msg.innerHTML = `<div class="alert-warning-mini">${esc(data.error || "حصلت مشكلة، جرّب تاني.")}</div>`;
      } catch (e) { msg.innerHTML = `<div class="alert-warning-mini">النت فصل، جرّب تاني.</div>`; }
      btn.disabled = false;
    }
  };

  window.DIPStudy = T;

  // ---------------- hooks ----------------
  const app = window.DIPApp;
  if (app) {
    const origExam = app.renderExamCenter;
    if (typeof origExam === "function") app.renderExamCenter = function () { const r = origExam.apply(this, arguments); try { T.mount(); } catch (e) { console.error(e); } return r; };
    const origPick = app.selectQuizOption;
    if (typeof origPick === "function") app.selectQuizOption = function (qIdx, optIdx) {
      const qz = this.activeQuiz, before = qz && qz.userAnswers ? qz.userAnswers[qIdx] : undefined;
      const r = origPick.apply(this, arguments);
      try { if (qz && qz.mode === "practice" && qz.questions && before === null && qz.userAnswers[qIdx] === optIdx) { const q = qz.questions[qIdx]; T.recordMCQ(q, optIdx === q.answer); } } catch (e) { console.error(e); }
      return r;
    };
    const origFinish = app.finishActiveQuiz;
    if (typeof origFinish === "function") app.finishActiveQuiz = function () {
      const qz = this.activeQuiz, fresh = qz && !qz.finished;
      const r = origFinish.apply(this, arguments);
      try { if (fresh && qz.mode !== "practice") qz.questions.forEach((q, i) => { if (qz.userAnswers[i] != null) T.recordMCQ(q, qz.userAnswers[i] === q.answer); }); T.refreshTiles(); } catch (e) { console.error(e); }
      return r;
    };
    if (document.getElementById("exams-center-root") && document.getElementById("exams-center-root").children.length) T.mount();
  }
})();
