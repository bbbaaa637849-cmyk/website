// Predicted MCQs for Chapters 4, 5 and 6 — built from Prof. Elmogy's lecture notes (pp. 93–201)
// in the same style as his real Quiz 1 (stems lifted from note sentences/captions, near-miss formula distractors).
// ⚠️ These are PREDICTIONS made by the platform, NOT the professor's questions. The only real ones are in data-quiz1-real.js and data-midterm-real.js.
// Every item cites the printed page of the notes. Built from predicted_essays_ch4/5/6.md (page-verified).
(function () {
  const Q = [];
  function add(chapter, section, page, category, topic, qEn, qAr, optionsEn, answer, expAr, expEn, optionsAr) {
    Q.push({
      id: `n${chapter}_${String(Q.filter(x => x.chapter === chapter).length + 1).padStart(2, "0")}`,
      chapter, section, page, category, topic, qEn, qAr, optionsEn,
      optionsAr: optionsAr || optionsEn.slice(),
      answer, expAr, expEn: expEn || "",
      source: "predicted_notes"
    });
  }

  // ===================== CHAPTER 4 — Filtering in the Frequency Domain (pp. 93–141) =====================
  add(4, "4.10", 137, "theory", "Notch filters",
    "Which selective filters are described in the notes as \"the most useful of the selective filters\"?",
    "أنهي نوع من الـ selective filters المذكرة وصفته إنه \"the most useful of the selective filters\"؟",
    ["Bandpass filters", "Notch filters", "Bandreject filters", "Ideal lowpass filters"], 1,
    "صـ 137: الـ Notch filters هي الأكثر فايدة في الـ selective filters لأنها بتشتغل على مناطق صغيرة محددة في المستطيل الترددي.",
    "p.137: notch filters are the most useful of the selective filters.");

  add(4, "4.8", 117, "math", "Gaussian LPF",
    "What is the transfer function of the Gaussian lowpass filter (GLPF)?",
    "إيه دالة التحويل (transfer function) بتاعة الـ Gaussian lowpass filter؟",
    ["$H(u,v)=e^{-D^2(u,v)/2D_0^2}$", "$H(u,v)=e^{-D(u,v)/2D_0}$", "$H(u,v)=1-e^{-D^2(u,v)/2D_0^2}$", "$H(u,v)=e^{D^2(u,v)/2D_0^2}$"], 0,
    "صـ 116–117: $H=e^{-D^2/2D_0^2}$. و $1-e^{-D^2/2D_0^2}$ ده الـ GHPF، و $e^{-D/2D_0}$ ناقص التربيع (نفس فخ Quiz 1 Q8).",
    "p.116–117: GLPF H = exp(−D²/2D0²); 1 − that is the GHPF.");

  add(4, "4.8", 118, "math", "Butterworth LPF",
    "What is the transfer function of a Butterworth lowpass filter of order $n$?",
    "إيه قانون الـ Butterworth lowpass filter من الدرجة $n$؟",
    ["$H(u,v)=\\dfrac{1}{1+[D_0/D(u,v)]^{2n}}$", "$H(u,v)=\\dfrac{1}{1+[D(u,v)/D_0]^{2n}}$", "$H(u,v)=\\dfrac{1}{1+[D(u,v)/D_0]^{n}}$", "$H(u,v)=1+[D(u,v)/D_0]^{2n}$"], 1,
    "صـ 118: $\\dfrac{1}{1+[D/D_0]^{2n}}$. لو قلبت النسبة لـ $D_0/D$ تبقى الـ BHPF (صـ 127).",
    "p.118: BLPF = 1/(1+[D/D0]^{2n}); the D0/D ratio gives the BHPF.");

  add(4, "4.8", 118, "math", "BLPF value at D0",
    "At $D(u,v)=D_0$, what is the value of the Butterworth lowpass transfer function?",
    "لما $D(u,v)=D_0$ قيمة الـ Butterworth LPF بتساوي كام؟",
    ["0.607", "1", "0.5", "0"], 2,
    "بالتعويض: $1/(1+1^{2n})=0.5$. الـ 0.607 دي للـ Gaussian (Quiz 1 Q8) — فخ متوقع.",
    "1/(1+1)=0.5; 0.607 belongs to the GLPF.");

  add(4, "4.8", 119, "theory", "BLPF order",
    "According to the notes, which Butterworth order is a good compromise between effective lowpass filtering and acceptable ringing?",
    "حسب المذكرة، أنهي درجة للـ Butterworth بتعتبر حل وسط كويس بين الـ smoothing والـ ringing؟",
    ["n = 1", "n = 2 or 3", "n = 10", "n = 20"], 1,
    "صـ 119–121: درجة 1 مفيهاش ringing، 2 خفيف جداً، وعند $n=20$ بتشبه الـ ILPF. الـ $n=2$–3 هو الحل الوسط.",
    "p.119–121: n = 2–3 is a good compromise.");

  add(4, "4.8", 115, "theory", "Ringing source",
    "In ideal lowpass filtering, what part of the sinc-like spatial kernel is responsible for ringing?",
    "في الـ ILPF، أنهي جزء من الـ kernel اللي شبه الـ sinc هو المسؤول عن الـ ringing؟",
    ["The center lobe", "The outer, smaller lobes", "The dc term", "The zero padding border"], 1,
    "صـ 115–116: الـ center lobe مسؤول عن الـ blurring، والـ lobes الخارجية الصغيرة هي اللي بتعمل الـ ringing.",
    "Center lobe → blurring; outer lobes → ringing.");

  add(4, "4.8", 116, "theory", "Spread vs D0",
    "How is the spread of the ILPF spatial kernel related to the cutoff frequency $D_0$?",
    "علاقة انتشار (spread) الـ kernel المكاني للـ ILPF بالـ $D_0$ إيه؟",
    ["Directly proportional", "Inversely proportional", "Independent of $D_0$", "Equal to $D_0^2$"], 1,
    "صـ 116: الانتشار عكسي مع $D_0$؛ كل ما $D_0$ تكبر الـ kernel يقرب من impulse ومفيش blurring.",
    "Inversely proportional; large D0 → kernel approaches an impulse.");

  add(4, "4.8", 114, "theory", "ILPF Example 4.4",
    "In Example 4.4 (Fig. 4.10), with an ILPF of radius 10, what percentage of the image power was removed?",
    "في Example 4.4 (Fig. 4.10)، لما نصف قطر الـ ILPF = 10، اتشال كام في المية من الـ power؟",
    ["0.6%", "2.4%", "7.2%", "13.1%"], 3,
    "صـ 114–115: نصف الأقطار 10، 30، 60، 160، 460 شالوا 13.1، 7.2، 4.9، 2.4، 0.6% بالترتيب.",
    "Radii 10/30/60/160/460 removed 13.1/7.2/4.9/2.4/0.6% of power.");

  add(4, "4.9", 124, "math", "HP from LP",
    "How is a highpass transfer function obtained from a lowpass one?",
    "إزاي بنجيب الـ highpass transfer function من الـ lowpass؟",
    ["$H_{HP}=1/H_{LP}$", "$H_{HP}=1-H_{LP}$", "$H_{HP}=H_{LP}-1$", "$H_{HP}=\\delta(u,v)-H_{LP}$"], 1,
    "صـ 124: $H_{HP}(u,v)=1-H_{LP}(u,v)$. في المكان: $h_{HP}=\\delta-h_{LP}$.",
    "H_HP = 1 − H_LP; spatially h_HP = δ − h_LP.");

  add(4, "4.9", 127, "math", "Butterworth HPF",
    "What is the transfer function of a Butterworth highpass filter of order $n$?",
    "إيه قانون الـ Butterworth highpass filter؟",
    ["$\\dfrac{1}{1+[D(u,v)/D_0]^{2n}}$", "$\\dfrac{1}{1+[D_0/D(u,v)]^{2n}}$", "$1-e^{-D^2/2D_0^2}$", "$\\dfrac{1}{1-[D_0/D(u,v)]^{2n}}$"], 1,
    "صـ 127 (Table 4.3): في الـ BHPF النسبة بتتقلب وتبقى $D_0/D$.",
    "BHPF = 1/(1+[D0/D]^{2n}).");

  add(4, "4.9", 128, "theory", "HPF Example 4.7",
    "In Example 4.7 ($D_0=60$, $n=2$), approximately how much of the image energy was removed by the highpass filters?",
    "في Example 4.7 ($D_0=60$, $n=2$) الـ highpass filters شالت حوالي كام في المية من طاقة الصورة؟",
    ["50%", "75%", "95%", "2.5%"], 2,
    "صـ 128: الفلاتر شالت حوالي 95% من الطاقة، وكل اللي باين في الـ 5% العليا. عند $D_0=160$ اللي فاضل ≈ 2.5%.",
    "About 95% removed; with D0 = 160 about 2.5% remains.");

  add(4, "4.9", 131, "math", "Frequency Laplacian",
    "What is the frequency-domain Laplacian transfer function with respect to the center of the frequency rectangle?",
    "إيه الـ Laplacian في المجال الترددي بالنسبة لمركز المستطيل؟",
    ["$H(u,v)=4\\pi^2D^2(u,v)$", "$H(u,v)=-4\\pi^2D^2(u,v)$", "$H(u,v)=-4\\pi^2D(u,v)$", "$H(u,v)=-4\\pi(u^2+v^2)$"], 1,
    "صـ 130–131: $H=-4\\pi^2[(u-P/2)^2+(v-Q/2)^2]=-4\\pi^2D^2$. وعشان $H$ سالبة بناخد $c=-1$ في $g=f+c\\nabla^2f$.",
    "H = −4π²D²; c = −1 because H is negative.");

  add(4, "4.9", 133, "math", "High-frequency emphasis",
    "What is the general high-frequency-emphasis expression in the notes?",
    "إيه الصيغة العامة للـ high-frequency emphasis في المذكرة؟",
    ["$g=\\mathfrak{F}^{-1}\\{[k_1+k_2H_{HP}]F\\}$, $k_1\\ge0$, $k_2>0$", "$g=\\mathfrak{F}^{-1}\\{[k_1-k_2H_{HP}]F\\}$", "$g=\\mathfrak{F}^{-1}\\{k_1H_{LP}F\\}$", "$g=\\mathfrak{F}^{-1}\\{[1-kH_{HP}]F\\}$"], 0,
    "صـ 133: $k_1$ بيعمل offset عشان الـ dc ما يتصفرش، و $k_2$ بيتحكم في مساهمة الترددات العالية.",
    "k1 offsets so dc is kept, k2 controls high-frequency contribution.");

  add(4, "4.9", 132, "theory", "Unsharp vs high-boost",
    "In frequency-domain unsharp masking $g=f+k\\,g_{mask}$, which value of $k$ gives high-boost filtering?",
    "في الـ unsharp masking $g=f+k\\,g_{mask}$، أنهي قيمة لـ $k$ بتدي high-boost؟",
    ["$k=0$", "$k=1$", "$k>1$", "$k<0$"], 2,
    "صـ 132: $k=1$ unsharp masking و $k>1$ high-boost.",
    "k = 1 unsharp masking; k > 1 high-boost.");

  add(4, "4.6", 106, "math", "DC term",
    "$F(0,0)$ of an $M\\times N$ image is equal to:",
    "قيمة $F(0,0)$ لصورة $M\\times N$ بتساوي:",
    ["$\\bar f$", "$MN\\,\\bar f$", "$\\bar f/MN$", "$\\sqrt{MN}\\,\\bar f$"], 1,
    "صـ 105–106: $F(0,0)=\\sum\\sum f=MN\\bar f$ (المتوسط مش $f$ — فخ في المذكرة). عشان كده الـ dc بيبقى أكبر حد.",
    "F(0,0) = MN·mean(f).");

  add(4, "4.6", 104, "math", "Centering",
    "Multiplying $f(x,y)$ by $(-1)^{x+y}$ before the DFT results in:",
    "ضرب $f(x,y)$ في $(-1)^{x+y}$ قبل الـ DFT بيدي:",
    ["$F(u+M/2,\\,v+N/2)$ only for even images", "$F(u-M/2,\\,v-N/2)$", "$F(-u,-v)$", "$|F(u,v)|^2$"], 1,
    "صـ 104: من الـ translation property مع $(u_0,v_0)=(M/2,N/2)$ ← $e^{j\\pi(x+y)}=(-1)^{x+y}$ فبيتنقل $F(0,0)$ لنص المستطيل.",
    "Translation with (M/2,N/2) centers the transform.");

  add(4, "4.6", 105, "math", "Phase angle",
    "What is the phase angle $\\phi(u,v)$ of the DFT?",
    "إيه زاوية الطور $\\phi(u,v)$ للـ DFT؟",
    ["$\\arctan[R(u,v)/I(u,v)]$", "$\\arctan[I(u,v)/R(u,v)]$", "$[R^2+I^2]^{1/2}$", "$R^2(u,v)+I^2(u,v)$"], 1,
    "صـ 105: $\\phi=\\arctan[I/R]$ (ويستخدم atan2 عشان المدى الكامل $[-\\pi,\\pi]$).",
    "φ = arctan(I/R), using the four-quadrant arctangent.");

  add(4, "4.6", 105, "theory", "Symmetry",
    "For a real image $f(x,y)$, the spectrum $|F(u,v)|$ is:",
    "لصورة حقيقية $f(x,y)$، الـ spectrum $|F(u,v)|$ بيكون:",
    ["Odd symmetric", "Even symmetric: $|F(u,v)|=|F(-u,-v)|$", "Always zero at the origin", "Purely imaginary"], 1,
    "صـ 105: الـ FT لدالة حقيقية conjugate symmetric $F=F^*(-u,-v)$، فالـ spectrum زوجي والـ phase فردي.",
    "Spectrum even, phase odd.");

  add(4, "4.7", 108, "theory", "Wraparound",
    "Why is padding needed before frequency-domain filtering?",
    "ليه محتاجين padding قبل الفلترة في المجال الترددي؟",
    ["To increase the dc term", "Because the DFT implies periodicity, so products of transforms give circular convolution and wraparound error", "To make the image square", "To remove the phase"], 1,
    "صـ 108، 112: الـ DFT بيفترض الدورية، فالضرب في الترددي = circular convolution، والـ padding لـ $P=2M,\\,Q=2N$ بيمنع wraparound error.",
    "Periodicity → circular convolution → wraparound; pad to P=2M, Q=2N.");

  add(4, "4.7", 112, "theory", "Final extraction step",
    "In the last step of the frequency-domain filtering procedure, the final $M\\times N$ result is extracted from:",
    "في آخر خطوة من خطوات الفلترة في الترددي، الناتج $M\\times N$ بنقصه من:",
    ["The center of $g_p$", "The top-left quadrant of $g_p$", "The bottom-right quadrant of $g_p$", "Any quadrant"], 1,
    "صـ 112 (Step 8): بناخد المنطقة $M\\times N$ من الربع الشمال فوق (top-left quadrant).",
    "Step 8: extract the top-left M×N region.");

  add(4, "4.9", 126, "theory", "Kernel width (caption)",
    "According to the notes (Fig. 4.21), compared with Gaussian highpass kernels, Butterworth highpass spatial kernels are:",
    "حسب المذكرة (Fig. 4.21)، مقارنةً بالـ Gaussian، الـ kernels المكانية للـ Butterworth HPF بتكون:",
    ["Narrower", "Broader", "Identical", "Undefined"], 1,
    "صـ 126: الـ GHPF ليه skirt أعرض في الترددي، فالـ Butterworth kernels في المكان أعرض من الـ Gaussian. تفصيلة من caption.",
    "Butterworth spatial kernels are broader than Gaussian ones.");

  add(4, "4.10", 138, "theory", "Notch without padding",
    "Why is notch filtering often done without padding?",
    "ليه الـ notch filtering غالباً بيتعمل من غير padding؟",
    ["Padding is impossible with notch filters", "It is done interactively; working with the actual DFT outweighs the small wraparound error", "Notch filters have no ringing", "Padding removes the bursts"], 1,
    "صـ 138: بيتعمل interactively على الـ DFT الحقيقي، والراحة دي أهم من الـ wraparound error الصغير.",
    "Interactive work on the actual DFT outweighs the small wraparound error.");

  add(4, "4.10", 140, "math", "Notch pass",
    "How is the notch pass transfer function obtained from the notch reject function?",
    "إزاي بنجيب الـ notch pass من الـ notch reject؟",
    ["$H_{NP}=1/H_{NR}$", "$H_{NP}=1-H_{NR}$", "$H_{NP}=H_{NR}^2$", "$H_{NP}=-H_{NR}$"], 1,
    "صـ 137، 140: $H_{NP}=1-H_{NR}$، وبيستخدم عشان نشوف نمط التداخل نفسه (Fig. 4.31).",
    "H_NP = 1 − H_NR.");

  add(4, "4.10", 139, "theory", "Moiré example",
    "In the moiré-pattern example, which notch filter parameters were used?",
    "في مثال الـ moiré، إيه بارامترات الـ notch filter اللي اتستخدمت؟",
    ["Ideal notch, $D_0=20$", "Butterworth notch reject, $D_0=9$, $n=4$", "Gaussian notch, $D_0=50$", "Butterworth notch pass, $D_0=4$, $n=9$"], 1,
    "صـ 139: Butterworth notch reject بـ $D_0=9$ و $n=4$ لكل الأزواج.",
    "Butterworth notch reject, D0 = 9, n = 4.");

  add(4, "4.8", 121, "theory", "Text application",
    "In the low-resolution text example, a GLPF with which cutoff was used to bridge the broken characters?",
    "في مثال النص قليل الدقة، الـ GLPF كان بـ $D_0$ كام عشان يوصّل الحروف المقطوعة؟",
    ["$D_0=50$", "$D_0=120$", "$D_0=150$", "$D_0=20$"], 1,
    "صـ 121: $D_0=120$ للنص. الوشوش 150 و130، والقمر الصناعي 50 و 20.",
    "Text: D0 = 120; faces 150/130; satellite 50/20.");

  // ===================== CHAPTER 5 — Image Restoration (pp. 142–179) =====================
  add(5, "5.0", 142, "theory", "Enhancement vs restoration",
    "How do the notes distinguish image restoration from image enhancement?",
    "المذكرة بتفرّق بين الـ restoration والـ enhancement إزاي؟",
    ["Restoration is largely subjective; enhancement is objective", "Restoration is for the most part objective and uses a priori knowledge of the degradation; enhancement is largely subjective", "Both are purely subjective", "Restoration works only in the frequency domain"], 1,
    "صـ 142: الـ enhancement subjective إلى حد كبير، والـ restoration objective غالباً وبيعتمد على معرفة مسبقة بالـ degradation ويطبق العملية العكسية.",
    "Restoration is objective and models the degradation.");

  add(5, "5.1", 143, "math", "Degradation model",
    "If $H$ is linear and position-invariant, the degraded image in the spatial domain is:",
    "لو $H$ linear و position-invariant، الصورة المتدهورة في المكان بتساوي:",
    ["$g=(h\\cdot f)+\\eta$", "$g=(h\\star f)(x,y)+\\eta(x,y)$", "$g=h+f+\\eta$", "$g=(h\\star f)\\,\\eta$"], 1,
    "صـ 143: $g=(h\\star f)+\\eta$ وفي الترددي $G=HF+N$ (convolution theorem).",
    "g = h⋆f + η; G = HF + N.");

  add(5, "5.2", 143, "theory", "Gaussian popularity",
    "Why is the Gaussian noise model used so frequently?",
    "ليه نموذج الـ Gaussian noise بيستخدم كتير؟",
    ["It is the only noise found in practice", "Because of its mathematical tractability in both spatial and frequency domains", "Because it removes salt noise", "Because it is periodic"], 1,
    "صـ 143: بسبب الـ mathematical tractability في المجالين، لدرجة إنه بيستخدم حتى لو مناسب بشكل هامشي.",
    "Mathematical tractability.");

  add(5, "5.2", 144, "math", "Gaussian 68/95",
    "For Gaussian noise, approximately what percentage of values lie in $[\\bar z-2\\sigma,\\ \\bar z+2\\sigma]$?",
    "في الـ Gaussian noise، حوالي كام في المية من القيم في المدى $[\\bar z-2\\sigma,\\ \\bar z+2\\sigma]$؟",
    ["68%", "95%", "99.7%", "50%"], 1,
    "صـ 144: 68% في $\\pm\\sigma$ و 95% في $\\pm2\\sigma$.",
    "68% within ±σ, 95% within ±2σ.");

  add(5, "5.2", 147, "theory", "Noise sources",
    "According to the notes, Rayleigh noise is helpful in characterizing noise in:",
    "حسب المذكرة، الـ Rayleigh noise بيوصف الضوضاء في:",
    ["Laser imaging", "Range imaging", "Electronic circuits", "Faulty switching"], 1,
    "صـ 147: Rayleigh ← range imaging، Exponential/Gamma ← laser imaging، Gaussian ← electronic circuit/sensor noise، Impulse ← faulty switching.",
    "Rayleigh: range imaging.");

  add(5, "5.2", 147, "math", "Salt value",
    "For an 8-bit image ($k=8$), what is the intensity value of salt noise?",
    "في صورة 8-bit ($k=8$) قيمة الـ salt noise بتساوي كام؟",
    ["128 ($2^{k-1}$)", "255 ($2^k-1$)", "256 ($2^k$)", "0"], 1,
    "صـ 146–147: الصح $2^k-1=255$. المذكرة كاتبة $2^{k-1}$ بالغلط (=128) — ده فخ near-miss.",
    "Salt = 2^k − 1 = 255 (the notes misprint 2^{k−1}).");

  add(5, "5.3", 151, "math", "Geometric mean",
    "Which expression is the geometric mean filter?",
    "أنهي معادلة هي الـ geometric mean filter؟",
    ["$\\frac{1}{mn}\\sum g(r,c)$", "$\\Big[\\prod g(r,c)\\Big]^{1/mn}$", "$\\dfrac{mn}{\\sum 1/g(r,c)}$", "$\\dfrac{\\sum g^{Q+1}}{\\sum g^{Q}}$"], 1,
    "صـ 151–152: Geometric = حاصل الضرب أُس $1/mn$. بيدي smoothing زي الـ arithmetic بس بيفقد تفاصيل أقل.",
    "Geometric = product^(1/mn).");

  add(5, "5.3", 152, "theory", "Harmonic mean",
    "The harmonic mean filter works well for salt noise but fails for:",
    "الـ harmonic mean بيشتغل كويس مع الـ salt بس بيفشل مع:",
    ["Gaussian noise", "Pepper noise", "Uniform noise", "Periodic noise only"], 1,
    "صـ 152: ينفع مع الـ salt والـ Gaussian-like noise ويفشل مع الـ pepper.",
    "Fails for pepper noise.");

  add(5, "5.3", 152, "theory", "Contraharmonic Q",
    "In the contraharmonic mean filter, positive values of $Q$ eliminate:",
    "في الـ contraharmonic، قيم $Q$ الموجبة بتشيل:",
    ["Salt noise", "Pepper noise", "Both salt and pepper simultaneously", "Gaussian noise only"], 1,
    "صـ 152: $Q>0$ يشيل الـ pepper و $Q<0$ يشيل الـ salt، ومينفعش الاتنين مع بعض.",
    "Q > 0 removes pepper; Q < 0 removes salt.");

  add(5, "5.3", 152, "theory", "Contraharmonic special cases",
    "The contraharmonic mean filter reduces to the harmonic mean filter when:",
    "الـ contraharmonic بيتحول لـ harmonic mean لما:",
    ["$Q=0$", "$Q=1$", "$Q=-1$", "$Q=1.5$"], 2,
    "صـ 152: $Q=0$ ← arithmetic، $Q=-1$ ← harmonic.",
    "Q = 0 → arithmetic; Q = −1 → harmonic.");

  add(5, "5.3", 155, "theory", "Max filter",
    "The max filter (100th percentile) is useful for finding the brightest points and reducing:",
    "الـ max filter (100th percentile) مفيد لإيجاد أنصع نقط وبيقلل:",
    ["Salt noise", "Pepper noise", "Gaussian noise", "Periodic noise"], 1,
    "صـ 155: Max ← pepper، Min (0th percentile) ← salt.",
    "Max reduces pepper; min reduces salt.");

  add(5, "5.3", 156, "theory", "Midpoint filter",
    "The midpoint filter combines order statistics and averaging; it works best for:",
    "الـ midpoint filter بيجمع ترتيب وأخذ متوسط، وأحسن حاجة ليه:",
    ["Salt-and-pepper noise", "Randomly distributed noise such as Gaussian or uniform", "Periodic noise", "Motion blur"], 1,
    "صـ 156: $\\frac12[\\max+\\min]$ ومناسب للـ Gaussian أو الـ uniform.",
    "Best for Gaussian or uniform noise.");

  add(5, "5.3", 156, "math", "Alpha-trimmed limits",
    "In the alpha-trimmed mean filter, $d=mn-1$ makes the filter equivalent to:",
    "في الـ alpha-trimmed mean، لما $d=mn-1$ الفلتر بيبقى:",
    ["The arithmetic mean", "The median filter", "The max filter", "The geometric mean"], 1,
    "صـ 156: $d=0$ ← arithmetic mean، $d=mn-1$ ← median. ومناسب للـ mixed noise.",
    "d = 0 → arithmetic; d = mn−1 → median.");

  add(5, "5.3", 160, "math", "Adaptive local filter",
    "Which is the adaptive local noise-reduction filter expression?",
    "أنهي معادلة هي الـ adaptive local noise-reduction filter؟",
    ["$\\hat f=g-\\dfrac{\\sigma_\\eta^2}{\\sigma_{S_{xy}}^2}[g-\\bar z_{S_{xy}}]$", "$\\hat f=g+\\dfrac{\\sigma_\\eta^2}{\\sigma_{S_{xy}}^2}[g-\\bar z_{S_{xy}}]$", "$\\hat f=g-\\dfrac{\\sigma_{S_{xy}}^2}{\\sigma_\\eta^2}[g-\\bar z_{S_{xy}}]$", "$\\hat f=\\bar z_{S_{xy}}-\\sigma_\\eta^2 g$"], 0,
    "صـ 160: النسبة $\\sigma_\\eta^2/\\sigma_L^2$ وبإشارة سالب. لو النسبة 0 يرجع $g$، ولو 1 يرجع المتوسط.",
    "f̂ = g − (ση²/σL²)(g − z̄).");

  add(5, "5.3", 160, "theory", "Adaptive local — edges",
    "In the adaptive local filter, if the local variance is much larger than the noise variance, the filter returns:",
    "في الـ adaptive local filter، لو الـ local variance أكبر بكتير من الـ noise variance الفلتر بيرجع:",
    ["The local mean", "A value close to $g(x,y)$ (edges preserved)", "Zero", "The median"], 1,
    "صـ 159–160: التباين العالي معناه edges فلازم نحافظ عليها، فيرجع قيمة قريبة من $g$.",
    "Returns a value close to g to preserve edges.");

  add(5, "5.3", 162, "theory", "Adaptive median Level A",
    "In the adaptive median filter, what is the purpose of Level A?",
    "في الـ adaptive median، هدف Level A إيه؟",
    ["Decide whether the center pixel $z_{xy}$ is an impulse", "Decide whether the median $z_{med}$ is an impulse", "Compute the local variance", "Choose the threshold T"], 1,
    "صـ 163: Level A يتأكد إن $z_{min}<z_{med}<z_{max}$ يعني الـ median مش impulse. Level B يختبر $z_{xy}$.",
    "Level A tests whether z_med is an impulse; Level B tests z_xy.");

  add(5, "5.3", 162, "theory", "Adaptive median rule",
    "The standard median filter works well when the impulse noise probabilities are less than about:",
    "الـ median العادي بيشتغل كويس لما احتمالات الـ impulse noise أقل من حوالي:",
    ["0.05", "0.2", "0.5", "0.8"], 1,
    "صـ 162: الـ median العادي ينفع لحد $P_s,P_p<0.2$، والـ adaptive median بيستحمل أكتر (Example 5.5 بـ 0.25).",
    "Standard median works for P < 0.2.");

  add(5, "5.4", 165, "theory", "Periodic noise",
    "Periodic noise is best removed by:",
    "الـ periodic noise أحسن طريقة لإزالته:",
    ["Median filtering", "Notch filtering in the frequency domain", "Contraharmonic filtering", "Histogram equalization"], 1,
    "صـ 150، 165: بيظهر كـ bursts of energy في الـ FT فبنشيله بالـ notch في الترددي.",
    "Notch filtering in the frequency domain.");

  add(5, "5.5", 171, "theory", "Experimentation",
    "In estimating the degradation function by experimentation, $H(u,v)$ is obtained as:",
    "في تقدير الـ degradation function بالـ experimentation، $H(u,v)$ بتساوي:",
    ["$G_s(u,v)/\\hat F_s(u,v)$", "$G(u,v)/A$, where $A$ is the strength of the imaged impulse", "$e^{-k(u^2+v^2)^{5/6}}$", "$1-G(u,v)$"], 1,
    "صـ 171: بنصور نقطة ضوء (impulse) والـ FT بتاعها ثابت $A$، فـ $H=G/A$. أما $G_s/\\hat F_s$ ده الـ observation و $e^{-k(u^2+v^2)^{5/6}}$ ده الـ modeling.",
    "H = G/A from an imaged impulse.");

  add(5, "5.5", 172, "math", "Turbulence model",
    "The Hufnagel–Stanley atmospheric turbulence model is:",
    "نموذج الـ atmospheric turbulence (Hufnagel–Stanley) هو:",
    ["$H=e^{-k(u^2+v^2)^{5/6}}$", "$H=e^{-k(u^2+v^2)^{6/5}}$", "$H=e^{k(u^2+v^2)^{5/6}}$", "$H=1/(1+k(u^2+v^2))$"], 0,
    "صـ 172: الأُس 5/6. $k=0.0025$ شديد، 0.001 متوسط، 0.00025 خفيف.",
    "Exponent 5/6; k = 0.0025 severe.");

  add(5, "5.6", 173, "theory", "Inverse filter problem",
    "What is the main problem of full inverse filtering $\\hat F=G/H$?",
    "إيه المشكلة الأساسية في الـ inverse filtering الكامل؟",
    ["It needs the noise power spectrum", "When $H$ has zero or very small values, $N/H$ dominates the estimate", "It always blurs the image", "It only works for salt noise"], 1,
    "صـ 173: $\\hat F=F+N/H$، فلو $H$ صغيرة جداً الضوضاء بتسيطر. الحل: نحدد الترددات قرب الأصل.",
    "N/H blows up where H is small.");

  add(5, "5.7", 175, "theory", "Wiener vs inverse",
    "When the noise is zero, the Wiener filter reduces to:",
    "لما الضوضاء = صفر، الـ Wiener filter بيتحول لـ:",
    ["The median filter", "The inverse filter", "The Gaussian lowpass filter", "The notch filter"], 1,
    "صـ 175: $S_\\eta=0$ فالمعادلة تبقى $1/H$ يعني inverse filter.",
    "With S_η = 0 the Wiener filter becomes 1/H.");

  add(5, "5.7", 176, "theory", "Wiener K",
    "In practice, the ratio $S_\\eta/S_f$ in the Wiener filter is replaced by:",
    "عملياً، النسبة $S_\\eta/S_f$ في الـ Wiener بنبدلها بـ:",
    ["Zero", "A constant $K$ chosen interactively", "$|H|^2$", "The local variance"], 1,
    "صـ 176–177: لأن الـ power spectrum للصورة الأصلية غالباً مش معروف، فبنستخدم ثابت $K$ ونظبطه بالتجربة.",
    "A constant K chosen interactively.");

  // ===================== CHAPTER 6 — Image Segmentation (pp. 180–201) =====================
  add(6, "6.1", 180, "theory", "Two approaches",
    "Segmentation algorithms are generally based on which two basic properties of intensity values?",
    "خوارزميات الـ segmentation مبنية على أنهي خاصيتين أساسيتين للشدة؟",
    ["Brightness and contrast", "Discontinuity and similarity", "Sampling and quantization", "Magnitude and phase"], 1,
    "صـ 180–181: Discontinuity (تغيرات مفاجئة: نقط، خطوط، حواف) و Similarity (thresholding، region growing، split & merge).",
    "Discontinuity and similarity.");

  add(6, "6.1", 180, "theory", "Formal conditions",
    "In the formal definition of segmentation, the condition $Q(R_i\\cup R_j)=\\text{FALSE}$ for adjacent regions means:",
    "في التعريف الرسمي للـ segmentation، الشرط $Q(R_i\\cup R_j)=\\text{FALSE}$ للمناطق المتجاورة معناه:",
    ["Every pixel belongs to a region", "Adjacent regions must be different in the sense of predicate $Q$", "Regions must be connected", "Regions are disjoint"], 1,
    "صـ 180: الشرط (e): أي منطقتين متجاورتين لازم يختلفوا حسب الـ predicate، وإلا كان المفروض يتدمجوا.",
    "Adjacent regions must differ under Q.");

  add(6, "6.2", 185, "theory", "Point detection",
    "Which mask is used for isolated point detection in the notes?",
    "أنهي mask بتستخدم لاكتشاف النقط المعزولة في المذكرة؟",
    ["Sobel mask", "Laplacian mask", "Roberts mask", "Box (averaging) mask"], 1,
    "صـ 185 (Fig. 6.2): الـ Laplacian (مشتقة تانية)، والنقطة تتكتشف لو $|R|>T$ عند مركز الـ mask.",
    "Laplacian mask, then |R| > T.");

  add(6, "6.2", 188, "math", "Line combination",
    "After applying the four line masks, the responses are combined as:",
    "بعد تطبيق الـ 4 line masks، الاستجابات بتتجمع كده:",
    ["$R=|R_1|+|R_2|+|R_3|+|R_4|$", "$R=\\max(|R_1|,|R_2|,|R_3|,|R_4|)$", "$R=\\min(|R_1|,\\dots,|R_4|)$", "$R=(R_1+R_2+R_3+R_4)/4$"], 1,
    "صـ 188 (Fig. 6.7): بناخد الـ max للقيم المطلقة، ولو $R>T$ يبقى line point.",
    "R = max |R_i|.");

  add(6, "6.2", 186, "theory", "Mask coefficients",
    "The coefficients of the point, line and edge masks sum to zero. Why?",
    "معاملات الـ masks بتاعة النقط والخطوط والحواف مجموعها صفر. ليه؟",
    ["To increase brightness", "So the response is zero in areas of constant intensity", "To make the mask separable", "To avoid padding"], 1,
    "صـ 185–186: عشان الاستجابة تبقى صفر في المناطق الثابتة وماتطلعش غير عند التغير.",
    "Zero response in constant areas.");

  add(6, "6.3", 189, "theory", "Edge types",
    "According to the notes, due to smoothing, line edges become:",
    "حسب المذكرة، بسبب الـ smoothing الـ line edges بتتحول لـ:",
    ["Step edges", "Ramp edges", "Roof edges", "Point edges"], 2,
    "صـ 189 (Fig. 6.8): Step ← Ramp، و Line ← Roof.",
    "Step → ramp; line → roof.");

  add(6, "6.3", 190, "theory", "Roberts",
    "What is the main disadvantage of the Roberts operator?",
    "إيه أهم عيب في الـ Roberts operator؟",
    ["It is very slow", "High sensitivity to noise because of its small $2\\times2$ kernel", "It only detects vertical edges", "It needs a Gaussian first"], 1,
    "صـ 190: سريع جداً (4 بكسل وجمع وطرح بس) لكن حساس جداً للضوضاء بسبب الـ kernel الصغير. (جملة المذكرة متلخبطة — فخ.)",
    "Highly noise-sensitive due to the small kernel.");

  add(6, "6.3", 191, "theory", "Sobel vs Prewitt",
    "What distinguishes the Sobel masks from the Prewitt masks?",
    "إيه اللي بيميز الـ Sobel عن الـ Prewitt؟",
    ["Sobel is $2\\times2$", "Sobel has weight 2 (and −2) in the middle, giving more smoothing and less noise sensitivity", "Prewitt uses diagonal masks only", "Sobel has no negative coefficients"], 1,
    "صـ 191: الوزن 2 في النص بيدي أهمية أكبر للبكسلات القريبة من الحافة ويعمل smoothing، فأقل حساسية للضوضاء.",
    "Weight 2 in the center row/column → more smoothing.");

  add(6, "6.3", 190, "math", "Gradient magnitude",
    "The cheaper (Manhattan) approximation of the gradient magnitude is:",
    "التقريب الأرخص (Manhattan) لمقدار الـ gradient هو:",
    ["$\\sqrt{G_x^2+G_y^2}$", "$|G_x|+|G_y|$", "$G_x\\cdot G_y$", "$\\max(G_x,G_y)^2$"], 1,
    "صـ 190، 193: الإقليدي $\\sqrt{G_x^2+G_y^2}$ والـ Manhattan $|G_x|+|G_y|$ أسرع.",
    "|G| ≈ |Gx| + |Gy|.");

  add(6, "6.3", 193, "theory", "Canny steps",
    "What is the correct order of the Canny edge detector steps?",
    "إيه الترتيب الصح لخطوات Canny؟",
    ["Gradients → smoothing → hysteresis → NMS → double threshold", "Smoothing → gradients → non-maximum suppression → double thresholding → edge tracking by hysteresis", "Smoothing → double thresholding → gradients → NMS → hysteresis", "Thresholding → smoothing → gradients → hysteresis → NMS"], 1,
    "صـ 193–195: Gaussian smoothing ← Sobel gradients ← NMS ← double threshold ← hysteresis (BLOB analysis).",
    "Smoothing, gradients, NMS, double threshold, hysteresis.");

  add(6, "6.3", 194, "theory", "Hysteresis",
    "In Canny's edge tracking by hysteresis, a weak edge pixel is kept only if:",
    "في الـ hysteresis بتاع Canny، الـ weak edge بيفضل بس لو:",
    ["Its value is above L", "It is connected to a strong edge pixel", "It lies on a horizontal line", "It is a local minimum"], 1,
    "صـ 194–195: الـ weak edge بيتقبل بس لو متوصل بـ strong edge (BLOB 8-connected فيه بكسل strong واحد على الأقل).",
    "Weak edges kept only if connected to a strong edge.");

  add(6, "6.3", 192, "theory", "Canny criteria",
    "Which of the following is NOT one of Canny's three optimality criteria?",
    "أنهي واحدة مش من معايير Canny الـ 3؟",
    ["Detection", "Localization", "Number of responses", "Real-time speed"], 3,
    "صـ 192: Detection, Localization, Number of responses. والسرعة بالعكس عيب فيه (time-consuming).",
    "Speed is not a criterion; Canny is time-consuming.");

  add(6, "6.4", 196, "math", "Iterative threshold",
    "In the basic iterative global thresholding algorithm, the new threshold is:",
    "في الـ basic iterative global thresholding، الـ threshold الجديد بيساوي:",
    ["$T=m_1+m_2$", "$T=\\dfrac{m_1+m_2}{2}$", "$T=\\dfrac{m_1\\,m_2}{2}$", "$T=\\max(m_1,m_2)$"], 1,
    "صـ 196–197: $T=(m_1+m_2)/2$ وبنكرر لحد ما التغير يبقى أقل من $T_0$.",
    "T = (m1 + m2)/2, repeat until ΔT < T0.");

  add(6, "6.4", 197, "theory", "Local vs adaptive",
    "In variable thresholding, when $T$ is a function of the pixel coordinates, the thresholding is called:",
    "في الـ variable thresholding، لما $T$ دالة في إحداثيات البكسل بيتسمى:",
    ["Global", "Local", "Adaptive", "Otsu"], 2,
    "صـ 197: Local ← $T$ بيعتمد على الـ neighborhood، Adaptive ← $T$ دالة في الإحداثيات. فخ تبديل سهل.",
    "Adaptive: T depends on pixel coordinates; local: on the neighborhood.");

  add(6, "6.5", 198, "theory", "Region growing",
    "Region growing is described in the notes as:",
    "الـ region growing المذكرة بتوصفه إنه:",
    ["A top-down approach starting from the whole image", "A bottom-up approach starting from seed pixels", "An edge-based method", "A frequency-domain method"], 1,
    "صـ 198: bottom-up من الـ seeds. الـ split & merge هو اللي top-down.",
    "Bottom-up from seeds.");

  add(6, "6.5", 199, "theory", "Region growing drawbacks",
    "Region splitting and merging was introduced to overcome which main drawback of region growing?",
    "الـ split & merge اتعمل عشان يحل أنهي عيب أساسي في الـ region growing؟",
    ["Poor results on noisy images", "High computational cost", "It cannot use texture", "It needs a bimodal histogram"], 1,
    "صـ 199: العيب الأساسي هو التكلفة الحسابية العالية، وكمان اختيار الـ seeds ومعيار التشابه.",
    "High computational cost.");

  add(6, "6.5", 200, "theory", "Quadtree",
    "In region splitting and merging, a region $R_i$ is subdivided into quadrants when:",
    "في الـ split & merge، المنطقة $R_i$ بتتقسم لأرباع لما:",
    ["$Q(R_i)=\\text{TRUE}$", "$Q(R_i)=\\text{FALSE}$", "Its area is odd", "It touches the border"], 1,
    "صـ 199–200: بنقسم أي منطقة الـ predicate بتاعها FALSE، وبعدين ندمج المتجاورين لو $Q(R_i\\cup R_j)=\\text{TRUE}$.",
    "Split when Q(Ri) is FALSE.");

  add(6, "6.6", 200, "theory", "Watershed",
    "In watershed segmentation, dark (low-elevation) areas correspond to:",
    "في الـ watershed، المناطق الغامقة (المنخفضة) بتمثل:",
    ["Watershed lines", "Catchment basins", "Dams", "Seeds"], 1,
    "صـ 200: الغامق = catchment basins والفاتح (العالي) = watershed lines. هدف الطريقة نلاقي الـ watershed lines.",
    "Dark = catchment basins; bright = watershed lines.");

  add(6, "6.6", 201, "theory", "Watershed steps",
    "Which is the SECOND step of the watershed segmentation process in the notes?",
    "إيه الخطوة التانية في خطوات الـ watershed في المذكرة؟",
    ["Identify the foreground objects", "Obtain the gradient magnitude of the image", "Compute the background markers", "Display the result"], 1,
    "صـ 201: grayscale ← gradient magnitude ← foreground objects ← background markers ← watershed transform ← display.",
    "Grayscale, gradient magnitude, foreground, background markers, transform, display.");

  // Spread the correct answers over A–D (fixed per question id, so the answer key never changes between visits)
  Q.forEach(q => {
    let h = 2166136261;
    for (const c of q.id) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
    const target = h % 4;
    if (target === q.answer || q.optionsEn.length !== 4) return;
    const swap = arr => { const t = arr[target]; arr[target] = arr[q.answer]; arr[q.answer] = t; };
    swap(q.optionsEn); swap(q.optionsAr);
    q.answer = target;
  });

  // Tag & expose
  window.DIP_QUESTIONS_CH456 = Q;
  window.DIP_QUESTIONS = (window.DIP_QUESTIONS || []).concat(Q);
})();
