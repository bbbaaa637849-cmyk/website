// Predicted essay questions for Chapters 4–6 (new professor only), generated from
// predicted_essays_ch4.md / ch5.md / ch6.md. Old-professor data is NOT used here.
// Fields: id, chapter, category [Steps|Compare|Why|Formula], priority [Critical|High|Medium],
// pages, question, whyPredicted, modelAnswer (Markdown + KaTeX LaTeX).

window.DIP_PROFESSOR_DNA = {
 "professor": "Prof. Dr. Mohammed Elmogy",
 "course": "DIP — 2nd year SE & MI, Mansoura FCI 2026/27",
 "evidence": "Midterm Exam – Model 1 (Nov 19, 2026: 20 MCQ × 0.5 في 30 دقيقة) + Quiz 1 – Model 1 (Dec 2, 2026: 15 MCQ في 10 دقايق) — 35 سؤال حقيقي محلولين",
 "coverage": [
  {
   "labelAr": "الميدترم — شابتر 1 (مقدمة)",
   "share": "5 من 20 (Q3, Q6, Q7, Q12, Q19)"
  },
  {
   "labelAr": "الميدترم — شابتر 2 (أساسيات)",
   "share": "5 من 20 (Q5, Q8, Q10, Q11, Q16)"
  },
  {
   "labelAr": "الميدترم — شابتر 3 لحد الـ Smoothing (ص 45–73)",
   "share": "10 من 20"
  },
  {
   "labelAr": "Quiz 1 — شابتر 3 Sharpening (ص 75–89)",
   "share": "5 من 15"
  },
  {
   "labelAr": "Quiz 1 — شابتر 4 لحد الـ Lowpass (ص 93–123)",
   "share": "10 من 15"
  },
  {
   "labelAr": "لسه ما اتسألش خالص",
   "share": "Ch4 من ص 124 (Highpass/Band/Notch) + Ch5 + Ch6"
  }
 ],
 "traits": [
  {
   "titleAr": "كل امتحان بيكمّل من مكان ما اللي قبله وقف",
   "detailAr": "الميد غطّى Ch1 و Ch2 و Ch3 لحد الـ Box/Gaussian (ص 73)، و Quiz 1 بدأ من الـ Sharpening (ص 75) لحد الـ Lowpass (ص 123). **ولا سؤال اتكرر** بين الاتنين. يعني الجزء اللي لسه ما اتسألش (Ch4 من ص 124، Ch5، Ch6) هو الأقرب يتقل في الفاينل."
  },
  {
   "titleAr": "بيقتبس الجملة أو الـ Caption بالحرف",
   "detailAr": "17 من 20 في الميد صيغتهم جملة من المذكرة تقريباً بنصها (زي Q5 صـ 22، Q8 صـ 42، Q13 صـ 64)، وسؤالين كاملين من Captions (Fig. 1.3 في Q6، و Fig. 3.28 في Q15). نفس اللي حصل في Quiz 1."
  },
  {
   "titleAr": "بيسأل من السلايدز كمان، مش المذكرة بس",
   "detailAr": "3 أسئلة في الميد مش في المذكرة: Q2 (Point processing «without any knowledge of its surroundings» — سلايد 7 محاضرة 4)، Q4 (مثال الـ 3×3 average **بنفس أرقام** سلايد 31 والناتج 4.3)، و Q14 (Image subtraction — سلايد 64). ذاكر الجمل والأمثلة المحلولة في السلايدز."
  },
  {
   "titleAr": "المسائل = مثال محلول من السلايدز أو المذكرة بأرقامه",
   "detailAr": "المسألة الوحيدة في الميد (Q4) كانت مثال السلايد نفسه. و Q20 (لفّ الـ kernel 180°) تطبيق مباشر. اتوقع إن أمثلة Ch4–6 المحلولة في السلايدز تيجي بنفس الأرقام."
  },
  {
   "titleAr": "الاختيارات الغلط جاية من نفس الصفحة",
   "detailAr": "الـ Distractors عنده: (1) باقي التقسيمة في نفس الجملة (Q2 Neighborhood/Transform، Q5 المثال الـ reflected)، (2) Captions صور جنبها (Q6: Gamma و UV و Visible)، (3) نفس الرموز بعلاقة غلط ($L=2k$, $k^2$, $\\log_2 k$ في Q11؛ $n_k/(L-1)$ في Q18؛ مكان $1/MN$ في Quiz 1 Q15)، (4) تحويل ناقص (Q20: قلب رأسي بس/أفقي بس/Transpose)، (5) العنصر اللي جنبه في الترتيب (Q19: X-rays جنب Gamma)."
  },
  {
   "titleAr": "بيسأل في نفس المفهوم مرتين",
   "detailAr": "Quiz 1: الـ Polar form (Q4 و Q13) والـ Laplacian (Q5 و Q12). الميد: الـ kernel origin والـ rotation (Q15 و Q20 من صـ 65–67). المفهوم المهم بيتسأل بشكلين."
  },
  {
   "titleAr": "سؤال مركّب: حاجتين في اختيار واحد",
   "detailAr": "الميزة + العيب (Q9)، التعريف + المجموع (Q18). لازم تعرف الحتتين عشان تختار صح، فاحفظ الـ «advantage / disadvantage» و«و إيه قيمته» لكل مفهوم."
  },
  {
   "titleAr": "بيحب القوائم المرقمة والتقسيمات",
   "detailAr": "Q7 من الميد جه من تقسيمة Fig. 1.7 (outputs = images vs attributes)، و Quiz 1 Q7 و Q9 جم من لستة الـ 8 خطوات (ص 112)."
  },
  {
   "titleAr": "المصدر: المذكرة + السلايدز",
   "detailAr": "المواضيع اللي مش في الاتنين (Homomorphic، معادلات Otsu، Hough، LoG) مش متوقع تيجي. الجمل اللي في السلايدز ومش في المذكرة شوفها في «قايمة السلايدز» تحت."
  }
 ],
 "slideWatch": [
  {
   "ch": 4,
   "ref": "محاضرة 6 سلايد 5",
   "pointAr": "Forward transform: spatial → frequency، و Inverse: frequency → spatial. ومميزات الـ frequency domain: «Perform impossible tasks to other ways, perform tasks more quickly, perform low/high pass filtering with a great degree of precision»."
  },
  {
   "ch": 4,
   "ref": "محاضرة 6 سلايد 8",
   "pointAr": "«Four classes of Fourier transform» حسب مقياسين (continuous/discrete × periodic/aperiodic): Fourier Transform (continuous + aperiodic)، Fourier Series (continuous + periodic)، DTFT (discrete + aperiodic)، DFT (discrete + periodic). والاتنين (Series/Transform) بيترجعوا «with no loss of information»."
  },
  {
   "ch": 4,
   "ref": "محاضرة 6 سلايد 25",
   "pointAr": "«Translation has no effect on the magnitude (spectrum) of F(u,v)»."
  },
  {
   "ch": 4,
   "ref": "محاضرة 6 سلايد 30",
   "pointAr": "Separability: الـ 2-D DFT = تطبيق 1-D DFT مرتين ورا بعض: N-point DFT لكل صف، وبعدين M-point DFT لكل عمود."
  },
  {
   "ch": 4,
   "ref": "محاضرة 7 سلايد 6–7",
   "pointAr": "Padding: لو $f$ حجمها $A\\times B$ و $h$ حجمها $C\\times D$: $P \\ge A+C-1$ و $Q \\ge B+D-1$. ولو الاتنين نفس الحجم $M\\times N$ السلايد بيكتب على طول $P=2M$ و $Q=2N$ (نفس Quiz 1 Q7)."
  },
  {
   "ch": 4,
   "ref": "محاضرة 7 سلايد 12 و 25",
   "pointAr": "Ideal «very sharp»، Gaussian «very smooth»، Butterworth في النص. BLPF: n=1 لا ringing ولا قيم سالبة، n=2 ringing خفيف، n=20 زي الـ ILPF، و«order 2 is a good compromise»."
  },
  {
   "ch": 4,
   "ref": "محاضرة 7 سلايد 43 و 46",
   "pointAr": "High-boost لما $k>1$. والفلاتر نوعين: بتشتغل على المستطيل الترددي كله (ILPF, GLPF…) أو على bands/مناطق صغيرة (Band و Notch)."
  },
  {
   "ch": 5,
   "ref": "محاضرة 9 سلايد 5",
   "pointAr": "Enhancement «subjective» و Restoration «objective». مثال السلايد: Contrast stretching = enhancement، وإزالة الـ blur بـ deblurring function = restoration."
  },
  {
   "ch": 5,
   "ref": "محاضرة 9 سلايد 49–58",
   "pointAr": "أمثلة السلايدز المحلولة: Median على salt & pepper لـ 3 passes ورا بعض، أمثلة Max و Min، Alpha-trimmed بـ d=6 (بيشيل d/2 أقل قيم و d/2 أعلى قيم)، و Contraharmonic بـ Q=1.5 و Q=−1.5 على pepper و salt."
  },
  {
   "ch": 6,
   "ref": "محاضرة 10 سلايد 36",
   "pointAr": "Thresholding: الـ histogram فيه قمتين (two peaks) — P1 للـ object و P2 للـ background — والـ threshold بينهم."
  }
 ],
 "noteAr": "الميدترم و Quiz 1 ما اتسألش فيهم ولا سؤال من Ch4 بعد ص 123 ولا من Ch5 ولا Ch6، فتقييم أهمية الأجزاء دي مبني على طريقة سؤاله (35 سؤال حقيقي) مش على أسئلة فعلية منها.",
 "weightRule": "90% الدكتور الحالي — 10% بس من الدكتور القديم كمرجع عام لمستوى الصعوبة. ممنوع الخلط بين الأسلوبين."
};

