// The ONLY real questions from Prof. Dr. Mohammed Elmogy: Quiz 1 — Model 1 (Dec 2, 2026), solved.
// Source: "DIP Quiz 1 - Model (1) Solved.pdf". Everything else in the question bank is a prediction.
window.DIP_REAL_QUIZ1 = [
 {
  "id": "real_q1_01",
  "chapter": 4,
  "section": "4.2",
  "page": 94,
  "category": "theory",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q1 (Dec 2, 2026)",
  "topic": "Fourier series vs transform",
  "qEn": "How does Fourier's contribution distinguish between the Fourier series and the Fourier transform?",
  "qAr": "إزاي إسهام Fourier بيفرّق بين الـ Fourier series والـ Fourier transform؟",
  "optionsEn": [
   "Fourier series expresses any periodic function as a weighted sum of sines and/or cosines, whereas Fourier transform expresses non-periodic (aperiodic) functions as an integral of sines and/or cosines multiplied by a weighting function",
   "Fourier series applies only to 2-D images, whereas Fourier transform applies only to 1-D audio signals",
   "Fourier series uses only cosine terms, whereas Fourier transform uses only sine terms",
   "Fourier series is lossy, whereas Fourier transform is lossless"
  ],
  "optionsAr": [
   "الـ Series بتمثل أي دالة دورية كمجموع موزون من sines/cosines، والـ Transform بتمثل الدوال غير الدورية كتكامل من sines/cosines مضروبة في دالة وزن",
   "الـ Series للصور 2-D بس والـ Transform للصوت 1-D بس",
   "الـ Series بتستخدم cosine بس والـ Transform بتستخدم sine بس",
   "الـ Series فيها فقد والـ Transform من غير فقد"
  ],
  "answer": 0,
  "expAr": "بالتعريف: أي دالة دورية تتمثل كمجموع موزون من sines و/أو cosines بترددات مختلفة (Fourier series)، والدوال غير الدورية اللي مساحتها تحت المنحنى محدودة تتمثل كتكامل من sines و/أو cosines مضروبة في weighting function (Fourier transform).",
  "expEn": "Any periodic function can be represented as a weighted sum of sines and/or cosines of different frequencies (Fourier series); non-periodic functions with finite area are expressed as an integral of sines and/or cosines multiplied by a weighting function (Fourier transform)."
 },
 {
  "id": "real_q1_02",
  "chapter": 4,
  "section": "4.8",
  "page": 112,
  "category": "math",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q2 (Dec 2, 2026)",
  "topic": "Distance to the center D(u,v)",
  "qEn": "In a $P \\times Q$ centered frequency rectangle, what is the formula for the Euclidean distance $D(u,v)$ from point $(u,v)$ to the center of the frequency rectangle?",
  "qAr": "في مستطيل ترددي متمركز بحجم $P \\times Q$، إيه قانون المسافة الإقليدية $D(u,v)$ من النقطة $(u,v)$ لمركز المستطيل؟",
  "optionsEn": [
   "$D(u,v) = (u - P/2) + (v - Q/2)$",
   "$D(u,v) = \\left[(u - P/2)^2 + (v - Q/2)^2\\right]^{1/2}$",
   "$D(u,v) = \\left[(u - P)^2 + (v - Q)^2\\right]^{1/2}$",
   "$D(u,v) = |u - P| + |v - Q|$"
  ],
  "optionsAr": [
   "$D(u,v) = (u - P/2) + (v - Q/2)$",
   "$D(u,v) = \\left[(u - P/2)^2 + (v - Q/2)^2\\right]^{1/2}$",
   "$D(u,v) = \\left[(u - P)^2 + (v - Q)^2\\right]^{1/2}$",
   "$D(u,v) = |u - P| + |v - Q|$"
  ],
  "answer": 1,
  "expAr": "مركز المستطيل الترددي $P \\times Q$ عند $(P/2,\\,Q/2)$، فالمسافة الإقليدية من أي نقطة $(u,v)$ للمركز هي $\\sqrt{(u-P/2)^2+(v-Q/2)^2}$.",
  "expEn": "The center of a P×Q frequency rectangle is at (P/2, Q/2); the Euclidean distance is √[(u − P/2)² + (v − Q/2)²]."
 },
 {
  "id": "real_q1_03",
  "chapter": 3,
  "section": "3.6",
  "page": 75,
  "category": "theory",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q3 (Dec 2, 2026)",
  "topic": "Purpose of sharpening filters",
  "qEn": "What is the primary purpose of sharpening spatial filters in digital image processing?",
  "qAr": "إيه الهدف الأساسي من فلاتر الـ Sharpening المكانية؟",
  "optionsEn": [
   "To highlight fine detail or edges and enhance details blurred either in error or naturally during acquisition",
   "To reduce random salt-and-pepper noise by replacing pixels with neighborhood medians",
   "To suppress high-frequency components and create uniform smooth regions",
   "To compress image storage size by discarding least significant bit planes"
  ],
  "optionsAr": [
   "إبراز التفاصيل الدقيقة والحواف وتحسين التفاصيل اللي اتغبشت بالغلط أو طبيعياً أثناء الالتقاط",
   "تقليل ضوضاء Salt-and-pepper باستبدال البكسل بالوسيط",
   "كبت الترددات العالية وعمل مناطق ناعمة",
   "ضغط حجم الصورة بحذف أقل bit planes أهمية"
  ],
  "answer": 0,
  "expAr": "فلاتر الحدة بتستخدم الاشتقاق المكاني عشان تبرز التغيرات في الشدة (الحواف والتفاصيل الدقيقة) وتحسن التفاصيل اللي اتغبشت أثناء الالتقاط. (B) ده Median filter، و(C) ده Smoothing/Lowpass، و(D) ده ضغط.",
  "expEn": "Sharpening filters use spatial differentiation to highlight intensity transitions (edges, fine detail) and enhance details blurred during acquisition. (B) is median filtering, (C) smoothing, (D) compression."
 },
 {
  "id": "real_q1_04",
  "chapter": 4,
  "section": "Preliminary concepts",
  "page": 96,
  "category": "theory",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q4 (Dec 2, 2026)",
  "topic": "Polar form — geometric meaning",
  "qEn": "In the polar representation of a complex number $C = R + jI$, what is the geometric meaning of $|C| = \\sqrt{R^2 + I^2}$ and the angle $\\theta$?",
  "qAr": "في التمثيل القطبي للعدد المركب $C = R + jI$، إيه المعنى الهندسي لـ $|C| = \\sqrt{R^2 + I^2}$ والزاوية $\\theta$؟",
  "optionsEn": [
   "$|C|$ is the slope of the imaginary axis and $\\theta$ is the vertical intercept",
   "$|C|$ is the area of the complex plane and $\\theta$ is the sampling period",
   "$|C|$ is the phase spectrum and $\\theta$ is the power spectrum",
   "$|C|$ is the length of the vector extending from the origin of the complex plane to point $(R, I)$, and $\\theta$ is the angle between the vector and the real axis"
  ],
  "optionsAr": [
   "$|C|$ ميل المحور التخيلي و$\\theta$ الجزء المقطوع الرأسي",
   "$|C|$ مساحة المستوى المركب و$\\theta$ فترة العينة",
   "$|C|$ هو Phase spectrum و$\\theta$ هو Power spectrum",
   "$|C|$ طول المتجه من نقطة الأصل للنقطة $(R, I)$، و$\\theta$ الزاوية بين المتجه والمحور الحقيقي"
  ],
  "answer": 3,
  "expAr": "هندسياً، $C = R + jI$ بيترسم كمتجه من الأصل $(0,0)$ للنقطة $(R,I)$ في المستوى المركب. المقدار $|C| = \\sqrt{R^2+I^2}$ هو طول المتجه، و$\\theta$ هي الزاوية اللي بيعملها مع المحور الحقيقي الموجب.",
  "expEn": "C = R + jI is a vector from the origin to (R, I); |C| = √(R² + I²) is its length and θ is its angle with the positive real axis."
 },
 {
  "id": "real_q1_05",
  "chapter": 3,
  "section": "3.6",
  "page": 79,
  "category": "math",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q5 (Dec 2, 2026)",
  "topic": "Laplacian kernel with diagonals",
  "qEn": "Which $3 \\times 3$ Laplacian kernel extends the basic definition to include all four diagonal neighbors with a negative center weight?",
  "qAr": "أنهي Laplacian kernel بحجم $3 \\times 3$ بيوسّع التعريف الأساسي ويضم الجيران القطريين الأربعة بوزن سالب في المركز؟",
  "optionsEn": [
   "$\\begin{bmatrix}0&1&0\\\\1&-4&1\\\\0&1&0\\end{bmatrix}$",
   "$\\begin{bmatrix}-1&-1&-1\\\\-1&8&-1\\\\-1&-1&-1\\end{bmatrix}$",
   "$\\begin{bmatrix}1&1&1\\\\1&-8&1\\\\1&1&1\\end{bmatrix}$",
   "$\\begin{bmatrix}1&2&1\\\\2&-12&2\\\\1&2&1\\end{bmatrix}$"
  ],
  "optionsAr": [
   "$\\begin{bmatrix}0&1&0\\\\1&-4&1\\\\0&1&0\\end{bmatrix}$",
   "$\\begin{bmatrix}-1&-1&-1\\\\-1&8&-1\\\\-1&-1&-1\\end{bmatrix}$",
   "$\\begin{bmatrix}1&1&1\\\\1&-8&1\\\\1&1&1\\end{bmatrix}$",
   "$\\begin{bmatrix}1&2&1\\\\2&-12&2\\\\1&2&1\\end{bmatrix}$"
  ],
  "answer": 2,
  "expAr": "لما نضم الجيران القطريين الأربعة مع الأفقي والرأسي يبقى عندنا 8 أوزان بـ $+1$ والمركز $-8$ عشان المجموع يبقى صفر. (A) ناقصها الأقطار، و(B) المركز فيها موجب $+8$.",
  "expEn": "Including all 8 neighbors gives eight +1 weights and a center of −8 so the sum is 0. (A) omits diagonals; (B) has a positive center (+8)."
 },
 {
  "id": "real_q1_06",
  "chapter": 4,
  "section": "4.6",
  "page": 105,
  "category": "math",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q6 (Dec 2, 2026)",
  "topic": "Power spectrum",
  "qEn": "How is the power spectrum $P(u,v)$ of the 2-D DFT defined?",
  "qAr": "إزاي بيتعرف الـ Power spectrum $P(u,v)$ للـ 2-D DFT؟",
  "optionsEn": [
   "$P(u,v) = \\sqrt{R^2(u,v) + I^2(u,v)}$",
   "$P(u,v) = |R(u,v)| + |I(u,v)|$",
   "$P(u,v) = \\log(1 + |F(u,v)|)$",
   "$P(u,v) = |F(u,v)|^2 = R^2(u,v) + I^2(u,v)$"
  ],
  "optionsAr": [
   "$P(u,v) = \\sqrt{R^2(u,v) + I^2(u,v)}$",
   "$P(u,v) = |R(u,v)| + |I(u,v)|$",
   "$P(u,v) = \\log(1 + |F(u,v)|)$",
   "$P(u,v) = |F(u,v)|^2 = R^2(u,v) + I^2(u,v)$"
  ],
  "answer": 3,
  "expAr": "الـ Power spectrum هو مربع الـ Fourier spectrum: $P(u,v)=|F(u,v)|^2=R^2+I^2$. الاختيار (A) هو الـ Spectrum (المقدار) نفسه مش الـ Power.",
  "expEn": "P(u,v) = |F(u,v)|² = R² + I². Option (A) is the magnitude (Fourier) spectrum, not the power spectrum."
 },
 {
  "id": "real_q1_07",
  "chapter": 4,
  "section": "4.7",
  "page": 112,
  "category": "math",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q7 (Dec 2, 2026)",
  "topic": "Padding sizes P = 2M, Q = 2N",
  "qEn": "If $f(x,y)$ and $h(x,y)$ are two arrays of the exact same size $M \\times N$ pixels, what zero-padded dimensions $P$ and $Q$ are used according to the padding criteria?",
  "qAr": "لو $f(x,y)$ و$h(x,y)$ مصفوفتين بنفس الحجم $M \\times N$، إيه أبعاد الـ Zero padding $P$ و$Q$ حسب شرط الـ Padding؟",
  "optionsEn": [
   "$P = 2M$ and $Q = 2N$",
   "$P = M + 1$ and $Q = N + 1$",
   "$P = M/2$ and $Q = N/2$",
   "$P = M^2$ and $Q = N^2$"
  ],
  "optionsAr": [
   "$P = 2M$ و $Q = 2N$",
   "$P = M + 1$ و $Q = N + 1$",
   "$P = M/2$ و $Q = N/2$",
   "$P = M^2$ و $Q = N^2$"
  ],
  "answer": 0,
  "expAr": "عشان نمنع الـ Wraparound error لازم $P \\ge 2M-1$ و$Q \\ge 2N-1$، والمعتاد نختار أبعاد زوجية $P = 2M$ و$Q = 2N$.",
  "expEn": "To prevent wraparound error, P ≥ 2M − 1 and Q ≥ 2N − 1; standard practice picks P = 2M and Q = 2N."
 },
 {
  "id": "real_q1_08",
  "chapter": 4,
  "section": "4.8",
  "page": 117,
  "category": "math",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q8 (Dec 2, 2026)",
  "topic": "GLPF value at D0",
  "qEn": "When $D(u,v) = D_0$, to what fraction of its maximum value of 1.0 does the Gaussian Lowpass Filter (GLPF) transfer function drop?",
  "qAr": "لما $D(u,v) = D_0$، دالة التحويل بتاعة الـ GLPF بتنزل لكام من قيمتها العظمى 1.0؟",
  "optionsEn": [
   "0.607",
   "0.500",
   "0.707",
   "0.368"
  ],
  "optionsAr": [
   "0.607",
   "0.500",
   "0.707",
   "0.368"
  ],
  "answer": 0,
  "expAr": "$H(u,v) = e^{-D^2(u,v)/2D_0^2}$، وبالتعويض بـ $D = D_0$ يبقى $H = e^{-1/2} \\approx 0.607$. (0.5 دي قيمة الـ Butterworth عند $D_0$.)",
  "expEn": "H = exp(−D²/2D0²); at D = D0, H = e^(−1/2) ≈ 0.607."
 },
 {
  "id": "real_q1_09",
  "chapter": 4,
  "section": "4.7",
  "page": 112,
  "category": "theory",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q9 (Dec 2, 2026)",
  "topic": "Centering with (−1)^(x+y)",
  "qEn": "During the pre-processing and post-processing stages of centered frequency-domain filtering, how is centering handled before the forward DFT and after the inverse DFT?",
  "qAr": "في مرحلتي ما قبل وما بعد المعالجة في الفلترة الترددية المتمركزة، بيتعمل الـ Centering إزاي قبل الـ DFT وبعد الـ IDFT؟",
  "optionsEn": [
   "Add 128 before forward DFT and subtract 128 after inverse DFT",
   "Multiply $f(x,y)$ by $(-1)^{x+y}$ during pre-processing to center the spectrum, and multiply the real part of the IDFT output by $(-1)^{x+y}$ during post-processing to restore normal orientation",
   "Divide by $MN$ during pre-processing and multiply by $MN$ during post-processing",
   "Rotate the image by 90 degrees during pre-processing and by −90 degrees during post-processing"
  ],
  "optionsAr": [
   "نضيف 128 قبل الـ DFT ونطرح 128 بعد الـ IDFT",
   "نضرب $f(x,y)$ في $(-1)^{x+y}$ قبل الـ DFT عشان نمركز الطيف، ونضرب الجزء الحقيقي من ناتج الـ IDFT في $(-1)^{x+y}$ بعدها عشان نرجع الاتجاه الطبيعي",
   "نقسم على $MN$ قبل ونضرب في $MN$ بعد",
   "ندوّر الصورة 90 درجة قبل و−90 بعد"
  ],
  "answer": 1,
  "expAr": "بخاصية الإزاحة في الـ DFT، ضرب الصورة في $(-1)^{x+y}$ بينقل مركّبة التردد الصفري للمركز $(P/2, Q/2)$. وبعد الـ IDFT بنضرب الجزء الحقيقي في $(-1)^{x+y}$ تاني عشان نلغي تبادل الإشارات.",
  "expEn": "Multiplying by (−1)^(x+y) shifts F(0,0) to the center; after the IDFT, multiplying the real part by (−1)^(x+y) again cancels the sign alternation."
 },
 {
  "id": "real_q1_10",
  "chapter": 3,
  "section": "3.6",
  "page": 85,
  "category": "theory",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q10 (Dec 2, 2026)",
  "topic": "First-order derivatives = gradient magnitude",
  "qEn": "How are first-order derivatives implemented for 2-D image sharpening?",
  "qAr": "المشتقات الأولى بتتنفذ إزاي في تحديد الصور 2-D؟",
  "optionsEn": [
   "Using the trace of the Hessian matrix",
   "Using the magnitude (vector norm) of the image gradient",
   "Using the cumulative sum of the histogram",
   "Using the arithmetic mean of a $5 \\times 5$ box filter"
  ],
  "optionsAr": [
   "باستخدام أثر مصفوفة Hessian",
   "باستخدام مقدار (norm) متجه الـ Gradient",
   "باستخدام المجموع التراكمي للهيستوجرام",
   "باستخدام متوسط Box filter بحجم $5 \\times 5$"
  ],
  "answer": 1,
  "expAr": "المشتقات الأولى في الصور بتتنفذ بمقدار متجه الـ Gradient: $M(x,y)=\\sqrt{g_x^2+g_y^2}$ أو التقريب $|g_x|+|g_y|$، زي Sobel وRoberts.",
  "expEn": "First-order derivatives use the gradient magnitude M(x,y) = √(gx² + gy²) or |gx| + |gy| (Sobel, Roberts)."
 },
 {
  "id": "real_q1_11",
  "chapter": 4,
  "section": "4.8",
  "page": 115,
  "category": "theory",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q11 (Dec 2, 2026)",
  "topic": "Mirror vs zero padding",
  "qEn": "Why is mirror padding sometimes preferred over zero padding when demonstrating frequency-domain smoothing examples on test patterns?",
  "qAr": "ليه الـ Mirror padding أحياناً بيتفضل على الـ Zero padding في أمثلة التنعيم الترددي على صور الاختبار؟",
  "optionsEn": [
   "Because mirror padding reduces the image size by half",
   "To avoid the dark black border artifacts characteristic of zero padding",
   "Because mirror padding eliminates the need to compute the DFT",
   "Because zero padding cannot be used with Gaussian filters"
  ],
  "optionsAr": [
   "لأنه بيقلل حجم الصورة للنص",
   "عشان نتجنب الحواف السودا الغامقة اللي بتميز الـ Zero padding",
   "لأنه بيلغي الحاجة لحساب الـ DFT",
   "لأن الـ Zero padding مينفعش مع فلاتر Gaussian"
  ],
  "answer": 1,
  "expAr": "الـ Zero padding بيضيف إطار أسود حوالين الصورة، والتنعيم بيسيّح الحد الأسود ده جوه أطراف الصورة فتظهر حواف غامقة. الـ Mirror padding بيعكس بكسلات الحافة فمفيش الحواف دي.",
  "expEn": "Zero padding adds a black border that smoothing blurs into the image edges; mirror padding reflects border pixels and avoids the dark artifacts."
 },
 {
  "id": "real_q1_12",
  "chapter": 3,
  "section": "3.6",
  "page": 79,
  "category": "math",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q12 (Dec 2, 2026)",
  "topic": "Laplacian coefficients sum to zero",
  "qEn": "What is the sum of all coefficients in every standard $3 \\times 3$ Laplacian filter kernel?",
  "qAr": "مجموع كل المعاملات في أي Laplacian kernel قياسي $3 \\times 3$ بيساوي كام؟",
  "optionsEn": [
   "1",
   "−1",
   "8",
   "0"
  ],
  "optionsAr": [
   "1",
   "−1",
   "8",
   "0"
  ],
  "answer": 3,
  "expAr": "الـ Laplacian مشتقة تانية، فاستجابته في أي منطقة شدتها ثابتة لازم تبقى صفر، وبالتالي مجموع المعاملات دايماً 0 (مثلاً $4(1)+(-4)=0$ أو $8(1)+(-8)=0$).",
  "expEn": "As a second-derivative operator its response in constant areas must be zero, so the coefficients always sum to 0."
 },
 {
  "id": "real_q1_13",
  "chapter": 4,
  "section": "Preliminary concepts",
  "page": 96,
  "category": "math",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q13 (Dec 2, 2026)",
  "topic": "Polar form of a complex number",
  "qEn": "How is a complex number $C = R + jI$ represented in polar coordinates?",
  "qAr": "العدد المركب $C = R + jI$ بيتمثل إزاي في الإحداثيات القطبية؟",
  "optionsEn": [
   "$C = (R + I)(\\sin\\theta + j\\cos\\theta)$",
   "$C = |C|(\\cos\\theta - j\\sin\\theta)$ where $|C| = R + I$",
   "$C = |C|(\\cos\\theta + j\\sin\\theta)$ where $|C| = \\sqrt{R^2 + I^2}$ is the vector length and $\\theta$ is the angle with the real axis",
   "$C = |C|^2 \\tan\\theta$ where $\\theta = R/I$"
  ],
  "optionsAr": [
   "$C = (R + I)(\\sin\\theta + j\\cos\\theta)$",
   "$C = |C|(\\cos\\theta - j\\sin\\theta)$ حيث $|C| = R + I$",
   "$C = |C|(\\cos\\theta + j\\sin\\theta)$ حيث $|C| = \\sqrt{R^2 + I^2}$ طول المتجه و$\\theta$ الزاوية مع المحور الحقيقي",
   "$C = |C|^2 \\tan\\theta$ حيث $\\theta = R/I$"
  ],
  "answer": 2,
  "expAr": "بمعادلة Euler: $C = |C|e^{j\\theta} = |C|(\\cos\\theta + j\\sin\\theta)$، حيث $|C| = \\sqrt{R^2+I^2}$ و$\\theta = \\arctan(I/R)$.",
  "expEn": "By Euler's formula, C = |C|e^{jθ} = |C|(cos θ + j sin θ), with |C| = √(R² + I²) and θ = arctan(I/R)."
 },
 {
  "id": "real_q1_14",
  "chapter": 3,
  "section": "3.6",
  "page": 76,
  "category": "theory",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q14 (Dec 2, 2026)",
  "topic": "Derivatives as finite differences",
  "qEn": "How are derivatives of a digital image function defined?",
  "qAr": "المشتقات لدالة صورة رقمية بتتعرف إزاي؟",
  "optionsEn": [
   "In terms of finite differences between neighboring pixels",
   "In terms of continuous analytical integrals",
   "In terms of color palette lookup indices",
   "In terms of cumulative probability histograms"
  ],
  "optionsAr": [
   "بفروق محدودة (finite differences) بين البكسلات المتجاورة",
   "بتكاملات تحليلية متصلة",
   "بمؤشرات جدول الألوان",
   "بهيستوجرامات احتمالية تراكمية"
  ],
  "answer": 0,
  "expAr": "الصورة الرقمية دالة متقطعة على شبكة بكسلات، فالمشتقات بتتعرف بالفروق بين الجيران، مثلاً $\\partial f/\\partial x = f(x+1) - f(x)$.",
  "expEn": "Digital images are discrete, so derivatives are defined by finite differences between neighbors, e.g. ∂f/∂x = f(x+1) − f(x)."
 },
 {
  "id": "real_q1_15",
  "chapter": 4,
  "section": "4.5",
  "page": 102,
  "category": "math",
  "source": "real_quiz",
  "examRef": "Quiz 1 — Model 1, Q15 (Dec 2, 2026)",
  "topic": "Forward 2-D DFT",
  "qEn": "What is the forward 2-D Discrete Fourier Transform (DFT) equation $F(u,v)$ for a discrete image $f(x,y)$ of size $M \\times N$?",
  "qAr": "إيه معادلة الـ 2-D DFT الأمامية $F(u,v)$ لصورة $f(x,y)$ حجمها $M \\times N$؟",
  "optionsEn": [
   "$F(u,v) = \\frac{1}{MN}\\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1} f(x,y)\\,e^{-j2\\pi(ux/M + vy/N)}$",
   "$F(u,v) = \\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1} f(x,y)\\,e^{-j2\\pi(ux/M + vy/N)}$",
   "$F(u,v) = \\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1} f(x,y)\\,e^{j2\\pi(ux/M + vy/N)}$",
   "$F(u,v) = \\sum_{x=0}^{M}\\sum_{y=0}^{N} f(x,y)\\,e^{-j2\\pi(ux + vy)}$"
  ],
  "optionsAr": [
   "$F(u,v) = \\frac{1}{MN}\\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1} f(x,y)\\,e^{-j2\\pi(ux/M + vy/N)}$",
   "$F(u,v) = \\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1} f(x,y)\\,e^{-j2\\pi(ux/M + vy/N)}$",
   "$F(u,v) = \\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1} f(x,y)\\,e^{j2\\pi(ux/M + vy/N)}$",
   "$F(u,v) = \\sum_{x=0}^{M}\\sum_{y=0}^{N} f(x,y)\\,e^{-j2\\pi(ux + vy)}$"
  ],
  "answer": 1,
  "expAr": "الـ DFT الأمامي بيجمع من $x=0$ لـ $M-1$ ومن $y=0$ لـ $N-1$ بأُس سالب ومن غير $1/MN$. معامل $1/MN$ مكانه في الـ Inverse DFT.",
  "expEn": "The forward DFT sums x = 0…M−1, y = 0…N−1 with a negative exponent and no 1/MN; the 1/MN factor belongs to the inverse DFT."
 }
];
// Add them to the shared question bank so filters, mistakes and bookmarks work as usual
window.DIP_QUESTIONS = (window.DIP_QUESTIONS || []).concat(window.DIP_REAL_QUIZ1);
