// Prof. Dr. Mohammed Elmogy — MIDTERM EXAM, Model 1 (Nov 19, 2026, 30 min, 20 MCQ x 0.5 = 10 marks), solved.
// Source: photos of the real paper (2 pages) sent by the site owner on Dec 18, 2026. Real questions, like Quiz 1.
// Chapters: Ch1 = 5, Ch2 = 5, Ch3 = 10. Three questions (Q2, Q4, Q14) come from the lecture SLIDES, not the notes.
window.DIP_REAL_MIDTERM = [
 {
  "id": "real_mid_01",
  "chapter": 3,
  "section": "3.3",
  "page": 49,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q1 (Nov 19, 2026)",
  "sourceRef": "Notes p.49 + Lecture 4 (DIP_L03) slide 26",
  "topic": "Power-law (gamma < 1)",
  "qEn": "How do power-law curves with fractional values of gamma ($\\gamma < 1$) transform image intensities?",
  "qAr": "منحنيات الـ Power-law اللي فيها $\\gamma$ كسر ($\\gamma < 1$) بتعمل إيه في شدّات الصورة؟",
  "optionsEn": [
   "They map a narrow range of dark input values into a wider range of output values, similar to a log transformation",
   "They compress dark input values and expand bright input values, similar to an inverse-log transformation",
   "They produce an exact negative of the input image",
   "They produce a binary two-level thresholded image"
  ],
  "optionsAr": [
   "بتاخد مدى ضيق من القيم الغامقة وتفرده على مدى أوسع في الخرج، زي الـ log transformation",
   "بتضغط القيم الغامقة وتفرد الفاتحة، زي الـ inverse-log",
   "بتطلع الـ negative بالظبط للصورة",
   "بتطلع صورة binary بمستويين (thresholding)"
  ],
  "answer": 0,
  "expAr": "جملة المذكرة حرفياً (صـ 49): \"As with log transformations, power-law curves with fractional values of γ map a narrow range of dark input values into a wider range of output values\". الاختيار B هو عكسها (سلوك $\\gamma > 1$)، و C و D هما دالتين تانيين في نفس الشابتر (Negative و Thresholding).",
  "expEn": "Notes p.49 verbatim: like log transformations, fractional-γ power-law curves map a narrow range of dark inputs into a wider output range. (B) is the γ > 1 behaviour; (C)/(D) are other functions from the same section."
 },
 {
  "id": "real_mid_02",
  "chapter": 3,
  "section": "3.2",
  "page": 47,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q2 (Nov 19, 2026)",
  "sourceRef": "Lecture 4 (DIP_L03) slide 7 + Notes p.47",
  "topic": "Point processing",
  "qEn": "How does 'Point Processing' modify the gray value of a pixel?",
  "qAr": "الـ Point Processing بيغيّر الـ gray value بتاع البكسل إزاي؟",
  "optionsEn": [
   "By averaging all pixels inside a 3 x 3 surrounding window",
   "By computing the 2D Discrete Fourier Transform of the image",
   "Without any knowledge of its surroundings (depending only on the pixel itself)",
   "By comparing the pixel against a reference mask image"
  ],
  "optionsAr": [
   "بمتوسط كل البكسلات في شباك 3×3 حواليه",
   "بحساب الـ 2D DFT للصورة",
   "من غير أي معرفة باللي حواليه (بيعتمد على البكسل نفسه بس)",
   "بمقارنة البكسل بصورة mask مرجعية"
  ],
  "answer": 2,
  "expAr": "الجملة دي حرفياً من السلايدز (محاضرة 4، سلايد 7): \"Point Processing: Gray values change without any knowledge of its surroundings\". وفي المذكرة صـ 47: \"Approaches whose results depend only on the intensity at a point … are called point processing\". الاختيار A هو تعريف الـ Neighborhood processing، و B هو الـ Transform — يعني الـ distractors هما التقسيمتين التانيتين في نفس السلايد.",
  "expEn": "Slides L03 s7 verbatim ('without any knowledge of its surroundings'); notes p.47. Distractors (A) neighborhood and (B) transform are the other two classes on the same slide."
 },
 {
  "id": "real_mid_03",
  "chapter": 1,
  "section": "1.5",
  "page": 15,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q3 (Nov 19, 2026)",
  "sourceRef": "Notes p.15 + Lecture 2 (DIP_L01) slide 14",
  "topic": "Image acquisition stage",
  "qEn": "Which preprocessing operation is typically involved during the image acquisition stage?",
  "qAr": "أنهي عملية preprocessing بتحصل عادةً في مرحلة الـ Image acquisition؟",
  "optionsEn": [
   "Chain-code boundary description",
   "Scaling",
   "Bayes pattern classification",
   "Morphological closing"
  ],
  "optionsAr": [
   "وصف الحدود بالـ Chain code",
   "Scaling",
   "تصنيف Bayes",
   "Morphological closing"
  ],
  "answer": 1,
  "expAr": "المذكرة صـ 15 حرفياً: \"Generally, the image acquisition stage involves preprocessing, such as scaling.\" باقي الاختيارات مراحل تانية من نفس شكل الـ Fundamental steps (Fig. 1.7): وصف، تصنيف، Morphology.",
  "expEn": "Notes p.15: 'the image acquisition stage involves preprocessing, such as scaling.' Other options are later stages of Fig. 1.7."
 },
 {
  "id": "real_mid_04",
  "chapter": 3,
  "section": "3.4",
  "page": 71,
  "category": "math",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q4 (Nov 19, 2026)",
  "sourceRef": "Lecture 4 cont. (DIP_L04) slide 31 — exact example; Notes p.71 (box kernel)",
  "topic": "3×3 averaging (box) filter — numeric",
  "qEn": "In the step-by-step numerical linear filtering example using a $3 \\times 3$ averaging mask (all weights $= 1/9$) over the top-left $3 \\times 3$ neighborhood [[2, 4, 1], [9, 2, 3], [7, 2, 9]], what is the resulting output pixel value?",
  "qAr": "في مثال الفلترة الخطية خطوة بخطوة بماسك متوسط $3 \\times 3$ (كل الأوزان $= 1/9$) على الجيرة اللي فوق شمال [[2, 4, 1], [9, 2, 3], [7, 2, 9]]، قيمة البكسل الناتج كام؟",
  "optionsEn": [
   "2.0",
   "4.3",
   "9.0",
   "3.9"
  ],
  "optionsAr": [
   "2.0",
   "4.3",
   "9.0",
   "3.9"
  ],
  "answer": 1,
  "expAr": "اجمع التسع قيم: $2+4+1+9+2+3+7+2+9 = 39$، واقسم على 9: $39/9 = 4.33 \\approx 4.3$. ده نفس المثال المرسوم في السلايدز (محاضرة 4 تكملة، سلايد 31 — Box Filter Kernel، Step 1→4) بنفس الأرقام ونفس الناتج 4.3. الـ 9.0 هي أكبر قيمة (فخ الـ max)، و 2.0 هي قيمة البكسل اللي في النص بس (فخ إنك تاخد المركز من غير ما تعمل average). ولو رتبت القيم، الـ median هيبقى 3 مش 2.",
  "expEn": "Sum = 39, 39/9 = 4.33 ≈ 4.3. Same numbers as the worked example on slide L04 s31. 9.0 = max, 2.0 = centre pixel."
 },
 {
  "id": "real_mid_05",
  "chapter": 2,
  "section": "2.2",
  "page": 22,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q5 (Nov 19, 2026)",
  "sourceRef": "Notes p.22 + Lecture 3 (DIP_L02) slide 5",
  "topic": "Reflected vs transmitted illumination",
  "qEn": "Which of the following is an example of image generation where illumination energy is transmitted through an object rather than reflected?",
  "qAr": "أنهي مثال لتكوين صورة الطاقة فيه بتعدّي خلال الجسم (transmitted) مش بتنعكس؟",
  "optionsEn": [
   "Visible light reflecting off a planar surface",
   "X-rays passing through a patient's body for a diagnostic X-ray image",
   "Laser scanning of a painted wall",
   "Flash photography of a printed book"
  ],
  "optionsAr": [
   "ضوء مرئي بينعكس من سطح مستوي",
   "أشعة X بتعدي جوه جسم المريض لعمل صورة أشعة تشخيصية",
   "مسح ليزر لحيطة متدهنة",
   "تصوير فلاش لكتاب مطبوع"
  ],
  "answer": 1,
  "expAr": "المذكرة صـ 22 حرفياً: \"illumination energy is reflected from, or transmitted through, objects. An example in the first category is light reflected from a planar surface. An example in the second category is when X-rays pass through a patient's body\". لاحظ إن الاختيار A هو مثال الـ reflected من نفس الجملة.",
  "expEn": "Notes p.22 verbatim; (A) is the 'reflected' example from the same sentence."
 },
 {
  "id": "real_mid_06",
  "chapter": 1,
  "section": "1.3",
  "page": 10,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q6 (Nov 19, 2026)",
  "sourceRef": "Notes p.10 (Fig. 1.3) + Lecture 2 (DIP_L01)",
  "topic": "X-ray imaging examples (Fig. 1.3)",
  "qEn": "Which of the following sets of applications all utilize X-ray imaging?",
  "qAr": "أنهي مجموعة تطبيقات كلها بتستخدم X-ray imaging؟",
  "optionsEn": [
   "PET scans, bone scans, and reactor valve inspection",
   "Taxol microscopy, cholesterol crystals, and audio CD surfaces",
   "Normal vs. smut-infected corn fluorescence imaging",
   "Chest X-rays, aortic angiograms, head CT, and circuit board inspection"
  ],
  "optionsAr": [
   "PET و Bone scan وفحص صمام المفاعل",
   "ميكروسكوب Taxol وبلورات الكوليسترول وسطح الـ CD",
   "تصوير fluorescence للذرة السليمة والمصابة",
   "Chest X-ray و Aortic angiogram و Head CT وفحص الـ circuit boards"
  ],
  "answer": 3,
  "expAr": "ده الـ Caption بتاع Fig. 1.3 في المذكرة صـ 10 بالحرف: (a) Chest X-ray (b) Aortic angiogram (c) Head CT (d) Circuit boards. والذكي إن كل اختيار غلط هو Caption لشكل تاني: A = Gamma-ray (Fig. 1.2)، C = Ultraviolet/fluorescence، B = Visible-band microscopy (صـ 12).",
  "expEn": "Fig. 1.3 caption (notes p.10). Each wrong option is another figure's caption: (A) gamma-ray Fig 1.2, (C) UV fluorescence, (B) visible-band microscopy p.12."
 },
 {
  "id": "real_mid_07",
  "chapter": 1,
  "section": "1.5",
  "page": 16,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q7 (Nov 19, 2026)",
  "sourceRef": "Notes p.16 (Fig. 1.7) + Lecture 2 (DIP_L01) slide 12",
  "topic": "Fundamental steps — outputs are images",
  "qEn": "In the block diagram of key stages of digital image processing, which stages generally produce images as outputs rather than image attributes?",
  "qAr": "في البلوك دياجرام بتاع المراحل الأساسية، أنهي مراحل خرجها عادةً صور مش attributes؟",
  "optionsEn": [
   "Feature extraction and image pattern classification",
   "Segmentation and pattern classification only",
   "Image enhancement, image restoration, and color image processing",
   "Feature detection and feature description"
  ],
  "optionsAr": [
   "Feature extraction و Pattern classification",
   "Segmentation و Classification بس",
   "Image enhancement و Restoration و Color image processing",
   "Feature detection و Feature description"
  ],
  "answer": 2,
  "expAr": "Fig. 1.7 (صـ 16) مقسومة لنصين: \"Outputs of these processes generally are images\" (Acquisition, Filtering & enhancement, Restoration, Color, Wavelets, Compression, Morphological) و \"Outputs … generally are image attributes\" (Segmentation, Feature extraction, Classification). الاختيار C هو الوحيد اللي كله من النص الأول.",
  "expEn": "Fig. 1.7 (notes p.16) splits stages into 'outputs are images' vs 'outputs are image attributes'; only (C) is fully in the first group."
 },
 {
  "id": "real_mid_08",
  "chapter": 2,
  "section": "2.4",
  "page": 42,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q8 (Nov 19, 2026)",
  "sourceRef": "Notes p.42 + Lecture 3 (DIP_L02) slide 46",
  "topic": "Why m-adjacency",
  "qEn": "Why is m-adjacency (mixed adjacency) introduced in digital image processing?",
  "qAr": "ليه اتعمل الـ m-adjacency (mixed adjacency)؟",
  "optionsEn": [
   "To increase the storage size of binary images",
   "To eliminate ambiguities that often arise when 8-adjacency is used",
   "To convert grayscale images into 24-bit RGB images",
   "To speed up nearest neighbor interpolation"
  ],
  "optionsAr": [
   "لزيادة حجم تخزين الصور الـ binary",
   "لإزالة الـ ambiguities اللي بتطلع لما نستخدم 8-adjacency",
   "لتحويل الـ grayscale لـ RGB 24-bit",
   "لتسريع الـ nearest neighbor interpolation"
  ],
  "answer": 1,
  "expAr": "المذكرة صـ 42 حرفياً: \"Mixed adjacency is a modification of 8-adjacency, and is introduced to eliminate the ambiguities that may result from using 8-adjacency\" (Fig. 2.16).",
  "expEn": "Notes p.42 verbatim: m-adjacency modifies 8-adjacency to eliminate its ambiguities."
 },
 {
  "id": "real_mid_09",
  "chapter": 3,
  "section": "3.3",
  "page": 53,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q9 (Nov 19, 2026)",
  "sourceRef": "Notes p.53 + Lecture 4 (DIP_L03) slide 34",
  "topic": "Piecewise linear — advantage/disadvantage",
  "qEn": "What is the main advantage and main disadvantage of piecewise linear transformation functions?",
  "qAr": "إيه أهم ميزة وأهم عيب للـ Piecewise linear transformation functions؟",
  "optionsEn": [
   "Advantage: their form can be arbitrarily complex; Disadvantage: their specification requires considerable user input",
   "Advantage: they require zero user parameters; Disadvantage: they only work on binary images",
   "Advantage: they always produce a uniform histogram; Disadvantage: they invert image colors",
   "Advantage: they operate in the frequency domain; Disadvantage: they require 16-neighbor interpolation"
  ],
  "optionsAr": [
   "الميزة: شكلها ممكن يبقى معقد زي ما إنت عايز؛ العيب: تحديدها محتاج input كتير من المستخدم",
   "الميزة: مش محتاجة أي باراميتر؛ العيب: بتشتغل على binary بس",
   "الميزة: بتطلع histogram منتظم دايماً؛ العيب: بتعكس الألوان",
   "الميزة: بتشتغل في الـ frequency domain؛ العيب: محتاجة 16-neighbor interpolation"
  ],
  "answer": 0,
  "expAr": "المذكرة صـ 53: \"The advantage of these functions … is that the form of piecewise functions can be arbitrarily complex … The main disadvantage … is that their specification requires considerable user input.\" وفي السلايدز (محاضرة 4 سلايد 34) مكتوبة كنقطتين مترقمين — نفس نمط \"الميزة والعيب\".",
  "expEn": "Notes p.53 / slide L03 s34: form can be arbitrarily complex; specification requires considerable user input."
 },
 {
  "id": "real_mid_10",
  "chapter": 2,
  "section": "2.4",
  "page": 41,
  "category": "math",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q10 (Nov 19, 2026)",
  "sourceRef": "Notes p.41 + Lecture 3 (DIP_L02) slide 45",
  "topic": "4-neighbors N4(p)",
  "qEn": "Which set of coordinates defines the 4-neighbors $N_4(p)$ of a pixel $p$ at $(x, y)$?",
  "qAr": "أنهي مجموعة إحداثيات هي الـ 4-neighbors $N_4(p)$ للبكسل $p$ عند $(x, y)$؟",
  "optionsEn": [
   "$(x+1, y), (x-1, y), (x, y+1), (x, y-1)$",
   "$(x+1, y+1), (x+1, y-1), (x-1, y+1), (x-1, y-1)$",
   "$(x+2, y), (x-2, y), (x, y+2), (x, y-2)$",
   "All 8 surrounding pixels plus pixel $p$ itself"
  ],
  "optionsAr": [
   "$(x+1, y), (x-1, y), (x, y+1), (x, y-1)$",
   "$(x+1, y+1), (x+1, y-1), (x-1, y+1), (x-1, y-1)$",
   "$(x+2, y), (x-2, y), (x, y+2), (x, y-2)$",
   "الـ 8 بكسلات اللي حواليه + البكسل نفسه"
  ],
  "answer": 0,
  "expAr": "صـ 41: الـ 4-neighbors هما الأفقي والرأسي: $(x+1,y),(x-1,y),(x,y+1),(x,y-1)$. الفخ: B هي $N_D(p)$ (القُطريين)، و D قريبة من $N_8(p)$ بس زايد عليها p نفسه.",
  "expEn": "Notes p.41: N4 = horizontal + vertical neighbours. (B) is N_D(p); (D) is N8 plus p itself."
 },
 {
  "id": "real_mid_11",
  "chapter": 2,
  "section": "2.3",
  "page": 31,
  "category": "math",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q11 (Nov 19, 2026)",
  "sourceRef": "Notes p.31 + Lecture 3 (DIP_L02) slide 20",
  "topic": "Number of intensity levels L",
  "qEn": "How is the number of discrete intensity levels $L$ typically related to the number of bits $k$ per pixel?",
  "qAr": "عدد مستويات الشدة $L$ بيرتبط بعدد البتات $k$ لكل بكسل إزاي؟",
  "optionsEn": [
   "$L = 2 \\cdot k$",
   "$L = 2^k$",
   "$L = k^2$",
   "$L = \\log_2(k)$"
  ],
  "optionsAr": [
   "$L = 2 \\cdot k$",
   "$L = 2^k$",
   "$L = k^2$",
   "$L = \\log_2(k)$"
  ],
  "answer": 1,
  "expAr": "صـ 31: \"the number of intensity levels, L, being an integer power of two; that is $L = 2^k$\". الـ Distractors كلها نفس الحرفين بعلاقة غلط (ضرب، تربيع، لوج) — نفس فخ المعادلات القريبة اللي في Quiz 1.",
  "expEn": "Notes p.31: L = 2^k. Distractors use the same symbols with a wrong relation."
 },
 {
  "id": "real_mid_12",
  "chapter": 1,
  "section": "1.2",
  "page": 7,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q12 (Nov 19, 2026)",
  "sourceRef": "Notes p.7 + Lecture 2 (DIP_L01) slide 28",
  "topic": "Image segmentation — definition",
  "qEn": "What is the primary function of image segmentation?",
  "qAr": "إيه الوظيفة الأساسية للـ Image segmentation؟",
  "optionsEn": [
   "Compressing image data for cloud storage",
   "Partitioning an image into its constituent parts or objects",
   "Correcting optical lens distortion using probabilistic models",
   "Displaying images on flat-screen color monitors"
  ],
  "optionsAr": [
   "ضغط بيانات الصورة للتخزين السحابي",
   "تقسيم الصورة لأجزائها أو الأجسام اللي فيها",
   "تصحيح تشوه العدسة بنماذج احتمالية",
   "عرض الصور على شاشات ملونة"
  ],
  "answer": 1,
  "expAr": "صـ 7: \"segmentation (partitioning an image into regions or objects)\" وفي Fig. 1.7 / السلايدز: \"Segmentation partitions an image into its constituent parts or objects\".",
  "expEn": "Notes p.7 / fundamental steps: segmentation partitions an image into its constituent parts or objects."
 },
 {
  "id": "real_mid_13",
  "chapter": 3,
  "section": "3.3 (Spatial filtering)",
  "page": 64,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q13 (Nov 19, 2026)",
  "sourceRef": "Notes p.64 + Lecture 4 cont. (DIP_L04) slide 11",
  "topic": "Linear spatial filter = sum of products",
  "qEn": "Which operation does a linear spatial filter perform between an image $f$ and a filter kernel $w$?",
  "qAr": "الـ Linear spatial filter بيعمل أنهي عملية بين الصورة $f$ والـ kernel $w$؟",
  "optionsEn": [
   "A median-sorting operation",
   "A morphological erosion operation",
   "A bitwise XOR operation",
   "A sum-of-products operation"
  ],
  "optionsAr": [
   "عملية ترتيب واختيار الـ median",
   "عملية erosion (morphology)",
   "عملية XOR على البتات",
   "عملية sum-of-products"
  ],
  "answer": 3,
  "expAr": "المذكرة صـ 64 حرفياً (أول جملة في The Mechanics of Linear Spatial Filtering): \"A linear spatial filter performs a sum-of-products operation between an image f and a filter kernel, w.\" الـ median هو nonlinear (order-statistic) — ده الفخ.",
  "expEn": "Notes p.64 verbatim: sum-of-products between f and w. Median is nonlinear."
 },
 {
  "id": "real_mid_14",
  "chapter": 3,
  "section": "Arithmetic operations (slides)",
  "page": "Slides",
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q14 (Nov 19, 2026)",
  "sourceRef": "Lecture 4 (DIP_L03) slide 64 — NOT in the notes",
  "topic": "Image subtraction",
  "qEn": "What is the primary routine application of image subtraction $d(x, y) = f(x, y) - g(x, y)$ between two images?",
  "qAr": "إيه الاستخدام الروتيني الأساسي للطرح بين صورتين $d(x, y) = f(x, y) - g(x, y)$؟",
  "optionsEn": [
   "Compressing image storage size by 50%",
   "Converting an indexed image into an RGB image",
   "Performing bilinear spatial interpolation",
   "Enhancing differences between two images"
  ],
  "optionsAr": [
   "تقليل حجم التخزين 50%",
   "تحويل صورة indexed لـ RGB",
   "عمل bilinear interpolation",
   "إبراز الاختلافات بين صورتين"
  ],
  "answer": 3,
  "expAr": "الجملة دي من السلايدز بس (محاضرة 4، سلايد 64 — Comparing images using subtraction): \"Image subtraction is used routinely for enhancing differences between images.\" ⚠️ الجزء ده (Arithmetic operations) مش موجود في مذكرة د. الموجي — يعني الدكتور بيسأل من السلايدز كمان. الـ 50% في A جاية من bit-plane صـ 58 (فخ رقم من مكان تاني).",
  "expEn": "Slides only (L03 s64): subtraction is used routinely for enhancing differences between images. Not in the notes — the professor also examines slide-only content."
 },
 {
  "id": "real_mid_15",
  "chapter": 3,
  "section": "3.3 (Spatial filtering)",
  "page": 65,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q15 (Nov 19, 2026)",
  "sourceRef": "Notes p.65 (Fig. 3.28 caption) + Lecture 4 cont. (DIP_L04) slide 13",
  "topic": "Image origin vs kernel origin",
  "qEn": "When applying a $3 \\times 3$ spatial filter kernel to an image $f$, where is the origin of the image located compared to the origin of the kernel?",
  "qAr": "لما بنطبق kernel $3 \\times 3$ على صورة $f$، الـ origin بتاع الصورة فين مقارنة بالـ origin بتاع الـ kernel؟",
  "optionsEn": [
   "Both origins are located at the top-left corner",
   "Both origins are located at the exact center",
   "The image origin is at the center, while the kernel origin is at the bottom-right",
   "The image origin is at the top-left corner, while the kernel origin is at its center"
  ],
  "optionsAr": [
   "الاتنين فوق شمال",
   "الاتنين في النص بالظبط",
   "الصورة في النص والـ kernel تحت يمين",
   "الصورة فوق شمال والـ kernel في نصه"
  ],
  "answer": 3,
  "expAr": "Caption بتاع Fig. 3.28 في المذكرة صـ 65 حرفياً: \"Note that the origin of the image is at the top left, but the origin of the kernel is at its center. Placing the origin at the center of spatially symmetric kernels simplifies writing expressions for linear filtering.\" — سؤال كامل من Caption تاني زي Quiz 1.",
  "expEn": "Fig. 3.28 caption (notes p.65): image origin top-left, kernel origin at its centre."
 },
 {
  "id": "real_mid_16",
  "chapter": 2,
  "section": "2.3",
  "page": 26,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q16 (Nov 19, 2026)",
  "sourceRef": "Notes p.26 + Lecture 3 (DIP_L02) slides 9–14",
  "topic": "Sampling and quantization",
  "qEn": "Converting a continuous image projected onto a sensor array into a discrete digital matrix requires performing which two operations?",
  "qAr": "تحويل الصورة المتصلة اللي واقعة على الـ sensor array لمصفوفة رقمية محتاج أنهي عمليتين؟",
  "optionsEn": [
   "Erosion and dilation",
   "Rotation and shrinking",
   "Indexing and thresholding",
   "Sampling and quantization"
  ],
  "optionsAr": [
   "Erosion و Dilation",
   "Rotation و Shrinking",
   "Indexing و Thresholding",
   "Sampling و Quantization"
  ],
  "answer": 3,
  "expAr": "صـ 26 (2.3 Image Sampling and Quantization): لتحويل الصورة المتصلة لرقمية لازم Sampling (رقمنة الإحداثيات) و Quantization (رقمنة الشدة).",
  "expEn": "Notes p.26: digitizing coordinates = sampling, digitizing amplitude = quantization."
 },
 {
  "id": "real_mid_17",
  "chapter": 3,
  "section": "3.4 (Smoothing)",
  "page": 71,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q17 (Nov 19, 2026)",
  "sourceRef": "Notes p.71 + Lecture 4 cont. (DIP_L04) slides 16, 30",
  "topic": "Box vs Gaussian kernels",
  "qEn": "Which property is shared by both the Box filter kernel and the 2-D Gaussian filter kernel?",
  "qAr": "أنهي خاصية مشتركة بين الـ Box kernel والـ 2-D Gaussian kernel؟",
  "optionsEn": [
   "Both are separable and spatially symmetric about their center",
   "Both have negative coefficients at their corners",
   "Both are nonlinear order-statistic filters",
   "Both amplify high-frequency image details"
  ],
  "optionsAr": [
   "الاتنين separable ومتماثلين حوالين المركز",
   "الاتنين عندهم معاملات سالبة في الأركان",
   "الاتنين nonlinear order-statistic",
   "الاتنين بيكبّروا التفاصيل عالية التردد"
  ],
  "answer": 0,
  "expAr": "صـ 71: \"lowpass filters based on box and Gaussian kernels, both of which are separable\" + الاتنين متماثلين حوالين المركز (صـ 65: spatially symmetric kernels). B صفة Laplacian/highpass، C صفة الـ median، D صفة الـ sharpening — يعني كل distractor صفة فلتر تاني من نفس الشابتر.",
  "expEn": "Notes p.71: box and Gaussian kernels are both separable (and symmetric). Distractors describe Laplacian, median and sharpening filters."
 },
 {
  "id": "real_mid_18",
  "chapter": 3,
  "section": "3.4",
  "page": 58,
  "category": "math",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q18 (Nov 19, 2026)",
  "sourceRef": "Notes p.58 + Lecture 4 (DIP_L03) slides 47–48",
  "topic": "Normalized histogram",
  "qEn": "How is the normalized histogram $p(r_k)$ defined for an image of size $M \\times N$, and what is the sum of $p(r_k)$ over all $k = 0, 1, \\dots, L-1$?",
  "qAr": "الـ normalized histogram $p(r_k)$ لصورة $M \\times N$ بيتعرّف إزاي، ومجموعه على كل $k = 0,1,\\dots,L-1$ بكام؟",
  "optionsEn": [
   "$p(r_k) = n_k \\cdot MN$; sum is $MN$",
   "$p(r_k) = n_k/(L-1)$; sum is $L-1$",
   "$p(r_k) = n_k/(MN)$; the sum of $p(r_k)$ for all $k$ is always 1",
   "$p(r_k) = (L-1) \\cdot n_k$; sum is 255"
  ],
  "optionsAr": [
   "$p(r_k) = n_k \\cdot MN$؛ المجموع $MN$",
   "$p(r_k) = n_k/(L-1)$؛ المجموع $L-1$",
   "$p(r_k) = n_k/(MN)$؛ ومجموعها لكل k دايماً = 1",
   "$p(r_k) = (L-1) \\cdot n_k$؛ المجموع 255"
  ],
  "answer": 2,
  "expAr": "صـ 58: $p(r_k) = \\frac{h(r_k)}{MN} = \\frac{n_k}{MN}$، وبما إنها احتمالات فمجموعها = 1. السؤال بيجمع معلومتين في سؤال واحد (التعريف + المجموع)، والـ distractors معادلات قريبة بنفس الرموز.",
  "expEn": "Notes p.58: p(r_k) = n_k/MN and the values sum to 1."
 },
 {
  "id": "real_mid_19",
  "chapter": 1,
  "section": "1.3",
  "page": 8,
  "category": "theory",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q19 (Nov 19, 2026)",
  "sourceRef": "Notes p.8 + Lecture 2 (DIP_L01) slide 6",
  "topic": "EM spectrum — highest energy",
  "qEn": "When spectral bands of the electromagnetic spectrum are ordered from highest energy per photon to lowest energy per photon, which band has the highest energy?",
  "qAr": "لو رتبنا نطاقات الطيف الكهرومغناطيسي من أعلى طاقة للفوتون لأقل طاقة، أنهي نطاق أعلى طاقة؟",
  "optionsEn": [
   "X-rays",
   "Gamma rays",
   "Ultraviolet rays",
   "Radio waves"
  ],
  "optionsAr": [
   "X-rays",
   "Gamma rays",
   "Ultraviolet",
   "Radio waves"
  ],
  "answer": 1,
  "expAr": "صـ 8 حرفياً: \"ranging from gamma rays (highest energy) at one end to radio waves (lowest energy) at the other\". الـ X-rays هي الفخ لأنها التانية مباشرة.",
  "expEn": "Notes p.8: gamma rays highest energy, radio waves lowest. X-rays is the adjacent-band trap."
 },
 {
  "id": "real_mid_20",
  "chapter": 3,
  "section": "3.3 (Spatial filtering)",
  "page": 67,
  "category": "math",
  "source": "real_midterm",
  "examRef": "Midterm — Model 1, Q20 (Nov 19, 2026)",
  "sourceRef": "Notes pp.65–68 + Lecture 4 cont. (DIP_L04) slide 18",
  "topic": "Kernel rotation for convolution",
  "qEn": "If a $3 \\times 3$ kernel has rows [1, 2, 3], [4, 5, 6], and [7, 8, 9], what is the rotated kernel used for spatial convolution?",
  "qAr": "لو kernel $3 \\times 3$ صفوفه [1, 2, 3] و [4, 5, 6] و [7, 8, 9]، إيه الـ kernel بعد اللفّ اللي بيتستخدم في الـ convolution؟",
  "optionsEn": [
   "Rows: [7, 8, 9], [4, 5, 6], [1, 2, 3]",
   "Rows: [3, 2, 1], [6, 5, 4], [9, 8, 7]",
   "Rows: [1, 4, 7], [2, 5, 8], [3, 6, 9]",
   "Rows: [9, 8, 7], [6, 5, 4], [3, 2, 1]"
  ],
  "optionsAr": [
   "الصفوف: [7, 8, 9], [4, 5, 6], [1, 2, 3]",
   "الصفوف: [3, 2, 1], [6, 5, 4], [9, 8, 7]",
   "الصفوف: [1, 4, 7], [2, 5, 8], [3, 6, 9]",
   "الصفوف: [9, 8, 7], [6, 5, 4], [3, 2, 1]"
  ],
  "answer": 3,
  "expAr": "الـ Convolution = Correlation بس بعد لفّ الـ kernel بـ 180° (صـ 65–68، سلايد 18). اللف 180° = قلب رأسي + قلب أفقي، فالـ 1 يروح مكان الـ 9. الـ Distractors كلها تحويلات ناقصة: A قلب رأسي بس، B قلب أفقي بس، C Transpose. (الصف التاني في الورقة باين كأنه [1, 5, 6] من التصوير، بس الاختيارات B و C بتأكد إنه [4, 5, 6].)",
  "expEn": "Convolution rotates the kernel by 180° (notes pp.65–68, slide L04 s18). (A) vertical flip only, (B) horizontal flip only, (C) transpose."
 }
];
// Add them to the shared question bank so filters, mistakes and bookmarks work as usual
window.DIP_QUESTIONS = (window.DIP_QUESTIONS || []).concat(window.DIP_REAL_MIDTERM);