window.DIP_ESSAY_CHAPTERS = [
 {
  "titleEn": "Filtering in the Frequency Domain",
  "titleAr": "الفلترة في المجال الترددي",
  "pages": "93–141",
  "id": 4,
  "inScopeMd": "- **4.1** Introduction (p. 93) · **4.2** Fourier history (p. 93–95) · **Preliminary concepts:** complex numbers, Fourier series, continuous FT (p. 95–99) · **4.3** 1-D DFT (p. 100–101) · **4.5** 2-D transforms (p. 101–102) · **4.6** DFT properties (p. 102–109) · **4.7** filtering basics and the steps (p. 109–112) · **4.8** lowpass ILPF/GLPF/BLPF plus applications (p. 112–123) · **4.9** highpass, Laplacian, unsharp masking, high-boost and high-frequency emphasis (p. 124–134) · **4.10** bandreject, bandpass and notch (p. 134–141).\n- ⚠️ **Homomorphic filtering is not in the professor's notes.** Chapter 4 ends at notch filtering (p. 141). This file doesn't predict homomorphic questions because nothing in the primary source supports them. There's also no section on the FFT, separability or wraparound error in detail. Those only come up in passing: Table 4.1 (p. 109) and p. 138.",
  "traps": [
   {
    "page": "105",
    "notesSay": "\"spectrum has even symmetry: $F(u,v)=F(-u,-v)$\"",
    "correct": "$\\lvert F(u,v)\\rvert=\\lvert F(-u,-v)\\rvert$ (and $F(u,v)=F^*(-u,-v)$)",
    "why": "Conjugate symmetry applies to $F$. Even symmetry applies to the **spectrum** $\\lvert F\\rvert$."
   },
   {
    "page": "106",
    "notesSay": "$\\lvert F(0,0)\\rvert = MN\\lvert f\\rvert$",
    "correct": "$\\lvert F(0,0)\\rvert = MN\\lvert\\bar f\\rvert$",
    "why": "It's the **average** $\\bar f$, not $f$."
   },
   {
    "page": "112",
    "notesSay": "Step 6: $i=0..M-1,\\ k=0..N-1$",
    "correct": "the array is padded, so $i=0..P-1,\\ k=0..Q-1$",
    "why": "P×Q after padding"
   },
   {
    "page": "135",
    "notesSay": "\"key requirements of a **bandpass** transfer function … must be zero at $C_0$\"",
    "correct": "these are the requirements of a **bandreject** function",
    "why": "A bandpass function equals 1 at $C_0$, not 0."
   },
   {
    "page": "100 / 102",
    "notesSay": "forward DFT has **no** $1/M$ (or $1/MN$). The $1/MN$ goes on the **inverse**.",
    "correct": "keep it that way",
    "why": "This was a distractor in Quiz 1 Q15."
   }
  ],
  "outOfScope": [
   {
    "topic": "Homomorphic filtering",
    "noteAr": "مش موجود في المذكرة خالص. شابتر 4 بيقف عند الـ Notch filtering في ص 141."
   },
   {
    "topic": "FFT algorithm (derivation / complexity)",
    "noteAr": "مش مشروح. بيتذكر بس في Table 4.1 (ص 109)."
   },
   {
    "topic": "Separability & wraparound error in detail",
    "noteAr": "بيتذكروا بشكل عابر بس (ص 109 و 138)، من غير اشتقاق."
   }
  ]
 },
 {
  "titleEn": "Image Restoration and Reconstruction",
  "titleAr": "استعادة الصور وإعادة بنائها",
  "pages": "142–179",
  "id": 5,
  "inScopeMd": "- **Intro** enhancement vs. restoration (p. 142) · **5.1** degradation/restoration model, Eqs. 5-1, 5-2, Fig. 5.1 (p. 142–143) · **5.2** noise models: sources of noise, Gaussian, Rayleigh, Erlang (Gamma), exponential, uniform, salt-and-pepper (impulse), Fig. 5.2, Example 5.1 (Figs. 5.3–5.4), periodic noise (Fig. 5.5) (p. 143–150) · **5.3** restoration with noise only, spatial filtering (p. 150–164):\n  - **I. Mean filters:** arithmetic, geometric, harmonic, contraharmonic + Example 5.2 (Figs. 5.7–5.9)\n  - **II. Order-statistic filters:** median, max, min, midpoint, alpha-trimmed mean + Example 5.3 (Figs. 5.10–5.12)\n  - **Adaptive filters:** adaptive local noise-reduction filter + Example 5.4 (Fig. 5.13); adaptive median filter (levels A/B) + Example 5.5 (Fig. 5.14)\n- **5.4** periodic noise reduction in the frequency domain: notch reject/pass, Eqs. 5-30 to 5-34, Example 5.6 (Figs. 5.15–5.19) (p. 165–169) · **5.5** estimating the degradation function: observation, experimentation, modeling (Hufnagel–Stanley), blind deconvolution (p. 170–172) · **5.6** inverse filtering + Example 5.7 (p. 173–174) · **5.7** Wiener (MMSE) filtering, SNR, MSE, the $K$ approximation + Examples 5.8 and 5.9 (p. 174–179).",
  "traps": [
   {
    "page": "142",
    "notesSay": "\"the more we know about $H$ and **I**\", and the noise term is called $n(x,y)$",
    "correct": "\"about $H$ and $\\eta$\". The noise is $\\eta(x,y)$",
    "why": "Typo. Keep the symbol $\\eta$ in every equation."
   },
   {
    "page": "144",
    "notesSay": "Erlang: \"parameters are such that $a>b$\"",
    "correct": "$a>0$, $b$ a positive integer",
    "why": "Mean $b/a$ and variance $b/a^2$ don't need $a>b$. If he asks for the conditions, write $a>0$ (and mention the notes' wording)."
   },
   {
    "page": "146–147",
    "notesSay": "intensity range $[0,\\,2^{k-1}]$, $0<V<2^{k-1}$, salt value \"$2^{k-1}$\"",
    "correct": "$[0,\\,2^k-1]$, $0<V<2^k-1$, salt $=2^k-1$",
    "why": "For $k=8$: $2^{k-1}=128$ but $2^k-1=255$. The notes themselves give [0, 255] in the same sentence. This is a perfect near-miss distractor."
   },
   {
    "page": "146",
    "notesSay": "S&P noise image is named $h(x,y)$",
    "correct": "it's a noise image, **not** the degradation function $h$",
    "why": "Don't mix it up with $h$ in Eq. 5-1."
   },
   {
    "page": "147",
    "notesSay": "Eq. 5-18: last term $(2^k-1)^2P_s$",
    "correct": "$(2^k-1-\\bar z)^2P_s$",
    "why": "The variance subtracts the mean from every value, including salt. Eq. 5-17 writes $K$ for the value $V$."
   },
   {
    "page": "151",
    "notesSay": "arithmetic mean labeled Eq. **(5-20)**, which is also used for $G=F+N$ on p. 150",
    "correct": "treat them as two equations",
    "why": "Duplicate numbering. Quote the formula, not the number."
   },
   {
    "page": "151, 154",
    "notesSay": "\"filters introduced in Section 3.5 … 3.6\"",
    "correct": "the smoothing (box) filter and median from Chapter 3",
    "why": "These section numbers are from the textbook, not the notes. In the notes, 3.5 is sharpening."
   },
   {
    "page": "160",
    "notesSay": "\"ratio is set to 1 if the condition $\\sigma_\\eta^2\\le\\sigma_{S_{xy}}^2$ occurs\", \"implementation of Eq. (5-28)\"",
    "correct": "ratio is set to 1 when $\\sigma_\\eta^2>\\sigma_{S_{xy}}^2$ (the assumption is **violated**). The equation is 5-29",
    "why": "The notes state the condition backwards. 5-28 is alpha-trimmed."
   },
   {
    "page": "163",
    "notesSay": "\"noise probabilities $P_a$ and/or $P_b$\"",
    "correct": "$P_s$ and $P_p$",
    "why": "Typo"
   },
   {
    "page": "166",
    "notesSay": "Butterworth notch: exponent $n$",
    "correct": "keep $n$ as printed (Ch4 BLPF/BHPF use $2n$)",
    "why": "Same note as in Ch4 D9."
   },
   {
    "page": "172–173",
    "notesSay": "\"Figure 5.20 shows examples (turbulence)\"; \"image in Fig. **5.22(b)** was inverse filtered\"",
    "correct": "turbulence images = **Fig. 5.21**; the input was **Fig. 5.21(b)** ($k=0.0025$)",
    "why": "Wrong figure numbers. Fig. 5.20 is the impulse."
   },
   {
    "page": "173",
    "notesSay": "the centered $H$ with $M/2,N/2$ is mentioned but **not printed**",
    "correct": "$H(u,v)=e^{-k[(u-M/2)^2+(v-N/2)^2]^{5/6}}$",
    "why": "You need it to explain \"The M/2 and N/2 constants are offset values\"."
   },
   {
    "page": "173",
    "notesSay": "\"cutting off values of the ratio $G(u,v)\\ H(u,v)$\"",
    "correct": "$G(u,v)/H(u,v)$",
    "why": "Missing slash"
   },
   {
    "page": "174, 178",
    "notesSay": "captions say \"Restoring Fig. 5.25(b) using Eq. (5-78)\"",
    "correct": "Fig. 5.21(b), Eq. 5-38",
    "why": "Textbook leftovers"
   },
   {
    "page": "177",
    "notesSay": "Eq. 5-44 (spatial SNR): denominator limits $M-1,\\,M-1$",
    "correct": "$\\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1}$",
    "why": "Typo in the limits"
   },
   {
    "page": "177, 178",
    "notesSay": "**two** equations labeled (5-44); Example 5.9 uses \"Eq. (5-45)\"",
    "correct": "5-45 = the Wiener approximation with constant $K$",
    "why": "Duplicate numbering again"
   },
   {
    "page": "177",
    "notesSay": "\"By comparing Figs. 5.20(a) and 5.23(c)\"",
    "correct": "Fig. 5.21(a) (the original)",
    "why": "Wrong figure number"
   },
   {
    "page": "178",
    "notesSay": "Example 5.9: \"the blurred image of Fig. 5.21(b) … $H(u,v)$ from Example 5.7\"",
    "correct": "the Fig. 5.24 caption says **motion blur** + additive noise on a text image",
    "why": "The text and the caption contradict each other. Quote the caption (motion blur)."
   },
   {
    "page": "—",
    "notesSay": "Fig. 5.6 doesn't exist; Figs. 5.20–5.23 captions say just \"FIGURE\"",
    "correct": "—",
    "why": "Don't cite Fig. 5.6."
   }
  ],
  "outOfScope": [
   {
    "topic": "Image reconstruction from projections (CT, Radon, backprojection, Fourier-slice)",
    "noteAr": "كلمة Reconstruction في عنوان الشابتر بس. المذكرة بتقف عند Wiener في ص 179."
   },
   {
    "topic": "Constrained least squares filtering",
    "noteAr": "مش موجود."
   },
   {
    "topic": "Geometric mean filter (restoration filter)",
    "noteAr": "مش موجود. الـ Geometric mean الموجود هو فلتر الـ noise المكاني بس."
   },
   {
    "topic": "Optimum notch filtering",
    "noteAr": "ص 165 بتوعد بيه بس عمره ما ظهر."
   },
   {
    "topic": "Motion-blur transfer function derivation",
    "noteAr": "الـ Motion blur بيظهر في caption الشكل 5.24 بس."
   },
   {
    "topic": "Estimating noise parameters from a flat patch",
    "noteAr": "مش موجود. المذكرة بتقول بس إن σ²η بتتقدّر من صور عينة (ص 160)."
   },
   {
    "topic": "Homomorphic filtering",
    "noteAr": "مش موجود."
   }
  ]
 },
 {
  "titleEn": "Image Segmentation",
  "titleAr": "تقسيم الصور",
  "pages": "180–201",
  "id": 6,
  "inScopeMd": "| Topic | In the notes? | Page |\n|---|---|---|\n| Formal definition: 5 conditions (a)–(e), predicate $Q$ | ✅ | 180–181 |\n| Definitions, applications, three processing levels | ✅ | 183 |\n| Classification: discontinuity / thresholding / region-based (Fig. 6.1) | ✅ | 184 |\n| Point detection (Laplacian masks 4 and 8, then threshold; max−min alternative) | ✅ | 184–185 |\n| Line detection (4 masks, $R=\\max\\lvert R_i\\rvert$, Figs. 6.4–6.7) | ✅ | 186–188 |\n| Edge definition, 4 edge types (step, ramp, line, roof) | ✅ | 188–189 |\n| Gradient: $\\nabla f$, magnitude, direction | ✅ | 189–190 |\n| **Roberts, Prewitt, Sobel** masks + pros/cons (Fig. 6.12) | ✅ | 190–192 |\n| **Canny**: 3 criteria + 5 steps (Fig. 6.13) | ✅ | 192–195 |\n| Global thresholding, $T=(P_1+P_2)/2$, **basic iterative (global) algorithm** | ✅ | 195–197 |\n| Variable thresholding: local vs. adaptive (definitions only) | ✅ | 197 |\n| **Region growing** (3 conditions + 4-step algorithm) | ✅ | 198–199 |\n| **Region splitting and merging (quadtree)** | ✅ | 199–200 |\n| **Watershed** (flooding/dams concept + 6 steps, Fig. 6.17) | ✅ concept only | 200–201 |\n| **Otsu**, optimal thresholding, maximum correlation, clustering, multispectral, multithresholding | ⚠️ **named only in one sentence** (p. 197). No formula, no steps. | 197 |\n| **LoG / Marr–Hildreth**, zero crossings, DoG | ❌ not in Chapter 6 | — |\n| Laplacian as an **edge** detector, first vs. second derivative **in this chapter** | ❌ (the Laplacian only appears for **points**, Fig. 6.2). The derivative comparison is in **Ch3, p. 76–77**. | 76–77, 185 |\n| Hough transform, edge linking, Kirsch/compass masks, diagonal Prewitt/Sobel | ❌ | — |\n| Moving-average thresholding, multiple thresholds, Otsu's $\\sigma_B^2$ | ❌ | — |\n| Watershed mathematics (dam construction by dilation), marker-controlled watershed theory | ❌ (only the 6 MATLAB-style steps) | — |\n| k-means, superpixels, active contours | ❌ | — |\n\nSo of the topics you listed: **Canny ✅, Region Growing ✅, Split & Merge ✅, Watershed ✅ (concept + steps), Basic Global Thresholding ✅, Otsu ❌ (name only), LoG/Marr–Hildreth ❌**.",
  "traps": [
   {
    "page": "180",
    "notesSay": "conditions (b) and (d): \"for $i=0,1,2,\\dots,n$\"",
    "correct": "$i=1,2,\\dots,n$",
    "why": "The regions are $R_1\\dots R_n$. There's no $R_0$."
   },
   {
    "page": "180",
    "notesSay": "\"The symbols ′ and ¨ represent set union and intersection\"",
    "correct": "$\\cup$ and $\\cap$",
    "why": "Scanning garbage in the text."
   },
   {
    "page": "180",
    "notesSay": "\"regions are said to disjoint\"",
    "correct": "\"said to be disjoint\" (not adjacent)",
    "why": "Typo, but the definition of **adjacent** (union is a connected set) matters."
   },
   {
    "page": "181",
    "notesSay": "refers to \"Figure 10.1 (a)–(f)\"",
    "correct": "the figure is **not in the notes** (p. 182 is blank)",
    "why": "Learn the example from the text (constant vs. textured region, $8\\times8$ blocks, standard deviation predicate)."
   },
   {
    "page": "185",
    "notesSay": "caption reads \"Figure 6.4 Fig. 6.3. Point detection\"",
    "correct": "it's **Fig. 6.3**",
    "why": "Fig. 6.4 is the line masks."
   },
   {
    "page": "186 vs. 188",
    "notesSay": "Fig. 6.4: (b) = **135°**, (d) = **45°**. Fig. 6.7 lists the masks in the order horizontal, 45°, vertical, 135°",
    "correct": "the mask with 2s on the **top-left → bottom-right** diagonal is 135° in the notes; the **top-right → bottom-left** one is 45°",
    "why": "The masks are listed in a different order in the two figures. (Gonzalez's book calls the first one \"+45°\" because of his axis convention, so **follow the notes**.)"
   },
   {
    "page": "189–191",
    "notesSay": "the gradient vector is \"denoted by $\\Delta f$\", \"$mag(\\Delta f)$\", \"$\\Delta\\lvert f\\rvert$\"",
    "correct": "$\\nabla f$, $\\lvert\\nabla f\\rvert$",
    "why": "$\\Delta$ is the usual symbol for the **Laplacian**. Mixing them up is a classic near-miss distractor."
   },
   {
    "page": "190, 193",
    "notesSay": "$\\theta=\\tan^{-1}\\!\\big(\\lvert G_y\\rvert/\\lvert G_x\\rvert\\big)$",
    "correct": "write it as printed, but note that the absolute values limit $\\theta$ to $[0^\\circ,90^\\circ]$. The full direction needs the four-quadrant $\\operatorname{atan2}(G_y,G_x)$",
    "why": "Same atan2 point as Ch4 C5."
   },
   {
    "page": "190",
    "notesSay": "Roberts: \"the disadvantage … is its noise sensitivity which is **limited** due to the small kernel\"",
    "correct": "its disadvantage is **high** noise sensitivity, **caused by** the small kernel",
    "why": "The sentence is garbled. Roberts is the **most** noise-sensitive."
   },
   {
    "page": "191",
    "notesSay": "Sobel: \"'2' and '−2' … in the center of the first and third **columns** of the horizontal mask and first and third **rows** of the vertical mask\"",
    "correct": "in Fig. 6.11 the $G_x$ (horizontal-edge) mask has $\\mp2$ in the middle of the first and third **rows**; $G_y$ has them in the middle of the first and third **columns**",
    "why": "The text swaps rows and columns. **Draw the masks from the figure.**"
   },
   {
    "page": "192",
    "notesSay": "\"The Prewitt technique overcomes the problem faced in the Sobel technique due to the absence of the smoothing modules. The operator adds a vector value in order to provide smoothing.\"",
    "correct": "Sobel is the one with **more smoothing** (weight 2 at the center). Prewitt is cheaper/faster but **worse with noise** (p. 191)",
    "why": "The sentence contradicts the notes' own comparison. Don't quote it as a Prewitt advantage."
   },
   {
    "page": "193–194",
    "notesSay": "Canny refers to \"Fig. 6.16a/b\", \"Fig. 6.13c\" and \"Figure **7.13e**\"",
    "correct": "all steps are in **Fig. 6.13 (a)–(f)**",
    "why": "Wrong figure numbers"
   },
   {
    "page": "196",
    "notesSay": "\"calculation of T as in **Eq. 7.9**\"",
    "correct": "Eq. (6.9)",
    "why": "Leftover numbering"
   },
   {
    "page": "195–196",
    "notesSay": "\"it is assumed that objects have **greater** intensity levels than the background\"",
    "correct": "that's an assumption of this text's equation (6.8), not a rule",
    "why": "Objects can be darker. Then the 1/0 labels swap."
   },
   {
    "page": "199",
    "notesSay": "split & merge is introduced as fixing \"the **main** drawback of region growing\", which is **high computational cost**",
    "correct": "p. 199 also lists **two other** \"basic problems\" of region growing: seed selection and choice of similarity criterion",
    "why": "Be ready for \"drawbacks of region growing\" = all three."
   },
   {
    "page": "200",
    "notesSay": "\"all dark areas are analogous to **watershed** and bright areas are analogous to watershed lines\"",
    "correct": "dark areas (low elevation) = **catchment basins**; bright areas (high elevation) = **watershed lines**",
    "why": "Wording slip. The same paragraph says \"dark areas … (catchment basin)\"."
   },
   {
    "page": "200",
    "notesSay": "references \"Figure 6.16\" (catchment basins and watershed lines)",
    "correct": "**Fig. 6.16 is not in the notes**",
    "why": "Describe it in words."
   },
   {
    "page": "197",
    "notesSay": "local thresholding: $T$ depends on the **neighborhood**; adaptive: $T$ is a **function of pixel coordinates**",
    "correct": "keep exactly this pairing",
    "why": "Easy to swap in an MCQ."
   }
  ],
  "outOfScope": [
   {
    "topic": "Otsu's method (formulas / σ²B / steps)",
    "noteAr": "مذكور بالاسم بس في سطر واحد ص 197، من غير أي معادلة."
   },
   {
    "topic": "LoG / Marr–Hildreth / DoG / zero crossings",
    "noteAr": "مش موجودين في شابتر 6."
   },
   {
    "topic": "Laplacian as an edge detector",
    "noteAr": "الـ Laplacian موجود لكشف النقط (Fig. 6.2) بس."
   },
   {
    "topic": "Hough transform, edge linking, Kirsch/compass masks",
    "noteAr": "مش موجودين."
   },
   {
    "topic": "Optimal / multiple / moving-average thresholding",
    "noteAr": "مذكورين بالاسم بس (ص 197)."
   },
   {
    "topic": "Watershed mathematics (dam construction by dilation)",
    "noteAr": "الموجود هو الفكرة والـ 6 خطوات بس (ص 200–201)."
   },
   {
    "topic": "k-means, superpixels, active contours",
    "noteAr": "مش موجودين."
   }
  ]
 }
];

window.DIP_ESSAYS = [
 {
  "id": "ess_ch4_A1",
  "code": "A1",
  "chapter": 4,
  "category": "Steps",
  "priority": "Critical",
  "pages": "112 (steps), 109–110 (basic equation)",
  "question": "List and explain the steps of filtering in the frequency domain (with equations).",
  "whyPredicted": "Quiz 1 Q7 (P = 2M, Q = 2N), Q9 (centering before the DFT and after the IDFT) and Q2 ($D(u,v)$ to the center P/2, Q/2) all come from this one list. It's the most heavily tested block in the chapter.",
  "modelAnswer": "1. Given $f(x,y)$ of size $M\\times N$, choose the padding sizes $P=2M$ and $Q=2N$.\n2. Form the padded image $f_p(x,y)$ of size $P\\times Q$ using **zero, mirror or replicate** padding.\n3. Center the transform: multiply $f_p(x,y)$ by $(-1)^{x+y}$.\n4. Compute the DFT $F(u,v)$ of the image from step 3.\n5. Build a **real, symmetric** transfer function $H(u,v)$ of size $P\\times Q$ centered at $(P/2,\\,Q/2)$.\n6. Multiply element by element: $G(u,v)=H(u,v)\\,F(u,v)$, that is, $G(i,k)=H(i,k)F(i,k)$.\n7. Get the padded filtered image:\n   $$g_p(x,y)=\\Big(\\operatorname{real}\\big[\\mathfrak{F}^{-1}\\{G(u,v)\\}\\big]\\Big)(-1)^{x+y}$$\n8. Extract the $M\\times N$ region from the **top-left quadrant** of $g_p(x,y)$ to get $g(x,y)$.\n- Basic equation (p. 110): $g(x,y)=\\operatorname{Real}\\{\\mathfrak{F}^{-1}[H(u,v)F(u,v)]\\}$.\n- Why $H$ must be symmetric about its center: specifying $H$ is much simpler that way, and it requires $F$ to be centered, which is the reason for step 3 (p. 110).\n- Why we take the real part: the input and $H$ are real and symmetric, so the IDFT should be real. Any imaginary part is a small computational error."
 },
 {
  "id": "ess_ch4_A2",
  "code": "A2",
  "chapter": 4,
  "category": "Steps",
  "priority": "Critical",
  "pages": "103–104 (periodicity, Fig. 4.5), 107 (Example 4.3), 110",
  "question": "Explain how the spectrum is centered, and why it needs to be.",
  "whyPredicted": "Quiz 1 Q9. The professor also likes the Fig. 4.5 captions.",
  "modelAnswer": "- The DFT is infinitely periodic: $F(u,v)=F(u+k_1M,\\,v)=F(u,\\,v+k_2N)=F(u+k_1M,\\,v+k_2N)$.\n- In 1-D, the interval $[0,M-1]$ holds **two half periods that meet at $M/2$**, with the low frequencies at the ends. In 2-D it holds **four quarter periods meeting at $(M/2,N/2)$**. That's why an uncentered spectrum shows bright areas in the **four corners** (Fig. 4.6(b)).\n- Translation property: $f(x,y)e^{j2\\pi(u_0x/M+v_0y/N)}\\Leftrightarrow F(u-u_0,\\,v-v_0)$.\n- Let $(u_0,v_0)=(M/2,N/2)$. The exponential becomes $e^{j\\pi(x+y)}=(-1)^{x+y}$ because $x,y$ are integers:\n  $$f(x,y)(-1)^{x+y}\\Leftrightarrow F(u-M/2,\\;v-N/2)$$\n- This moves $F(0,0)$ to the center of the frequency rectangle, so one complete, contiguous period is shown.\n- After the IDFT, multiply the real part by $(-1)^{x+y}$ again to undo the sign alternation (step 7).\n- For display, use a log transform $\\log(1+\\lvert F(u,v)\\rvert)$ with $c=1$ because the dc term dominates the dynamic range (p. 107)."
 },
 {
  "id": "ess_ch4_A3",
  "code": "A3",
  "chapter": 4,
  "category": "Steps",
  "priority": "High",
  "pages": "132–133",
  "question": "Steps of unsharp masking / high-boost filtering in the frequency domain.",
  "whyPredicted": "It mirrors the Chapter 3 unsharp masking topic, and Quiz 1 already mixed Ch3 sharpening with Ch4. It has a clean derivation.",
  "modelAnswer": "1. Smooth the image: $f_{LP}(x,y)=\\mathfrak{F}^{-1}[H_{LP}(u,v)F(u,v)]$.\n2. Form the mask: $g_{mask}(x,y)=f(x,y)-f_{LP}(x,y)$.\n3. Add the weighted mask: $g(x,y)=f(x,y)+k\\,g_{mask}(x,y)$, where **$k=1$ gives unsharp masking** and **$k>1$ gives high-boost filtering**.\n4. Everything in the frequency domain:\n   $$g(x,y)=\\mathfrak{F}^{-1}\\Big\\{\\big(1+k[1-H_{LP}(u,v)]\\big)F(u,v)\\Big\\}=\\mathfrak{F}^{-1}\\Big\\{\\big[1+k\\,H_{HP}(u,v)\\big]F(u,v)\\Big\\}$$\n5. The bracket $[1+kH_{HP}]$ is the **high-frequency-emphasis** transfer function. The general form is\n   $$g(x,y)=\\mathfrak{F}^{-1}\\big\\{[k_1+k_2H_{HP}(u,v)]F(u,v)\\big\\},\\quad k_1\\ge 0,\\ k_2>0$$\n   $k_1$ offsets the function so the dc term isn't zeroed out, and $k_2$ controls how much the high frequencies contribute."
 },
 {
  "id": "ess_ch4_A4",
  "code": "A4",
  "chapter": 4,
  "category": "Steps",
  "priority": "High",
  "pages": "133–134 (Fig. 4.26)",
  "question": "The pipeline in Example 4.10 (chest X-ray): GHPF, then high-frequency emphasis, then histogram equalization.",
  "whyPredicted": "It's a multi-step example with exact parameters, the kind of note the professor reads (Q11 came from a caption).",
  "modelAnswer": "- Input: a 503×720 chest X-ray with a narrow intensity range, biased toward dark. X-rays can't be focused like optical lenses, so the image is slightly blurred.\n- **Why a Gaussian HPF:** ringing is unacceptable in medical imaging, and the spatial form of a GHPF is also Gaussian, so there's no ringing.\n- $D_0=70$, about **10% of the long image dimension**: enough to sharpen boundaries without over-sharpening noise.\n- GHPF alone (Fig. 4.26(b)): rather featureless, but the edges of the ribs are clear.\n- High-frequency emphasis with $k_1=0.5,\\ k_2=0.75$ (Fig. 4.26(c)): gray-level tonality is restored and features are sharper, though the image is still dark.\n- Histogram equalization (Fig. 4.26(d)): the narrow intensity range makes the image an ideal candidate. Bone structure becomes clear. It's a little noisy, which is typical when an X-ray's gray scale is expanded.\n- **Conclusion:** the combination does better than either method alone. Spatial processing complements frequency-domain filtering."
 },
 {
  "id": "ess_ch4_A5",
  "code": "A5",
  "chapter": 4,
  "category": "Steps",
  "priority": "Medium",
  "pages": "137–141 (Figs. 4.29–4.31)",
  "question": "Steps for removing periodic interference with notch filters (Saturn rings and moiré).",
  "whyPredicted": "Quiz 1 built two questions (Q7, Q9) from a single numbered step list in the notes; numbered procedures like this one are his favourite source.",
  "modelAnswer": "1. Compute the spectrum and find the energy bursts. A pure sine transforms to a **pair of conjugate-symmetric impulses**.\n2. Build a notch reject filter whose notch centers sit on the bursts. For zero phase shift, every notch at $(u_k,v_k)$ needs a partner at $(-u_k,-v_k)$.\n3. Multiply and take the IDFT (using the Section 4.7 procedure). Notch work is often done **interactively, without padding**, because working with the actual DFT outweighs the small wraparound error.\n4. To see the interference itself, use the notch pass filter $H_{NP}=1-H_{NR}$ and take the IDFT (Fig. 4.31).\n- Moiré example: Butterworth notch reject with **$D_0=9$ and $n=4$** for all notch pairs. The radius was chosen by eye to cover the bursts, and $n$ was chosen for sharp transitions.\n- Saturn example (Cassini): the interference was an **AC signal superimposed on the camera video signal just before digitizing**. The fix was a narrow vertical **notch rectangle** starting at the lowest-frequency burst and running along the rest of the vertical axis."
 },
 {
  "id": "ess_ch4_B1",
  "code": "B1",
  "chapter": 4,
  "category": "Compare",
  "priority": "Critical",
  "pages": "113–121 (Table 4.2 on p. 121)",
  "question": "Compare the ideal, Gaussian and Butterworth lowpass filters (equations, behavior, ringing).",
  "whyPredicted": "Quiz 1 Q8 (GLPF = 0.607 at $D_0$) and Q11 (padding in these same examples). It's the main comparison in the chapter.",
  "modelAnswer": "| | ILPF | GLPF | BLPF (order $n$) |\n|---|---|---|---|\n| $H(u,v)$ | $1$ if $D\\le D_0$, $0$ if $D>D_0$ | $e^{-D^2(u,v)/2D_0^2}$ | $\\dfrac{1}{1+[D(u,v)/D_0]^{2n}}$ |\n| Value at $D=D_0$ | sharp jump from 1 to 0 | $e^{-1/2}\\approx 0.607$ | $0.5$ |\n| Transition | very sharp | very smooth | controlled by $n$, sits between the two |\n| Ringing | severe (sinc-like kernel) | **none** (the IDFT of a Gaussian is a Gaussian) | none for $n=1$, imperceptible for $n=2$–3, significant at high $n$. At $n=20$ it looks like the ILPF. |\n| Smoothing at the same $D_0$ | most blurring | least | in between |\n| Practical? | No, but useful for understanding. It can't be built with electronic components, only simulated. | Yes, where no artifact is acceptable (medical) | Yes. **$n=2$–3 is the best compromise.** |\n\n- $D(u,v)=\\big[(u-P/2)^2+(v-Q/2)^2\\big]^{1/2}$.\n- BLPF: a large $n$ approaches the ILPF, and a small $n$ approaches the GLPF (p. 112, 119).\n- The price of the BLPF's extra control over the transition is a possibility of ringing (p. 118).\n- Example 4.6 used $n=2.25$."
 },
 {
  "id": "ess_ch4_B2",
  "code": "B2",
  "chapter": 4,
  "category": "Compare",
  "priority": "High",
  "pages": "124–128 (Table 4.3 on p. 127, Figs. 4.20–4.23)",
  "question": "Compare the ideal, Gaussian and Butterworth highpass filters.",
  "whyPredicted": "Comparison tables let him write near-miss distractors (swap one property between two methods). Every row here is a sentence from the notes.",
  "modelAnswer": "- $H_{HP}(u,v)=1-H_{LP}(u,v)$.\n- IHPF: $0$ if $D\\le D_0$, $1$ if $D>D_0$. GHPF: $1-e^{-D^2/2D_0^2}$. BHPF: $\\dfrac{1}{1+[D_0/D(u,v)]^{2n}}$. Note the ratio flips to $D_0/D$.\n- Spatial kernel: $h_{HP}(x,y)=\\delta(x,y)-h_{LP}(x,y)$, since the IDFT of 1 is a unit impulse. In the center of the ideal kernel's profile there's a bright dot, the impulse.\n- IHPF: the same ringing as the ILPF. In Example 4.7 the blotches inside the strokes of the letter \"a\" are ringing artifacts.\n- The GHPF has a broader \"skirt\" than the BHPF, so **Butterworth spatial kernels are broader than Gaussian ones** (p. 126). This is a caption-level detail.\n- Example 4.7, $D_0=60$, $n=2$: the filters removed about **95% of the image energy**. Everything visible sits in the upper 5%.\n- $D_0=160$: the remaining energy is about **2.5%**, half of the first row, yet boundaries are much cleaner, especially with the Gaussian and Butterworth filters. This is the acceptable result when edge detection matters.\n- All HPFs set the dc term to 0, so the image has no tonality and has negative values. Unscaled, those are clipped to black."
 },
 {
  "id": "ess_ch4_B3",
  "code": "B3",
  "chapter": 4,
  "category": "Compare",
  "priority": "Critical",
  "pages": "112 (step 2), captions of Figs. 4.10, 4.13 and 4.15 (p. 115, 118, 120), 138",
  "question": "Compare zero padding with mirror (and replicate) padding. Why is padding needed at all?",
  "whyPredicted": "Quiz 1 Q11 came straight from these captions. Q7 tests the padding size.",
  "modelAnswer": "- **Why pad:** the DFT implies periodicity, so multiplying transforms gives a **circular (periodic) convolution** (p. 108). Without padding, neighboring periods interfere, which is wraparound error. Pad to $P=2M,\\ Q=2N$.\n- **Zero padding:** adds black (0) borders. A lowpass filter blurs that border into the image and leaves a **dark band at the edges**.\n- **Mirror padding:** reflects the image across its border, so there's no artificial jump in intensity and no dark border. The captions say: \"*We used mirror padding to avoid the black borders characteristic of zero padding.*\"\n- **Replicate padding:** repeats the border pixels. It's another option listed in step 2.\n- Exception (p. 138): notch filtering is often done interactively **without padding**. The convenience outweighs the small wraparound error, and a padded final result can be produced afterwards by adjusting the parameters."
 },
 {
  "id": "ess_ch4_B4",
  "code": "B4",
  "chapter": 4,
  "category": "Compare",
  "priority": "Critical",
  "pages": "114–116 (Figs. 4.10, 4.11), 117, 119–121 (Fig. 4.16), 126, 128",
  "question": "Ringing: what it is, where it comes from, and which filters produce it.",
  "whyPredicted": "It's the conceptual heart of Quiz 1 Q8. Q11 is in the same examples.",
  "modelAnswer": "- Ringing shows up as rippling rings around edges. In Fig. 4.10 it **gets finer in texture as less high-frequency content is removed**, and it's still visible when only 2% of the power is removed.\n- Explanation through the convolution theorem: the IDFT of an ILPF is a **sinc-like** kernel. Filtering means convolving this kernel with every pixel, which acts as an impulse.\n  - The **center lobe** causes the blurring.\n  - The **outer, smaller lobes** cause the ringing.\n- The spread of the kernel is **inversely proportional** to $D_0$. A large $D_0$ makes the kernel approach an impulse, so there's no blurring.\n- Gaussian: no ringing at all. Butterworth: none at $n=1$, mild at $n=2$ (small negative values), significant at higher $n$. The ideal filter has ringing whether it's lowpass or highpass."
 },
 {
  "id": "ess_ch4_B5",
  "code": "B5",
  "chapter": 4,
  "category": "Compare",
  "priority": "High",
  "pages": "110–111 (Figs. 4.7, 4.8), 132–133",
  "question": "Lowpass vs. highpass vs. offset highpass vs. high-frequency emphasis.",
  "whyPredicted": "Comparison tables let him write near-miss distractors (swap one property between two methods). Every row here is a sentence from the notes.",
  "modelAnswer": "- Low frequencies correspond to slowly varying intensities (the walls of a room, a cloudless sky). High frequencies correspond to sharp transitions (edges and noise).\n- LPF: blurs the image. HPF: enhances sharp detail but reduces contrast.\n- The HPF and the \"zero only the dc term\" filter (Fig. 4.7) give a very dark image with an average of zero. Negative values get clipped.\n- **Offset HPF** (Fig. 4.8(c), offset $a=0.85$, height of $H$ = 1): adding a small constant doesn't change the sharpening much, **but it keeps the dc term and preserves tonality**.\n- High-frequency emphasis $[k_1+k_2H_{HP}]$ is the general form of the same idea."
 },
 {
  "id": "ess_ch4_B6",
  "code": "B6",
  "chapter": 4,
  "category": "Compare",
  "priority": "High",
  "pages": "130–131 (Fig. 4.25)",
  "question": "Compare the Laplacian in the spatial domain with the Laplacian in the frequency domain.",
  "whyPredicted": "Quiz 1 asked twice about the spatial Laplacian (Q5, Q12). This is its frequency-domain counterpart.",
  "modelAnswer": "- $H(u,v)=-4\\pi^2(u^2+v^2)$. With respect to the center: $H(u,v)=-4\\pi^2\\big[(u-P/2)^2+(v-Q/2)^2\\big]=-4\\pi^2D^2(u,v)$.\n- $\\nabla^2f(x,y)=\\mathfrak{F}^{-1}[H(u,v)F(u,v)]$, then $g=f+c\\nabla^2f$ with **$c=-1$ because $H$ is negative**.\n- Scaling problem: DFT scaling factors can make $\\nabla^2f$ several orders of magnitude larger than $f$. Normalize $f$ to $[0,1]$ before the DFT, and divide $\\nabla^2f$ by its maximum to bring it into roughly $[-1,1]$.\n- Single expression: $g(x,y)=\\mathfrak{F}^{-1}\\{[1+4\\pi^2D^2(u,v)]F(u,v)\\}$. It's elegant, but it has the same scaling issue, made worse because the normalizing factor is harder to compute.\n- **Why the frequency domain gives a sharper result** (moon image): the spatial kernel (with −8 at the center) covers a very small neighborhood, while the frequency formulation covers **the entire image**."
 },
 {
  "id": "ess_ch4_B7",
  "code": "B7",
  "chapter": 4,
  "category": "Compare",
  "priority": "Medium",
  "pages": "134–138",
  "question": "Bandreject vs. bandpass vs. notch filters (selective filtering).",
  "whyPredicted": "Comparison tables let him write near-miss distractors (swap one property between two methods). Every row here is a sentence from the notes.",
  "modelAnswer": "- Band filters act on a band of frequencies: **bandreject** (removes it) and **bandpass** (passes it). Notch filters act on small regions: **notch reject** and **notch pass**.\n- $H_{BP}=1-H_{BR}$ and $H_{NP}=1-H_{NR}$.\n- Notch filters are \"the most useful of the selective filters\" (p. 137).\n- Building a bandreject from LP + HP: easy for the ideal case (ILPF + IHPF with different cutoffs). For the Gaussian, the sum gives no direct control over $W$, the minimum isn't 0 at $C_0$, and the intersection point can't be found analytically, so it takes trial and error or numerical methods."
 },
 {
  "id": "ess_ch4_C1",
  "code": "C1",
  "chapter": 4,
  "category": "Why",
  "priority": "Critical",
  "pages": "105–106, 109 (Table 4.1 item 7), 110",
  "question": "Why is $F(0,0)$ called the dc component, and why does it dominate the spectrum?",
  "whyPredicted": "It's tied to Quiz 1 Q6 (spectra) and recurs in every HPF discussion.",
  "modelAnswer": "$$F(0,0)=\\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1}f(x,y)=MN\\,\\bar f,\\qquad \\bar f=\\frac{1}{MN}\\sum\\sum f(x,y)=\\frac{1}{MN}F(0,0)$$\n- It's proportional to the **average intensity**. Since $MN$ is large, it's usually the largest term by several orders of magnitude.\n- At the origin $u=v=0$, the frequency is zero, which is \"direct current\" in electrical-engineering terms.\n- Setting it to 0 sets the image average to 0: the image gets darker and has negative values (Fig. 4.7). That's why HPF images lose their tonality."
 },
 {
  "id": "ess_ch4_C2",
  "code": "C2",
  "chapter": 4,
  "category": "Why",
  "priority": "High",
  "pages": "113–115 (Fig. 4.10 caption)",
  "question": "Why is the ideal lowpass filter impractical? What does Example 4.4 tell us about the power that gets removed?",
  "whyPredicted": "Quiz 1 lifted stems almost word for word from explanatory sentences and figure captions; this 'why' is stated explicitly in the notes.",
  "modelAnswer": "- It can't be built with electronic components, and it causes ringing.\n- Fig. 4.10: a 688×688 image, radii **10, 30, 60, 160, 460**, power removed **13.1, 7.2, 4.9, 2.4, 0.6%**.\n- At radius 10 the result is useless (only \"blobs\" remain), so most of the sharp detail sits in the 13% of power that was removed.\n- At $\\alpha=99.4\\%$ the image is close to the original, so the top 0.6% of the power holds very little edge information.\n- Power enclosed by a circle of radius $D_0$:\n  $$P_T=\\sum_{u=0}^{P-1}\\sum_{v=0}^{Q-1}P(u,v),\\qquad \\alpha=100\\Big[\\sum_u\\sum_v P(u,v)/P_T\\Big]$$\n  The sum runs over points inside the circle and on its boundary."
 },
 {
  "id": "ess_ch4_C3",
  "code": "C3",
  "chapter": 4,
  "category": "Why",
  "priority": "Critical",
  "pages": "116–117, 99",
  "question": "Why does the GLPF have no ringing? Explain the inverse relationship between frequency width and spatial width.",
  "whyPredicted": "Quiz 1 lifted stems almost word for word from explanatory sentences and figure captions; this 'why' is stated explicitly in the notes.",
  "modelAnswer": "- The inverse Fourier transform of a Gaussian is a Gaussian. It has no side lobes, so there's no ringing.\n- A narrow transfer function in frequency means a broad spatial kernel, and the reverse (true for both the ILPF and GLPF).\n- The same reciprocal behavior appears in Example 4.1: the zeros of the box function's transform are at multiples of $1/W$, so they're **inversely proportional to the width $W$**.\n- When $D(u,v)=D_0$ the GLPF is at $0.607$ of its maximum (Quiz 1 Q8)."
 },
 {
  "id": "ess_ch4_C4",
  "code": "C4",
  "chapter": 4,
  "category": "Why",
  "priority": "High",
  "pages": "106–107",
  "question": "Explain Fig. 4.6: the spectrum of a rectangle.",
  "whyPredicted": "It's a figure caption full of concepts, the same source type as Quiz Q11.",
  "modelAnswer": "- (b) Uncentered spectrum: bright areas appear in **the four corners** because of periodicity.\n- (c) Centered by multiplying by $(-1)^{x+y}$ before the DFT.\n- (d) After a log transform ($c=1$), detail becomes visible because the dc term was compressing the dynamic range.\n- **Caption trick:** \"*The zero crossings of the spectrum are closer in the vertical direction because the rectangle in (a) is longer in that direction*.\" This is the inverse width relationship again.\n- The right-handed coordinate convention puts the origin of both domains at **the top left**."
 },
 {
  "id": "ess_ch4_C5",
  "code": "C5",
  "chapter": 4,
  "category": "Why",
  "priority": "High",
  "pages": "96, 105",
  "question": "Why do we need the four-quadrant arctangent (atan2) when computing the phase?",
  "whyPredicted": "Quiz Q4 and Q13 both came from this page about complex numbers.",
  "modelAnswer": "- $\\theta=\\arctan(I/R)$ only returns angles in $[-\\pi/2,\\pi/2]$.\n- $R$ and $I$ can be positive or negative independently, so we need the full range $[-\\pi,\\pi]$, which means keeping track of both signs.\n- MATLAB provides `atan2(Imag, Real)` for this. The same applies to the phase spectrum $\\phi(u,v)$."
 },
 {
  "id": "ess_ch4_C6",
  "code": "C6",
  "chapter": 4,
  "category": "Why",
  "priority": "High",
  "pages": "129–130 (Fig. 4.24)",
  "question": "Why choose $D_0$ around 5–10% of the long dimension in Example 4.8 (fingerprint)? Why threshold afterwards?",
  "whyPredicted": "Quiz 1 lifted stems almost word for word from explanatory sentences and figure captions; this 'why' is stated explicitly in the notes.",
  "modelAnswer": "- Image: a smudged 962×1026 thumbprint. Ridge boundaries are high frequency, so the HPF keeps them. Smudges and background are low frequency, so they're attenuated.\n- A **BHPF of order 4 with $D_0=50$**: a sharp but smooth transition, with characteristics between ideal and Gaussian.\n- $D_0$ is about **5% of the long dimension**, close to the origin, so low frequencies are attenuated but **not completely eliminated**, apart from the dc term, which is set to 0. That keeps some of the tonality difference between ridges and background. 5–10% is a good starting point. A large $D_0$ would over-emphasize fine detail and damage the definition of the ridges.\n- Then threshold: negative values go to 0 (black) and the rest to 1 (white). The ridges become clear, and an automated algorithm can follow them more easily."
 },
 {
  "id": "ess_ch4_C7",
  "code": "C7",
  "chapter": 4,
  "category": "Why",
  "priority": "Medium",
  "pages": "120–123 (Figs. 4.17–4.19)",
  "question": "Why do we use lowpass filtering in the three applications (text, faces, satellite)?",
  "whyPredicted": "Quiz 1 lifted stems almost word for word from explanatory sentences and figure captions; this 'why' is stated explicitly in the notes.",
  "modelAnswer": "- **Low-resolution text** (fax, historical records): characters are broken. A GLPF with **$D_0=120$** blurs them and bridges the gaps, which helps machine recognition. It's usually followed by thresholding and thinning.\n- **Faces** (cosmetic processing before printing): GLPF with **$D_0=150$** and **$130$** on a 785×732 image to reduce fine skin lines and blemishes.\n- **VHRR satellite image** (808×754, Gulf of Mexico and Florida): horizontal sensor scan lines. A GLPF with **$D_0=50$** reduces them (\"crude but simple\"). A GLPF with **$D_0=20$** blurs out detail so only large features remain, like Lake Okeechobee, as preprocessing for searching an image bank.\n- Note: the images are padded to double size, so the $D_0$ values reflect the doubled filter size. GLPFs were used for consistency, and BLPFs would give similar results."
 },
 {
  "id": "ess_ch4_C8",
  "code": "C8",
  "chapter": 4,
  "category": "Why",
  "priority": "Medium",
  "pages": "137",
  "question": "Why must notch filters be symmetric in pairs?",
  "whyPredicted": "Quiz 1 lifted stems almost word for word from explanatory sentences and figure captions; this 'why' is stated explicitly in the notes.",
  "modelAnswer": "Zero-phase-shift filters have to be symmetric about the center of the frequency rectangle. A notch at $(u_0,v_0)$ needs a matching notch at $(-u_0,-v_0)$. This also matches the fact that the FT of a sine is a pair of conjugate-symmetric impulses."
 },
 {
  "id": "ess_ch4_C9",
  "code": "C9",
  "chapter": 4,
  "category": "Why",
  "priority": "Critical",
  "pages": "93–95 (Fig. 4.2)",
  "question": "Distinguish the Fourier series from the Fourier transform. Why are they important?",
  "whyPredicted": "It's Quiz 1 Q1 word for word, and an easy essay question to expand.",
  "modelAnswer": "- **Series:** any **periodic** function can be written as a sum of sines and/or cosines of different frequencies, each multiplied by a different coefficient.\n- **Transform:** **non-periodic** functions with finite area under the curve can be written as an **integral** of sines and/or cosines multiplied by a weighting function.\n- Both can be fully recovered by an inverse process **with no loss of information**, so we can work in the frequency domain and come back.\n- History: Fourier was born in 1768 in Auxerre. His memoir was in 1807, his book *La Théorie Analitique de la Chaleur* in 1822. The first application was heat diffusion. The FFT appeared in the early 1960s.\n- Fig. 4.2 caption: the bottom function is the sum of the four functions above it, and the idea was met with skepticism."
 },
 {
  "id": "ess_ch4_D1",
  "code": "D1",
  "chapter": 4,
  "category": "Formula",
  "priority": "Critical",
  "pages": "100, 102, 109 (Table 4.1)",
  "question": "Write the 1-D and 2-D DFT/IDFT pairs and state the conventions.",
  "whyPredicted": "Quiz 1 Q15 tested exactly where the $1/MN$ goes and the sign of the exponent.",
  "modelAnswer": "$$F(u)=\\sum_{x=0}^{M-1}f(x)\\,e^{-j2\\pi ux/M},\\quad u=0,\\dots,M-1 \\qquad f(x)=\\frac{1}{M}\\sum_{u=0}^{M-1}F(u)\\,e^{j2\\pi ux/M}$$\n$$F(u,v)=\\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1}f(x,y)\\,e^{-j2\\pi(ux/M+vy/N)}$$\n$$f(x,y)=\\frac{1}{MN}\\sum_{u=0}^{M-1}\\sum_{v=0}^{N-1}F(u,v)\\,e^{j2\\pi(ux/M+vy/N)}$$\n- Conventions: the forward transform has a **negative** exponent and **no** scaling factor. The inverse has a **positive** exponent and the $1/MN$ factor. $x,y$ are spatial and $u,v$ are frequency, all integers. Some books put the 1/M in front of the inverse (p. 100)."
 },
 {
  "id": "ess_ch4_D2",
  "code": "D2",
  "chapter": 4,
  "category": "Formula",
  "priority": "Critical",
  "pages": "104–105, 109",
  "question": "Spectrum, phase, polar form and power spectrum, plus symmetry.",
  "whyPredicted": "Quiz 1 Q6 (power vs. magnitude).",
  "modelAnswer": "$$F(u,v)=R(u,v)+jI(u,v)=\\lvert F(u,v)\\rvert e^{j\\phi(u,v)}$$\n$$\\lvert F(u,v)\\rvert=\\big[R^2(u,v)+I^2(u,v)\\big]^{1/2},\\qquad \\phi(u,v)=\\arctan\\!\\left[\\frac{I(u,v)}{R(u,v)}\\right]$$\n$$P(u,v)=\\lvert F(u,v)\\rvert^2=R^2(u,v)+I^2(u,v)$$\n- All three are arrays of size $M\\times N$.\n- The FT of a real function is conjugate symmetric: $F(u,v)=F^*(-u,-v)$. So the spectrum is **even**, $\\lvert F(u,v)\\rvert=\\lvert F(-u,-v)\\rvert$, and the phase is **odd**, $\\phi(u,v)=-\\phi(-u,-v)$."
 },
 {
  "id": "ess_ch4_D3",
  "code": "D3",
  "chapter": 4,
  "category": "Formula",
  "priority": "Critical",
  "pages": "95–96",
  "question": "Complex numbers: Cartesian, polar and Euler forms, with an example.",
  "whyPredicted": "It was tested twice (Q4, Q13). That's the strongest repetition signal in the quiz.",
  "modelAnswer": "- $C=R+jI$, $j=\\sqrt{-1}$. Conjugate: $C^*=R-jI$. On the complex plane it's the point $(R,I)$, with the real axis horizontal and the imaginary axis vertical.\n- $C=\\lvert C\\rvert(\\cos\\theta+j\\sin\\theta)$, where $\\lvert C\\rvert=\\sqrt{R^2+I^2}$ is **the length of the vector from the origin to $(R,I)$** and $\\theta$ is **the angle between the vector and the real axis**.\n- Euler: $e^{j\\theta}=\\cos\\theta+j\\sin\\theta$, so $C=\\lvert C\\rvert e^{j\\theta}$.\n- Example: $1+j2=\\sqrt5\\,e^{j\\theta}$ with $\\theta=63.4^\\circ\\approx1.1$ rad.\n- For a complex function: $F(u)=R(u)+jI(u)$, $F^*(u)=R(u)-jI(u)$, $\\lvert F(u)\\rvert=[R(u)^2+I(u)^2]^{1/2}$, $\\theta(u)=\\arctan[I(u)/R(u)]$."
 },
 {
  "id": "ess_ch4_D4",
  "code": "D4",
  "chapter": 4,
  "category": "Formula",
  "priority": "High",
  "pages": "96–98, 101–102",
  "question": "Fourier series and the continuous Fourier transform pair (1-D and 2-D).",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "$$f(t)=\\sum_{n=-\\infty}^{\\infty}c_n\\,e^{j\\frac{2\\pi n}{T}t},\\qquad c_n=\\frac{1}{T}\\int_{-T/2}^{T/2}f(t)\\,e^{-j\\frac{2\\pi n}{T}t}\\,dt,\\quad n=0,\\pm1,\\pm2,\\dots$$\n$$F(\\mu)=\\int_{-\\infty}^{\\infty}f(t)\\,e^{-j2\\pi\\mu t}\\,dt,\\qquad f(t)=\\int_{-\\infty}^{\\infty}F(\\mu)\\,e^{j2\\pi\\mu t}\\,d\\mu$$\n$$F(\\mu)=\\int_{-\\infty}^{\\infty}f(t)\\big[\\cos(2\\pi\\mu t)-j\\sin(2\\pi\\mu t)\\big]dt$$\n$$F(\\mu,\\nu)=\\iint f(t,z)\\,e^{-j2\\pi(\\mu t+\\nu z)}\\,dt\\,dz,\\qquad f(t,z)=\\iint F(\\mu,\\nu)\\,e^{j2\\pi(\\mu t+\\nu z)}\\,d\\mu\\,d\\nu$$\n- Even if $f(t)$ is real, its transform is generally complex.\n- The frequency unit is cycles per unit of the independent variable: Hz if $t$ is in seconds, cycles/meter if $t$ is in meters."
 },
 {
  "id": "ess_ch4_D5",
  "code": "D5",
  "chapter": 4,
  "category": "Formula",
  "priority": "High",
  "pages": "98–99 (Fig. 4.3)",
  "question": "Derive the Fourier transform of a box function (Example 4.1) and state the properties of the result.",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "$$F(\\mu)=\\int_{-W/2}^{W/2}A\\,e^{-j2\\pi\\mu t}dt=\\frac{-A}{j2\\pi\\mu}\\Big[e^{-j\\pi\\mu W}-e^{j\\pi\\mu W}\\Big]=\\frac{A}{j2\\pi\\mu}\\Big[e^{j\\pi\\mu W}-e^{-j\\pi\\mu W}\\Big]=AW\\frac{\\sin(\\pi\\mu W)}{\\pi\\mu W}$$\n- Uses $\\sin\\theta=(e^{j\\theta}-e^{-j\\theta})/2j$. The result is real: $\\operatorname{sinc}(m)=\\sin(\\pi m)/(\\pi m)$, with $\\operatorname{sinc}(0)=1$ and $\\operatorname{sinc}(m)=0$ at the other integers.\n- Spectrum: $\\lvert F(\\mu)\\rvert=AW\\left\\lvert\\dfrac{\\sin(\\pi\\mu W)}{\\pi\\mu W}\\right\\rvert$.\n- Properties: (1) the zeros are inversely proportional to $W$ (at $\\pm1/W, \\pm2/W, \\dots$), (2) the lobes shrink with distance from the origin, (3) the function extends to $\\pm\\infty$."
 },
 {
  "id": "ess_ch4_D6",
  "code": "D6",
  "chapter": 4,
  "category": "Formula",
  "priority": "Medium",
  "pages": "100–101 (Fig. 4.4)",
  "question": "Compute the DFT of 4 samples (Example 4.2). (a short numerical problem can sit inside an essay question)",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "$f(x)=\\{1,2,4,4\\}$, $M=4$.\n$$F(0)=1+2+4+4=11$$\n$$F(1)=\\sum_{x=0}^{3}f(x)e^{-j2\\pi x/4}=1e^{0}+2e^{-j\\pi/2}+4e^{-j\\pi}+4e^{-j3\\pi/2}=1-2j-4+4j=-3+2j$$\n- Similarly $F(2)=1-2+4-4=-1$ and $F(3)=-3-2j$.\n- Inverse check: $f(0)=\\frac14\\sum_u F(u)=\\frac14[11-3+2j-1-3-2j]=\\frac14[4]=1$ ✓."
 },
 {
  "id": "ess_ch4_D7",
  "code": "D7",
  "chapter": 4,
  "category": "Formula",
  "priority": "High",
  "pages": "102–103, 107–109",
  "question": "Translation, periodicity and the convolution theorem.",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "$$f(x,y)e^{j2\\pi(u_0x/M+v_0y/N)}\\Leftrightarrow F(u-u_0,\\,v-v_0),\\qquad f(x-x_0,\\,y-y_0)\\Leftrightarrow F(u,v)e^{-j2\\pi(x_0u/M+y_0v/N)}$$\n- Periodicity: $F(u,v)=F(u+k_1M,v)=F(u,v+k_2N)=F(u+k_1M,v+k_2N)$, and the same holds for $f(x,y)$.\n- 2-D circular convolution: $(f\\star h)(x,y)=\\sum_{m=0}^{M-1}\\sum_{n=0}^{N-1}f(m,n)h(x-m,y-n)$.\n- **Convolution theorem:** $(f\\star h)(x,y)\\Leftrightarrow(F\\cdot H)(u,v)$ and $(f\\cdot h)(x,y)\\Leftrightarrow\\frac{1}{MN}(F\\star H)(u,v)$.\n- This is the foundation of all frequency-domain filtering and the link that makes spatial and frequency filtering equivalent. Since the DFT implies periodicity, the result is a **circular** convolution, which is why we pad.\n- Other Table 4.1 items: separability (1-D DFTs along the rows, then along the columns), and computing the IDFT with a forward DFT algorithm: $MNf^*(x,y)=\\sum\\sum F^*(u,v)e^{-j2\\pi(ux/M+vy/N)}$, then take the conjugate and divide by $MN$."
 },
 {
  "id": "ess_ch4_D8",
  "code": "D8",
  "chapter": 4,
  "category": "Formula",
  "priority": "Medium",
  "pages": "135–136 (Fig. 4.27, Table 4.3 on p. 136)",
  "question": "Derive the Gaussian bandreject transfer function, and state the requirements a bandreject function must meet.",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "- Requirements: (1) values in $[0,1]$, (2) **zero at distance $C_0$** from the center, (3) $W$ can be specified.\n- First attempt (move the zero from $D=0$ to $D=C_0$):\n  $$H(u,v)=1-e^{-\\left[\\frac{(D(u,v)-C_0)^2}{W^2}\\right]}$$\n  It's 0 at $C_0$, behaves like a lowpass below $C_0$ and a highpass above it, and $W$ is proportional to the standard deviation. **The problem:** it isn't always 1 at the origin.\n- Fix (GBRF):\n  $$H(u,v)=1-e^{-\\left[\\frac{D^2(u,v)-C_0^2}{D(u,v)\\,W}\\right]^2}$$\n  At $D=0$ the exponent is infinite, so the exponential goes to 0 and $H=1$.\n- IBRF: $H=0$ if $C_0-\\frac W2\\le D(u,v)\\le C_0+\\frac W2$, otherwise 1.\n- BBRF:\n  $$H(u,v)=\\frac{1}{1+\\left[\\dfrac{D(u,v)W}{D^2(u,v)-C_0^2}\\right]^{2n}}$$\n- Fig. 4.28: 512×512, $C_0=128$, $W=60$, Butterworth of order 1. The Butterworth behavior lies between ideal and Gaussian."
 },
 {
  "id": "ess_ch4_D9",
  "code": "D9",
  "chapter": 4,
  "category": "Formula",
  "priority": "Medium",
  "pages": "137–138",
  "question": "Notch reject filter: general form, distances, and a Butterworth example with 3 notch pairs.",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "$$H_{NR}(u,v)=\\prod_{k=1}^{Q}H_k(u,v)\\,H_{-k}(u,v)$$\n$$D_k(u,v)=\\big[(u-M/2-u_k)^2+(v-N/2-v_k)^2\\big]^{1/2},\\qquad D_{-k}(u,v)=\\big[(u-M/2+u_k)^2+(v-N/2+v_k)^2\\big]^{1/2}$$\n$$H_{NR}(u,v)=\\prod_{k=1}^{3}\\left[\\frac{1}{1+[D_{0k}/D_k(u,v)]^{n}}\\right]\\left[\\frac{1}{1+[D_{0k}/D_{-k}(u,v)]^{n}}\\right],\\qquad H_{NP}=1-H_{NR}$$\n- $H_k$ and $H_{-k}$ are **highpass** functions whose centers have been moved to the notches. $D_{0k}$ is the same within a pair but can differ between pairs.\n- Note: in the notes this example's exponent is written as $n$, not $2n$. Keep it the way it's printed in the notes."
 },
 {
  "id": "ess_ch5_A1",
  "code": "A1",
  "chapter": 5,
  "category": "Steps",
  "priority": "Critical",
  "pages": "162–164 (algorithm p. 162, explanation p. 163, Example 5.5 p. 164)",
  "question": "Write the adaptive median filter algorithm (Level A / Level B) and explain the purpose of each level.",
  "whyPredicted": "It's the only real algorithm in the chapter, and it has a fixed numbered structure. That's the same pattern as the 8-step filtering list that produced Quiz 1 Q7 and Q9. The conditions $z_{\\min}<z_{\\text{med}}<z_{\\max}$ are perfect for near-miss distractors ($\\le$ vs. $<$, $z_{xy}$ vs. $z_{\\text{med}}$).",
  "modelAnswer": "- Notation: $z_{\\min}$, $z_{\\max}$, $z_{\\text{med}}$ = minimum, maximum, median intensity in $S_{xy}$. $z_{xy}$ = intensity at $(x,y)$. $S_{\\max}$ = maximum allowed size of $S_{xy}$. $S_{xy}$ and $S_{\\max}$ are odd integers $>1$.\n- **Level A:** if $z_{\\min}<z_{\\text{med}}<z_{\\max}$, go to Level B. Otherwise increase the size of $S_{xy}$. If $S_{xy}\\le S_{\\max}$, repeat Level A. Otherwise output $z_{\\text{med}}$.\n- **Level B:** if $z_{\\min}<z_{xy}<z_{\\max}$, output $z_{xy}$. Otherwise output $z_{\\text{med}}$.\n- **Purpose of Level A:** decide whether the median is itself an impulse. $z_{\\min}$ and $z_{\\max}$ are treated statistically as \"impulse-like\" values, even if they aren't the extreme values of the image. If the median lies strictly between them, it can't be an impulse.\n- **Purpose of Level B:** decide whether the center pixel is an impulse. If it isn't, keep it unchanged. Leaving these \"intermediate-level\" points alone is what reduces distortion. If $z_{xy}=z_{\\min}$ or $z_{xy}=z_{\\max}$, replace it with $z_{\\text{med}}$, which Level A showed isn't an impulse.\n- If Level A keeps failing, the window grows until $S_{\\max}$. The output $z_{\\text{med}}$ then has **no guarantee** of not being an impulse. Smaller $P_s,P_p$ or a larger $S_{\\max}$ make this premature exit less likely.\n- After each output, the window moves to the next pixel and the algorithm is reinitialized.\n- **Three objectives:** (1) remove salt-and-pepper (impulse) noise, (2) smooth other noise that may not be impulsive, (3) reduce distortion such as excessive thinning or thickening of object boundaries.\n- Option: output $z_{xy}$ instead of $z_{\\text{med}}$ at the end of Level A. The result is slightly less blurred, but it can miss salt (pepper) noise sitting in a constant background with the same value as the pepper (salt)."
 },
 {
  "id": "ess_ch5_A2",
  "code": "A2",
  "chapter": 5,
  "category": "Steps",
  "priority": "Critical",
  "pages": "159–162 (Eq. 5-29 on p. 160; Example 5.4 on p. 160–161; estimate too low/high on p. 162)",
  "question": "Explain the adaptive, local noise-reduction filter: the quantities it uses, the three required behaviors, and the final expression.",
  "whyPredicted": "The three behaviors are a numbered list stated in words, which is exactly the kind of sentence Quiz 1 lifted. The equation has a classic near-miss form: the ratio $\\sigma_\\eta^2/\\sigma_L^2$ upside down, or $+$ instead of $-$.",
  "modelAnswer": "- Quantities: $g(x,y)$ is the noisy value. $\\sigma_\\eta^2$ is the noise variance (the only quantity that must be known a priori). $\\bar z_{S_{xy}}$ is the local mean. $\\sigma_{S_{xy}}^2$ is the local variance.\n- Required behavior:\n  1. If $\\sigma_\\eta^2=0$, return $g(x,y)$ (zero-noise case, $g=f$).\n  2. If $\\sigma_{S_{xy}}^2\\gg\\sigma_\\eta^2$, return a value close to $g(x,y)$. High local variance usually means **edges**, which should be preserved.\n  3. If $\\sigma_{S_{xy}}^2=\\sigma_\\eta^2$, return the arithmetic mean $\\bar z_{S_{xy}}$ (the local area has the same properties as the whole image, so average the noise away).\n- The expression:\n  $$\\hat f(x,y)=g(x,y)-\\frac{\\sigma_\\eta^2}{\\sigma_{S_{xy}}^2}\\Big[g(x,y)-\\bar z_{S_{xy}}\\Big]$$\n- Check: ratio $=0$ gives $g$. Ratio $\\approx0$ gives $\\approx g$. Ratio $=1$ gives $\\bar z_{S_{xy}}$.\n- Assumption: $\\sigma_\\eta^2\\le\\sigma_{S_{xy}}^2$, which is reasonable because the noise is additive and position-independent. In practice $\\sigma_\\eta^2$ is rarely known exactly, so **if $\\sigma_\\eta^2>\\sigma_{S_{xy}}^2$ the ratio is clipped to 1**. That makes the filter nonlinear but prevents negative intensities. The alternative is to allow negatives and rescale, which costs dynamic range.\n- Wrong $\\sigma_\\eta^2$: **too low** means corrections are too small, so the output stays close to the (noisy) input. **Too high** means the ratio clips at 1 more often, so the mean is subtracted more often than it should be.\n- Example 5.4: Gaussian noise, zero mean, variance 1000. A $7\\times7$ arithmetic or geometric mean smooths the noise but blurs heavily. The adaptive filter with $\\sigma_\\eta^2=1000$ gives similar noise reduction but a much sharper image (connector fingers, holes, the eight legs of the dark component). The price is complexity."
 },
 {
  "id": "ess_ch5_A3",
  "code": "A3",
  "chapter": 5,
  "category": "Steps",
  "priority": "High",
  "pages": "150 (Fig. 5.5), 165–169 (Example 5.6, Figs. 5.16–5.19)",
  "question": "Give the steps for removing periodic (sinusoidal) noise with notch filtering, including how to extract the noise pattern.",
  "whyPredicted": "It reuses Ch4 notch material that Quiz 1 hadn't reached yet, and the example comes with long captions (Fig. 5.16 radius = 2 pixels, Fig. 5.18 scan lines).",
  "modelAnswer": "1. Compute and display the centered spectrum of the noisy image. A sinusoid shows up as **a pair of conjugate impulses** (bursts of energy) at the frequencies of the sine.\n2. Locate the bursts. They're symmetric pairs about the center $(M/2,N/2)$.\n3. Build a **notch reject** transfer function with notches centered on the bursts:\n   $$H_{NR}(u,v)=\\prod_{k=1}^{Q}H_k(u,v)\\,H_{-k}(u,v)$$\n   ($H_k,H_{-k}$ are highpass functions moved to $(u_k,v_k)$ and $(-u_k,-v_k)$.) Fig. 5.16(c) uses an ideal notch reject function: 1s with two small circles of 0s, radius 2 pixels.\n4. Multiply and take the inverse DFT. The interference disappears and hidden detail (fiducial marks, rock texture) becomes visible (Fig. 5.16(d)).\n5. To see the noise itself: $H_{NP}=1-H_{NR}$, then filter the input with it (Fig. 5.17: the extracted sinusoidal pattern).\n- **Scan-line case (Fig. 5.18):** nearly horizontal lines mean energy along the **vertical axis** of the DFT, but not as clear bursts. Use a **narrow rectangular notch along the vertical axis that skips the origin**, so the dc term and low frequencies (the intensity differences between smooth areas) survive. The notch pass version gives the noise pattern (Fig. 5.19).\n- Compared with lowpass filtering this reduces scan lines **without blurring**, so unless blurring is wanted, notch filtering is much better."
 },
 {
  "id": "ess_ch5_A4",
  "code": "A4",
  "chapter": 5,
  "category": "Steps",
  "priority": "High",
  "pages": "170–172",
  "question": "Name and explain the three ways to estimate the degradation function. What is blind deconvolution?",
  "whyPredicted": "It's a three-item list with a formula for each item, and the term \"blind deconvolution\" is a ready-made one-line definition, which is his usual pattern.",
  "modelAnswer": "- **(1) Observation:** no knowledge of $H$. Assume a linear, position-invariant process. Pick a small subimage $g_s(x,y)$ with strong signal (high contrast) so noise is negligible. Process it to get the best unblurred estimate $\\hat f_s(x,y)$, then\n  $$H_s(u,v)=\\frac{G_s(u,v)}{\\hat F_s(u,v)}$$\n  From its shape (for example, a Gaussian radial profile) build $H(u,v)$ at full size using position invariance. It's laborious and only used in special cases (an old historical photograph).\n- **(2) Experimentation:** if equipment like the original is available, adjust it until it degrades a similar image the same way. Then image a bright dot of light (an impulse) with the same settings. The FT of an impulse is a constant $A$, so\n  $$H(u,v)=\\frac{G(u,v)}{A}$$\n  The dot is as bright as possible so noise is negligible (Fig. 5.20: impulse and imaged impulse).\n- **(3) Mathematical modeling:** for example Hufnagel–Stanley atmospheric turbulence:\n  $$H(u,v)=e^{-k(u^2+v^2)^{5/6}}$$\n  $k=0.0025$ is severe, $k=0.001$ mild and $k=0.00025$ low turbulence (images $480\\times480$).\n- **Blind deconvolution:** restoring an image with a degradation function **estimated** by any of these methods. The name stresses that the true $H$ is seldom known completely."
 },
 {
  "id": "ess_ch5_A5",
  "code": "A5",
  "chapter": 5,
  "category": "Steps",
  "priority": "Medium",
  "pages": "156–159 (Figs. 5.10–5.12)",
  "question": "Describe Example 5.3: how the order-statistic filters were applied, step by step, and what each step showed.",
  "whyPredicted": "It's a long caption sequence (Fig. 5.10 a–d, Fig. 5.12 a–f), and Quiz 1 took wording from captions.",
  "modelAnswer": "- S&P noise $P_s=P_p=0.1$, then a $3\\times3$ median filter. Pass 1 is a big improvement but some points remain. Pass 2 removes most of them. Pass 3 removes the last few. **Repeated passes blur**, so keep the number of passes low.\n- Max filter on the pepper image (Fig. 5.8(a)) removes pepper but also brightens some dark pixels on the borders of dark objects. Min filter on the salt image (Fig. 5.8(b)) does better, but light objects shrink and dark ones grow (connector fingers).\n- Uniform noise (variance 800, zero mean) plus S&P $P_s=P_p=0.1$, filtered with $5\\times5$ filters: arithmetic and geometric mean do poorly (especially geometric) because of the impulses. Median and alpha-trimmed ($d=6$) do much better, with alpha-trimmed slightly better: it approaches the median for large $d$ but keeps some smoothing."
 },
 {
  "id": "ess_ch5_B1",
  "code": "B1",
  "chapter": 5,
  "category": "Compare",
  "priority": "Critical",
  "pages": "142 (opening paragraph)",
  "question": "Compare image enhancement with image restoration.",
  "whyPredicted": "It's the first paragraph of the chapter and a pure definition comparison. Quiz 1 copied opening definitions almost word for word. It's also the comparison you explicitly asked about.",
  "modelAnswer": "| | Enhancement | Restoration |\n|---|---|---|\n| Goal | improve the image in some predefined sense | improve the image in some predefined sense (same) |\n| Nature | **largely subjective** (what looks better to a viewer) | **for the most part objective** |\n| Knowledge used | no model of how the image was degraded | **a priori knowledge of the degradation phenomenon** |\n| Method | heuristic manipulation (contrast, sharpening…) | **model the degradation and apply the inverse process** to recover the original |\n| Typical tools | histogram processing, sharpening, emphasis filters | noise models, mean/order-statistic/adaptive filters, notch, inverse and Wiener filters |\n- The two overlap: the same filter (for example the arithmetic mean = box filter) can serve both purposes."
 },
 {
  "id": "ess_ch5_B2",
  "code": "B2",
  "chapter": 5,
  "category": "Compare",
  "priority": "Critical",
  "pages": "147–148 (sources), 152–158 (filter results), 162 (adaptive median rule of thumb)",
  "question": "Noise types: for each noise model, state where it arises and which filter from the notes suits it best.",
  "whyPredicted": "\"Which filter is best for which noise\" combines several sentences that each look like a quiz stem (\"works well for salt but fails for pepper\", \"Q>0 eliminates pepper\"). This is the comparison you asked about.",
  "modelAnswer": "| Noise | Where it arises (p. 147–148) | Best filter in the notes | Page |\n|---|---|---|---|\n| Gaussian | electronic circuit noise, sensor noise from poor illumination and/or high temperature | arithmetic / **geometric** mean (geometric loses less detail); midpoint; **adaptive local** filter (sharpest) | 152–153, 156, 160–161 |\n| Rayleigh | range imaging | random-noise filters (mean family). The notes give no specific example. | 147 |\n| Erlang (Gamma), exponential | laser imaging | random-noise filters. No specific example. | 147 |\n| Uniform | least descriptive of practice; basis of random number generators in simulations | arithmetic/geometric mean, **midpoint** | 148, 153, 156 |\n| Salt-and-pepper (impulse) | quick transients such as faulty switching | **median** (low density, $P_s,P_p<0.2$); **adaptive median** (higher density, 0.25) | 155–157, 162–164 |\n| Pepper only | — | **max** filter; contraharmonic $Q>0$ | 152, 155 |\n| Salt only | — | **min** filter; contraharmonic $Q<0$; harmonic mean | 152, 156 |\n| Mixed (S&P + Gaussian/uniform) | — | **alpha-trimmed mean** | 156, 158 |\n| Periodic | electrical/electromechanical interference during acquisition (the only spatially dependent noise in the chapter) | **notch** filtering in the frequency domain | 150, 165 |\n\n- Warning: the harmonic mean **fails for pepper**. The contraharmonic **can't** do salt and pepper at the same time, and choosing the wrong sign for $Q$ is disastrous (Fig. 5.9)."
 },
 {
  "id": "ess_ch5_B3",
  "code": "B3",
  "chapter": 5,
  "category": "Compare",
  "priority": "Critical",
  "pages": "151–154",
  "question": "Compare the four mean filters (arithmetic, geometric, harmonic, contraharmonic): equations, behavior and limitations.",
  "whyPredicted": "Four close formulas side by side is the ideal setup for near-miss distractors (Quiz 1 Q15 style). The two special cases of the contraharmonic ($Q=0$ and $Q=-1$) are the kind of \"reduces to\" fact he likes to ask.",
  "modelAnswer": "$$\\text{Arithmetic: }\\hat f(x,y)=\\frac{1}{mn}\\sum_{(r,c)\\in S_{xy}}g(r,c)$$\n$$\\text{Geometric: }\\hat f(x,y)=\\Bigg[\\prod_{(r,c)\\in S_{xy}}g(r,c)\\Bigg]^{\\frac{1}{mn}}$$\n$$\\text{Harmonic: }\\hat f(x,y)=\\frac{mn}{\\displaystyle\\sum_{(r,c)\\in S_{xy}}\\frac{1}{g(r,c)}}$$\n$$\\text{Contraharmonic: }\\hat f(x,y)=\\frac{\\displaystyle\\sum_{(r,c)\\in S_{xy}}g(r,c)^{Q+1}}{\\displaystyle\\sum_{(r,c)\\in S_{xy}}g(r,c)^{Q}}$$\n\n| Filter | Behavior | Limitation |\n|---|---|---|\n| Arithmetic | = box filter of Ch3, kernel coefficients $1/mn$; smooths local variations, noise reduced **by blurring** | blurs detail |\n| Geometric | smoothing comparable to arithmetic but **loses less detail** (sharper connector fingers, Fig. 5.7(d)) | bad with impulse/pepper noise (a 0 in the product) |\n| Harmonic | works well for **salt** and for Gaussian-like noise | **fails for pepper** |\n| Contraharmonic (order $Q$) | $Q>0$ eliminates **pepper**; $Q<0$ eliminates **salt** | can't do both at once; you must know whether the noise is dark or light, and a wrong sign is disastrous (Fig. 5.9) |\n\n- Special cases: $Q=0$ gives the **arithmetic** mean. $Q=-1$ gives the **harmonic** mean.\n- Example 5.2: Gaussian noise with zero mean and variance 400, $3\\times3$ filters: the geometric result is sharper than the arithmetic one. Pepper/salt with probability 0.1: $Q=1.5$ cleans pepper (better background, but slightly thins and blurs the dark areas); $Q=-1.5$ cleans salt (the opposite trade-off).\n- General rule (p. 153): arithmetic and geometric (especially geometric) suit random noise like Gaussian or uniform. The contraharmonic suits impulse noise."
 },
 {
  "id": "ess_ch5_B4",
  "code": "B4",
  "chapter": 5,
  "category": "Compare",
  "priority": "Critical",
  "pages": "154–158",
  "question": "Compare the order-statistic filters (median, max, min, midpoint, alpha-trimmed) with the mean filters.",
  "whyPredicted": "It's the same comparison structure as B3. It also contains percentile facts (median = 50th, max = 100th, min = 0th), which are ideal single-fact quiz stems.",
  "modelAnswer": "- Order-statistic filters are **nonlinear**. Their response depends on ranking the pixels in $S_{xy}$, not on a weighted sum.\n$$\\hat f=\\operatorname*{median}_{(r,c)\\in S_{xy}}\\{g(r,c)\\},\\quad \\hat f=\\max_{(r,c)\\in S_{xy}}\\{g(r,c)\\},\\quad \\hat f=\\min_{(r,c)\\in S_{xy}}\\{g(r,c)\\}$$\n$$\\text{Midpoint: }\\hat f(x,y)=\\frac{1}{2}\\Big[\\max_{(r,c)\\in S_{xy}}\\{g(r,c)\\}+\\min_{(r,c)\\in S_{xy}}\\{g(r,c)\\}\\Big]$$\n$$\\text{Alpha-trimmed: }\\hat f(x,y)=\\frac{1}{mn-d}\\sum_{(r,c)\\in S_{xy}}g_R(r,c)$$\n\n| Filter | Percentile / idea | Best for | Side effect |\n|---|---|---|---|\n| Median | 50th percentile; center pixel included | bipolar **and** unipolar impulse noise; much less blurring than linear smoothing of similar size | repeated passes blur |\n| Max | 100th percentile | **pepper** (finds brightest points, erodes dark regions next to bright areas) | removes dark pixels from the borders of dark objects |\n| Min | 0th percentile | **salt** (finds darkest points, erodes light regions next to dark areas) | light objects shrink, dark objects grow |\n| Midpoint | order statistics **+** averaging | randomly distributed noise: **Gaussian or uniform** | — |\n| Alpha-trimmed | delete the $d/2$ lowest and $d/2$ highest, average the remaining $mn-d$ | **mixed noise** (S&P + Gaussian) | — |\n\n- Alpha-trimmed limits: $d\\in[0,\\,mn-1]$. $d=0$ gives the **arithmetic mean**. $d=mn-1$ gives the **median**.\n- Versus the mean filters: mean filters reduce noise by averaging, so impulses pull the average and spread out. Ranking discards extreme values, which is why the median beats the mean filters on impulse noise (Fig. 5.12)."
 },
 {
  "id": "ess_ch5_B5",
  "code": "B5",
  "chapter": 5,
  "category": "Compare",
  "priority": "Critical",
  "pages": "173–179 (Examples 5.7, 5.8, 5.9)",
  "question": "Compare inverse filtering with Wiener (minimum mean square error) filtering.",
  "whyPredicted": "These are the two headline methods at the end of the chapter, with a dedicated example literally titled \"Comparison of deblurring by inverse and Wiener filtering\". Two related formulas, one of which reduces to the other, are the same pattern as Quiz 1's paired questions. This is the comparison you asked about.",
  "modelAnswer": "| | Inverse filter | Wiener filter |\n|---|---|---|\n| Formula | $\\hat F=\\dfrac{G}{H}$ | $\\hat F=\\left[\\dfrac{1}{H}\\dfrac{\\lvert H\\rvert^2}{\\lvert H\\rvert^2+S_\\eta/S_f}\\right]G$ |\n| Uses noise? | **no** explicit provision for noise | uses $H$ **and** the statistics of the noise (power spectra) |\n| Basis | divide out the degradation | images and noise as random variables; minimize $e^2=E\\{(f-\\hat f)^2\\}$ |\n| Zeros / small $H$ | $N/H$ blows up and dominates $F$ | no problem unless the **whole denominator** is zero |\n| Practical fix | limit the frequencies to a radius near the origin (Butterworth LPF of order 10, best radius ≈ 70) | replace $S_\\eta/S_f$ with a constant $K$ chosen interactively |\n| Relationship | — | if the noise is zero, $S_\\eta=0$ and Wiener **reduces to the inverse filter** |\n| Results | full inverse is useless (Fig. 5.22(a)), radially limited is acceptable | very close to the original (Fig. 5.23(c)); with heavy noise it's imperfect but readable (Fig. 5.24) |\n\n- Example 5.9: reducing the noise variance by one order of magnitude had **little effect on the inverse filter**, but the Wiener result improved considerably. Even with the noise reduced by five orders, the inverse result still shows the text through a \"curtain\" of noise, while Wiener is excellent."
 },
 {
  "id": "ess_ch5_B6",
  "code": "B6",
  "chapter": 5,
  "category": "Compare",
  "priority": "High",
  "pages": "150–151, 165",
  "question": "Spatial filtering vs. frequency-domain filtering for noise: when do we use each?",
  "whyPredicted": "It's a short conceptual comparison taken straight from the transition sentences between 5.3 and 5.4.",
  "modelAnswer": "- Noise only: $g=f+\\eta$ and $G=F+N$. The noise is generally unknown, so subtracting it isn't an option.\n- **Random additive noise:** spatial filtering is the method of choice (mean, order-statistic, adaptive filters), using the same mechanics as Chapter 3.\n- **Periodic noise:** it shows up as concentrated bursts of energy in the FT at the interference frequencies, so it's filtered in the frequency domain with selective filters. The tool of choice is the **notch filter**. Sometimes $N(u,v)$ can be estimated from the spectrum and subtracted, but that's the exception.\n- Caution (p. 150): an **impulse in the frequency domain** (a spike in the spectrum) is not the same thing as **impulse noise** (salt and pepper) in the spatial domain."
 },
 {
  "id": "ess_ch5_B7",
  "code": "B7",
  "chapter": 5,
  "category": "Compare",
  "priority": "High",
  "pages": "158, 160–164",
  "question": "Compare the two adaptive filters with their non-adaptive counterparts.",
  "whyPredicted": "Comparison tables let him write near-miss distractors (swap one property between two methods). Every row here is a sentence from the notes.",
  "modelAnswer": "- Non-adaptive filters are applied the same way everywhere, **regardless of how image characteristics vary**. Adaptive filters change their behavior according to the statistics inside $S_{xy}$. They perform better at the cost of **more complexity**.\n- Adaptive local filter vs. arithmetic/geometric mean (Example 5.4, $7\\times7$): same noise reduction, much sharper, because it hardly touches high-variance (edge) areas.\n- Adaptive median vs. standard median (Example 5.5, $P_s=P_p=0.25$, which is 2.5× the noise in Fig. 5.10(a)): a $7\\times7$ median (the smallest that removes most impulses) breaks the connector fingers. The adaptive median with $S_{\\max}=7$ removes noise just as well but keeps the white feed-through holes and the eight-legged component. The standard median replaces **every** pixel, while the adaptive one changes only the impulses.\n- The standard median works well when $P_s,P_p<0.2$. The adaptive median handles larger probabilities. Choose $S_{\\max}$ by first experimenting with standard median sizes to get a visual baseline."
 },
 {
  "id": "ess_ch5_C1",
  "code": "C1",
  "chapter": 5,
  "category": "Why",
  "priority": "Critical",
  "pages": "142–143",
  "question": "Explain the degradation/restoration model (Fig. 5.1) in both domains.",
  "whyPredicted": "These are \"the foundation for most of the restoration material in this chapter\" (the notes' words). It's a block diagram with a caption, and the convolution theorem is the same theorem Quiz 1 drew on in Ch4.",
  "modelAnswer": "- Degradation: an operator $H$ acts on $f(x,y)$ and additive noise $\\eta(x,y)$ is added, giving $g(x,y)$. Restoration: filter(s) produce the estimate $\\hat f(x,y)$, which should be as close as possible to $f$. The more we know about $H$ and $\\eta$, the closer it gets.\n- If $H$ is linear and position-invariant:\n  $$g(x,y)=(h\\star f)(x,y)+\\eta(x,y)$$\n  $$G(u,v)=H(u,v)F(u,v)+N(u,v)$$\n  where $h(x,y)$ is the spatial representation of the degradation function and $\\star$ is convolution. The frequency form follows from the **convolution theorem**. Capital letters are Fourier transforms.\n- Plan of the chapter: 5.2–5.4 deal with **noise only** ($H$ = identity). From 5.5 on, both $h$ and $\\eta$ are present."
 },
 {
  "id": "ess_ch5_C2",
  "code": "C2",
  "chapter": 5,
  "category": "Why",
  "priority": "High",
  "pages": "143–144",
  "question": "Why is the Gaussian model used so often? What do the 0.68 and 0.95 figures mean?",
  "whyPredicted": "It's a single sentence with numbers, the kind of fact Quiz 1 turned into an MCQ.",
  "modelAnswer": "- Because of its **mathematical tractability** in both the spatial and frequency domains. It's so convenient that it's used even where it's only marginally applicable.\n- $$p(z)=\\frac{1}{\\sqrt{2\\pi}\\,\\sigma}\\,e^{-\\frac{(z-\\bar z)^2}{2\\sigma^2}},\\qquad -\\infty<z<\\infty$$\n- About **68%** of values lie in $[\\bar z-\\sigma,\\ \\bar z+\\sigma]$ and about **95%** in $[\\bar z-2\\sigma,\\ \\bar z+2\\sigma]$. The peak is $\\frac{1}{\\sqrt{2\\pi}\\sigma}$ and it drops to $\\frac{0.607}{\\sqrt{2\\pi}\\sigma}$ at $\\bar z\\pm\\sigma$ (Fig. 5.2(a))."
 },
 {
  "id": "ess_ch5_C3",
  "code": "C3",
  "chapter": 5,
  "category": "Why",
  "priority": "High",
  "pages": "148–149",
  "question": "Explain Example 5.1 / Figs. 5.3–5.4: why that test pattern, and what the histograms show.",
  "whyPredicted": "It's caption-heavy, and the conclusion (\"only salt-and-pepper is visually identifiable\") is a quotable sentence.",
  "modelAnswer": "- The test pattern is made of simple constant areas spanning black to near-white in **only three increments**, which makes it easy to analyze the noise visually.\n- Each of the six noise types was added with parameters chosen so the three histogram peaks **start to merge**. The noise is visible but the structure isn't hidden.\n- The histograms closely match the PDFs in Fig. 5.2.\n- Apart from slightly different overall intensity, the first five noisy images look almost the same even though their histograms differ a lot. **Only salt-and-pepper (Fig. 5.4(i)) is visually indicative of its noise type.**\n- The S&P histogram has **no peak for $V$**, because $V$ only means \"leave the pixel unchanged\" during noise creation. The 0 and $2^k-1$ peaks are drawn slightly displaced so they don't blend with the page background."
 },
 {
  "id": "ess_ch5_C4",
  "code": "C4",
  "chapter": 5,
  "category": "Why",
  "priority": "Critical",
  "pages": "173–174 (Fig. 5.22)",
  "question": "Why does the inverse filter fail even when $H$ is known exactly? Explain Example 5.7 and the role of the cutoff radius.",
  "whyPredicted": "It's the central \"why\" of the deblurring half of the chapter, it has a full caption sequence, and the numbers (40/70/85, order 10) are quiz-ready.",
  "modelAnswer": "$$\\hat F(u,v)=\\frac{G(u,v)}{H(u,v)}=F(u,v)+\\frac{N(u,v)}{H(u,v)}$$\n- Even with the exact $H$, $F$ can't be recovered because **$N(u,v)$ is unknown**.\n- Where $H$ is zero or very small, $N/H$ **dominates** $F$.\n- Example 5.7: $H$ = turbulence model with $k=0.0025$, centered with the $M/2,N/2$ offsets ($M=N=480$, no padding):\n  $$H(u,v)=e^{-k\\left[(u-M/2)^2+(v-N/2)^2\\right]^{5/6}}$$\n  A Gaussian-shaped function has **no zeros**, yet its values far from the center get so small that full inverse filtering is useless (Fig. 5.22(a)).\n- Fix: apply the ratio only near the origin, cutting it off with a **Butterworth lowpass of order 10** (sharp but smooth transition). Radius 40 is blurred, **≈70 is best**, 85 shows the image behind a \"curtain\" of noise, and larger radii look more and more like (a)."
 },
 {
  "id": "ess_ch5_C5",
  "code": "C5",
  "chapter": 5,
  "category": "Why",
  "priority": "High",
  "pages": "152–154",
  "question": "Why is the contraharmonic sign so important? Explain Fig. 5.9.",
  "whyPredicted": "Quiz 1 lifted stems almost word for word from explanatory sentences and figure captions; this 'why' is stated explicitly in the notes.",
  "modelAnswer": "- With $Q>0$, large values are emphasized by $g^{Q+1}/g^{Q}$, so dark (pepper) pixels are suppressed. With $Q<0$, small values dominate, so bright (salt) pixels are suppressed.\n- Fig. 5.9(a): the pepper image filtered with $Q=-1.5$ makes the pepper worse. Fig. 5.9(b): the salt image filtered with $Q=1.5$ makes the salt worse. \"The results of choosing the wrong sign for $Q$ can be disastrous.\"\n- So you must know **in advance** whether the noise is dark or light. The order-statistic and adaptive filters that follow remove this shortcoming."
 },
 {
  "id": "ess_ch5_C6",
  "code": "C6",
  "chapter": 5,
  "category": "Why",
  "priority": "High",
  "pages": "175–176",
  "question": "Why does the Wiener filter avoid the zero problem? What do the seven terms mean?",
  "whyPredicted": "Quiz 1 lifted stems almost word for word from explanatory sentences and figure captions; this 'why' is stated explicitly in the notes.",
  "modelAnswer": "- In the first form the denominator is $S_f\\lvert H\\rvert^2+S_\\eta$. It is zero only if **the whole denominator** is zero at the same $(u,v)$, not just $H$.\n- Terms: (1) $\\hat F$ = FT of the estimate of the undegraded image; (2) $G$ = FT of the degraded image; (3) $H$ = degradation transfer function (FT of the spatial degradation); (4) $H^*$ = complex conjugate of $H$; (5) $\\lvert H\\rvert^2=H^*H$; (6) $S_\\eta=\\lvert N\\rvert^2$ = power spectrum of the noise; (7) $S_f=\\lvert F\\rvert^2$ = power spectrum of the undegraded image.\n- The filter is the bracketed term. Other names: **minimum mean square error filter** or **least square error filter** (N. Wiener, 1942). The spatial result is the inverse FT of $\\hat F$."
 },
 {
  "id": "ess_ch5_C7",
  "code": "C7",
  "chapter": 5,
  "category": "Why",
  "priority": "Medium",
  "pages": "150 (Fig. 5.5), 165",
  "question": "What is periodic noise, and why does it appear as a pair of impulses in the spectrum?",
  "whyPredicted": "Quiz 1 lifted stems almost word for word from explanatory sentences and figure captions; this 'why' is stated explicitly in the notes.",
  "modelAnswer": "- It arises from electrical or electromechanical interference during acquisition. It's the **only spatially dependent** noise in the chapter.\n- The FT of a pure sinusoid is **a pair of conjugate impulses** at the sine's conjugate frequencies. A strong enough sine wave produces one pair per sine (Fig. 5.5(b)), and removing those impulses removes the noise."
 },
 {
  "id": "ess_ch5_C8",
  "code": "C8",
  "chapter": 5,
  "category": "Why",
  "priority": "Medium",
  "pages": "160, 162",
  "question": "Why is $\\sigma_\\eta^2$ the only a priori quantity in the adaptive local filter, and what happens if the estimate is wrong?",
  "whyPredicted": "Quiz 1 lifted stems almost word for word from explanatory sentences and figure captions; this 'why' is stated explicitly in the notes.",
  "modelAnswer": "see A2. Local mean and variance come from $S_{xy}$; $\\sigma_\\eta^2$ is a constant estimated from sample noisy images. Too low gives too little correction, so the output looks like the noisy input. Too high clips the ratio at 1 too often, subtracting the mean more often than it should. If negatives are allowed and rescaled, dynamic range is lost."
 },
 {
  "id": "ess_ch5_D1",
  "code": "D1",
  "chapter": 5,
  "category": "Formula",
  "priority": "Critical",
  "pages": "143–147 (Eqs. 5-3 to 5-18; plots in Fig. 5.2)",
  "question": "Write the PDF, mean and variance of each noise model (Gaussian, Rayleigh, Erlang, exponential, uniform, salt-and-pepper).",
  "whyPredicted": "These are six formulas that look alike, the best possible material for near-miss distractors (Quiz 1 Q15 style). The \"exponential = Erlang with $b=1$\" special case is also a natural question.",
  "modelAnswer": "- **Gaussian:**\n  $$p(z)=\\frac{1}{\\sqrt{2\\pi}\\,\\sigma}\\,e^{-\\frac{(z-\\bar z)^2}{2\\sigma^2}},\\quad -\\infty<z<\\infty$$\n- **Rayleigh:**\n  $$p(z)=\\begin{cases}\\dfrac{2}{b}(z-a)\\,e^{-(z-a)^2/b} & z\\ge a\\\\[4pt] 0 & z<a\\end{cases}\\qquad \\bar z=a+\\sqrt{\\pi b/4},\\qquad \\sigma^2=\\frac{b(4-\\pi)}{4}$$\n  Displaced from the origin and **skewed to the right**, useful for modeling skewed histograms. The peak is $0.607\\sqrt{2/b}$ at $z=a+\\sqrt{b/2}$.\n- **Erlang (Gamma):**\n  $$p(z)=\\begin{cases}\\dfrac{a^b z^{b-1}}{(b-1)!}\\,e^{-az} & z\\ge0\\\\[4pt] 0 & z<0\\end{cases}\\qquad \\bar z=\\frac{b}{a},\\qquad \\sigma^2=\\frac{b}{a^2}$$\n  $b$ is a positive integer ($a>0$, see the trap table). The peak is $K=\\dfrac{a(b-1)^{b-1}}{(b-1)!}e^{-(b-1)}$ at $z=(b-1)/a$.\n- **Exponential:**\n  $$p(z)=\\begin{cases}a\\,e^{-az} & z\\ge0\\\\ 0 & z<0\\end{cases}\\qquad \\bar z=\\frac{1}{a},\\qquad \\sigma^2=\\frac{1}{a^2},\\qquad a>0$$\n  It's the Erlang PDF with $b=1$.\n- **Uniform:**\n  $$p(z)=\\begin{cases}\\dfrac{1}{b-a} & a\\le z\\le b\\\\[4pt] 0 & \\text{otherwise}\\end{cases}\\qquad \\bar z=\\frac{a+b}{2},\\qquad \\sigma^2=\\frac{(b-a)^2}{12}$$\n- **Salt-and-pepper** ($k$ bits, range $[0,\\,2^k-1]$):\n  $$p(z)=\\begin{cases}P_s & z=2^k-1\\\\ P_p & z=0\\\\ 1-(P_s+P_p) & z=V\\end{cases}\\qquad 0<V<2^k-1$$\n  $$\\bar z=(0)P_p+V(1-P_s-P_p)+(2^k-1)P_s$$\n  $$\\sigma^2=(0-\\bar z)^2P_p+(V-\\bar z)^2(1-P_s-P_p)+(2^k-1-\\bar z)^2P_s$$\n  (The notes write $K$ for $V$ and drop $-\\bar z$ from the last term; see the trap table.)"
 },
 {
  "id": "ess_ch5_D2",
  "code": "D2",
  "chapter": 5,
  "category": "Formula",
  "priority": "High",
  "pages": "146–147",
  "question": "Salt-and-pepper noise: define the noise density, explain how an image is corrupted, and work the numerical example.",
  "whyPredicted": "A numerical example ($P_s=0.02$, $P_p=0.01$) inside the notes is easy to turn into a short calculation.",
  "modelAnswer": "- Noise density: $P=P_s+P_p$. For $P_s=0.02$ and $P_p=0.01$, $P=0.03$: about 2% of pixels are salt, 1% are pepper and 3% are corrupted in total.\n- Corrupting $f$ with a noise image $h$ of the same size: put 0 wherever $h=0$, put $2^k-1$ wherever $h=2^k-1$, and leave $f$ unchanged wherever $h=V$.\n- If neither $P_s$ nor $P_p$ is zero (especially if they're equal), the corrupted pixels look like white and black granules, hence the name.\n- Other names: **bipolar impulse** noise (**unipolar** if $P_s$ or $P_p$ is 0), data-drop-out noise, spike noise. Impulse and salt-and-pepper are used interchangeably.\n- S&P noise is specified by the probabilities, not by mean and variance. The mean and variance are given only for completeness."
 },
 {
  "id": "ess_ch5_D3",
  "code": "D3",
  "chapter": 5,
  "category": "Formula",
  "priority": "Critical",
  "pages": "174–177 (Eqs. 5-40, 5-41, second 5-44)",
  "question": "Wiener filter: state the error criterion and assumptions, write the three equivalent forms, and give the constant-$K$ approximation.",
  "whyPredicted": "It's the final and most formula-heavy result of the chapter. Three equivalent forms of one equation are exactly the \"same concept, two forms\" pattern of Quiz 1 Q4/Q13.",
  "modelAnswer": "- Criterion: $$e^2=E\\left\\{(f-\\hat f)^2\\right\\}$$\n- Assumptions: noise and image are **uncorrelated**, one or the other has **zero mean**, and the estimate's intensities are a **linear function** of the degraded image's intensities.\n- Minimum in the frequency domain:\n  $$\\hat F(u,v)=\\left[\\frac{H^*(u,v)\\,S_f(u,v)}{S_f(u,v)\\lvert H(u,v)\\rvert^2+S_\\eta(u,v)}\\right]G(u,v)$$\n  $$=\\left[\\frac{H^*(u,v)}{\\lvert H(u,v)\\rvert^2+S_\\eta(u,v)/S_f(u,v)}\\right]G(u,v)$$\n  $$=\\left[\\frac{1}{H(u,v)}\\,\\frac{\\lvert H(u,v)\\rvert^2}{\\lvert H(u,v)\\rvert^2+S_\\eta(u,v)/S_f(u,v)}\\right]G(u,v)$$\n  The steps use $H^*H=\\lvert H\\rvert^2$ (a complex number times its conjugate is its magnitude squared).\n- If $S_\\eta=0$: $\\hat F=G/H$, the **inverse filter**.\n- White noise has a constant spectrum, but $S_f$ is seldom known, so approximate:\n  $$\\hat F(u,v)=\\left[\\frac{1}{H(u,v)}\\,\\frac{\\lvert H(u,v)\\rvert^2}{\\lvert H(u,v)\\rvert^2+K}\\right]G(u,v)$$\n  $K$ is a specified constant added to all terms of $\\lvert H\\rvert^2$, chosen interactively for the best visual result (Examples 5.8, 5.9)."
 },
 {
  "id": "ess_ch5_D4",
  "code": "D4",
  "chapter": 5,
  "category": "Formula",
  "priority": "High",
  "pages": "176–177 (Eqs. 5-42, 5-43, first 5-44)",
  "question": "Define SNR (frequency and spatial domain) and MSE. What do RMSE and RMS-SNR mean?",
  "whyPredicted": "These are three formulas that look alike (sums over $u,v$ vs. $x,y$, with or without $1/MN$), which suits near-miss distractors.",
  "modelAnswer": "$$\\text{SNR}=\\frac{\\displaystyle\\sum_{u=0}^{M-1}\\sum_{v=0}^{N-1}\\lvert F(u,v)\\rvert^2}{\\displaystyle\\sum_{u=0}^{M-1}\\sum_{v=0}^{N-1}\\lvert N(u,v)\\rvert^2}$$\n- The ratio of the information-bearing signal power (the original image) to the noise power. Low noise means high SNR. It's an important measure for characterizing restoration algorithms.\n$$\\text{MSE}=\\frac{1}{MN}\\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1}\\big[f(x,y)-\\hat f(x,y)\\big]^2$$\n- Spatial SNR: treat the restored image as the \"signal\" and the difference from the original as the \"noise\":\n$$\\text{SNR}=\\frac{\\displaystyle\\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1}\\hat f(x,y)^2}{\\displaystyle\\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1}\\big[f(x,y)-\\hat f(x,y)\\big]^2}$$\n- The closer $f$ and $\\hat f$ are, the larger this ratio. Square roots of the two measures give the **root-mean-square error** and the **root-mean-square SNR**.\n- Quantitative measures don't necessarily match perceived image quality."
 },
 {
  "id": "ess_ch5_D5",
  "code": "D5",
  "chapter": 5,
  "category": "Formula",
  "priority": "High",
  "pages": "170–173",
  "question": "Derive the inverse-filter error term and the experimentation/observation estimates of $H$.",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "- From $G=HF+N$, dividing element by element by $H$:\n  $$\\hat F=\\frac{G}{H}=\\frac{HF+N}{H}=F+\\frac{N}{H}$$\n- Observation (noise negligible in a strong-signal area): $G_s\\approx H_sF_s$, so $H_s=G_s/\\hat F_s$.\n- Experimentation: the input is an impulse $A\\,\\delta(x,y)$, and its FT is the constant $A$. So $G=H\\cdot A$, which gives $H=G/A$."
 },
 {
  "id": "ess_ch5_D6",
  "code": "D6",
  "chapter": 5,
  "category": "Formula",
  "priority": "High",
  "pages": "160",
  "question": "Adaptive local noise-reduction filter: write it and show that it satisfies the three conditions.",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "see A2. The proof is the substitution: $\\sigma_\\eta^2=0$ gives $\\hat f=g$. $\\sigma_{S_{xy}}^2\\gg\\sigma_\\eta^2$ makes the ratio approach 0, so $\\hat f\\approx g$. $\\sigma_{S_{xy}}^2=\\sigma_\\eta^2$ makes the ratio 1, so $\\hat f=g-(g-\\bar z_{S_{xy}})=\\bar z_{S_{xy}}$."
 },
 {
  "id": "ess_ch5_D7",
  "code": "D7",
  "chapter": 5,
  "category": "Formula",
  "priority": "High",
  "pages": "152, 156",
  "question": "Show that the contraharmonic filter reduces to the arithmetic and harmonic means, and that alpha-trimmed reduces to the arithmetic mean and the median.",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "- $Q=0$: $$\\hat f=\\frac{\\sum g^{1}}{\\sum g^{0}}=\\frac{\\sum g}{mn}\\quad\\text{(arithmetic)}$$\n- $Q=-1$: $$\\hat f=\\frac{\\sum g^{0}}{\\sum g^{-1}}=\\frac{mn}{\\sum 1/g}\\quad\\text{(harmonic)}$$\n- Alpha-trimmed, $d=0$: nothing is removed, so the sum of all $mn$ pixels divided by $mn$ is the arithmetic mean.\n- Alpha-trimmed, $d=mn-1$: $(mn-1)/2$ values are removed from each end, so only the middle value remains and is divided by 1. That's the median."
 },
 {
  "id": "ess_ch5_D8",
  "code": "D8",
  "chapter": 5,
  "category": "Formula",
  "priority": "Medium",
  "pages": "165–166 (Eqs. 5-30 to 5-34; Fig. 5.15)",
  "question": "Notch reject/pass filters: general form, distances, Butterworth example.",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "$$H_{NR}(u,v)=\\prod_{k=1}^{Q}H_k(u,v)\\,H_{-k}(u,v)$$\n$$D_k(u,v)=\\big[(u-M/2-u_k)^2+(v-N/2-v_k)^2\\big]^{1/2},\\qquad D_{-k}(u,v)=\\big[(u-M/2+u_k)^2+(v-N/2+v_k)^2\\big]^{1/2}$$\n$$H_{NR}(u,v)=\\prod_{k=1}^{3}\\left[\\frac{1}{1+[D_{0k}/D_k(u,v)]^{n}}\\right]\\left[\\frac{1}{1+[D_{0k}/D_{-k}(u,v)]^{n}}\\right],\\qquad H_{NP}(u,v)=1-H_{NR}(u,v)$$\n- Centers are measured from the center of the frequency rectangle $[\\lfloor M/2\\rfloor,\\lfloor N/2\\rfloor]$. $D_{0k}$ is the same within a pair and may differ between pairs. Notch filters of any shape are allowed if they're **zero-phase-shift** functions.\n- Fig. 5.15: ideal, Gaussian and Butterworth notch reject functions with one notch pair. The Butterworth shape is a transition between the sharp ideal and the broad, smooth Gaussian."
 },
 {
  "id": "ess_ch5_D9",
  "code": "D9",
  "chapter": 5,
  "category": "Formula",
  "priority": "Medium",
  "pages": "171–172",
  "question": "Hufnagel–Stanley turbulence model: write it and relate it to the Gaussian lowpass filter.",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "$$H(u,v)=e^{-k(u^2+v^2)^{5/6}}$$\n- $k$ depends on the nature of the turbulence: $0.0025$ is severe, $0.001$ mild and $0.00025$ low.\n- Apart from the $5/6$ power, it has the same form as the GLPF. In fact the GLPF is sometimes used to model mild, uniform blurring. The model is based on the physical characteristics of atmospheric turbulence."
 },
 {
  "id": "ess_ch6_A1",
  "code": "A1",
  "chapter": 6,
  "category": "Steps",
  "priority": "Critical",
  "pages": "192–195 (Fig. 6.13)",
  "question": "State the Canny criteria, then list and explain the five steps of the Canny edge detector.",
  "whyPredicted": "It's the longest numbered algorithm in the chapter, with a 3-item criteria list and a 5-item step list, plus a six-panel caption (Fig. 6.13). That's the same structure as the 8-step frequency-filtering list that produced Quiz 1 Q7 and Q9.",
  "modelAnswer": "- Proposed by **John F. Canny (1986)**. It's optimal for three criteria:\n  1. **Detection:** maximize the probability of detecting real edge points and minimize false detection of non-edge points (maximize the SNR of the gradient).\n  2. **Localization:** detected edges should be very close to the real edges.\n  3. **Number of responses:** one real edge should not give more than one detected edge.\n- **Five steps:**\n  1. **Smoothing:** blur the input with a **Gaussian filter** to remove noise (Fig. 6.13(b)).\n  2. **Finding gradients:** compute $G_x,G_y$ with the **Sobel** masks, then the edge strength and direction:\n     $$\\lvert G\\rvert=\\sqrt{G_x^2+G_y^2}\\ \\ \\text{(Euclidean)},\\qquad \\lvert G\\rvert=\\lvert G_x\\rvert+\\lvert G_y\\rvert\\ \\ \\text{(Manhattan, cheaper)}$$\n     $$\\theta=\\tan^{-1}\\!\\left(\\frac{\\lvert G_y\\rvert}{\\lvert G_x\\rvert}\\right)$$\n     (Fig. 6.13(c): gradient image.)\n  3. **Non-maximum suppression:** turn the blurred (thick) gradient edges into sharp ones by keeping only **local maxima** and discarding everything else (Fig. 6.13(d)).\n  4. **Double thresholding:** choose a low threshold $L$ and a high threshold $H$. Strength $<L$: not an edge (discarded). Strength $>H$: **strong** edge. $L\\le$ strength $\\le H$: **weak** edge (Fig. 6.13(e): bright = strong, light gray = weak).\n  5. **Edge tracking by hysteresis:** all strong edges are final. A weak edge is kept **only if it's connected to a strong edge**, since weak edges caused by true edges are much more likely to touch strong ones. It's implemented by **BLOB analysis** (Binary Large OBject): group edge pixels into 8-connected BLOBs, keep BLOBs that contain at least one strong pixel, suppress the rest (Fig. 6.13(f)).\n- Pros and cons: accurate in noisy images (Gaussian first), **one-pixel-wide** ridges (non-maxima suppression), better accuracy from double thresholding + hysteresis, and much better than Roberts/Prewitt/Sobel (Fig. 6.12(e)). But it's **time-consuming** and hard to run at **real-time** speeds."
 },
 {
  "id": "ess_ch6_A2",
  "code": "A2",
  "chapter": 6,
  "category": "Steps",
  "priority": "Critical",
  "pages": "196–197 (Fig. 6.14)",
  "question": "Write the basic iterative global thresholding algorithm. When is $T=(P_1+P_2)/2$ not enough?",
  "whyPredicted": "It's a short numbered algorithm with formulas in every step. $>$ vs. $\\le$, and \"$m_1+m_2$ over 2\", are ready near-miss distractors.",
  "modelAnswer": "- Global thresholding: one $T$ for the whole image:\n  $$g(x,y)=\\begin{cases}1 & \\text{if } f(x,y)>T\\\\ 0 & \\text{if } f(x,y)\\le T\\end{cases}$$\n- Simple choice from a **bimodal histogram** (Fig. 6.14(b)): with the two peak gray values $P_1,P_2$ (object and background),\n  $$T=\\frac{P_1+P_2}{2}$$\n- That isn't appropriate when pixel variability is high (most real images). Then use the **iterative algorithm**:\n  1. Select an initial estimate for $T$ (for example, the average image intensity).\n  2. Segment with $T$: $G_1$ = pixels with values $>T$, $G_2$ = pixels with values $\\le T$.\n  3. Compute the average gray levels $m_1$ and $m_2$ of $G_1$ and $G_2$.\n  4. New threshold: $$T=\\frac{m_1+m_2}{2}$$\n  5. Repeat steps 2–4 until the change in $T$ between successive iterations is smaller than a predefined parameter $T_0$.\n- Other global methods named in the notes (no details): Otsu, optimal thresholding, maximum correlation, clustering, multispectral thresholding, multithresholding."
 },
 {
  "id": "ess_ch6_A3",
  "code": "A3",
  "chapter": 6,
  "category": "Steps",
  "priority": "Critical",
  "pages": "198–199",
  "question": "Explain region growing: the three conditions for adding a pixel, the 4-step algorithm, and its problems.",
  "whyPredicted": "It's two numbered lists back to back, plus a \"two basic problems\" list. Every one of them can be lifted word for word.",
  "modelAnswer": "- **Bottom-up** approach: start from initial pixels (**seeds**), chosen manually (prior knowledge) or automatically (depending on the application), and grow them using similarity measures (gray level, color, texture).\n- A pixel is added to a region if (1) it hasn't been assigned to any other region, (2) it's a neighbor of that region, and (3) the new region is still **uniform**.\n- Formal algorithm ($f$ = input, $S$ = binary seed image, $Q$ = predicate, 8-connectivity):\n  1. Find all connected components in $S$ and erode them until each is one pixel wide:\n     $$S(x,y)=\\begin{cases}1 & \\text{if a seed is located at }(x,y)\\\\ 0 & \\text{otherwise}\\end{cases}$$\n  2. Form the binary image $f_Q$:\n     $$f_Q(x,y)=\\begin{cases}1 & \\text{if } Q(x,y)\\text{ is TRUE}\\\\ 0 & \\text{otherwise}\\end{cases}$$\n  3. Form $g$: $g(x,y)=1$ if $f_Q(x,y)=1$ **and** $(x,y)$ is 8-connected to a seed in $S$.\n  4. Each connected component of $g$ is a segmented region.\n- Problems: (1) accuracy depends on **good seeds**, which are hard to find; (2) the right **similarity criterion** varies (color in some images, gray level in others); (3) **high computational cost**, because it starts from very small seeds (p. 199)."
 },
 {
  "id": "ess_ch6_A4",
  "code": "A4",
  "chapter": 6,
  "category": "Steps",
  "priority": "Critical",
  "pages": "199–200",
  "question": "Explain region splitting and merging (quadtree method) with its algorithm and Fig. 6.15.",
  "whyPredicted": "A 4-step algorithm written in terms of the predicate $Q$, which ties straight back to the formal conditions (d) and (e) on p. 180. The quadtree figure is easy to ask about.",
  "modelAnswer": "- Motivation: reduce the computational cost of region growing. Start with the **whole image as one region**, split repeatedly until no more splits are possible, then merge adjacent regions that are similar (gray level, color, mean, variance, texture…) until no more merging is possible.\n- Algorithm:\n  1. $R_1=f$.\n  2. Subdivide into **quadrants** every region $R_i$ for which $Q(R_i)=\\text{FALSE}$.\n  3. If $Q(R_i)=\\text{TRUE}$ for every region, merge adjacent regions $R_i,R_j$ such that $Q(R_i\\cup R_j)=\\text{TRUE}$; otherwise repeat step 2.\n  4. Repeat step 3 until no further merging is possible.\n- Fig. 6.15: $R$ splits into $R_1,R_2,R_3,R_4$. Only $R_4$ fails the predicate, so it splits again into $R_{41},R_{42},R_{43},R_{44}$. The tree shows each node with four children: a **quadtree**."
 },
 {
  "id": "ess_ch6_A5",
  "code": "A5",
  "chapter": 6,
  "category": "Steps",
  "priority": "Critical",
  "pages": "184–188 (Figs. 6.2–6.7)",
  "question": "Explain the point-detection process and the line-detection process (how the four masks are combined).",
  "whyPredicted": "Point detection uses the Laplacian masks, which Quiz 1 asked about twice (Q5, Q12). Line detection has a formula (6.1) and a full process diagram (Fig. 6.7).",
  "modelAnswer": "- **Point:** an isolated point has an intensity very different from its neighbors and sits in a homogeneous (or nearly homogeneous) area.\n  1. Apply a Laplacian mask (Fig. 6.2(a) or (b)). It measures weighted differences between the center and its neighbors.\n  2. Threshold: a point is detected if the response at the mask center is greater than a non-negative threshold $T$.\n  - Choose $T$ carefully so the required points with different intensities are all detected (Fig. 6.3: image, mask response, thresholded result).\n  - Alternative: mark points whose $m\\times n$ neighborhood has $\\max-\\min$ above a threshold.\n- **Line:** apply all four line masks (horizontal, 45°, vertical, 135°) to the image, then combine the responses pixel by pixel (Fig. 6.7):\n  $$R(x,y)=\\max\\big(\\lvert R_1(x,y)\\rvert,\\ \\lvert R_2(x,y)\\rvert,\\ \\lvert R_3(x,y)\\rvert,\\ \\lvert R_4(x,y)\\rvert\\big)$$\n  If $R(x,y)>T$, the pixel is a discontinuity (line point).\n  - Fig. 6.5: each mask highlights the lines of its own direction."
 },
 {
  "id": "ess_ch6_A6",
  "code": "A6",
  "chapter": 6,
  "category": "Steps",
  "priority": "High",
  "pages": "200–201 (Fig. 6.17)",
  "question": "Explain watershed segmentation: the topographic/flooding idea and the steps of the process.",
  "whyPredicted": "It's a concept paragraph plus a 6-step list plus an 11-panel caption. You asked about it specifically. Only the concept and steps are in the notes, so the answer stays descriptive.",
  "modelAnswer": "- Treat the image as a **topographic surface**. Bright areas are high elevation (**watershed lines**). Dark areas are low elevation (**catchment basins**). Watershed lines are the lines dividing two or more catchment basins.\n- **Flooding:** pierce every local minimum and let water rise through the holes at constant speed. When water from two different minima is about to merge, build a **dam** at the merging points. At the end, only the dams (watershed lines) are visible from above, and they separate the catchment basins. **The goal of watershed segmentation is to identify the watershed lines.**\n- Works better when foreground objects and background locations can be identified (markers). Steps:\n  1. Convert the input image to grayscale.\n  2. Obtain the gradient magnitude of the image.\n  3. Identify the foreground objects.\n  4. Compute the background markers.\n  5. Compute the watershed transform of the segmentation function.\n  6. Display the result.\n- Fig. 6.17: (a) input, (b) gradient, (c) watershed of (b) directly, (d) opening-closing by reconstruction, (e) regional maxima of (d), (f) maxima superimposed, (g) thresholded (d), (h) watershed ridge lines, (i) markers and object boundaries on (a), (j) colored label matrix, (k) watershed superimposed transparently on (a)."
 },
 {
  "id": "ess_ch6_B1",
  "code": "B1",
  "chapter": 6,
  "category": "Compare",
  "priority": "Critical",
  "pages": "180–181, 184, 198, 199",
  "question": "Compare discontinuity-based and similarity-based segmentation (edge-based vs. region-based).",
  "whyPredicted": "It's the top-level split of the whole chapter, stated in both halves of the notes, which means he asked it in two forms (the Quiz 1 Q4/Q13 pattern). You asked about it too.",
  "modelAnswer": "| | Discontinuity-based (edge-based) | Similarity-based (region-based, thresholding) |\n|---|---|---|\n| Idea | boundaries differ enough from each other and from the background to be found from **abrupt local changes** in intensity | partition the image into regions that are **similar** according to predefined criteria |\n| Techniques (Fig. 6.1) | point, line, edge/boundary detection | thresholding; region growing; region splitting and merging (+ watershed) |\n| Information used | only pixels near the boundary | all pixels inside the region, so more information |\n| Texture | not applicable (texture creates many spurious edges, as in Fig. \"10.1(e)\") | a region can be defined by texture (standard deviation predicate, Fig. \"10.1(f)\") |\n| Noise | edges are hard to detect in noisy images | **robust**; region growing suits noisy images where edges are hard to find |\n| Typical output | edge map that still needs filling/labeling | labeled regions directly |\n- Thresholding sits in its own box in Fig. 6.1 but is a similarity (intensity) method."
 },
 {
  "id": "ess_ch6_B2",
  "code": "B2",
  "chapter": 6,
  "category": "Compare",
  "priority": "Critical",
  "pages": "184–189",
  "question": "Compare point, line and edge detection.",
  "whyPredicted": "Three discontinuity types with three different masks/operators. Asking which mask detects what is a natural MCQ and essay. You named this comparison.",
  "modelAnswer": "| | Point | Line | Edge |\n|---|---|---|---|\n| Definition | isolated point very different from its neighbors in a (nearly) homogeneous area | thin (single-pixel-wide) line in a given direction | sudden change in intensity (low→high or high→low); boundary between two dissimilar regions |\n| Operator | Laplacian mask (center 4 or 8) | four directional masks (2s along the line, −1 elsewhere) | gradient operators (Roberts, Prewitt, Sobel) or Canny |\n| Derivative order | **second** (Laplacian) | second-derivative-type (weights sum to 0, positive along the line) | **first** (gradient) |\n| Decision | $\\lvert R\\rvert>T$ at the center | $\\max_i\\lvert R_i\\rvert>T$ | threshold on $\\lvert\\nabla f\\rvert$ (Canny: double threshold + hysteresis) |\n| Figure | 6.2, 6.3 | 6.4–6.7 | 6.8–6.13 |\n- All the masks' coefficients **sum to zero**, so the response is zero in areas of constant intensity."
 },
 {
  "id": "ess_ch6_B3",
  "code": "B3",
  "chapter": 6,
  "category": "Compare",
  "priority": "Critical",
  "pages": "190–195 (Figs. 6.9–6.12)",
  "question": "Compare the Roberts, Prewitt, Sobel and Canny edge detectors.",
  "whyPredicted": "It's four operators with masks that differ by one value (Prewitt vs. Sobel: 1 vs. 2), which is the most natural near-miss distractor in the chapter. Fig. 6.12 is a ready-made comparison caption.",
  "modelAnswer": "| | Roberts | Prewitt | Sobel | Canny |\n|---|---|---|---|---|\n| Mask | $2\\times2$ pair | $3\\times3$ pair | $3\\times3$ pair, **2/−2** in the middle | algorithm (Gaussian + Sobel + NMS + double threshold + hysteresis) |\n| Edges preferred | **diagonal** ($G_x$: 45°, $G_y$: 135°) | horizontal ($G_x$) and vertical ($G_y$) | horizontal and vertical | all, one pixel wide |\n| Speed | **very quick**: 4 pixels, only additions/subtractions | cheap, quick | slower than Roberts | **time-consuming**, hard to make real-time |\n| Noise | most sensitive (small kernel); poor if edges aren't sharp | doesn't work well with noisy and low-contrast images | larger masks smooth more, so **less sensitive** to noise; higher output for similar edges than Roberts | good accuracy in noisy images (Gaussian smoothing first) |\n| Drawback | noise | noise, low contrast | smoothing thickens some edges, so thinning may be needed | complexity |\n| Result (Fig. 6.12) | (b) | (c) | (d) | (e), much better |\n- The extra weight 2 in Sobel gives more weight to pixels near the edge, which increases edge intensity (p. 191)."
 },
 {
  "id": "ess_ch6_B4",
  "code": "B4",
  "chapter": 6,
  "category": "Compare",
  "priority": "High",
  "pages": "Ch3 p. 76–77 (properties), Ch6 p. 185 (Laplacian for points), 189–190 (gradient for edges)",
  "question": "First-order vs. second-order derivatives for detecting discontinuities.",
  "whyPredicted": "You asked for it. Chapter 6 itself doesn't discuss it, but the properties are in Ch3 (which Quiz 1 tested heavily: Q5, Q12), and Chapter 6 uses one of each.",
  "modelAnswer": "- Definitions (Ch3):\n  $$\\frac{\\partial f}{\\partial x}=f(x+1)-f(x),\\qquad \\frac{\\partial^2 f}{\\partial x^2}=f(x+1)+f(x-1)-2f(x)$$\n- Required properties:\n\n| | First derivative | Second derivative |\n|---|---|---|\n| Constant area | zero | zero |\n| Onset of step/ramp | nonzero at the onset | nonzero at the onset **and end** |\n| Along a ramp | **nonzero** | **zero** |\n| Edge appearance | **thick** edges on ramp-like edges | **double edge** one pixel thick, separated by zeros; sign changes (zero crossing midway in a step) |\n| Fine detail | weaker | **enhances fine detail much better** |\n| Cost | more operations | fewer operations |\n| In Chapter 6 | gradient: Roberts, Prewitt, Sobel, Canny (edges) | Laplacian: point detection (Fig. 6.2) |"
 },
 {
  "id": "ess_ch6_B5",
  "code": "B5",
  "chapter": 6,
  "category": "Compare",
  "priority": "High",
  "pages": "195–197",
  "question": "Global vs. variable (local / adaptive) thresholding.",
  "whyPredicted": "It's a short definitional contrast where swapping \"neighborhood\" with \"pixel coordinates\" makes a perfect distractor. You asked about it.",
  "modelAnswer": "| | Global | Variable: local | Variable: adaptive |\n|---|---|---|---|\n| $T$ | one value for the whole image | depends on the **neighborhood** of the pixel | a **function of pixel coordinates** |\n| When | object and background intensity distributions are sufficiently distinct (bimodal histogram) | intensity varies across the image | intensity varies across the image |\n| Cost | simple, low computation | higher | **high**, not suitable for real-time |\n- Thresholding in general: simple, quick and efficient (for example for images with text), but performs poorly when there's a lot of variation in pixel intensities."
 },
 {
  "id": "ess_ch6_B6",
  "code": "B6",
  "chapter": 6,
  "category": "Compare",
  "priority": "High",
  "pages": "198–200",
  "question": "Region growing vs. region splitting and merging.",
  "whyPredicted": "Comparison tables let him write near-miss distractors (swap one property between two methods). Every row here is a sentence from the notes.",
  "modelAnswer": "| | Region growing | Split and merge |\n|---|---|---|\n| Direction | **bottom-up** from seeds | **top-down** (whole image), then merge |\n| Start | seed pixels (manual or automatic) | $R_1=f$ |\n| Main operation | add neighboring pixels that keep the region uniform | split into quadrants while $Q=\\text{FALSE}$, merge adjacent regions while $Q(R_i\\cup R_j)=\\text{TRUE}$ |\n| Structure | connected components (8-connectivity) | quadtree (Fig. 6.15) |\n| Weakness | seed choice, similarity criterion, high cost | blocky boundaries are possible (as with the $8\\times8$ blocks of Fig. \"10.1(f)\") |"
 },
 {
  "id": "ess_ch6_B7",
  "code": "B7",
  "chapter": 6,
  "category": "Compare",
  "priority": "Medium",
  "pages": "189 (Fig. 6.8)",
  "question": "Compare the four edge types.",
  "whyPredicted": "Comparison tables let him write near-miss distractors (swap one property between two methods). Every row here is a sentence from the notes.",
  "modelAnswer": "**Step**: intensity changes abruptly from one value to another. **Ramp**: a step that's been smoothed. **Line**: a thin bar that differs from both sides. **Roof**: a line that's been smoothed. \"Due to smoothing, step edges become ramp edges and line edges become roof edges.\""
 },
 {
  "id": "ess_ch6_C1",
  "code": "C1",
  "chapter": 6,
  "category": "Why",
  "priority": "Critical",
  "pages": "180 (conditions), 183 (definitions)",
  "question": "Define image segmentation formally and explain each of the five conditions.",
  "whyPredicted": "It's the very first block of the chapter, a numbered list of conditions with set notation. That's exactly the kind of text Quiz 1 copied.",
  "modelAnswer": "- Segmentation partitions the entire spatial region $R$ of an image into $n$ subregions $R_1,\\dots,R_n$ such that:\n  $$\\text{(a)}\\ \\bigcup_{i=1}^{n}R_i=R\\qquad \\text{(b)}\\ R_i\\text{ is a connected set},\\ i=1,\\dots,n\\qquad \\text{(c)}\\ R_i\\cap R_j=\\varnothing\\ \\ \\forall\\, i\\ne j$$\n  $$\\text{(d)}\\ Q(R_i)=\\text{TRUE},\\ i=1,\\dots,n\\qquad \\text{(e)}\\ Q(R_i\\cup R_j)=\\text{FALSE for any adjacent } R_i,R_j$$\n- (a) **complete**: every pixel belongs to a region. (b) points in a region are **connected** in some predefined sense (for example 8-connected). (c) regions are **disjoint**. (d) every region satisfies the predicate (for example, all pixels have the same intensity). (e) two adjacent regions must be **different** in the sense of $Q$.\n- $Q(R_k)$ is a logical predicate over the points of $R_k$. Two regions are **adjacent** if their union is a connected set.\n- Informal definitions (p. 183): dividing an image into regions, each homogeneous according to well-defined features; grouping pixels with similar attributes; partitioning into non-intersecting regions such that each region is homogeneous and the union of no two adjacent regions is homogeneous."
 },
 {
  "id": "ess_ch6_C2",
  "code": "C2",
  "chapter": 6,
  "category": "Why",
  "priority": "High",
  "pages": "181",
  "question": "Explain the example on p. 181 (Fig. \"10.1\"): why edge-based works for (a) but not for the textured image (d), and what predicate solves it.",
  "whyPredicted": "It's a worked illustration of the five conditions and of edge vs. region methods, with specific numbers ($8\\times8$) and a specific predicate. The figure is missing, so expect it in words.",
  "modelAnswer": "- (a) constant bright region on a constant darker background. (b) boundary from intensity discontinuities; inside and outside are black (zero) because there are no discontinuities there. (c) fill: white on or inside the boundary, black outside. Conditions (a)–(c) hold. Predicate (d): \"on or inside the boundary means white, otherwise black\". Condition (e) also holds.\n- (d) the inner region is **textured**. (e) computing discontinuities gives many spurious changes connected to the boundary, so there's no unique boundary and **edge-based segmentation isn't suitable**.\n- Solution: a predicate that separates textured from constant regions: the **standard deviation**, which is nonzero in the textured area and zero elsewhere. (f) divide into $8\\times8$ subregions and label a block white if its standard deviation is positive. The result is **\"blocky\"** at the boundary (smaller squares would give a smoother boundary). All five conditions are satisfied."
 },
 {
  "id": "ess_ch6_C3",
  "code": "C3",
  "chapter": 6,
  "category": "Why",
  "priority": "High",
  "pages": "187",
  "question": "Why does the line-detection mask respond to a horizontal line but not a vertical one? Explain Fig. 6.6 numerically.",
  "whyPredicted": "It's a numeric illustration (6 vs. 0) that's easy to turn into a short calculation.",
  "modelAnswer": "- Horizontal mask $\\begin{bmatrix}-1&-1&-1\\\\2&2&2\\\\-1&-1&-1\\end{bmatrix}$ on a horizontal line of 1s in the middle row:\n  $$R=(-1)(0+0+0)+2(1+1+1)+(-1)(0+0+0)=6$$\n- On a vertical line of 1s (one 1 per row, same column):\n  $$R=(-1)(1)+(2)(1)+(-1)(1)=0$$\n- The coefficients sum to zero, so constant areas and lines in other directions give little or no response. Only a line aligned with the row of 2s gives a strong response. That's why four masks and $\\max\\lvert R_i\\rvert$ are needed."
 },
 {
  "id": "ess_ch6_C4",
  "code": "C4",
  "chapter": 6,
  "category": "Why",
  "priority": "High",
  "pages": "193–195",
  "question": "Why does Canny need Gaussian smoothing, non-maximum suppression and hysteresis? (Captions of Fig. 6.13.)",
  "whyPredicted": "Quiz 1 lifted stems almost word for word from explanatory sentences and figure captions; this 'why' is stated explicitly in the notes.",
  "modelAnswer": "- **Gaussian:** gradients amplify noise; smoothing first is what lets Canny work with good accuracy in noisy images.\n- **NMS:** the gradient is wide around an edge (thick, blurred edges in (c)). Keeping only local maxima gives one-pixel-wide ridges (d), which satisfies the \"single response\" criterion.\n- **Double threshold + hysteresis:** some NMS edges come from noise or color variations. Strong edges are certain. Weak ones are kept only when connected (8-connected BLOB) to a strong one, which removes isolated noise while keeping continuous contours (e)→(f)."
 },
 {
  "id": "ess_ch6_C5",
  "code": "C5",
  "chapter": 6,
  "category": "Why",
  "priority": "Medium",
  "pages": "183–184",
  "question": "Why is segmentation considered essential and difficult? Give applications and its place among processing levels.",
  "whyPredicted": "Quiz 1 lifted stems almost word for word from explanatory sentences and figure captions; this 'why' is stated explicitly in the notes.",
  "modelAnswer": "- It's an essential and critical step of image analysis, and the accuracy of the final analysis depends on the accuracy of segmentation. It's one of the most important and difficult tasks, with **no single standard technique**, and very hard for non-trivial images.\n- Applications: automated inspection of electronic assemblies, dividing satellite terrain into forest and water, identifying organs and bones in MRI/X-ray images.\n- Processing levels: low-, mid- and high-level. Segmentation is an important part of the **last two** (mid and high)."
 },
 {
  "id": "ess_ch6_C6",
  "code": "C6",
  "chapter": 6,
  "category": "Why",
  "priority": "Medium",
  "pages": "189–190",
  "question": "Why does the gradient magnitude define edges, and what do magnitude and direction tell us?",
  "whyPredicted": "Quiz 1 lifted stems almost word for word from explanatory sentences and figure captions; this 'why' is stated explicitly in the notes.",
  "modelAnswer": "The gradient points in the direction of the **greatest rate of change** of $f$ at $(x,y)$. Its magnitude is that rate of change, which is large across an edge. $G_x$, $G_y$, $\\theta(x,y)$ and the magnitude are all images the same size as $f$. The magnitude image is called the **gradient image**. The edge itself is perpendicular to the gradient direction."
 },
 {
  "id": "ess_ch6_D1",
  "code": "D1",
  "chapter": 6,
  "category": "Formula",
  "priority": "Critical",
  "pages": "185–186 (Figs. 6.2, 6.4; Eq. 6.1)",
  "question": "Write the point-detection and line-detection masks, and the combination rule.",
  "whyPredicted": "Masks that differ by one coefficient or one position are the most natural near-miss distractors. The Laplacian is the concept Quiz 1 asked about twice (Q5, Q12).",
  "modelAnswer": "- Point (Laplacian) masks, Fig. 6.2:\n  $$\\text{(a)}\\ \\begin{bmatrix}0&-1&0\\\\-1&4&-1\\\\0&-1&0\\end{bmatrix}\\qquad \\text{(b)}\\ \\begin{bmatrix}-1&-1&-1\\\\-1&8&-1\\\\-1&-1&-1\\end{bmatrix}$$\n  Detected if $\\lvert R(x,y)\\rvert>T$ (Fig. 6.3 uses mask (b)).\n- Line masks, Fig. 6.4 (as labeled in the notes):\n  $$\\underbrace{\\begin{bmatrix}-1&-1&-1\\\\2&2&2\\\\-1&-1&-1\\end{bmatrix}}_{\\text{(a) horizontal}}\\quad \\underbrace{\\begin{bmatrix}2&-1&-1\\\\-1&2&-1\\\\-1&-1&2\\end{bmatrix}}_{\\text{(b) }135^\\circ}\\quad \\underbrace{\\begin{bmatrix}-1&2&-1\\\\-1&2&-1\\\\-1&2&-1\\end{bmatrix}}_{\\text{(c) vertical}}\\quad \\underbrace{\\begin{bmatrix}-1&-1&2\\\\-1&2&-1\\\\2&-1&-1\\end{bmatrix}}_{\\text{(d) }45^\\circ}$$\n- Combination (Eq. 6.1):\n  $$R(x,y)=\\max\\big(\\lvert R_1\\rvert,\\lvert R_2\\rvert,\\lvert R_3\\rvert,\\lvert R_4\\rvert\\big),\\qquad R(x,y)>T\\Rightarrow\\text{discontinuity}$$"
 },
 {
  "id": "ess_ch6_D2",
  "code": "D2",
  "chapter": 6,
  "category": "Formula",
  "priority": "Critical",
  "pages": "189–190 (Eqs. 6.2–6.4), 193 (Eqs. 6.5–6.7)",
  "question": "Write the gradient vector, its magnitude and its direction.",
  "whyPredicted": "These are the core edge formulas and they appear twice (gradient section and Canny step 2), which is Quiz 1's \"ask it twice\" pattern. The Euclidean vs. Manhattan pair is a ready distractor.",
  "modelAnswer": "$$\\nabla f=\\operatorname{grad}(f)=\\begin{bmatrix}G_x\\\\ G_y\\end{bmatrix}=\\begin{bmatrix}\\dfrac{\\partial f}{\\partial x}\\\\[6pt] \\dfrac{\\partial f}{\\partial y}\\end{bmatrix}$$\n$$\\lvert\\nabla f\\rvert=\\operatorname{mag}(\\nabla f)=\\sqrt{G_x^2+G_y^2}\\qquad\\text{or}\\qquad \\lvert\\nabla f\\rvert\\approx\\lvert G_x\\rvert+\\lvert G_y\\rvert$$\n$$\\theta(x,y)=\\tan^{-1}\\!\\left(\\frac{\\lvert G_y\\rvert}{\\lvert G_x\\rvert}\\right)$$\n- $\\nabla$ (nabla) is the gradient. Don't write $\\Delta$ (see the trap table). The absolute-value form gives angles in $[0^\\circ,90^\\circ]$; for the full direction use $\\operatorname{atan2}(G_y,G_x)$."
 },
 {
  "id": "ess_ch6_D3",
  "code": "D3",
  "chapter": 6,
  "category": "Formula",
  "priority": "Critical",
  "pages": "190–191 (Figs. 6.9–6.11)",
  "question": "Write the Roberts, Prewitt and Sobel masks.",
  "whyPredicted": "It's the classic \"draw the masks\" question, and Prewitt and Sobel differ by a single weight.",
  "modelAnswer": "- Roberts (Fig. 6.9):\n  $$G_x=\\begin{bmatrix}-1&0\\\\0&1\\end{bmatrix}\\qquad G_y=\\begin{bmatrix}0&-1\\\\1&0\\end{bmatrix}$$\n- Prewitt (Fig. 6.10):\n  $$G_x=\\begin{bmatrix}-1&-1&-1\\\\0&0&0\\\\1&1&1\\end{bmatrix}\\qquad G_y=\\begin{bmatrix}-1&0&1\\\\-1&0&1\\\\-1&0&1\\end{bmatrix}$$\n- Sobel (Fig. 6.11):\n  $$G_x=\\begin{bmatrix}-1&-2&-1\\\\0&0&0\\\\1&2&1\\end{bmatrix}\\qquad G_y=\\begin{bmatrix}-1&0&1\\\\-2&0&2\\\\-1&0&1\\end{bmatrix}$$\n- In the notes' convention, $G_x$ (differences between rows) detects **horizontal** edges and $G_y$ detects **vertical** edges. Every mask sums to 0.\n- Worked check: on a $3\\times3$ patch $\\begin{bmatrix}10&10&10\\\\10&10&10\\\\50&50&50\\end{bmatrix}$ (horizontal edge), Sobel $G_x=(-10-20-10)+(50+100+50)=160$, $G_y=0$, so $\\lvert\\nabla f\\rvert=160$ and $\\theta=\\tan^{-1}(0/160)=0^\\circ$ (gradient along $x$, the edge is horizontal). Prewitt gives $G_x=(-30)+150=120$."
 },
 {
  "id": "ess_ch6_D4",
  "code": "D4",
  "chapter": 6,
  "category": "Formula",
  "priority": "High",
  "pages": "196–197 (Eqs. 6.8, 6.9)",
  "question": "Global thresholding equations and the iterative update.",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "$$g(x,y)=\\begin{cases}1 & f(x,y)>T\\\\ 0 & f(x,y)\\le T\\end{cases}\\qquad T=\\frac{P_1+P_2}{2}\\qquad T_{\\text{new}}=\\frac{m_1+m_2}{2}$$\nwith the stopping rule $\\lvert T_{\\text{new}}-T_{\\text{old}}\\rvert<T_0$.\n- Small example: pixels $\\{20,22,24,200,202,204\\}$, $T_0=1$. Start with the mean $T=112$. $G_1=\\{200,202,204\\}$, $m_1=202$. $G_2=\\{20,22,24\\}$, $m_2=22$. $T=(202+22)/2=112$. The change is $0<T_0$, so stop at $T=112$."
 },
 {
  "id": "ess_ch6_D5",
  "code": "D5",
  "chapter": 6,
  "category": "Formula",
  "priority": "High",
  "pages": "198–199",
  "question": "Region growing and split-and-merge in predicate notation.",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "$$S(x,y)=\\begin{cases}1 & \\text{seed at }(x,y)\\\\ 0 & \\text{otherwise}\\end{cases}\\qquad f_Q(x,y)=\\begin{cases}1 & Q(x,y)\\text{ TRUE}\\\\ 0 & \\text{otherwise}\\end{cases}$$\n$$g(x,y)=1\\iff f_Q(x,y)=1\\ \\text{and}\\ (x,y)\\ \\text{is 8-connected to a seed in } S$$\n- Split: subdivide $R_i$ into quadrants if $Q(R_i)=\\text{FALSE}$. Merge adjacent $R_i,R_j$ if $Q(R_i\\cup R_j)=\\text{TRUE}$. These are conditions (d) and (e) of p. 180 used as an algorithm."
 },
 {
  "id": "ess_ch6_D6",
  "code": "D6",
  "chapter": 6,
  "category": "Formula",
  "priority": "Medium",
  "pages": "193–194 (Eqs. 6.5–6.7)",
  "question": "Canny gradient formulas and the double-threshold rule.",
  "whyPredicted": "Quiz 1 used formula recall with near-miss distractors (Q15: where the 1/MN goes; Q7: P = 2M). This formula is printed in the notes on the cited page.",
  "modelAnswer": "$$\\lvert G\\rvert=\\sqrt{G_x^2+G_y^2},\\qquad \\lvert G\\rvert=\\lvert G_x\\rvert+\\lvert G_y\\rvert,\\qquad \\theta=\\tan^{-1}\\!\\left(\\frac{\\lvert G_y\\rvert}{\\lvert G_x\\rvert}\\right)$$\n$$\\text{pixel}=\\begin{cases}\\text{not an edge} & \\lvert G\\rvert<L\\\\ \\text{weak edge} & L\\le\\lvert G\\rvert\\le H\\\\ \\text{strong edge} & \\lvert G\\rvert>H\\end{cases}$$"
 }
];
