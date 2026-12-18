// Complete Detailed Bilingual Curriculum for Digital Image Processing (Chapters 1, 2, & 3)
// Based 100% on the student's textbook PDF (Pages 6 to 92)

window.DIP_CHAPTERS = [
  {
    id: 1,
    number: "Chapter 1",
    titleEn: "Introduction to Digital Image Processing",
    titleAr: "الفصل الأول: مقدمة في معالجة الصور الرقمية",
    pages: "Pages 6 – 21",
    pageRange: [6, 21],
    icon: "fa-eye",
    color: "#6366f1",
    badge: "أساسيات ومفاهيم نظرية هامة جداً في الميدتيرم",
    overviewAr: "يشرح هذا الفصل ماهية الصورة الرقمية كدالة رياضية ثنائية الأبعاد f(x,y)، والفرق بين معالجة الصور (Image Processing) وتحليل الصور (Image Analysis) والرؤية بالحاسوب (Computer Vision) من خلال الثلاث مستويات (Low, Mid, High-level)، بالإضافة إلى مصادر الطاقة والطيف الكهرومغناطيسي (Imaging Modalities)، مجالات التطبيق العملية، الخطوات الأساسية الـ 10 في معالجة الصور، والمكونات المادية والبرمجية لنظام معالجة الصور.",
    overviewEn: "This chapter defines the scope of Digital Image Processing (DIP), the mathematical representation of an image f(x,y), the continuum from Low-level to High-level processing, imaging modalities across the Electromagnetic (EM) spectrum, real-world application fields, fundamental steps in DIP, and the components of a general-purpose image processing system.",
    cheatSheet: {
      titleAr: "ملخص ليلة الامتحان الشامل — شابتر 1 (Cheat Sheet)",
      titleEn: "Chapter 1 Complete Midterm Cheat Sheet",
      keyFormulas: [
        {
          name: "Image Definition (تعريف الصورة)",
          formula: "f(x, y)",
          descAr: "دالة ثنائية الأبعاد حيث (x, y) هي الإحداثيات المكانية (Spatial Coordinates) وقيمة الدالة f عند أي نقطة تسمى شدة الإضاءة (Intensity) أو مستوى الرمادي (Gray Level).",
          descEn: "Two-dimensional function where x and y are spatial (plane) coordinates, and the amplitude of f at any pair (x,y) is the intensity or gray level."
        },
        {
          name: "Digital Image Condition (شرط الصورة الرقمية)",
          formula: "x, y, f(x, y) \\in \\text{Finite, Discrete Quantities}",
          descAr: "تسمى الصورة (صورة رقمية Digital Image) عندما تكون قيم الإحداثيات (x, y) وقيم الشدة f(x,y) كلها كميات محدودة (Finite) ومتقطعة/منفصلة (Discrete).",
          descEn: "When x, y, and the intensity values of f are all finite, discrete quantities, the image is called a digital image."
        },
        {
          name: "Uncompressed 1024×1024 (8-bit) Storage",
          formula: "\\text{Size} = 1024 \\times 1024 \\times 8\\text{ bits} = 1\\text{ Megabyte (MB)}",
          descAr: "صورة بحجم 1024×1024 بكسل وشدة كل بكسل 8-bit تحتاج 1 ميجابايت من مساحة التخزين بدون ضغط (Page 20).",
          descEn: "An image of size 1024×1024 pixels with 8-bit intensity requires 1 MB of storage space if uncompressed."
        },
        {
          name: "Storage Units (وحدات التخزين - صـ 20)",
          formula: "1\\text{ Byte} = 8\\text{ bits},\\; \\text{KB}=10^3,\\; \\text{MB}=10^6,\\; \\text{GB}=10^9,\\; \\text{TB}=10^{12}\\text{ bytes}",
          descAr: "وحدات قياس التخزين الرقمي للصور كما وردت في صفحة 20 من الكتاب.",
          descEn: "Storage is measured in bytes (8 bits), Kbytes (10³), Mbytes (10⁶), Gbytes (10⁹), and Tbytes (10¹² bytes)."
        }
      ],
      comparisons: [
        {
          titleAr: "مقارنة المستويات الثلاثة للمعالجة (The Continuum: Low vs. Mid vs. High-Level) — سؤال ميدتيرم أساسي!",
          titleEn: "Three Types of Computerized Processes in the Continuum (Page 7)",
          headers: ["Level (المستوى)", "Input (المدخلات)", "Output (المخرجات)", "Examples & Characteristics (الأمثلة والخصائص)"],
          rows: [
            [
              "Low-Level Process (المستوى المنخفض)",
              "Image (صورة)",
              "Image (صورة)",
              "عمليات أولية (Primitive operations): تقليل الضوضاء (Noise reduction)، تحسين التباين (Contrast enhancement)، وزيادة حدة الصورة (Image sharpening)."
            ],
            [
              "Mid-Level Process (المستوى المتوسط)",
              "Image (صورة)",
              "Attributes (خصائص مستخرجة مثل الحواف والأشكال وهوية الأجسام)",
              "تقسيم الصورة (Segmentation)، وصف الأجسام (Description)، وتصنيف/التعرف على الأجسام الفردية (Classification / Recognition of individual objects). **منطقة التداخل (Overlap) هي التعرف على الأجسام الفردية!**"
            ],
            [
              "High-Level Process (المستوى العالي)",
              "Attributes / Ensemble of recognized objects",
              "Understanding / Cognitive Actions (فهم المشهد واتخاذ قرار)",
              "\"Making sense\" (فهم المعنى العام للمشهد) كما في تحليل الصور (Image Analysis) وأداء الوظائف الإدراكية للرؤية البشرية (Computer Vision)."
            ]
          ]
        },
        {
          titleAr: "الفرق الجوهري بين Image Enhancement و Image Restoration (صفحة 16) — موضع سؤال مؤكد!",
          titleEn: "Image Enhancement vs. Image Restoration (Page 16)",
          headers: ["المقارنة (Aspect)", "Image Enhancement (تحسين الصورة)", "Image Restoration (استعادة/ترميم الصورة)"],
          rows: [
            [
              "الطبيعة (Nature)",
              "Subjective (ذاتي / يعتمد على تفضيل الإنسان والمشاهد)",
              "Objective (موضوعي / لا يعتمد على الأهواء الشخصية)"
            ],
            [
              "الأساس العلمي (Basis)",
              "Problem-oriented & based on human subjective preferences (موجه لمشكلة محددة ويحكم عليه المشاهد)",
              "Based on mathematical or probabilistic models of image degradation (مبني على نماذج رياضية أو احتمالية للتدهور)"
            ]
          ]
        }
      ],
      goldenPointsAr: [
        "عناصر الصورة الرقمية تسمى: Picture elements, Image elements, Pels, أو Pixels (وهو المصطلح الأكثر استخداماً).",
        "الإنسان يرى فقط النطاق المرئي (Visual band)، بينما آلات التصوير تغطي كل الطيف الكهرومغناطيسي تقريباً من أشعة جاما (Gamma rays - أعلى طاقة) إلى موجات الراديو (Radio waves - أقل طاقة) بالإضافة للموجات الصوتية والميكروسكوب الإلكتروني.",
        "الفوتون (Photon) هو حزمة طاقة (Bundle of energy) لجسيم عديم الكتلة يتحرك بسرعة الضوء.",
        "في التصوير البوزيتروني (PET): يُحقن المريض بنظير مشع يطلق بوزيترونات (Positrons)، وعندما يلتقي البوزيترون بإلكترون يفنيان بعضهما (Annihilated) وينتج شعاعان من أشعة جاما (Two gamma rays).",
        "الأشعة فوق البنفسجية (UV) تستخدم في الميكروسكوب الفلوري (Fluorescence microscopy): الفوتون فوق البنفسجي يصطدم بإلكترون فيرفعه لمستوى طاقة أعلى، وعندما يعود يطلق فوتوناً بطاقة أقل في نطاق الضوء المرئي (الأحمر).",
        "تزوير الصور (Forensics - صـ 15): المثال الشهير في الكتاب هو تعديل صورة تجربة الصواريخ الإيرانية (أُعلن إطلاق 4 صواريخ بينما الحقيقة أن 3 فقط انطلقت وواحد فشل وتم استنساخ الرابع بالكمبيوتر).",
        "أصعب مهمة في معالجة الصور الرقمية على الإطلاق هي: التقسيم التلقائي (Autonomous Segmentation - صـ 17).",
        "استخراج الخصائص (Feature Extraction) يتكون من جزئين: (1) Feature Detection (إيجاد الخصائص) و (2) Feature Description (إعطاء قيم كمية Quantitative attributes مثل اتجاه وموقع الزوايا ويجب أن تكون غير حساسة للتكبير أو الدوران أو الإضاءة).",
        "لاكتساب الصورة (Acquire digital images) نحتاج نظامين فرعيين: (1) حساس فيزيائي (Physical sensor) و (2) محول رقمي (Digitizer).",
        "الأجهزة المتخصصة (Specialized hardware / Front-end subsystem) تحتوي على Digitizer + وحدة حساب ومنطق (ALU) تعمل على التوازي، وأهم ميزة تميزها هي السرعة (Speed - مثل معالجة 30 إطار/ثانية)."
      ]
    },
    sections: [
      {
        id: "1.1-1.2",
        code: "1.1 & 1.2",
        titleEn: "Introduction & What is Digital Image Processing?",
        titleAr: "مقدمة وما هي معالجة الصور الرقمية؟ (تعريف الصورة ومستويات المعالجة)",
        pages: [6, 7, 8],
        summaryAr: "ينبع الاهتمام بمعالجة الصور الرقمية من مجالين رئيسيين: (1) تحسين المعلومات التصويرية لتفسيرها بواسطة الإنسان، و(2) معالجة بيانات الصور لمهام التخزين والنقل واستخراج المعلومات بواسطة الآلة.",
        contentAr: [
          "🔹 **الهدفان الرئيسيان لمعالجة الصور الرقمية (Two Principal Application Areas):**\n1. **Improvement of pictorial information for human interpretation:** تحسين جودة الصورة لكي يراها ويفسرها الإنسان بوضوح.\n2. **Processing of image data for tasks such as storage, transmission, and extraction of pictorial information:** معالجة بيانات الصورة للتخزين، النقل، واستخراج المعلومات آلياً.",
          "🔹 **التعريف الرياضي للصورة الرقمية (Mathematical Definition):**\nتُعرف الصورة بأنها دالة ثنائية الأبعاد $f(x, y)$ حيث $x$ و $y$ هما الإحداثيات المكانية (Spatial / Plane coordinates)، وقيمة السعة (Amplitude) للدالة $f$ عند أي زوج إحداثيات $(x, y)$ تسمى **شدة الإضاءة (Intensity)** أو **مستوى الرمادي (Gray level)** عند هذه النقطة.\nعندما تكون قيم $x$ و $y$ وقيم الشدة $f(x, y)$ كلها **كميات محدودة ومتقطعة (Finite, discrete quantities)**، نسمي الصورة **صورة رقمية (Digital Image)**.",
          "🔹 **الـ Pixel وعناصر الصورة:**\nتتكون الصورة الرقمية من عدد محدود من العناصر، لكل عنصر موقع محدد (Location) وقيمة محددة (Value). تسمى هذه العناصر: **Picture elements, Image elements, Pels, and Pixels** (ومصطلح **Pixel** هو الأكثر انتشاراً).",
          "🔹 **الطيف المتصل من معالجة الصور إلى الرؤية بالحاسوب (The Continuum: Low-, Mid-, and High-Level Processes):**\nلا توجد حدود فاصلة قاطعة بين معالجة الصور (Image Processing) وتحليل الصور (Image Analysis / Understanding) والرؤية بالحاسوب (Computer Vision)، ولذلك نقسم العمليات الحاسوبية إلى 3 مستويات:\n1. **Low-Level Processes (عمليات المستوى المنخفض):** مدخلاتها **صورة** ومخرجاتها **صورة** (Inputs and outputs are images). تشمل العمليات الأولية (Primitive operations) مثل تقليل الضوضاء (Noise reduction)، تحسين التباين (Contrast enhancement)، وزيادة الحدة (Image sharpening).\n2. **Mid-Level Processes (عمليات المستوى المتوسط):** مدخلاتها **صورة** ولكن مخرجاتها **خصائص مستخرجة (Attributes)** مثل الحواف (Edges)، المحيط (Contours)، وهوية الأجسام الفردية. تشمل: التقسيم (Segmentation)، الوصف (Description)، والتصنيف/التعرف (Classification/Recognition).\n3. **High-Level Processes (عمليات المستوى العالي):** تتضمن **\"فهم المعنى\" (Making sense)** لمجموعة من الأجسام المتعرف عليها، وأداء الوظائف الإدراكية المرتبطة بالرؤية البشرية (Computer Vision & AI).",
          "🔹 **مثال الكتاب التوضيحي (تحليل النصوص الآلي - Automated Analysis of Text صـ 8):**\nالتقاط صورة النص + المعالجة المبدئية + فصل الحروف (Segmentation) + وصف الحروف + التعرف على كل حرف منفرداً $\\leftarrow$ كل هذا يدخل في نطاق **Digital Image Processing**. أما فهم معنى الكلام المكتوب في الصفحة فيدخل في نطاق **Image Analysis / Computer Vision**."
        ],
        textbookEn: "An image may be defined as a two-dimensional function, f(x, y), where x and y are spatial (plane) coordinates, and the amplitude of f at any pair of coordinates (x, y) is called the intensity or gray level of the image at that point. When x, y, and the intensity values of f are all finite, discrete quantities, we call the image a digital image. Low-level processes: both inputs and outputs are images (noise reduction, contrast enhancement, sharpening). Mid-level processes: inputs are images, outputs are attributes (segmentation, description, classification). Higher-level processing: 'making sense' of an ensemble of recognized objects.",
        examTipsAr: [
          "احذر في الاختيارات: إذا عرفنا معالجة الصور بأن المدخلات والمخرجات صور فقط، فحتى حساب متوسط الإضاءة (Average intensity) الذي يعطي رقماً واحداً لن يُعتبر معالجة صور! لذلك هذا التعريف محدود ومصطنع (Limiting and artificial boundary).",
          "منطقة التداخل المنطقية (Logical place of overlap) بين Image Processing و Image Analysis هي: التعرف على المناطق أو الأجسام الفردية (Recognition of individual regions or objects)."
        ]
      },
      {
        id: "1.3",
        code: "1.3",
        titleEn: "Imaging Modalities & The Electromagnetic Spectrum",
        titleAr: "أنماط التصوير ومصادر الطاقة (الطيف الكهرومغناطيسي)",
        pages: [8, 9, 10, 11, 12],
        summaryAr: "تصنيف الصور حسب مصدر الطاقة: المصدر الرئيسي هو الطيف الكهرومغناطيسي (من أشعة جاما الأعلى طاقة إلى موجات الراديو الأقل طاقة)، بالإضافة للمصادر الصوتية وفوق الصوتية والإلكترونية والصور الاصطناعية.",
        contentAr: [
          "🔹 **مصادر الطاقة للتصوير (Energy Sources for Images):**\n1. **المصدر الرئيسي (Principal energy source):** الطيف الكهرومغناطيسي (Electromagnetic - EM energy spectrum).\n2. **مصادر أخرى هامة:** الموجات الصوتية (Acoustic)، فوق الصوتية (Ultrasonic)، الإلكترونية (Electronic - حزم الإلكترونات في الميكروسكوب الإلكتروني)، والصور الاصطناعية المولدة بالحاسوب (Synthetic images for modeling and visualization).",
          "🔹 **الموجات الكهرومغناطيسية والفوتونات (EM Waves & Photons):**\nيمكن تصور الموجات الكهرومغناطيسية كموجات جيبية منتشرة بأطوال موجية مختلفة، أو كتيار من جسيمات عديمة الكتلة (Massless particles) تتحرك بسرعة الضوء، كل جسيم يحمل حزمة طاقة تسمى **فوتون (Photon)**.\nترتيب الطيف الكهرومغناطيسي من **أعلى طاقة للفوتون (Highest energy)** إلى **أقل طاقة (Lowest energy)** هو:\n`Gamma rays` $\\rightarrow$ `X-rays` $\\rightarrow$ `Ultraviolet (UV)` $\\rightarrow$ `Visible` $\\rightarrow$ `Infrared (IR)` $\\rightarrow$ `Microwaves` $\\rightarrow$ `Radio waves`.",
          "🔹 **1. التصوير بأشعة جاما (Gamma-Ray Imaging - صـ 9):**\n- **الاستخدامات:** الطب النووي (Nuclear medicine) والرصد الفلكي (Astronomical observations).\n- **مسح العظام (Bone scan):** يُحقن المريض بنظير مشع (Radioactive isotope) يبعث أشعة جاما أثناء تحلله لتحديد أمراض العظام كالعدوى أو الأورام.\n- **التصوير المقطعي بالإصدار البوزيتروني (PET - Positron Emission Tomography):** يُعطى المريض نظيراً مشعاً يطلق **بوزيترونات (Positrons)**. عندما يلتقي البوزيترون بإلكترون، يفنيان بعضهما (Annihilated) وينبعث **شعاعان من أشعة جاما (Two gamma rays)** يتم التقاطهما لتكوين صورة مقطعية ثلاثية الأبعاد تكشف الأورام (مثل أورام المخ والرئة).",
          "🔹 **2. التصوير بالأشعة السينية (X-Ray Imaging - صـ 9):**\n- من أقدم مصادر الإشعاع الكهرومغناطيسي للتصوير (في التشخيص الطبي، الصناعة كفحص الدوائر الإلكترونية Circuit boards، والفلك).\n- يتم توليدها بواسطة **أنبوب أشعة سينية (X-ray tube)** وهو أنبوب مفرغ (Vacuum tube) يحتوي على مهبط (Cathode) ومصعد (Anode). يتم تسخين الـ Cathode فتنطلق إلكترونات حرة تتدفق بسرعة عالية نحو الـ Anode الموجب الشحنة.",
          "🔹 **3. التصوير في النطاق فوق البنفسجي (Imaging in the Ultraviolet Band - صـ 11):**\n- يُستخدم في الصناعة، الفحص المجهري، الفلك، وأهمها **الميكروسكوب الفلوري (Fluorescence microscopy)**.\n- **ظاهرة الفلورة (Fluorescence):** اكتُشفت منتصف القرن الـ 19 على معدن الفلورسبار (Fluorspar). الأشعة فوق البنفسجية نفسها غير مرئية، لكن عندما يصطدم فوتون UV بإلكترون في ذرة مادة فلورية، يرفعه لمستوى طاقة أعلى (Excited electron)، ثم عندما يعود لمستوى أقل يطلق فوتوناً بطاقة أقل في نطاق **الضوء المرئي (الأحمر - Visible red light)** (مثل التمييز بين الذرة السليمة والذرة المصابة بفطر التفحم Smut).",
          "🔹 **4. التصوير في النطاق المرئي وتحت الأحمر (Visible & Infrared Bands - صـ 11-12):**\n- النطاق المرئي هو الأكثر استخداماً على الإطلاق (الميكروسكوب الضوئي لفحص الأدوية كـ Taxol، الكوليسترول، المعالجات الدقيقة، أسطح الـ CD).\n- الأشعة تحت الحمراء (Infrared) غالباً تُستخدم مع التصوير المرئي، مثل أقمار الأرصاد الجوية **NOAA/DMSP** التي تلتقط صور أضواء العالم ليلاً (Nighttime Lights of the World) لحصر التجمعات البشرية."
        ],
        textbookEn: "The principal energy source for images in use today is the electromagnetic energy spectrum. Each massless particle contains a bundle of energy called a photon. Spectrum from highest energy to lowest energy: Gamma rays -> X-rays -> Ultraviolet -> Visible -> Infrared -> Microwaves -> Radio waves. In PET, a radioactive isotope emits positrons; when a positron meets an electron, both are annihilated and two gamma rays are given off.",
        examTipsAr: [
          "ترتيب الطيف الكهرومغناطيسي حسب الطاقة: Gamma rays هي الأعلى طاقة (Highest energy per photon)، و Radio waves هي الأقل طاقة (Lowest energy).",
          "في الـ PET: النظير المشع يطلق Positrons، وعند التصادم مع إلكترون ينتج Two gamma rays.",
          "في الـ X-ray tube: الـ Cathode يُسخن فيطلق إلكترونات حرة تتجه نحو الـ Anode الموجب."
        ]
      },
      {
        id: "1.4",
        code: "1.4",
        titleEn: "Examples of Fields that Use Digital Image Processing",
        titleAr: "أمثلة المجالات التي تستخدم معالجة الصور الرقمية (11 مجالاً في الكتاب)",
        pages: [13, 14, 15],
        summaryAr: "يستعرض الكتاب 11 مجالاً تطبيقياً حيوياً لمعالجة الصور من الطب والزراعة والبنوك إلى الأدلة الجنائية والدفاع وتحسين الصور تحت الماء.",
        contentAr: [
          "🔹 **1. في الطب (In Medicine):** تحسين الصور، ضغطها، والتعرف على الأجسام في أجهزة: X-rays, CT scan, PET, SPECT (Single-photon emission computed tomography), NMR spectroscopy, Ultra-Sonography.",
          "🔹 **2. في الزراعة (In Agriculture):** اكتشاف الأعشاب الضارة (Weed detection)، تصنيف الأغذية (Food grading)، التحكم في الحصاد وقطف الفاكهة آلياً، ورسم خرائط الأراضي المروية ومؤشرات الغطاء النباتي (Vegetation indices & canopy measurement) باستخدام التصوير فائق الطيف (Hyperspectral) وتحت الأحمر.",
          "🔹 **3. في التنبؤ بالطقس (In Weather Forecasting):** رادارات الأرصاد (Meteorological radars) لرصد سحب الأمطار والتنبؤ الفوري بشدة الأمطار والعواصف الثلجية والفيضانات.",
          "🔹 **4. في التصوير والأفلام (In Photography and Film):** تنقيح ودمج الصور (Retouched and spliced photos) في الصحف والمجلات وصناعة المشاهد المعقدة في الأفلام.",
          "🔹 **5. في الترفيه ووسائل التواصل الاجتماعي (In Entertainment & Social Media):** اكتشاف الوجوه والتعرف عليها (Face detection and recognition) لاقتراح الإشارة للأشخاص (Tagging) تلقائياً عند رفع الصور.",
          "🔹 **6. في الأمن (In Security):** أنظمة التحقق البيومترية (Biometric verification) وأنظمة المراقبة بالفيديو لتحليل حركة وسلوك الأشخاص وإطلاق تنبيهات للسلوك غير المرغوب.",
          "🔹 **7. في البنوك والمالية (In Banking and Finance):**\n- **الإيداع عن بُعد (Remote deposit capture):** إيداع الشيكات إلكترونياً بالموبايل أو الماسح الضوئي واستخراج بيانات الشيك بدلاً من الشيك الورقي.\n- **البصمة الوجهية والتحقق من التوقيعات (Facial-biometric & Signature verification):** التحقق من التوقيعات اليدوية يواجه تحديات لأن التوقيعات اليدوية غير دقيقة بطبيعتها (Imprecise in nature: زواياها ليست حادة دائماً، خطوطها ليست مستقيمة تماماً، ومنحنياتها ليست ناعمة بالضرورة).",
          "🔹 **8. في التسويق والإعلان (In Marketing and Advertisement):** تتبع تأثير المنتجات والإعلانات عبر مشاركة الصور في منصات التواصل والترويج للوجهات السياحية.",
          "🔹 **9. في الدفاع والعسكرية (In Defense):** يعتمد على حاجتين أساسيتين للجيش: (1) التشغيل الذاتي (Autonomous operation) و(2) استخدام مخرجات الحساسات المتطورة للتنبؤ بالمخاطر/التهديدات (مثل الاستطلاع الجوي في حرب إيران والعراق وتحليل صور الأقمار الصناعية لتدمير أسلحة العدو).",
          "🔹 **10. في الأتمتة الصناعية (In Industrial Automation):** أتمتة خطوط التجميع (تحديد موضع واتجاه القطع)، روبوتات ربط المسامير (Bolting robots)، فحص عيوب الأسطح، وتصنيف المنتجات حسب الشكل.",
          "🔹 **11. في الأدلة الجنائية (In Forensics) والمثال الشهير في الكتاب:** كشف تزوير المستندات (الوصايا، جوازات السفر، رخص القيادة) وتزوير الصور. يذكر الكتاب مثال اتهام الحرس الثوري الإيراني بتعديل صورة تجربة إطلاق صواريخ نُشرت في (LA Times, Chicago Tribune, BBC News) حيث أظهرت 4 صواريخ تنطلق معاً، ثم كُشف أن 3 صواريخ فقط انطلقت بنجاح وواحد فشل، وتم تعديل الصورة للمبالغة في القدرات العسكرية.",
          "🔹 **12. استعادة وتحسين الصور تحت الماء (Underwater Image Restoration and Enhancement):** الصور تحت الماء تعاني من الضوضاء (Noise)، ضعف التباين (Low contrast)، الضبابية (Blurring)، والإضاءة غير المنتظمة (Non-uniform lighting)."
        ],
        textbookEn: "Applications include: Medicine (X-ray, CT, PET, SPECT, NMR, Ultra-Sonography), Agriculture (weed detection, food grading, hyperspectral imaging), Weather forecasting (meteorological radars), Banking ('Remote deposit capture' for checks, signature verification challenges because handwritten signatures are imprecise), Defense (autonomous operation & threat prediction), Industrial automation (assembly lines, bolting robots, surface inspection), Forensics (document & image forgery, e.g., doctored four-missile test photo), and Underwater image restoration.",
        examTipsAr: [
          "مصطلح 'Remote deposit capture' في البنوك يعني إيداع الشيكات إلكترونياً عبر تصويرها بالموبايل واستخراج بياناتها.",
          "التحقق من التوقيع اليدوي صعب لأن التوقيع اليدوي بطبيعته غير دقيق (Imprecise in nature: corners not sharp, lines not straight, curves not smooth)."
        ]
      },
      {
        id: "1.5",
        code: "1.5",
        titleEn: "Fundamental Steps in Digital Image Processing",
        titleAr: "الخطوات الأساسية في معالجة الصور الرقمية (Figure 1.7)",
        pages: [15, 16, 17, 18],
        summaryAr: "تنقسم طرق معالجة الصور في الشكل 1.7 إلى قسمين: طرق مدخلاتها ومخرجاتها صور، وطرق مدخلاتها صور ومخرجاتها خصائص (Attributes)، وتتحكم قاعدة المعرفة (Knowledge Base) في جميع الوحدات.",
        contentAr: [
          "🔹 **التقسيم العام للخطوات (Figure 1.7):**\n- **عمليات مخرجاتها صور (Outputs generally are images):**\n  1. **Image Acquisition (اكتساب الصورة):** أول خطوة، وقد تكون ببساطة استلام صورة جاهزة بصيغة رقمية، وغالباً تتضمن معالجة مبدئية (Preprocessing) مثل تغيير الحجم (Scaling).\n  2. **Image Enhancement (تحسين الصورة):** معالجة الصورة لتصبح أكثر ملاءمة لتطبيق محدد (Specific application). هي عملية **ذاتية (Subjective)** وموجهة للمشكلة (Problem-oriented) ولا توجد نظرية عامة لها، والمشاهد هو الحكم النهائي.\n  3. **Image Restoration (استعادة/ترميم الصورة):** تحسين مظهر الصورة لكنها عملية **موضوعية (Objective)** تعتمد على نماذج رياضية أو احتمالية لتدهور الصورة (Mathematical or probabilistic models of image degradation).\n  4. **Color Image Processing (معالجة الصور الملونة):** تزداد أهميتها بسبب الإنترنت وتُستخدم الألوان أيضاً كأساس لاستخراج الخصائص.\n  5. **Wavelets and Other Image Transforms (المويجات والتحويلات):** أساس لتمثيل الصور بدرجات دقة متعددة (Various degrees of resolution) وتُستخدم في ضغط البيانات والتمثيل الهرمي (Pyramidal representation).\n  6. **Compression and Watermarking (الضغط والعلامات المائية):** تقليل مساحة التخزين (Storage) أو عرض النطاق الترددي المطلوب للنقل (Bandwidth)، مثل معيار **JPEG**.",
          "- **عمليات مخرجاتها خصائص (Outputs generally are image attributes):**\n  7. **Morphological Processing (المعالجة المورفولوجية):** أدوات لاستخراج مكونات الصورة المفيدة في تمثيل ووصف الشكل (Representation and description of shape)، وتمثل بداية الانتقال من مخرجات الصور إلى مخرجات الخصائص.\n  8. **Segmentation (التقسيم):** تجزئة الصورة إلى أجزائها أو أجسامها المكونة لها. **التقسيم التلقائي (Autonomous segmentation) هو واحد من أصعب المهام في معالجة الصور الرقمية**؛ التقسيم القوي يؤدي لنجاح الحل، والتقسيم الضعيف يضمن الفشل.\n  9. **Feature Extraction (استخراج الخصائص):** يتبع مرحلة الـ Segmentation دائماً (حيث تكون المخرجات بيانات بكسل خام تمثل الحدود Boundary أو المنطقة Region). يتكون من:\n     - **Feature Detection:** إيجاد الخصائص في الصورة أو المنطقة أو الحدود.\n     - **Feature Description:** تعيين صفات كمية (Quantitative attributes) للخصائص المكتشفة (مثل موقع واتجاه الزوايا). يجب أن تكون واصفات الخصائص غير حساسة (Insensitive) لتغيرات الحجم (Scale)، الإزاحة (Translation)، الدوران (Rotation)، الإضاءة (Illumination)، وزاوية الرؤية (Viewpoint).\n  10. **Image Pattern Classification (تصنيف الأنماط):** إعطاء تسمية (Label مثل \"مركبة Vehicle\") للجسم بناءً على واصفات خصائصه، بداية من الطرق الكلاسيكية (Minimum-distance, Correlation, Bayes classifiers) وصولاً للشبكات العصبية العميقة (Deep neural networks).",
          "🔹 **قاعدة المعرفة (Knowledge Base - صـ 18):**\nتُشفّر المعرفة الخاصة بمجال المشكلة في النظام على هيئة قاعدة بيانات معرفية. قد تكون بسيطة (تحديد مناطق الاهتمام لتقليل البحث) أو معقدة (قائمة مترابطة بكل العيوب الممكنة في فحص المواد أو صور أقمار صناعية لرصد التغيرات)، وهي توجه عمل كل وحدة وتتحكم في التفاعل بين الوحدات."
        ],
        textbookEn: "Image acquisition is the first process (generally involves preprocessing, such as scaling). Image enhancement is subjective and problem-oriented. Image restoration is objective, based on mathematical or probabilistic models of degradation. Morphological processing begins the transition from processes that output images to processes that output image attributes. Autonomous segmentation is one of the most difficult tasks in DIP. Feature extraction consists of feature detection and feature description (insensitive to scale, translation, rotation, illumination, viewpoint).",
        examTipsAr: [
          "المرحلة التي تبدأ الانتقال من مخرجات الصور إلى مخرجات الخصائص (Attributes) هي: Morphological processing.",
          "الفرق بين Feature Detection و Feature Description: الأول يكتشف مكان الخاصية، والثاني يعطيها قيمة كمية (Quantitative attributes).",
          "الفرق بين Enhancement (ذاتي Subjective) و Restoration (موضوعي Objective) يأتي في كل امتحان ميدتيرم تقريباً!"
        ]
      },
      {
        id: "1.6",
        code: "1.6",
        titleEn: "Components of an Image Processing System",
        titleAr: "مكونات نظام معالجة الصور الرقمية (Figure 1.8)",
        pages: [18, 19, 20, 21],
        summaryAr: "تطور عتاد معالجة الصور من أجهزة ضخمة في الثمانينيات إلى بطاقات مدمجة ثم وحدات GPU، ويتكون النظام القياسي من 8 مكونات أساسية موضحة في الشكل 1.8.",
        contentAr: [
          "🔹 **تطور الأنظمة:**\nفي منتصف الثمانينيات كانت أنظمة معالجة الصور أجهزة طرفية ضخمة، وفي أواخر الثمانينيات وأوائل التسعينيات تحولت إلى لوحات مفردة (Single boards)، وفي أواخر التسعينيات وأوائل الألفينيات ظهرت وحدات معالجة الرسوميات (**GPUs**) لتطبيقات 3D والألعاب ثم أصبحت أساسية في معالجة الصور وتدريب الشبكات العصبية العميقة (Deep convolutional networks).",
          "🔹 **المكونات الأساسية لنظام معالجة الصور (Figure 1.8):**\n1. **Image Sensors (حساسات الصور - نظامان فرعيان):**\n   - **Physical sensor:** حساس فيزيائي يستجيب للطاقة المنبعثة من الجسم (مثل شرائح CCD في كاميرات الفيديو التي تنتج إشارة كهربائية تتناسب مع شدة الضوء).\n   - **Digitizer:** محول يحول مخرجات الحساس الكهربائية إلى بيانات رقمية (Digital data).\n2. **Specialized Image Processing Hardware (عتاد المعالجة المتخصص / Front-end Subsystem):**\n   - يتكون من الـ Digitizer + عتاد ينفذ عمليات أولية مثل **وحدة الحساب والمنطق (ALU - Arithmetic Logic Unit)** التي تنفذ عمليات حسابية ومنطقية على التوازي (In parallel) على صور كاملة (مثل حساب متوسط الصور فور تحويلها رقمياً لتقليل الضوضاء بسرعة 30 إطار/ثانية).\n   - يسمى **Front-end subsystem** وأهم صفة تميزه هي **السرعة (Speed)**، ويشمل أيضاً وحدات الـ **GPUs**.\n3. **Computer (الحاسوب):** حاسوب للأغراض العامة يتراوح من حاسوب شخصي (PC) إلى حاسوب فائق (Supercomputer).\n4. **Image Processing Software (البرمجيات):** وحدات متخصصة (Specialized modules) مع إمكانية كتابة كود يدمجها (مثل MATLAB Image Processing Toolbox).\n5. **Mass Storage (التخزين الضخم):**\n   - صورة بحجم $1024 \\times 1024$ بكسل (8-bit) غير مضغوطة تحتاج **1 Megabyte**.\n   - ينقسم التخزين الرقمي إلى **3 فئات رئيسية (Three principal categories):**\n     1. **Short-term storage:** للتخزين قصير المدى أثناء المعالجة (مثل ذاكرة الكمبيوتر أو Frame buffers).\n     2. **On-line storage:** للاستدعاء السريع نسبياً (مثل الأقراص المغناطيسية والصلبة).\n     3. **Archival storage:** للتخزين الأرشيفي الذي يتميز بندرة الوصول إليه (Infrequent access).\n   - وحدات القياس: Bytes (8 bits), Kbytes ($10^3$), Mbytes ($10^6$), Gbytes ($10^9$), Tbytes ($10^{12}$ bytes).\n6. **Image Displays (شاشات العرض):** شاشات مسطحة ملونة تقودها بطاقات العرض، وفي بعض الحالات تُستخدم شاشات مجسمة (**Stereo displays**) مدمجة في نظارات يرتديها المستخدم (Goggles/Headgear).\n7. **Hardcopy Devices (أجهزة النسخ المطبوع):** طابعات الليزر، كاميرات الأفلام، الأجهزة الحساسة للحرارة، طابعات Ink-jet، والأقراص الضوئية CD-ROM. **الفيلم (Film)** يعطي أعلى دقة ممكنة (Highest possible resolution)، بينما **الورق (Paper)** هو الوسط البديهي للمواد المكتوبة.\n8. **Networking and Cloud Communication (الشبكات والسحابة):** الاعتبار الأساسي في نقل الصور هو **عرض النطاق الترددي (Bandwidth)** بسبب كبر حجم البيانات، ويلعب ضغط بيانات الصور (Image data compression) دوراً محورياً هنا."
        ],
        textbookEn: "Two subsystems are required to acquire digital images: (1) a physical sensor and (2) a digitizer. Specialized image processing hardware consists of the digitizer plus an ALU that performs arithmetic and logical operations in parallel (called a front-end subsystem, distinguished by speed, e.g., 30 frames/s). Mass storage falls into three categories: (1) short-term storage, (2) on-line storage, and (3) archival storage (infrequent access). Uncompressed 1024x1024 8-bit image requires 1 MB. Film provides the highest possible hardcopy resolution; key consideration in networking is bandwidth.",
        examTipsAr: [
          "السؤال الأشهر في هذا الجزء: ما هي الصفة الأكثر تمييزاً لـ Front-end subsystem؟ الإجابة: Speed (السرعة).",
          "أعلى دقة في أجهزة الـ Hardcopy يوفرها الـ Film، بينما الاعتبار الأهم في الشبكات (Networking) هو الـ Bandwidth.",
          "احفظ الثلاث فئات للتخزين: Short-term (أثناء المعالجة)، On-line (استدعاء سريع)، Archival (وصول غير متكرر Infrequent access)."
        ]
      }
    ]
  },
  {
    id: 2,
    number: "Chapter 2",
    titleEn: "Digital Image Fundamentals",
    titleAr: "الفصل الثاني: أساسيات الصور الرقمية",
    pages: "Pages 22 – 44",
    pageRange: [22, 44],
    icon: "fa-border-all",
    color: "#10b981",
    badge: "قوانين ومسائل مضمونة في الميدتيرم (Sampling, Storage, Resolution, Adjacency)",
    overviewAr: "يركز هذا الفصل على كيفية اكتساب الصورة وتحويلها من متصلة (Continuous) إلى رقمية عبر أخذ العينات (Sampling) والتكميم (Quantization)، تمثيل الصور كمصفوفات وإحداثيات المركز وحساب مساحة التخزين بالبت والبايت، الدقة المكانية ودقة الشدة وظاهرة الـ False Contouring، الأنواع الأربعة للصور الرقمية، طرق الاستيفاء (Interpolation)، والعلاقات الأساسية بين البكسلات (الجيران N4, ND, N8 والتجاور 4, 8, m-adjacency والحدود والحواف).",
    overviewEn: "This chapter covers image sensing and acquisition (single sensor, sensor strips, sensor arrays), the image formation model, uniform sampling and intensity quantization, matrix representation, storage calculation, spatial and intensity resolution (false contouring), the four types of digital images (Binary, Greyscale, RGB, Indexed), image interpolation (Nearest Neighbor, Bilinear, Bicubic), and pixel relationships (Neighbors, Adjacency, Connectivity, Regions, Boundaries vs. Edges).",
    cheatSheet: {
      titleAr: "ملخص ليلة الامتحان الشامل والقوانين — شابتر 2 (Cheat Sheet)",
      titleEn: "Chapter 2 Complete Midterm Cheat Sheet & Formulas",
      keyFormulas: [
        {
          name: "Simple Image Formation Model (نموذج تكوين الصورة - صـ 26)",
          formula: "0 \\le f(x, y) < \\infty",
          descAr: "قيمة الدالة f(x,y) يجب أن تكون غير سالبة ومحدودة (Nonnegative and finite) وتتكون من مركبتين: (1) كمية الإضاءة الساقطة (Illumination) و(2) كمية الإضاءة المنعكسة أو الممتصة (Reflectance).",
          descEn: "f(x,y) must be nonnegative and finite, characterized by source illumination incident on the scene and illumination reflected by objects."
        },
        {
          name: "Image Center Coordinates (إحداثيات مركز الصورة - صـ 30-31)",
          formula: "\\text{Center} = \\left( \\lfloor M/2 \\rfloor, \\lfloor N/2 \\rfloor \\right)",
          descAr: "لصورة حجمها M×N تبدأ من نقطة الأصل (0,0) في أعلى اليسار (Top-Left)، نحصل على المركز بقسمة M و N على 2 والتقريب للأصغر (Floor). مثال الكتاب: صورة 1023×1024 مركزها هو (511, 512).",
          descEn: "For an M×N image with origin at (0,0), center is (floor(M/2), floor(N/2)). Example: for 1023×1024, center is (511, 512)."
        },
        {
          name: "Number of Intensity Levels (عدد مستويات الشدة - صـ 31)",
          formula: "L = 2^k \\quad \\Rightarrow \\quad \\text{Range} = [0, L - 1]",
          descAr: "حيث k هو عدد البتات لكل بكسل (Number of bits per pixel). مثلاً في صورة 8-bit يكون L = 2^8 = 256 مستوى في المدى [0, 255].",
          descEn: "L is an integer power of 2: L = 2^k, with discrete levels equally spaced in [0, L-1]."
        },
        {
          name: "Total Bits to Store an Image (حساب حجم الصورة بالبت - صـ 31)",
          formula: "b = M \\times N \\times k \\quad (\\text{or } b = N^2 k \\text{ when } M = N)",
          descAr: "عدد البتات اللازمة لتخزين الصورة بدون ضغط. وللتحويل إلى Bytes نقسم على 8. (في الصور الملونة RGB نضرب في 3 بايت أو 24 بت لكل بكسل).",
          descEn: "Total bits b = M × N × k. For Binary k=1; for Greyscale k=8 (1 byte); for True Color RGB k=24 (3 bytes)."
        },
        {
          name: "\"A Picture is Worth 1000 Words\" (حسبة الـ 1000 كلمة - صـ 39)",
          formula: "1000\\text{ words} \\times 10\\text{ chars} \\times 8\\text{ bits} = 80,000\\text{ bits}",
          descAr: "الـ 80,000 بت تكافئ تقريباً: صورة Binary بحجم 283×283، أو صورة Greyscale بحجم 100×100، أو صورة RGB بحجم 58×58!",
          descEn: "80,000 bits ≈ 283×283 binary image, 100×100 greyscale image, or 58×58 RGB color image."
        },
        {
          name: "Bilinear & Bicubic Interpolation (الاستيفاء الثنائي والتكعيبي - صـ 40)",
          formula: "\\text{Bilinear (4 neighbors): } v(x,y) = ax + by + cxy + d \\\\ \\text{Bicubic (16 neighbors): } v(x,y) = \\sum_{i=0}^3 \\sum_{j=0}^3 a_{ij} x^i y^j",
          descAr: "Nearest neighbor يستخدم أقرب بكسل واحد (يسبب تشوه الحواف المستقيمة)، Bilinear يستخدم أقرب 4 جيران، و Bicubic يستخدم أقرب 16 جاراً (وهو المعيار القياسي في Photoshop و Corel Photopaint).",
          descEn: "Nearest neighbor uses 1 closest pixel; Bilinear uses 4 nearest neighbors; Bicubic uses 16 nearest neighbors (standard in Photoshop)."
        },
        {
          name: "4-Neighbors, Diagonal, and 8-Neighbors (جيران البكسل - صـ 41)",
          formula: "N_4(p) = \\{(x+1,y), (x-1,y), (x,y+1), (x,y-1)\\} \\\\ N_D(p) = \\{(x+1,y+1), (x+1,y-1), (x-1,y+1), (x-1,y-1)\\} \\\\ N_8(p) = N_4(p) \\cup N_D(p)",
          descAr: "الجوار (Neighborhood) يسمى مغلقاً (Closed) إذا تضمن البكسل p نفسه، ومفتوحاً (Open) إذا لم يتضمن p.",
          descEn: "Neighborhood is closed if it contains p; otherwise it is open."
        }
      ],
      comparisons: [
        {
          titleAr: "مقارنة الأنواع الأربعة للصور الرقمية (Four Basic Types of Digital Images - صـ 36-38)",
          titleEn: "Types of Digital Images & Storage",
          headers: ["نوع الصورة (Image Type)", "البت لكل بكسل (Bits/Pixel)", "القيم والخصائص (Values & Details)", "حجم صورة 512×512 (بدون ضغط)"],
          rows: [
            ["Binary (ثنائية)", "1 bit / pixel", "قيمتان فقط: 0 (أسود) أو 1 (أبيض). مناسبة للنصوص، البصمات، المخططات المعمارية.", "262,144 bits = 32,768 Bytes ≈ 32.77 KB"],
            ["Greyscale (تدرج رمادي)", "8 bits (1 Byte) / pixel", "من 0 (أسود) إلى 255 (أبيض) = 256 مستوى. مناسبة للأشعة الطبية والتعرف على الأجسام.", "262,144 Bytes ≈ 262.14 KB (0.262 MB)"],
            ["True Color / RGB (ملونة حقيقية)", "24 bits (3 Bytes) / pixel", "مكونة من كومة (Stack) من 3 مصفوفات (Red, Green, Blue) كل منها 0–255 (أكثر من 16 مليون لون).", "786,432 Bytes ≈ 786.43 KB (0.786 MB)"],
            ["Indexed Color (ملونة مفهرسة)", "Typically 8 bits (1 Byte) index", "قيمة البكسل ليست اللون نفسه بل فهرس (Index) يشير إلى جدول ألوان (Color map / Palette) مثل صيغة GIF (حتى 256 لون).", "1 Byte index per pixel + Color Map"]
          ]
        },
        {
          titleAr: "مقارنة طرق الاستيفاء الثلاثة (Image Interpolation Methods - صـ 39-41)",
          titleEn: "Comparison of Interpolation Methods",
          headers: ["الطريقة (Method)", "عدد الجيران المستخدمين", "المعادلة / الآلية", "الجودة والعيوب"],
          rows: [
            ["Nearest Neighbor", "1 (أقرب بكسل)", "يعطي البكسل الجديد نفس قيمة أقرب بكسل في الصورة الأصلية", "بسيط جداً لكنه يسبب تشوهاً شديداً للحواف المستقيمة (Severe distortion of straight edges)"],
            ["Bilinear Interpolation", "4 أقرب جيران (Four nearest neighbors)", "v(x,y) = ax + by + cxy + d (4 معادلات في 4 مجاهيل)", "نتائج أفضل بكثير من Nearest Neighbor مع زيادة بسيطة في الحسابات"],
            ["Bicubic Interpolation", "16 أقرب جار (Sixteen nearest neighbors)", "16 معادلة في 16 مجهولاً", "يحافظ على التفاصيل الدقيقة (Fine detail) بشكل ممتاز، وهو المعيار القياسي في Adobe Photoshop و Corel Photopaint"]
          ]
        }
      ],
      goldenPointsAr: [
        "الفرق بين Sampling و Quantization: تحويل قيم الإحداثيات (Coordinates) إلى قيم متقطعة يسمى Sampling، بينما تحويل قيم السعة/الشدة (Amplitude/Intensity) إلى قيم متقطعة يسمى Quantization.",
        "الـ Sensor Array (مثل CCD في الكاميرات الرقمية) يتميز بعدم الحاجة لأي حركة ميكانيكية، واستجابة كل حساس تتناسب مع تكامل طاقة الضوء (Integral of light energy) مما يقلل الضوضاء في التصوير الفلكي عبر التكامل لدقائق أو ساعات.",
        "الديناميكية والتباين (Dynamic Range & Contrast - صـ 31): المدى الديناميكي يحدد أقل وأعلى شدة في النظام، بينما التباين (Contrast) هو الفرق بين أعلى وأقل شدة في الصورة ($I_{max} - I_{min}$)، ونسبة التباين (Contrast ratio) هي النسبة بينهما.",
        "الحد الأدنى لدقة الطباعة في نشر الكتب (Book publishing) هو 300 dpi (صـ 33).",
        "ظاهرة الكنتور الكاذب (False Contouring - صـ 34): خطوط تشبه خطوط الكنتور في الخرائط تظهر في المناطق الناعمة بسبب عدم كفاية عدد مستويات الشدة (Insufficient number of intensity levels)، وتكون واضحة ومزعجة عند استخدام 16 مستوى أو أقل ($k \\le 4$).",
        "الـ m-adjacency (التجاور المختلط) هو تعديل للـ 8-adjacency لإزالة الغموض وتعدد المسارات (Eliminate ambiguities): يكون p و q متجاورين m-adjacent إذا كان q في $N_4(p)$، أو كان q في $N_D(p)$ وتقاطع $N_4(p) \\cap N_4(q)$ خالياً من أي بكسل ينتمي للمجموعة V.",
        "الفرق الجوهري بين Boundary (الحدود) و Edge (الحافة - صـ 44): الـ Boundary لمجموعة محدودة يشكل مساراً مغلقاً (Closed path) فهو مفهوم شامل (Global concept)، بينما الـ Edge يتكون من بكسلات تتجاوز قيمة مشتقتها (Derivative) عتبة معينة فهو مفهوم محلي (Local concept) يقيس عدم استمرارية الشدة."
      ]
    },
    sections: [
      {
        id: "2.1-2.2",
        code: "2.1 & 2.2",
        titleEn: "Image Sensing, Acquisition & Simple Image Formation Model",
        titleAr: "استشعار واكتساب الصور ونموذج تكوين الصورة (Sensors: Single, Strip, Array)",
        pages: [22, 23, 24, 25, 26],
        summaryAr: "تتولد الصور من دمج مصدر إضاءة (Illumination) وانعكاس أو امتصاص الطاقة بواسطة عناصر المشهد، وتتحول الطاقة الساقطة إلى إشارة كهربائية عبر 3 ترتيبات رئيسية للحساسات.",
        contentAr: [
          "🔹 **فكرة عمل الحساسات (How Sensors Work):**\nتتولد معظم الصور من دمج مصدر إضاءة (Illumination source) وانعكاس (Reflection - مثل ضوء ينعكس عن سطح) أو نفاذ/امتصاص (Transmission/Absorption - مثل أشعة X-ray تخترق جسم المريض) للطاقة. يتم تحويل الطاقة الساقطة إلى جهد كهربائي (Voltage waveform) ثم تحويله لبيانات رقمية.",
          "🔹 **الترتيبات الثلاثة للحساسات (Three Principal Sensor Arrangements - Figure 2.1):**\n1. **A. Single Sensing Element (عنصر استشعار منفرد - مثل الـ Photodiode صـ 23):**\n   - يُصنع الـ Photodiode من السيليكون ويخرج جهداً يتناسب مع شدة الضوء، واستخدام فلتر أمامه يحسن انتقائيته (Selectivity).\n   - لتوليد صورة ثنائية الأبعاد (2-D image) بحساس واحد، **يجب وجود إزاحة نسبية (حركة ميكانيكية) في اتجاهي $x$ و $y$**، مثل الماسح الأسطواني عالي الدقة (Drum scanner - Fig. 2.2) حيث يدور الفيلم المثبت على الأسطوانة (حركة دورانية لبُعد) ويتحرك الحساس على مسمار لولبي (Lead screw - حركة خطية للبُعد المتعامد).\n2. **B. Sensor Strips (أشرطة الاستشعار - صـ 24):**\n   - **شريط خطي (In-line sensor strip - Fig. 2.3a):** يعطي عناصر التصوير في اتجاه واحد، بينما توفر الحركة المتعامدة للشريط (مثل حركة الطائرة) البُعد الآخر.\n   - **شريط دائري/حلقي (Sensor strips in a ring configuration - Fig. 2.3b):** يُستخدم في التصوير الطبي والصناعي للحصول على صور مقطعية (Cross-sectional / slice images) للأجسام ثلاثية الأبعاد، وهو الأساس للتصوير المقطعي المحوسب (**CAT - Computerized Axial Tomography**).\n3. **C. Sensor Arrays (مصفوفات الاستشعار - صـ 25):**\n   - عناصر استشعار مرتبة في مصفوفة ثنائية الأبعاد (2-D array)، وهي الترتيب السائد في الكاميرات الرقمية مثل مصفوفات **CCD (Charge-Coupled Device)** التي تصل إلى $4000 \\times 4000$ عنصر أو أكثر.\n   - **ميزتها الأساسية:** لا تحتاج إلى أي حركة (Motion is not necessary) لأن الصورة الكاملة تُلتقط بتركيز الطاقة على سطح المصفوفة.\n   - **ميزة تقليل الضوضاء:** استجابة كل حساس تتناسب مع تكامل طاقة الضوء (Integral of light energy)، لذا في التطبيقات الفلكية يتم تقليل الضوضاء بترك الحساس يكامل الضوء لدقائق أو ساعات.",
          "🔹 **نموذج تكوين الصورة البسيط (A Simple Image Formation Model - صـ 26):**\nتُمثل الصور بدوال ثنائية الأبعاد $f(x, y)$، وبما أن قيمتها تتناسب مع الطاقة الإشعاعية الفيزيائية، فيجب أن تكون غير سالبة ومحدودة:\n$$0 \\le f(x, y) < \\infty$$\nوتتميز الدالة $f(x, y)$ بمركبتين: (1) كمية إضاءة المصدر الساقطة على المشهد (Source illumination incident)، و(2) كمية الإضاءة المنعكسة من الأجسام (Illumination reflected)."
        ],
        textbookEn: "Three principal sensor arrangements: (a) Single sensing element (e.g., silicon photodiode; requires relative mechanical displacement in both x and y directions, as in a rotating drum scanner with lead screw), (b) Sensor strips (linear strips mounted on aircraft; circular ring strips for 3-D cross-sectional CAT imaging), (c) Sensor arrays (2-D CCD arrays; no motion required; response is proportional to the integral of light energy, useful for noise reduction in astronomy). Simple image formation model: 0 <= f(x,y) < infinity.",
        examTipsAr: [
          "الـ Single sensing element يحتاج حركة في اتجاهين (x و y)، والـ Sensor strip يحتاج حركة في اتجاه واحد متعامد، والـ Sensor array (CCD) لا يحتاج لأي حركة.",
          "الأشرطة الدائرية (Ring sensor strips) هي الأساس لأجهزة الأشعة المقطعية (CAT imaging)."
        ]
      },
      {
        id: "2.3-part1",
        code: "2.3 (A)",
        titleEn: "Image Sampling, Quantization & Matrix Representation",
        titleAr: "أخذ العينات والتكميم وتمثيل الصور الرقمية وحساب المساحة",
        pages: [26, 27, 28, 29, 30, 31, 32],
        summaryAr: "تحويل البيانات المستشعرة المتصلة إلى صورة رقمية يتطلب عمليتين: Sampling (تقطيع الإحداثيات) و Quantization (تقطيع الشدة)، وتُمثل الصورة كمصفوفة M×N نقطة أصلها (0,0) في أعلى اليسار.",
        contentAr: [
          "🔹 **الفرق بين Sampling و Quantization (صـ 26):**\nالصورة المتصلة $f$ قد تكون متصلة في الإحداثيات $(x, y)$ وفي السعة (Amplitude). لتحويلها إلى صورة رقمية نحتاج عمليتين:\n- **Sampling (أخذ العينات):** تحويل قيم الإحداثيات المكانية إلى قيم رقمية متقطعة (Digitizing the coordinate values).\n- **Quantization (التكميم):** تحويل قيم السعة/الشدة إلى قيم رقمية متقطعة (Digitizing the amplitude values).\n*(ملحوظة هامة من صـ 27: دقة التكميم تعتمد بشدة على محتوى الضوضاء Noise content في الإشارة بجانب عدد المستويات المتقطعة)*.",
          "🔹 **طرق تمثيل الصورة الرقمية الثلاثة (Representing Digital Images - Figure 2.7 صـ 29):**\n1. **3-D Surface Plot:** رسم الدالة كسطح ثلاثي الأبعاد $(x, y, z)$ حيث $z$ هي الشدة.\n2. **Visual Intensity Array:** كما تظهر على شاشة الكمبيوتر أو الصورة الفوتوغرافية.\n3. **2-D Numerical Array (Matrix):** مصفوفة أعداد حقيقية حجمها $M \\times N$ (حيث $M$ عدد الصفوف Rows و $N$ عدد الأعمدة Columns) وهي المستخدمة في المعالجة بالحاسوب.",
          "🔹 **نظام الإحداثيات ومركز الصورة (Coordinate Convention & Image Center - صـ 30-31):**\n- **نقطة الأصل (Origin):** تقع في **أعلى اليسار (Top-Left corner)** عند $(x, y) = (0, 0)$، ويمتد المحور $x$ الموجب **لأسفل (Downward - يمثل الصفوف $r$)** والمحور $y$ الموجب **لليمين (Right - يمثل الأعمدة $c$)**.\n- مدى الإحداثيات: $x = 0, 1, \\dots, M-1$ و $y = 0, 1, \\dots, N-1$ (بينما بعض اللغات مثل MATLAB تبدأ الفهرسة من 1 بدلاً من 0).\n- **إحداثيات مركز الصورة (Center coordinates):** نحصل عليها بقسمة $M$ و $N$ على 2 والتقريب للأصغر باستخدام دالة الـ Floor (سواء كانت $M, N$ زوجية أو فردية):\n$$\\text{Center} = \\left(\\lfloor M/2 \\rfloor, \\lfloor N/2 \\rfloor\\right)$$\n*مثال الكتاب (صـ 31):* صورة بحجم $1023 \\times 1024$ مركزها هو $(\\lfloor 1023/2 \\rfloor, \\lfloor 1024/2 \\rfloor) = (511, 512)$.",
          "🔹 **مستويات الشدة، التباين، وحساب عدد البتات (Intensity Levels, Contrast & Storage - صـ 31):**\n- عدد مستويات الشدة المتقطعة $L$ يكون قوة صحيحة للعدد 2:\n$$L = 2^k \\quad \\text{في المدى } [0, L-1]$$\n- **المدى الديناميكي (Dynamic Range):** يحدد أقل وأعلى مستوى شدة يمكن للنظام تمثيله. الصورة ذات المدى الديناميكي العالي يكون لها **تباين عالٍ (High contrast)**، والصورة ذات المدى المنخفض تظهر باهتة رمادية (**Dull, washed-out gray look**).\n- **التباين (Image Contrast):** هو الفرق في الشدة بين أعلى وأقل مستوى شدة في الصورة، و**نسبة التباين (Contrast ratio)** هي النسبة بين هاتين الكميتين.\n- **عدد البتات اللازمة لتخزين الصورة ($b$):**\n$$b = M \\times N \\times k \\quad (\\text{وعندما } M=N \\text{ تكون } b = N^2 k)$$"
        ],
        textbookEn: "Digitizing the coordinate values is called sampling. Digitizing the amplitude values is called quantization. Origin of an image is at the top left corner (0,0), with positive x-axis extending downward (rows) and positive y-axis extending to the right (columns). The center of an M x N image is (floor(M/2), floor(N/2)); e.g., for 1023 x 1024 it is (511, 512). L = 2^k levels in [0, L-1]. Image contrast is the difference between highest and lowest intensity levels; contrast ratio is their ratio. Number of bits b = M x N x k.",
        examTipsAr: [
          "انتبه جداً في الامتحان: المحور x في الكتاب يتجه لأسفل (يمثل الصفوف Rows) والمحور y يتجه لليمين (يمثل الأعمدة Columns)!",
          "احفظ مثال المركز في الكتاب: صورة 1023×1024 مركزها هو (511, 512)."
        ]
      },
      {
        id: "2.3-part2",
        code: "2.3 (B)",
        titleEn: "Resolution, Image Types, File Sizes & Interpolation",
        titleAr: "الدقة المكانية ودقة الشدة، أنواع الصور الأربعة، أحجام الملفات، والاستيفاء",
        pages: [32, 33, 34, 35, 36, 37, 38, 39, 40, 41],
        summaryAr: "الدقة المكانية تقيس أصغر تفصيلة مرئية لكل وحدة مسافة (مثل dpi)، ودقة الشدة تقيس أصغر تغير في الشدة (ونقصها يسبب False Contouring)، مع دراسة الأنواع الأربعة للصور وطرق الـ Interpolation الثلاثة.",
        contentAr: [
          "🔹 **الدقة المكانية ودقة الشدة (Spatial and Intensity Resolution - صـ 32-35):**\n- **Spatial Resolution (الدقة المكانية):** مقياس لأصغر تفصيلة يمكن تمييزها في الصورة (Smallest discernible detail)، وتُقاس بـ أزواج الخطوط لكل وحدة مسافة (Line pairs per unit distance) أو النقاط/البكسلات لكل وحدة مسافة مثل **dpi (dots per inch)**.\n  - *هام جداً:* ذكر حجم الصورة وحده (مثل $1024 \\times 1024$ بكسل) **ليس بياناً ذا معنى (Not a meaningful statement)** للدقة المكانية بدون ذكر الأبعاد المكانية! والحد الأدنى المعتاد لطباعة الكتب هو **300 dpi** (مثال الساعة الكرونومتر بـ 930, 300, 150, 72 dpi).\n- **Intensity Resolution (دقة الشدة):** أصغر تغير يمكن تمييزه في مستوى الشدة، وعادة يُشار إليها بعدد البتات $k$ (الأشهر **8 bits**، وتُستخدم 16 bits في بعض التطبيقات، و10 أو 12 bits أقل شيوعاً، بينما 32 bits نادرة).\n- **ظاهرة الكنتور الكاذب (False Contouring - Figure 2.11 صـ 34):**\n  عند تقليل مستويات الشدة (من 256 إلى 2) مع ثبات الدقة المكانية، تظهر هياكل تشبه خطوط الكنتور الطبوغرافية في المناطق الناعمة بسبب عدم كفاية مستويات الشدة. تبدأ بالظهور بشكل طفيف جداً عند 32 مستوى، وتكون **واضحة ومزعجة جداً عند 16 مستوى أو أقل (16 or fewer levels)**.",
          "🔹 **الأنواع الأربعة الأساسية للصور الرقمية (Types of Digital Images - صـ 36-38):**\n1. **Binary Image (صورة ثنائية):** كل بكسل أبيض أو أسود فقط ($0$ أو $1$)، يحتاج **1 bit per pixel** (مناسب للنصوص، البصمات، المخططات المعمارية).\n2. **Greyscale Image (صورة تدرج رمادي):** كل بكسل درجة رمادي من $0$ (أسود) إلى $255$ (أبيض)، يحتاج **8 bits = 1 byte per pixel**.\n3. **True Color or RGB Image (صورة ملونة حقيقية):** كل بكسل له 3 قيم (Red, Green, Blue) كل منها من $0$ إلى $255$ (أكثر من 16 مليون لون)، وتُمثل ككومة (**Stack of three matrices**) وتحتاج **24 bits = 3 bytes per pixel**.\n4. **Indexed Image (صورة ملونة مفهرسة):** تحتوي على جدول ألوان (**Color map / Color palette**)، وقيمة كل بكسل هي **فهرس (Index)** يشير لمكان اللون في الجدول وليس قيمة اللون نفسها! إذا كان عدد الألوان $\\le 256$ لوناً (مثل صيغة **CompuServe GIF**)، يحتاج كل بكسل 1 byte فقط للفهرس.",
          "🔹 **حساب أحجام ملفات الصور ومسألة الـ 1000 كلمة (Image File Sizes - صـ 38-39):**\nلصورة بحجم $512 \\times 512$ بدون ضغط (باعتبار $1\\text{ KB} = 1000\\text{ bytes}$ و $1\\text{ MB} = 10^6\\text{ bytes}$):\n- **Binary:** $512 \\times 512 \\times 1\\text{ bit} = 262,144\\text{ bits} = 32,768\\text{ bytes} = 32.768\\text{ KB} = 0.033\\text{ MB}$.\n- **Greyscale:** $512 \\times 512 \\times 1\\text{ byte} = 262,144\\text{ bytes} = 262.14\\text{ KB} = 0.262\\text{ MB}$.\n- **Color (RGB):** $512 \\times 512 \\times 3\\text{ bytes} = 786,432\\text{ bytes} = 786.43\\text{ KB} = 0.786\\text{ MB}$.\n- **\"A picture is worth one thousand words\" (صـ 39):**\n  بفرض أن الكلمة 10 حروف ASCII والحرف 8 bits $\\leftarrow$ $1000 \\times 10 \\times 8 = 80,000\\text{ bits}$.\n  هذا يعادل: صورة Binary بحجم $283 \\times 283$، أو Greyscale بحجم $100 \\times 100$، أو RGB بحجم $58 \\times 58$.",
          "🔹 **استيفاء الصور (Image Interpolation - صـ 39-41):**\nهو استخدام بيانات معروفة لتقدير القيم في مواقع غير معروفة، ويُستخدم في التكبير (Zooming)، التصغير (Shrinking)، الدوران (Rotating)، والتصحيح الهندسي:\n1. **Nearest Neighbor Interpolation:** يعطي الموقع الجديد شدة أقرب بكسل له في الصورة الأصلية (بسيط لكنه يسبب تشوهاً شديداً للحواف المستقيمة Severe distortion of straight edges).\n2. **Bilinear Interpolation:** يستخدم **أقرب 4 جيران (4 nearest neighbors)** بالمعادلة $v(x, y) = ax + by + cxy + d$.\n3. **Bicubic Interpolation:** يستخدم **أقرب 16 جاراً (16 nearest neighbors)** بالمعادلة $v(x, y) = \\sum_{i=0}^3 \\sum_{j=0}^3 a_{ij} x^i y^j$، وهو الأفضل في الحفاظ على التفاصيل الدقيقة والمعيار القياسي في **Adobe Photoshop** و **Corel Photopaint**."
        ],
        textbookEn: "Spatial resolution must be stated with respect to spatial units (e.g., 300 dpi minimum for book publishing). False contouring is caused by insufficient intensity levels in smooth areas (objectionable at 16 or fewer levels). Four image types: Binary (1 bit), Greyscale (8 bits/1 byte), True color RGB (24 bits/3 bytes, stack of 3 matrices), Indexed (pixel value is an index into a color map/palette, e.g., GIF with <=256 colors). Interpolation: Nearest neighbor (1 neighbor, distorts straight edges), Bilinear (4 neighbors, v=ax+by+cxy+d), Bicubic (16 neighbors, Photoshop standard).",
        examTipsAr: [
          "احفظ أرقام مسألة 'A picture is worth 1000 words': 80,000 bits = 283×283 Binary = 100×100 Greyscale = 58×58 RGB!",
          "Bicubic interpolation يستخدم 16 جاراً، Bilinear يستخدم 4 جيران، Nearest Neighbor يستخدم جاراً واحداً."
        ]
      },
      {
        id: "2.4",
        code: "2.4",
        titleEn: "Some Basic Relationships Between Pixels",
        titleAr: "العلاقات الأساسية بين البكسلات (الجيران، التجاور، المسارات، المناطق، الحدود والحواف)",
        pages: [41, 42, 43, 44],
        summaryAr: "دراسة الجيران N4, ND, N8، أنواع التجاور الثلاثة (4, 8, m-adjacency)، الاتصال والمناطق (Connected components & Regions)، والفرق الحاسم بين الحدود (Boundary) والحافة (Edge).",
        contentAr: [
          "🔹 **جيران البكسل (Neighbors of a Pixel $p(x, y)$ - صـ 41):**\n- **4-Neighbors $N_4(p)$:** جاران أفقيان وجاران رأسيان: $(x+1, y), (x-1, y), (x, y+1), (x, y-1)$.\n- **Diagonal Neighbors $N_D(p)$:** الجيران الأربعة القطريون: $(x+1, y+1), (x+1, y-1), (x-1, y+1), (x-1, y-1)$.\n- **8-Neighbors $N_8(p)$:** اتحاد الـ 4 جيران والقطريين: $N_8(p) = N_4(p) \\cup N_D(p)$.\n- **الجوار المفتوح والمغلق (Open vs. Closed Neighborhood):** يكون الجوار **مغلقاً (Closed)** إذا تضمن البكسل $p$ نفسه، ويكون **مفتوحاً (Open)** إذا لم يتضمن $p$.",
          "🔹 **التجاور (Adjacency: 4-, 8-, and m-adjacency - صـ 41-42):**\nلتكن $V$ مجموعة قيم الشدة المستخدمة لتعريف التجاور (مثلاً $V = \\{1\\}$ في الصور الثنائية):\n1. **4-adjacency:** البكسلان $p$ و $q$ (بقيم من $V$) متجاوران 4-adjacent إذا كان $q \\in N_4(p)$.\n2. **8-adjacency:** البكسلان $p$ و $q$ (بقيم من $V$) متجاوران 8-adjacent إذا كان $q \\in N_8(p)$.\n3. **m-adjacency (Mixed adjacency - التجاور المختلط):** البكسلان $p$ و $q$ (بقيم من $V$) متجاوران m-adjacent إذا تحقق:\n   - **(a)** $q \\in N_4(p)$، **أو (OR)**\n   - **(b)** $q \\in N_D(p)$ **و (AND)** المجموعة $N_4(p) \\cap N_4(q)$ **لا تحتوي على أي بكسلات قيمها من $V$**.\n   - *الهدف من m-adjacency:* تعديل الـ 8-adjacency لإزالة الغموض وتعدد المسارات (Eliminate ambiguities).",
          "🔹 **المسارات، الاتصال، والمناطق (Paths, Connectivity, and Regions - صـ 42-43):**\n- **المسار الرقمي (Digital path / curve):** تتابع من البكسلات المتميزة من $(x_0, y_0)$ إلى $(x_n, y_n)$ حيث $n$ هو **طول المسار (Length of the path)**، وإذا كان $(x_0, y_0) = (x_n, y_n)$ يسمى **مساراً مغلقاً (Closed path)**.\n- **Connected in $S$:** يتصل $p$ و $q$ في المجموعة الجزئية $S$ إذا وُجد مسار بينهما يتكون بالكامل من بكسلات في $S$.\n- **Connected Component & Connected Set:** مجموعة كل البكسلات المتصلة بـ $p$ في $S$ تسمى **مركبة متصلة (Connected component)**. وإذا كان لـ $S$ مركبة واحدة فقط متصلة، تسمى $S$ **مجموعة متصلة (Connected set)**.\n- **Region (المنطقة $R$):** تسمى $R$ منطقة إذا كانت **مجموعة متصلة (Connected set)**. منطقتان $R_i, R_j$ متجاورتان (Adjacent) إذا كان اتحادهما يشكل مجموعة متصلة، وإلا فهما منفصلتان (**Disjoint**).\n- **Foreground & Background:** اتحاد كل المناطق $R_u$ يسمى **المقدمة (Foreground)**، ومكملتها $(R_u)^c$ تسمى **الخلفية (Background)**.",
          "🔹 **الحدود الداخلية والخارجية مقابل الحواف (Boundaries vs. Edges - صـ 43-44):**\n- **Boundary (Border / Contour - الحدود):** هي مجموعة البكسلات في المنطقة $R$ التي لها جار واحد على الأقل في الخلفية (Complement of $R$). كقاعدة عامة، يُعرف التجاور بين نقاط المنطقة والخلفية باستخدام **8-connectivity**.\n- **Inner Border vs. Outer Border:** التعريف السابق يسمى **الحد الداخلي (Inner border)** (وهو جزء من المنطقة $R$ وقد لا يشكل مساراً مغلقاً كما في خط سمكه بكسل واحد Fig. 2.16f)، بينما **الحد الخارجي (Outer border)** هو الحد المناظر في الخلفية وتستخدمه خوارزميات تتبع الحدود لضمان مسار مغلق دائماً.\n- **الفرق الجوهري بين Boundary و Edge (صـ 44 - سؤال امتحانات شهير جداً):**\n  - **Boundary (الحد):** يشكل مساراً مغلقاً حول منطقة محدودة، فهو **مفهوم شامل (\"Global\" concept)**.\n  - **Edge (الحافة):** تتكون من بكسلات تتجاوز قيم مشتقاتها (Derivative values) عتبة محددة، فهي **مفهوم محلي (\"Local\" concept)** يعتمد على قياس عدم استمرارية مستوى الشدة عند نقطة."
        ],
        textbookEn: "N4(p): 4 horizontal/vertical neighbors; ND(p): 4 diagonal neighbors; N8(p) = N4(p) U ND(p). Neighborhood is closed if it contains p, open otherwise. m-adjacency eliminates 8-adjacency ambiguities: q in N4(p), OR (q in ND(p) and N4(p) intersect N4(q) has no pixels with values from V). R is a region if R is a connected set. Boundary (inner border) of R is the set of pixels in R adjacent to pixels in the complement of R (outer border is in the background and guarantees a closed path). Boundary of a finite region forms a closed path ('global' concept), whereas an edge is formed from pixels with derivative values exceeding a threshold ('local' concept).",
        examTipsAr: [
          "سؤال مقارنة متكرر جداً: Boundary هو Global concept يشكل مساراً مغلقاً، بينما Edge هو Local concept يعتمد على المشتقة (Derivative) عند نقطة.",
          "لضمان أن تتبع الحدود (Border-following algorithms) يعطي مساراً مغلقاً دائماً، نستخدم الـ Outer boundary وليس الـ Inner boundary."
        ]
      }
    ]
  },
  {
    id: 3,
    number: "Chapter 3",
    titleEn: "Intensity Transformations and Spatial Filtering",
    titleAr: "الفصل الثالث: تحويلات الشدة والفلترة المكانية",
    pages: "Pages 45 – 92",
    pageRange: [45, 92],
    icon: "fa-sliders",
    color: "#f59e0b",
    badge: "أكبر وأهم فصل في الميدتيرم (Gamma, Histogram Equalization, Convolution, Laplacian, Sobel, Median)",
    overviewAr: "الفصل الأهم والأكبر في الميدتيرم (48 صفحة)! يشرح المعالجة في المجال المكاني g(x,y)=T[f(x,y)]، معالجة النقطة الواحدة s=T(r) (الصورة السالبة Negative، اللوغاريتمية Log، قوانين القوى Gamma، الدوال الخطية المتقطعة Contrast Stretching, Intensity Slicing, Bit-Plane Slicing)، معالجة وتسوية الهيستوجرام (Histogram Equalization مع المثال الرقمي الكامل Table 3.1)، الفلترة المكانية الخطية والفرق بين الارتباط (Correlation) والالتفاف (Convolution)، فلاتر التنعيم (Box & Gaussian Lowpass)، فلاتر زيادة الحدة بالمشتقة الثانية (Laplacian) و Unsharp Masking / Highboost والمشتقة الأولى (Gradient: Roberts & Sobel)، اشتقاق الفلاتر من Lowpass، والفلاتر غير الخطية الترتيبية (Median, Max, Min).",
    overviewEn: "The largest and most exam-intensive chapter! Covers spatial domain processing g(x,y)=T[f(x,y)], point processing s=T(r) (Negatives, Log, Power-Law Gamma, Piecewise Linear: Contrast Stretching, Intensity-Level Slicing, Bit-Plane Slicing), Histogram Processing & Histogram Equalization (with complete numerical Example 3.4 / Table 3.1), Linear Spatial Filtering, Spatial Correlation vs. Convolution, Smoothing Lowpass Filters (Box & Gaussian), Sharpening Highpass Filters (1st vs. 2nd derivatives, Laplacian, Unsharp Masking & Highboost, Gradient: Roberts & Sobel), deriving Highpass/Bandreject/Bandpass from Lowpass filters, and Order-Statistic Nonlinear Filters (Median, Max, Min).",
    cheatSheet: {
      titleAr: "ملخص ليلة الامتحان الشامل والقوانين — شابتر 3 (Cheat Sheet)",
      titleEn: "Chapter 3 Complete Midterm Cheat Sheet & Formulas",
      keyFormulas: [
        {
          name: "Spatial Domain Operator & Point Processing (صـ 45-46)",
          formula: "g(x, y) = T[f(x, y)] \\quad \\xrightarrow{1\\times 1\\text{ neighborhood}} \\quad s = T(r)",
          descAr: "حيث r شدة البكسل في الصورة الأصلية و s شدة البكسل في الصورة الناتجة. عندما يكون الجوار 1×1 تسمى معالجة النقطة (Point processing).",
          descEn: "T is an operator on f defined over a neighborhood of (x,y). Smallest neighborhood is 1×1, yielding point processing s = T(r)."
        },
        {
          name: "1. Image Negative (الصورة السالبة - صـ 47)",
          formula: "s = L - 1 - r",
          descAr: "تعكس مستويات الشدة في المدى [0, L-1]. ممتازة لتعزيز التفاصيل البيضاء أو الرمادية المدفونة داخل مناطق مظلمة مهيمنة (مثل صور الماموجرام الطبي).",
          descEn: "Reverses intensity levels in [0, L-1]. Enhances white or gray detail embedded in dominant dark regions (e.g., digital mammogram)."
        },
        {
          name: "2. Log Transformation (التحويل اللوغاريتمي - صـ 48)",
          formula: "s = c \\log(1 + r)",
          descAr: "تمدد المدى الضيق من القيم المظلمة إلى مدى أوسع، وتضغط القيم الساطعة. أهم خاصية لها هي ضغط المدى الديناميكي الكبير جداً (مثل طيف فورييه Fourier spectrum من 0 إلى 1.5×10^6 ليصبح من 0 إلى 6.2).",
          descEn: "Expands dark pixels while compressing higher-level values. Key characteristic: compresses the dynamic range of images with large variations (e.g., Fourier spectrum)."
        },
        {
          name: "3. Power-Law (Gamma) Transformation (تحويل جاما - صـ 49-50)",
          formula: "s = c r^\\gamma \\quad \\left(\\text{Gamma Correction: } s = r^{1/\\gamma}\\right)",
          descAr: "عندما γ < 1 تفتّح الصورة المظلمة (مثل MRI العمود الفقري γ=0.4)، وعندما γ > 1 تغمّق الصورة الباهتة الفاتحة (Washed-out aerial image γ=3,4,5). شاشات CRT لها γ بين 1.8 و 2.5 (تظهر أغمق)، فنصححها بـ s = r^(1/2.5) = r^0.4.",
          descEn: "γ < 1 expands dark levels (brightens dark images); γ > 1 compresses dark levels (darkens washed-out images). CRT monitors have γ = 1.8 to 2.5; corrected using s = r^(1/γ)."
        },
        {
          name: "4. Bit-Plane Slicing & Reconstruction (تشريح مستويات البت - صـ 56-58)",
          formula: "\\text{Plane } n \\text{ weight} = 2^{n-1} \\quad (\\text{Plane 8} \\to 128,\\; \\text{Plane 7} \\to 64,\\; \\dots)",
          descAr: "الصورة 8-bit تتكون من 8 مستويات ثنائية (من Plane 1 الأقل أهمية LSB إلى Plane 8 الأكثر أهمية MSB وعتبته بين 127 و 128). أعلى 4 مستويات (8, 7, 6, 5) تحتوي على أهم التفاصيل البصرية وتخزينها يوفر 50% من المساحة!",
          descEn: "8th bit plane obtained by thresholding 0..127 -> 0 and 128..255 -> 1. Reconstructed by multiplying nth plane by 2^(n-1). Top 4 planes save 50% storage."
        },
        {
          name: "5. Normalized Histogram & Histogram Equalization (تسوية الهيستوجرام - صـ 58-61)",
          formula: "p_r(r_k) = \\frac{n_k}{MN}, \\quad \\sum_{k=0}^{L-1} p_r(r_k) = 1, \\quad s_k = T(r_k) = (L - 1) \\sum_{j=0}^{k} p_r(r_j)",
          descAr: "تحويل يعتمد على دالة التوزيع التراكمي (CDF) لجعل التوزيع الاحتمالي للشدة منتظماً (Uniform PDF = 1/(L-1)) مما يوزع الإضاءة ويعزز التباين تلقائياً بدون تدخل المستخدم.",
          descEn: "Maps input intensity r_k to output intensity s_k using the cumulative sum of probabilities (CDF), rounding s_k to the nearest integer in [0, L-1]."
        },
        {
          name: "6. Linear Spatial Correlation vs. Convolution (الارتباط والالتفاف - صـ 68-69)",
          formula: "\\text{Correlation } (w \\star f)(x,y) = \\sum_{s=-a}^{a} \\sum_{t=-b}^{b} w(s,t) f(x+s, y+t) \\\\ \\text{Convolution } (w \\ast f)(x,y) = \\sum_{s=-a}^{a} \\sum_{t=-b}^{b} w(s,t) f(x-s, y-t)",
          descAr: "الالتفاف (Convolution) هو نفس الارتباط (Correlation) ولكن بعد تدوير الفلتر (Kernel) بزاوية 180 درجة! يتساويان إذا كان الفلتر متماثلاً حول مركزه (Symmetric). Padding الأساسي = (m-1)/2، والـ Full Padding = m-1.",
          descEn: "Convolution is correlation with the kernel rotated by 180°. If the kernel is symmetric about its center, both yield the exact same result."
        },
        {
          name: "7. Gaussian Lowpass Filter & Kernel Size Rule (فلتر جاوس - صـ 73)",
          formula: "w(s, t) = K e^{-\\frac{s^2 + t^2}{2\\sigma^2}}, \\quad \\text{Smallest Odd Kernel Size} = \\lceil 6\\sigma \\rceil \\times \\lceil 6\\sigma \\rceil",
          descAr: "فلتر جاوس هو الفلتر الوحيد المتماثل دائرياً (Isotropic) والقابل للفصل (Separable) في نفس الوقت! حجمه القياسي هو أقرب رقم فردي لـ 6σ × 6σ (مثلاً عند σ=3.5 يكون 21×21، وعند σ=7 يكون 43×43).",
          descEn: "Gaussian kernels are the ONLY circularly symmetric (isotropic) kernels that are also separable. Standard kernel size is the smallest odd integer >= 6σ × 6σ."
        },
        {
          name: "8. First & Second Order Digital Derivatives (المشتقات الرقمية - صـ 76)",
          formula: "\\frac{\\partial f}{\\partial x} = f(x+1) - f(x), \\qquad \\frac{\\partial^2 f}{\\partial x^2} = f(x+1) + f(x-1) - 2f(x)",
          descAr: "المشتقة الأولى تنتج حواف سميكة (Thick edges) على المنحدرات (Ramps)، بينما المشتقة الثانية تنتج حافة مزدوجة بسمك بكسل واحد يفصلها صفر (Zero crossing) وتبرز التفاصيل الدقيقة بشكل أفضل بكثير!",
          descEn: "1st derivative is nonzero along ramps (thick edges); 2nd derivative is zero along ramps and produces a double edge separated by a zero crossing (better for fine detail)."
        },
        {
          name: "9. The Laplacian Sharpening (فلتر لابلاس - صـ 78-80)",
          formula: "\\nabla^2 f = f(x+1,y) + f(x-1,y) + f(x,y+1) + f(x,y-1) - 4f(x,y) \\\\ g(x, y) = f(x, y) + c\\,\\nabla^2 f(x, y)",
          descAr: "أبسط مؤثر مشتقة متماثل الاتجاه (Isotropic). مجموع معاملات الفلتر = صفر دائماً. إذا كان معامل المركز سالباً (-4 أو -8) نضع c = -1، وإذا كان موجباً (+4 أو +8) نضع c = +1.",
          descEn: "Simplest isotropic derivative operator. Kernel coefficients sum to 0. Sharpened image g = f + c*Laplacian(f), where c = -1 for negative center (-4 or -8) and c = +1 for positive center."
        },
        {
          name: "10. Unsharp Masking & Highboost Filtering (صـ 82-83)",
          formula: "g_{\\text{mask}}(x, y) = f(x, y) - \\bar{f}(x, y), \\qquad g(x, y) = f(x, y) + k\\,g_{\\text{mask}}(x, y)",
          descAr: "حيث f̄ هي الصورة المنعمة (Blurred). عندما k = 1 تسمى Unsharp Masking، وعندما k > 1 تسمى Highboost Filtering (وإذا كبرت k جداً مثل 4.5 تظهر هالات سوداء Dark halos حول الحواف).",
          descEn: "Subtract blurred image from original to get mask, then add k * mask to original. k = 1 is unsharp masking; k > 1 is highboost filtering; k < 1 reduces mask contribution."
        },
        {
          name: "11. The Gradient — Roberts & Sobel Operators (الميل - صـ 85-87)",
          formula: "M(x, y) = \\|\\nabla f\\| = \\sqrt{g_x^2 + g_y^2} \\approx |g_x| + |g_y|",
          descAr: "حساب gx و gy خطي، لكن حساب المقدار M(x,y) غير خطي (بسبب التربيع والجذر أو القيمة المطلقة). Roberts يستخدم فلاتر 2×2 قطرية، و Sobel يستخدم فلاتر 3×3 بوزن 2 في المنتصف لتحقيق تنعيم للضوضاء.",
          descEn: "Gradient vector points in direction of greatest rate of change. Magnitude M(x,y) is nonlinear. Roberts uses 2×2 cross differences; Sobel uses 3×3 kernels with weight 2 in center for smoothing."
        }
      ],
      comparisons: [
        {
          titleAr: "مقارنة المشتقة الأولى والمشتقة الثانية في الصور الرقمية (صـ 76-77) — سؤال ميدتيرم مؤكد!",
          titleEn: "First-Order vs. Second-Order Digital Derivatives (Page 76)",
          headers: ["المنطقة في الصورة (Image Feature)", "First Derivative (المشتقة الأولى)", "Second Derivative (المشتقة الثانية)"],
          rows: [
            ["1. مناطق الشدة الثابتة (Constant Intensity)", "Must be ZERO (صفر)", "Must be ZERO (صفر)"],
            ["2. بداية ونهاية التغير السلمي أو المنحدر (Onset & End of Step/Ramp)", "Must be NONZERO at the onset (غير صفرية عند البداية)", "Must be NONZERO at BOTH onset and end (غير صفرية عند البداية والنهاية وتغير إشارتها)"],
            ["3. على طول المنحدر الثابت (Along Intensity Ramps)", "Must be NONZERO (غير صفرية - تنتج حواف سميكة Thick edges)", "Must be ZERO (صفر - تنتج حافة مزدوجة بسمك بكسل واحد وبينهما Zero crossing)"]
          ]
        },
        {
          titleAr: "مقارنة الفلاتر المكانية (Box vs. Gaussian vs. Laplacian vs. Sobel vs. Median)",
          titleEn: "Summary of Spatial Filters in Chapter 3",
          headers: ["اسم الفلتر (Filter)", "النوع (Type)", "مجموع المعاملات / القاعدة", "الاستخدام الأساسي والمميزات"],
          rows: [
            ["Box Filter", "Linear Lowpass (Smoothing)", "مجموع المعاملات = 1 (مقسوم على mn)", "تنعيم بسيط وقابل للفصل (Rank=1)، لكنه يفضل الاتجاهات المتعامدة ولا يحاكي عدسات الكاميرا."],
            ["Gaussian Filter", "Linear Lowpass (Smoothing)", "مجموع المعاملات = 1 (موزون بالمسافة من المركز)", "الوحيد المتماثل دائرياً (Isotropic) والقابل للفصل (Separable) معاً! حجمه ⌈6σ⌉×⌈6σ⌉."],
            ["Laplacian Filter", "Linear Highpass (Sharpening - 2nd Derivative)", "مجموع المعاملات = 0 (المركز -4 أو -8 أو +4 أو +8)", "متماثل الاتجاه (Isotropic) عند 90° (أو 45° مع الأقطار)، يبرز التفاصيل الدقيقة، ويُجمع مع الصورة الأصلية."],
            ["Sobel / Roberts (Gradient)", "Nonlinear Magnitude of 1st Derivative", "مجموع معاملات gx و gy = 0", "كشف الحواف والعيوب الصناعية (مثل عيوب العدسات اللاصقة) وإزالة الخلفية المتدرجة ببطء."],
            ["Median Filter", "Nonlinear Order-Statistic (50th Percentile)", "ترتيب البكسلات وأخذ الوسيط (الـ 5 في 3×3 والـ 13 في 5×5)", "أفضل فلتر لإزالة ضوضاء الملح والفلفل (Salt-and-Pepper / Impulse noise) مع ضبابية أقل بكثير من الفلاتر الخطية!"],
            ["Max / Min Filters", "Nonlinear Order-Statistic (100th / 0th Percentile)", "Max = أكبر قيمة (100th)، Min = أصغر قيمة (0th)", "Max يكتشف ألمع النقاط (Brightest points)، و Min يكتشف أغمق النقاط (Darkest points)."]
          ]
        }
      ],
      goldenPointsAr: [
        "شروط دالة تسوية الهيستوجرام T(r): يجب أن تكون تزايدية رتيبة (Monotonically increasing) للحفاظ على ترتيب الشدة ومنع انعكاس الألوان، وتنقل المدى [0, L-1] إلى [0, L-1].",
        "الارتباط (Correlation) ليس إبدالياً ولا تجميعياً (Neither commutative nor associative)، بينما الالتفاف (Convolution) إبدالي وتجميعي ($w_1 * w_2 * f$).",
        "عند عمل Correlation لفلتر $w$ مع نبضة وحدة متقطعة (Discrete unit impulse $\\delta$) ينتج نسخة من الفلتر مقلوبة $180^\\circ$، أما عند عمل Convolution مع $\\delta$ فينتج نسخة طبق الأصل من الفلتر!",
        "تجميع البكسلات في فلتر مجموع معاملاته يساوي صفراً (مثل Laplacian و Sobel) يؤدي إلى أن مجموع كل بكسلات الصورة الناتجة يساوي صفراً أيضاً (وتظهر قيم سالبة).",
        "يمكن اشتقاق فلاتر Highpass و Bandreject و Bandpass من فلاتر Lowpass: $H_{HP} = 1 - H_{LP}$ (وفي المجال المكاني نطرح فلتر Lowpass من Unit Impulse)، و $H_{BP} = 1 - H_{BR}$."
      ]
    },
    sections: [
      {
        id: "3.1-3.3",
        code: "3.1, 3.2 & 3.3",
        titleEn: "Basics of Spatial Domain & Intensity Transformation Functions",
        titleAr: "أساسيات المجال المكاني ودوال تحويل الشدة (Negative, Log, Gamma, Piecewise Linear)",
        pages: [45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58],
        summaryAr: "المعالجة في المجال المكاني تتعامل مباشرة مع بكسلات الصورة g(x,y)=T[f(x,y)]، وتنقسم إلى تحويلات الشدة (Point processing s=T(r)) والفلترة المكانية (Neighborhood processing).",
        contentAr: [
          "🔹 **أساسيات المجال المكاني (Spatial Domain Basics - صـ 45-47):**\nيشير مصطلح **Spatial domain** إلى مستوى الصورة نفسه (مقابل Transform domain). المعادلة الأساسية هي:\n$$g(x, y) = T[f(x, y)]$$\nحيث $T$ مؤثر معرف على جوار (Neighborhood) حول النقطة $(x, y)$ يتحرك من بكسل لآخر.\nعندما يكون حجم الجوار **$1 \\times 1$ (أصغر جوار ممكن)**، تعتمد $g$ فقط على قيمة $f$ عند نفس النقطة وتسمى **معالجة النقطة (Point processing)** وتُكتب بصورة مبسطة:\n$$s = T(r)$$\nحيث $r$ هي شدة الدخل و $s$ هي شدة الخرج.",
          "🔹 **1. الصورة السالبة (Image Negatives - صـ 47-48):**\n$$s = L - 1 - r$$\nتعكس مستويات الشدة في المدى $[0, L-1]$. تُستخدم لتعزيز التفاصيل البيضاء أو الرمادية المدفونة في مناطق مظلمة مهيمنة في الحجم (مثال الكتاب: صورة أشعة الثدي الرقمية **Digital Mammogram** في Fig. 3.4).",
          "🔹 **2. التحويلات اللوغاريتمية (Log Transformations - صـ 48-49):**\n$$s = c \\log(1 + r)$$\nتمدد المدى الضيق من القيم المنخفضة (المظلمة) في الدخل إلى مدى أوسع في الخرج، وتضغط القيم العالية (والعكس صحيح للتحويل العكسي Inverse log).\n**أهم خاصية لها:** ضغط المدى الديناميكي (Compresses the dynamic range) للصور ذات التفاوت الهائل في القيم، مثل **طيف فورييه (Fourier spectrum - Fig. 3.5)** الذي تتراوح قيمه من $0$ إلى $1.5 \\times 10^6$ وعند تطبيق اللوغاريتم ($c=1$) يصبح المدى من $0$ إلى $6.2$ فتظهر كل التفاصيل المخفية!",
          "🔹 **3. تحويلات قوانين القوى / جاما (Power-Law / Gamma Transformations - صـ 49-52):**\n$$s = c r^\\gamma$$\n- **عندما $\\gamma < 1$ (قيم كسرية):** تمدد القيم المظلمة وتفتح الصورة (مثل مثال الكتاب **Example 3.1 Fig. 3.8**: صورة الرنين المغناطيسي لكسر العمود الفقري **MRI of fractured human spine** بـ $\\gamma = 0.6, 0.4, 0.3$؛ كانت أفضل نتيجة عند $\\gamma = 0.4$، بينما عند $\\gamma = 0.3$ بدأ التباين يقل وتظهر الصورة باهتة Washed-out).\n- **عندما $\\gamma > 1$:** تضغط القيم المظلمة وتغمق الصورة الفاتحة الباهتة (مثل مثال الكتاب **Example 3.2 Fig. 3.9**: الصورة الجوية الباهتة **Washed-out aerial image** بـ $\\gamma = 3.0, 4.0, 5.0$ حيث ظهرت مدارج المطار بوضوح عالٍ).\n- **تصحيح جاما (Gamma Correction):** أجهزة العرض والالتقاط والطباعة تتبع قانون أسّي؛ مثلاً شاشات **CRT** لها استجابة أسّية بـ $\\gamma$ من **1.8 إلى 2.5** مما يجعل الصور أغمق من المقصود. لتصحيح شاشة $\\gamma = 2.5$ نطبق تحويلاً مسبقاً:\n$$s = r^{1/2.5} = r^{0.4}$$",
          "🔹 **4. الدوال الخطية المتقطعة (Piecewise Linear Transformation Functions - صـ 53-58):**\nميزتها أنها يمكن أن تكون معقدة بشكل اختياري، وعيبها أنها تتطلب مدخلات أكثر من المستخدم:\n- **A. Contrast Stretching (مط التباين - Fig. 3.10):** تتحكم النقطتان $(r_1, s_1)$ و $(r_2, s_2)$ في شكل المنحنى (بشرط $r_1 \\le r_2$ و $s_1 \\le s_2$ لتكون الدالة وحيدة القيمة وتزايدية رتيبة Single-valued and monotonically increasing):\n  - إذا كان $r_1 = s_1$ و $r_2 = s_2$: دالة خطية لا تغير الشدة (Identity).\n  - إذا كان $r_1 = r_2, s_1 = 0, s_2 = L-1$: تصبح **دالة عتبة (Thresholding function)** تنتج صورة ثنائية (Binary image) (مثلاً عند $r_1 = r_2 = m$ حيث $m$ متوسط الشدة).\n  - إذا كان $(r_1, s_1) = (r_{\\min}, 0)$ و $(r_2, s_2) = (r_{\\max}, L-1)$: تمط التباين خطياً لكامل المدى $[0, L-1]$.\n- **B. Intensity-Level Slicing (تشريح مستويات الشدة - Fig. 3.11 & 3.12):** إبراز مدى معين $[A, B]$ من الشدة (مثل الأوعية الدموية في صورة **Aortic angiogram**):\n  1. جعل المدى $[A, B]$ أبيض وكل القيم الأخرى سوداء (ينتج صورة ثنائية لدراسة شكل التدفق).\n  2. تفتيح (أو تغميق) المدى $[A, B]$ مع ترك باقي مستويات الشدة كما هي بدون تغيير.\n- **C. Bit-Plane Slicing (تشريح مستويات البت - Fig. 3.13–3.15):**\n  تفكيك الصورة 8-bit إلى 8 مستويات ثنائية من **Plane 1 (الأقل أهمية LSB)** إلى **Plane 8 (الأكثر أهمية MSB)**.\n  - نحصل على المستوى الثامن بعتبة تحول القيم $0..127 \\to 0$ والقيم $128..255 \\to 1$.\n  - مثال الكتاب: حدود الصورة رمادية بقيمة $194$ وتمثيلها الثنائي هو `11000010`.\n  - **إعادة بناء الصورة (Reconstruction):** يُضرب المستوى رقم $n$ في الثابت $2^{n-1}$ (المستوى 8 في 128، المستوى 7 في 64، المستوى 6 في 32، المستوى 5 في 16) ثم تُجمع. تخزين أعلى 4 مستويات فقط (8, 7, 6, 5) يعيد بناء الصورة بتفاصيل مقبولة جداً ويوفر **50% من مساحة التخزين**!"
        ],
        textbookEn: "Spatial domain: g(x,y) = T[f(x,y)]. Point processing (1x1 neighborhood): s = T(r). Image negative: s = L - 1 - r. Log transformation: s = c log(1+r) (compresses dynamic range, e.g., Fourier spectrum). Power-law: s = c r^gamma (CRT gamma 1.8-2.5, corrected with s = r^(1/gamma)). Piecewise linear: Contrast stretching ((r1,s1), (r2,s2); r1=r2 gives thresholding), Intensity-level slicing (binary or preserving background), Bit-plane slicing (8 planes; plane n multiplied by 2^(n-1); top 4 planes save 50% storage).",
        examTipsAr: [
          "للتحويل من صورة 8-bit إلى Bit-plane 8 (MSB)، نستخدم Threshold يضع القيم من 0 إلى 127 بـ 0، والقيم من 128 إلى 255 بـ 1.",
          "لإعادة بناء الصورة من الـ Bit planes، نضرب المستوى رقم n في 2^(n-1): أي المستوى 8 في 128، والمستوى 7 في 64."
        ]
      },
      {
        id: "3.4",
        code: "3.4",
        titleEn: "Histogram Processing & Histogram Equalization",
        titleAr: "معالجة وتسوية الهيستوجرام (مع المثال الرقمي الكامل Table 3.1)",
        pages: [58, 59, 60, 61, 62, 63],
        summaryAr: "الهيستوجرام يحسب تكرار أو احتمالية كل مستوى شدة في الصورة، وتسوية الهيستوجرام (Histogram Equalization) تحول الصورة آلياً لتوزيع شدة شبه منتظم يعزز التباين لأقصى درجة.",
        contentAr: [
          "🔹 **تعريف الهيستوجرام غير المطبع والمطبع (Unnormalized vs. Normalized Histogram - صـ 58-59):**\nلصورة رقمية بها $L$ مستوى شدة $r_k \\in [0, L-1]$:\n- **Unnormalized Histogram:** $h(r_k) = n_k$ (حيث $n_k$ هو عدد البكسلات التي لها شدة $r_k$، وتسمى تقسيمات التدريج **Histogram bins**).\n- **Normalized Histogram:**\n$$p(r_k) = \\frac{h(r_k)}{MN} = \\frac{n_k}{MN}$$\nحيث $MN$ إجمالي عدد البكسلات، ومجموع كل قيم $p(r_k)$ يساوي **1 دائماً** ($\\sum p(r_k) = 1$)، وهي تمثل تقديراً لاحتمالات ظهور مستويات الشدة.",
          "🔹 **الأشكال الأربعة الأساسية للهيستوجرام (Four Basic Image Types - Figure 3.16 صـ 59):**\n1. **Dark image (صورة مظلمة):** تتركز أعمدة الهيستوجرام في الجانب الأيسر (المنخفض/المظلم).\n2. **Light image (صورة ساطعة):** تتركز أعمدة الهيستوجرام في الجانب الأيمن (المرتفع/الفاتح).\n3. **Low-contrast image (صورة منخفضة التباين):** هيستوجرام ضيق جداً (Narrow histogram) متجمع في المنتصف.\n4. **High-contrast image (صورة عالية التباين):** هيستوجرام عريض يغطي مدى واسعاً من التدريج بتوزيع شبه متساوٍ.",
          "🔹 **تسوية الهيستوجرام (Histogram Equalization / Linearization - صـ 59-61):**\nنفترض أن دالة التحويل $s = T(r)$ تحقق شرطين:\n- **(a)** $T(r)$ دالة تزايدية رتيبة (Monotonically increasing) في الفترة $0 \\le r \\le L-1$.\n- **(b)** $0 \\le T(r) \\le L-1$ للفترة $0 \\le r \\le L-1$.\nفي الحالة المتصلة: $s = T(r) = (L-1) \\int_0^r p_r(w)\\,dw$ (وهو دالة التوزيع التراكمي **CDF**)، مما يعطي كثافة احتمالية منتظمة للخرج $p_s(s) = \\frac{1}{L-1}$.\n**المعادلة المتقطعة (Discrete Form - صـ 61) التي نحل بها المسائل:**\n$$s_k = T(r_k) = (L - 1) \\sum_{j=0}^{k} p_r(r_j) = \\frac{L - 1}{MN} \\sum_{j=0}^{k} n_j \\qquad k = 0, 1, 2, \\dots, L - 1$$",
          "🔹 **المثال الرقمي الكامل في الكتاب (EXAMPLE 3.4 & Table 3.1 - صـ 61-62) — مهم جداً للميدتيرم!**\nصورة **3-bit** ($L = 2^3 = 8$ مستويات من $0$ إلى $7$) بحجم $64 \\times 64$ بكسل ($MN = 4096$):\n- $r_0 = 0$: $n_0 = 790 \\implies p_r(r_0) = 0.19 \\implies s_0 = 7 \\times (0.19) = 1.33 \\xrightarrow{\\text{round}} \\mathbf{1}$\n- $r_1 = 1$: $n_1 = 1023 \\implies p_r(r_1) = 0.25 \\implies s_1 = 7 \\times (0.19 + 0.25) = 7 \\times 0.44 = 3.08 \\xrightarrow{\\text{round}} \\mathbf{3}$\n- $r_2 = 2$: $n_2 = 850 \\implies p_r(r_2) = 0.21 \\implies s_2 = 7 \\times 0.65 = 4.55 \\xrightarrow{\\text{round}} \\mathbf{5}$\n- $r_3 = 3$: $n_3 = 656 \\implies p_r(r_3) = 0.16 \\implies s_3 = 7 \\times 0.81 = 5.67 \\xrightarrow{\\text{round}} \\mathbf{6}$\n- $r_4 = 4$: $n_4 = 329 \\implies p_r(r_4) = 0.08 \\implies s_4 = 7 \\times 0.89 = 6.23 \\xrightarrow{\\text{round}} \\mathbf{6}$\n- $r_5 = 5$: $n_5 = 245 \\implies p_r(r_5) = 0.06 \\implies s_5 = 7 \\times 0.95 = 6.65 \\xrightarrow{\\text{round}} \\mathbf{7}$\n- $r_6 = 6$: $n_6 = 122 \\implies p_r(r_6) = 0.03 \\implies s_6 = 7 \\times 0.98 = 6.86 \\xrightarrow{\\text{round}} \\mathbf{7}$\n- $r_7 = 7$: $n_7 = 81 \\implies p_r(r_7) = 0.02 \\implies s_7 = 7 \\times 1.00 = 7.00 \\xrightarrow{\\text{round}} \\mathbf{7}$\n**ملاحظة هامة:** أنتج التحويل **5 مستويات متميزة فقط** هي $\\{1, 3, 5, 6, 7\\}$! حيث تجمعت بكسلات $r_3, r_4$ في القيمة $6$ بعدد $(656+329) = 985$ بكسل، وتجمعت بكسلات $r_5, r_6, r_7$ في القيمة $7$ بعدد $(245+122+81) = 448$ بكسل."
        ],
        textbookEn: "Unnormalized histogram: h(r_k) = n_k. Normalized histogram: p(r_k) = n_k / MN (sum over all k is 1). Histogram equalization discrete formula: s_k = T(r_k) = (L-1) * sum_{j=0}^k p_r(r_j). In Example 3.4 (3-bit, L=8, 64x64, MN=4096), s_0=1.33->1, s_1=3.08->3, s_2=4.55->5, s_3=5.67->6, s_4=6.23->6, s_5=6.65->7, s_6=6.86->7, s_7=7.00->7, yielding 5 distinct output levels {1, 3, 5, 6, 7}.",
        examTipsAr: [
          "تدرب جيداً على جدول تسوية الهيستوجرام (Table 3.1): اضرب المجموع التراكمي للاحتمالات في (L-1) وليس في L! ثم قرّب لأقرب عدد صحيح، واجمع عدد البكسلات للمستويات التي ذهبت لنفس الرقم الجديد."
        ]
      },
      {
        id: "3.5-3.6",
        code: "3.5 & 3.6",
        titleEn: "Fundamentals of Spatial Filtering & Smoothing (Lowpass) Filters",
        titleAr: "أساسيات الفلترة المكانية (Correlation vs. Convolution) وفلاتر التنعيم (Box & Gaussian)",
        pages: [63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75],
        summaryAr: "الفلترة الخطية تحسب مجموع حاصل الضرب بين الفلتر w والصورة f، مع التفرقة الدقيقة بين الارتباط والالتفاف، ودراسة فلاتر التنعيم Box و Gaussian.",
        contentAr: [
          "🔹 **ميكانيكا الفلترة المكانية الخطية (Mechanics of Linear Spatial Filtering - صـ 64-65):**\nالفلتر الخطي ينفذ عملية **مجموع حاصل الضرب (Sum-of-products)** بين الصورة $f$ ونواة الفلتر **Filter kernel $w$** (ويسمى أيضاً Mask, Template, أو Window). نركز على الفلاتر ذات الأبعاد الفردية $m = 2a + 1$ و $n = 2b + 1$ لأن لها مركزاً واحداً واضحاً في $(0, 0)$.",
          "🔹 **الفرق بين Spatial Correlation و Spatial Convolution (صـ 65-70):**\n1. **Correlation (الارتباط $w \\star f$):** تحريك مركز الفلتر فوق الصورة وحساب مجموع الضرب مباشرة:\n$$(w \\star f)(x, y) = \\sum_{s=-a}^{a} \\sum_{t=-b}^{b} w(s, t) f(x + s, y + t)$$\n   - عند عمل Correlation لفلتر $w$ مع **نبضة وحدة متقطعة (Discrete unit impulse $\\delta$)** تحتوي على 1 واحد والباقي أصفار، تكون النتيجة **نسخة من الفلتر $w$ ولكن مدورة بزاوية $180^\\circ$**!\n   - الـ Correlation **ليس إبدالياً ولا تجميعياً** (Neither commutative nor associative).\n2. **Convolution (الالتفاف $w \\ast f$):** هو نفس عملية الـ Correlation تماماً **ما عدا تدوير الفلتر مسبقاً بزاوية $180^\\circ$** قبل حساب مجموع الضرب:\n$$(w \\ast f)(x, y) = \\sum_{s=-a}^{a} \\sum_{t=-b}^{b} w(s, t) f(x - s, y - t)$$\n   - عند عمل Convolution لفلتر $w$ مع نبضة وحدة $\\delta$، نحصل على **نسخة طبق الأصل من الفلتر $w$** عند موقع النبضة.\n   - **متى يتساوى الـ Correlation والـ Convolution؟** عندما تكون قيم الفلتر **متماثلة حول مركزه (Symmetric about its center)**.\n   - الـ Convolution **إبدالي وتجميعي**، لذا عند فلترة الصورة على مراحل متتالية بـ $w_1, w_2, \\dots, w_Q$ يمكن دمجها في فلتر واحد $w = w_1 \\ast w_2 \\ast \\dots \\ast w_Q$.\n3. **الحشو بالأصفار (Zero Padding - صـ 68-69):**\n   - لفلتر حجمه $m \\times n$، نحتاج حشواً أدنى قدره **$(m-1)/2$ صفوف** أعلى وأسفل، و **$(n-1)/2$ أعمدة** يميناً ويساراً.\n   - أما للحصول على **Extended / Full Correlation or Convolution** (بحيث يزور كل عنصر من الفلتر كل بكسل في الصورة)، نزيد الحشو إلى **$(m-1)$** صفاً و **$(n-1)$** عموداً، ويكون حجم المصفوفة الكاملة الناتجة هو $S_v \\times S_h = (M + m - 1) \\times (N + n - 1)$.",
          "🔹 **فلاتر التنعيم / التمرير المنخفض (Smoothing / Lowpass Spatial Filters - صـ 70-75):**\nتُستخدم لتقليل الانتقالات الحادة في الشدة، وتطبيقاتها: (1) تقليل الضوضاء (Noise reduction)، (2) التنعيم قبل إعادة أخذ العينات لتقليل التشوه (Reduce aliasing)، (3) تقليل التفاصيل غير المهمة الأصغر من الفلتر، (4) تنعيم الكنتور الكاذب (False contours).\n- **1. Box Filter Kernels (فلاتر الصندوق - صـ 71-72):**\n  مصفوفة $m \\times n$ كل معاملاتها $1$ مضروبة في ثابت تطبيع **$1/(mn)$**. الغرض من التطبيع (جعل مجموع المعاملات = 1) له سببان:\n  1. متوسط منطقة ذات شدة ثابتة يبقى مساوياً لنفس الشدة في الصورة المفلترة.\n  2. منع إدخال انحياز (Prevent bias) بحيث يتساوى مجموع بكسلات الصورة الأصلية والمفلترة.\n  - رتبة مصفوفة الـ Box kernel هي **Rank = 1** لأن كل صفوفها وأعمدتها متطابقة، مما يعني أنها **قابلة للفصل (Separable)**.\n  - **عيوب الـ Box Filter:** تقريب ضعيف لخصائص ضبابية العدسات (Defocused lens)، ويفضل التضبيب في الاتجاهات المتعامدة (Perpendicular directions)، واستخدام Zero padding معه ينتج إطاراً أسود/رمادياً داكناً حول حواف الصورة (Dark-border artifact).\n- **2. Lowpass Gaussian Filter Kernels (فلاتر جاوس - صـ 72-75):**\n$$w(s, t) = K e^{-\\frac{s^2 + t^2}{2\\sigma^2}} = K e^{-\\frac{r^2}{2\\sigma^2}}$$\n  - **الميزة الذهبية (صـ 73):** فلاتر جاوس هي **الفلاتر الوحيدة المتماثلة دائرياً (Circularly symmetric / Isotropic) والقابلة للفصل (Separable) في نفس الوقت**!\n  - لكي يعطي فلتر جاوس نفس درجة التضبيب لفلتر Box، يجب أن يكون أكبر حجماً لأن أوزانه تتناقص بالابتعاد عن المركز.\n  - **قاعدة الحجم القياسي لفلتر جاوس:** أقرب عدد صحيح فردي لـ **$\\lceil 6\\sigma \\rceil \\times \\lceil 6\\sigma \\rceil$** (مثلاً عند $\\sigma = 3.5$ الحجم $21 \\times 21$، وعند $\\sigma = 7$ الحجم $43 \\times 43$، واستخدام حجم أكبر من $6\\sigma$ مثل $85 \\times 85$ لا يضيف أي تضبيب ملحوظ!)."
        ],
        textbookEn: "Correlation slides w over f; correlating w with a discrete unit impulse yields w rotated by 180°. Convolution pre-rotates w by 180°; convolving w with a unit impulse yields an exact copy of w. Standard zero padding for m x n kernel is (m-1)/2 rows and (n-1)/2 columns; full convolution uses (m-1) and (n-1). Box filter has all 1s normalized by 1/(mn) (Rank 1, separable, but directional). Gaussian kernels w(s,t) = K exp(-(s^2+t^2)/(2*sigma^2)) are the ONLY circularly symmetric (isotropic) kernels that are also separable; standard size is smallest odd integer >= 6*sigma x 6*sigma.",
        examTipsAr: [
          "معلومة امتحانات شهيرة جداً: الفلتر الوحيد الذي يجمع بين كونه Isotropic (Circularly symmetric) و Separable هو: Gaussian Filter!",
          "احفظ قاعدة حجم فلتر جاوس: أصغر عدد فردي أكبر من أو يساوي 6σ × 6σ (مثلاً لو σ = 5 يبقى 6×5 = 30 فالحجم الفردي هو 31×31 كما في مثال 3.8 صـ 84!)."
        ]
      },
      {
        id: "3.7-3.9",
        code: "3.7, 3.8 & 3.9",
        titleEn: "Sharpening Filters (Laplacian, Unsharp, Gradient) & Order-Statistic Filters",
        titleAr: "فلاتر زيادة الحدة (المشتقات، لابلاس، Unsharp Masking، Sobel) والفلاتر غير الخطية (Median)",
        pages: [75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92],
        summaryAr: "التنعيم يكافئ التكامل بينما زيادة الحدة (Sharpening) تكافئ التفاضل (المشتقات الأولى والثانية)، بالإضافة إلى اشتقاق الفلاتر من Lowpass والفلاتر غير الخطية الترتيبية وعلى رأسها فلتر الوسيط Median filter.",
        contentAr: [
          "🔹 **أساسيات المشتقات الرقمية لزيادة الحدة (Digital Derivatives - صـ 75-78):**\nبما أن التنعيم (Averaging) يناظر التكامل (Integration)، فإن زيادة الحدة (Sharpening) تتحقق بالتفاضل المكاني (**Spatial differentiation**).\n- **شروط المشتقة الأولى $\\frac{\\partial f}{\\partial x} = f(x+1) - f(x)$:**\n  1. صفر في مناطق الشدة الثابتة (Zero in constant intensity).\n  2. غير صفرية عند بداية التغير السلمي أو المنحدر (Nonzero at onset of step or ramp).\n  3. غير صفرية على طول المنحدرات (Nonzero along ramps) $\\implies$ لذلك تنتج **حواف سميكة (Thick edges)**.\n- **شروط المشتقة الثانية $\\frac{\\partial^2 f}{\\partial x^2} = f(x+1) + f(x-1) - 2f(x)$:**\n  1. صفر في مناطق الشدة الثابتة.\n  2. غير صفرية عند بداية **ونهاية** التغير السلمي أو المنحدر (وتغير إشارتها بين البداية والنهاية مكونة **Zero crossing**).\n  3. **صفر على طول المنحدرات (Zero along intensity ramps)** $\\implies$ تنتج حافة مزدوجة بسمك بكسل واحد يفصلها أصفار، ولذلك **المشتقة الثانية تعزز التفاصيل الدقيقة أفضل بكثير من المشتقة الأولى**!",
          "🔹 **1. المشتقة الثانية لزيادة الحدة — مؤثر لابلاس (The Laplacian - صـ 78-82):**\nهو أبسط مؤثر مشتقة متماثل الاتجاه (Simplest isotropic derivative operator):\n$$\\nabla^2 f = \\frac{\\partial^2 f}{\\partial x^2} + \\frac{\\partial^2 f}{\\partial y^2} = f(x+1, y) + f(x-1, y) + f(x, y+1) + f(x, y-1) - 4f(x, y)$$\n- **الأربع نوى القياسية للابلاس (Figure 3.25 صـ 80):**\n  - بدون الأقطار (متماثل عند مضاعفات $90^\\circ$): المركز **$-4$** وأربعة جيران $1$ (أو عكس الإشارة: المركز **$+4$** وأربعة جيران $-1$).\n  - بإضافة الأقطار (متماثل عند مضاعفات $45^\\circ$ ويعطي حدة أقوى كما في صورة القمر Fig. 3.26d): المركز **$-8$** وثمانية جيران $1$ (أو المركز **$+8$** وثمانية جيران $-1$).\n- **معادلة زيادة الحدة بلابلاس:**\n$$g(x, y) = f(x, y) + c\\,\\nabla^2 f(x, y)$$\nحيث **$c = -1$** إذا كان معامل المركز سالباً ($-4$ أو $-8$)، و **$c = +1$** إذا كان معامل المركز موجباً ($+4$ أو $+8$).\n- *ملاحظة:* مجموع معاملات كل فلاتر المشتقات يساوي **صفراً (Sum to zero)** حتى تعطي استجابة صفرية في المناطق الثابتة.",
          "🔹 **2. Unsharp Masking and Highboost Filtering (صـ 82-85):**\nطريقة مستخدمة في الطباعة والنشر منذ الثلاثينيات وتتلخص في 3 خطوات:\n1. تضبيب الصورة الأصلية للحصول على $\\bar{f}(x, y)$.\n2. طرح الصورة المضببة من الأصلية للحصول على القناع (Mask): $g_{\\text{mask}}(x, y) = f(x, y) - \\bar{f}(x, y)$.\n3. إضافة وزن $k$ من القناع للصورة الأصلية:\n$$g(x, y) = f(x, y) + k\\,g_{\\text{mask}}(x, y)$$\n- عند **$k = 1$**: تسمى **Unsharp masking**.\n- عند **$k > 1$**: تسمى **Highboost filtering** (تزيد الحدة بقوة، لكن إذا كانت $k$ كبيرة جداً مثل $k=4.5$ في Fig. 3.29e تسبب قيم سالبة تظهر كـ **هالات داكنة Dark halos** حول الحواف).",
          "🔹 **3. المشتقة الأولى لزيادة الحدة — الميل (The Gradient: Roberts & Sobel - صـ 85-89):**\nمتجه الميل $\\nabla f = [g_x, g_y]^T$ يشير في اتجاه أكبر معدل تغير، ومقداره (طوله) هو:\n$$M(x, y) = \\sqrt{g_x^2 + g_y^2} \\approx |g_x| + |g_y|$$\n*(حساب $g_x, g_y$ خطي، لكن حساب $M(x,y)$ غير خطي بسبب التربيع والجذر أو القيمة المطلقة)*.\n- **Roberts Cross-Gradient Operators ($2 \\times 2$):** يستخدم الفروق القطرية $g_x = (z_9 - z_5)$ و $g_y = (z_8 - z_6)$.\n- **Sobel Operators ($3 \\times 3$ - Fig. 3.30d,e):**\n  - $g_x = (z_7 + 2z_8 + z_9) - (z_1 + 2z_2 + z_3)$ (الفرق بين الصف الثالث والأول).\n  - $g_y = (z_3 + 2z_6 + z_9) - (z_1 + 2z_4 + z_7)$ (الفرق بين العمود الثالث والأول).\n  - **لماذا يستخدم Sobel الوزن 2 في المعامل الأوسط؟** لتحقيق بعض التنعيم (Smoothing) لتقليل الضوضاء عن طريق إعطاء أهمية أكبر للنقطة المركزية!",
          "🔹 **4. اشتقاق فلاتر Highpass, Bandreject, Bandpass من Lowpass (صـ 89-90):**\n- **Highpass filter:** يُحصل عليه بطرح دالة Lowpass من 1 في مجال التردد (وفي المجال المكاني: طرح نواة Lowpass من **نبضة وحدة Unit impulse** لها نفس المركز).\n- **Bandreject filter (Notch filter):** مجموع فلتر Lowpass وفلتر Highpass بترددات قطع مختلفة.\n- **Bandpass filter:** طرح فلتر Bandreject من 1 (نبضة وحدة).",
          "🔹 **5. الفلاتر غير الخطية الترتيبية (Order-Statistic Nonlinear Filters - صـ 90-92):**\nتعتمد استجابتها على ترتيب (Ranking / Sorting) البكسلات داخل الجوار واستبدال البكسل المركزي بالقيمة المحددة بالترتيب:\n- **Median Filter (فلتر الوسيط - 50th Percentile):** يستبدل البكسل المركزي بالوسيط (القيمة رقم **5** في جوار $3 \\times 3$، ورقم **13** في جوار $5 \\times 5$ بعد الترتيب التصاعدي).\n  - *مثال الكتاب (صـ 91):* القيم $(10, 20, 20, 20, 15, 20, 20, 25, 100)$ تُرتب لتصبح $(10, 15, 20, 20, \\mathbf{20}, 20, 20, 25, 100)$ فيكون الوسيط $= 20$.\n  - **أهم ميزة لفلتر الوسيط:** فعال بشكل فائق في إزالة **ضوضاء النبضات / الملح والفلفل (Impulse / Salt-and-pepper noise)** مع ضبابية أقل بكثير من فلاتر التنعيم الخطية (مثال لوحة الدوائر الإلكترونية Fig. 3.33)!\n- **Max Filter (100th Percentile):** يأخذ أكبر قيمة $R = \\max(z_k)$، ويُستخدم لإيجاد ألمع النقاط (Brightest points) أو تآكل المناطق المظلمة المجاورة للمناطق الفاتحة.\n- **Min Filter (0th Percentile):** يأخذ أصغر قيمة $R = \\min(z_k)$، ويُستخدم للغرض العكسي (إيجاد أغمق النقاط Darkest points)."
        ],
        textbookEn: "1st derivative: f(x+1)-f(x) (nonzero along ramps -> thick edges). 2nd derivative: f(x+1)+f(x-1)-2f(x) (zero along ramps, double edge with zero crossing -> better for fine detail). Laplacian: simplest isotropic derivative; kernels have center -4, -8, +4, or +8 (sum of coefficients = 0); g = f + c*Laplacian(f). Unsharp masking: g_mask = f - f_blur, g = f + k*g_mask (k=1 unsharp masking, k>1 highboost). Gradient M(x,y) = sqrt(gx^2+gy^2) approx |gx|+|gy| (nonlinear); Roberts uses 2x2 cross differences; Sobel uses 3x3 with weight 2 in center for smoothing. Highpass = Unit Impulse - Lowpass. Order-statistic (nonlinear): Median filter (50th percentile, 5th value in 3x3, 13th in 5x5, best for salt-and-pepper impulse noise), Max filter (100th percentile, brightest points), Min filter (0th percentile, darkest points).",
        examTipsAr: [
          "لماذا يضع فلتر Sobel الرقم 2 في المعامل الأوسط؟ لتحقيق بعض التنعيم (Smoothing) عبر إعطاء وزن أكبر للنقطة المركزية.",
          "في فلتر الوسيط (Median filter): القيمة المختارة في نافذة 3×3 هي القيمة رقم 5 بعد الترتيب، وفي نافذة 5×5 هي القيمة رقم 13 بعد الترتيب، وهو الأفضل على الإطلاق لضوضاء Salt-and-Pepper!"
        ]
      }
    ]
  }
];

// ===== Chapters 4–6 (post-midterm): new professor's notes, pp. 93–201 =====
// Built from predicted_essays_ch4/5/6.md (page-image verified). Essays live in js/data-essays.js.
window.DIP_CHAPTERS.push({
 "id": 4,
 "number": "Chapter 4",
 "titleEn": "Filtering in the Frequency Domain",
 "titleAr": "الفصل الرابع: الفلترة في المجال الترددي",
 "pages": "Pages 93 – 141",
 "pageRange": [
  93,
  141
 ],
 "icon": "fa-wave-square",
 "color": "#06b6d4",
 "badge": "أكتر شابتر اتسأل فيه في Quiz 1 (10 من 15 سؤال) — DFT, Centering, Padding, ILPF/GLPF/BLPF",
 "overviewAr": "الشابتر بيشرح تمثيل الصورة في المجال الترددي: الأعداد المركبة، Fourier series و Fourier transform، الـ DFT في بعد وبعدين وخواصه (Periodicity, Translation, Centering بـ $(-1)^{x+y}$, Spectrum/Phase/Power, الـ dc term)، ونظرية الـ Convolution. بعدين خطوات الفلترة الـ 8 (Padding لـ $P=2M, Q=2N$)، فلاتر الـ Lowpass (Ideal, Gaussian, Butterworth) ومشكلة الـ Ringing، فلاتر الـ Highpass والـ Laplacian والـ Unsharp masking/High-boost/High-frequency emphasis، وأخيراً الـ Bandreject/Bandpass/Notch. ⚠️ الـ Homomorphic filtering مش في المذكرة.",
 "overviewEn": "Complex numbers, Fourier series and transform, 1-D/2-D DFT and its properties (periodicity, translation, centering, spectrum, phase, power, dc term), the convolution theorem, the 8-step frequency-domain filtering procedure with padding, ideal/Gaussian/Butterworth lowpass and highpass filters, ringing, the frequency-domain Laplacian, unsharp masking, high-boost and high-frequency emphasis, and bandreject/bandpass/notch filters (pp. 93–141). Homomorphic filtering is not in the notes.",
 "cheatSheet": {
  "titleAr": "ملخص ليلة الامتحان — شابتر 4 (Frequency Domain)",
  "titleEn": "Chapter 4 Cheat Sheet & Formulas",
  "keyFormulas": [
   {
    "name": "2-D DFT / IDFT (صـ 102) — مكان الـ 1/MN (Quiz Q15)",
    "formula": "F(u,v)=\\sum_{x=0}^{M-1}\\sum_{y=0}^{N-1}f(x,y)e^{-j2\\pi(ux/M+vy/N)} \\qquad f(x,y)=\\frac{1}{MN}\\sum_{u=0}^{M-1}\\sum_{v=0}^{N-1}F(u,v)e^{j2\\pi(ux/M+vy/N)}",
    "descAr": "الـ Forward من غير أي معامل وأُس سالب، والـ Inverse فيه $1/MN$ وأُس موجب.",
    "descEn": "Forward: no scaling, negative exponent. Inverse: 1/MN, positive exponent."
   },
   {
    "name": "Polar form (صـ 95–96) — Quiz Q4 & Q13",
    "formula": "C=R+jI=|C|e^{j\\theta},\\quad |C|=\\sqrt{R^2+I^2},\\quad \\theta=\\operatorname{atan2}(I,R)",
    "descAr": "اتسأل مرتين في الكويز. مثال: $1+j2=\\sqrt5 e^{j\\,63.4^\\circ}$.",
    "descEn": "Asked twice in Quiz 1. Example: 1+j2 = √5 e^{j63.4°}."
   },
   {
    "name": "Spectrum, Phase, Power (صـ 104–105)",
    "formula": "|F|=\\sqrt{R^2+I^2},\\quad \\phi=\\arctan\\frac{I}{R},\\quad P(u,v)=|F(u,v)|^2",
    "descAr": "الـ Spectrum زوجي $|F(u,v)|=|F(-u,-v)|$ والـ Phase فردي.",
    "descEn": "Spectrum is even, phase is odd (F is conjugate symmetric)."
   },
   {
    "name": "dc term (صـ 105–106)",
    "formula": "F(0,0)=MN\\,\\bar f",
    "descAr": "متناسب مع متوسط الشدة، وغالباً أكبر قيمة في الـ Spectrum.",
    "descEn": "Proportional to the average intensity; usually the largest term."
   },
   {
    "name": "Centering (صـ 103–104) — Quiz Q9",
    "formula": "f(x,y)(-1)^{x+y}\\Leftrightarrow F(u-M/2,\\,v-N/2)",
    "descAr": "بننقل $F(0,0)$ لنص المستطيل الترددي.",
    "descEn": "Moves F(0,0) to the centre of the frequency rectangle."
   },
   {
    "name": "Padding & distance (صـ 112) — Quiz Q2 & Q7",
    "formula": "P=2M,\\ Q=2N,\\qquad D(u,v)=\\big[(u-P/2)^2+(v-Q/2)^2\\big]^{1/2}",
    "descAr": "عشان نتجنب الـ Wraparound error (الـ Convolution الدائري).",
    "descEn": "Avoids wraparound error of circular convolution."
   },
   {
    "name": "ILPF / GLPF / BLPF (صـ 113–121)",
    "formula": "H_I=\\begin{cases}1 & D\\le D_0\\\\0 & D>D_0\\end{cases}\\quad H_G=e^{-D^2/2D_0^2}\\quad H_B=\\frac{1}{1+[D/D_0]^{2n}}",
    "descAr": "عند $D=D_0$: الـ Gaussian = 0.607 (Quiz Q8) والـ Butterworth = 0.5.",
    "descEn": "At D = D0: GLPF = 0.607, BLPF = 0.5."
   },
   {
    "name": "Highpass & emphasis (صـ 124, 132–133)",
    "formula": "H_{HP}=1-H_{LP},\\qquad g=\\mathfrak{F}^{-1}\\{[k_1+k_2H_{HP}]F\\}",
    "descAr": "$k=1$ Unsharp masking، $k>1$ High-boost.",
    "descEn": "k = 1 unsharp masking, k > 1 high-boost."
   },
   {
    "name": "Frequency-domain Laplacian (صـ 130–131)",
    "formula": "H(u,v)=-4\\pi^2D^2(u,v),\\qquad g=f+c\\nabla^2 f,\\ c=-1",
    "descAr": "نفس فكرة الـ Laplacian اللي اتسأل مرتين (Q5, Q12).",
    "descEn": "Counterpart of the spatial Laplacian asked twice in Quiz 1."
   }
  ],
  "comparisons": [
   {
    "titleAr": "مقارنة ILPF vs GLPF vs BLPF (صـ 113–121) — أهم مقارنة في الشابتر",
    "titleEn": "ILPF vs GLPF vs BLPF",
    "headers": [
     "الخاصية",
     "ILPF",
     "GLPF",
     "BLPF (order n)"
    ],
    "rows": [
     [
      "القيمة عند $D_0$",
      "قفزة من 1 لـ 0",
      "$0.607$",
      "$0.5$"
     ],
     [
      "الـ Ringing",
      "شديد (Kernel شبه sinc)",
      "مفيش خالص",
      "مفيش عند n=1، بسيط عند n=2، واضح مع n الكبير"
     ],
     [
      "عملي؟",
      "لأ (Simulation بس)",
      "أيوه (الطبي)",
      "أيوه — n = 2–3 أحسن حل وسط"
     ]
    ]
   },
   {
    "titleAr": "Zero vs Mirror vs Replicate padding (صـ 112, 115, 118, 120)",
    "titleEn": "Padding types",
    "headers": [
     "النوع",
     "الفكرة",
     "النتيجة"
    ],
    "rows": [
     [
      "Zero",
      "حواف سودا (0)",
      "شريط غامق على أطراف الصورة بعد الـ LPF"
     ],
     [
      "Mirror",
      "انعكاس الصورة عند الحدود",
      "مفيش حواف سودا — اللي استخدم في الأمثلة"
     ],
     [
      "Replicate",
      "تكرار بكسلات الحدود",
      "اختيار تالت في الخطوة 2"
     ]
    ]
   }
  ],
  "goldenPointsAr": [
   "خطوات الفلترة في المجال الترددي 8 خطوات (صـ 112) — منها اتسأل Q7 و Q9.",
   "الـ Forward DFT من غير $1/MN$؛ الـ $1/MN$ على الـ Inverse بس (Q15).",
   "الـ GLPF مالوش Ringing لأن الـ IDFT بتاع Gaussian هو Gaussian (من غير Side lobes).",
   "عرض الدالة في التردد عكس عرضها في المكان (Example 4.1: أصفار الـ sinc عند مضاعفات $1/W$).",
   "كل فلاتر الـ HP بتصفّر الـ dc term، فالصورة بتفقد الـ Tonality — الحل Offset أو High-frequency emphasis.",
   "مثال البصمة: BHPF order 4 و $D_0=50$ (≈5% من البعد الأطول) ثم Thresholding.",
   "مثال الأشعة: GHPF $D_0=70$ ثم HFE ($k_1=0.5, k_2=0.75$) ثم Histogram equalization.",
   "⚠️ فخ ص 135: متطلبات الـ Bandreject مكتوبة باسم Bandpass. الـ Bandreject بيساوي 0 عند $C_0$.",
   "⚠️ الـ Homomorphic filtering مش في المذكرة — ما تذاكروش."
  ]
 },
 "sections": [
  {
   "id": "4.1-4.2",
   "code": "4.1 – 4.2",
   "titleEn": "Background: Fourier Series & Transform",
   "titleAr": "مقدمة: متسلسلة وتحويل فورير",
   "pages": [
    93,
    94,
    95
   ],
   "summaryAr": "أي دالة دورية تتكتب كمجموع Sines/Cosines (Fourier series)، والدوال غير الدورية بمساحة محدودة تتكتب كتكامل (Fourier transform)، والاتنين يرجعوا من غير فقد معلومات.",
   "contentAr": [
    "🔹 **Fourier series:** أي دالة **دورية** = مجموع Sines و/أو Cosines بترددات مختلفة كل واحد مضروب في معامل.\n🔹 **Fourier transform:** الدوال **غير الدورية** اللي المساحة تحت منحناها محدودة = **تكامل** Sines/Cosines مضروبة في Weighting function.",
    "🔹 الاتنين ممكن نرجع منهم للدالة الأصلية **من غير أي فقد معلومات**، وده اللي بيخلينا نشتغل في المجال الترددي ونرجع.\n🔹 تاريخ: Fourier اتولد 1768، الـ Memoir سنة 1807، والكتاب سنة 1822، وأول تطبيق كان انتشار الحرارة. الـ FFT ظهر أوائل الستينات."
   ],
   "textbookEn": "Any periodic function can be expressed as the sum of sines and/or cosines of different frequencies, each multiplied by a different coefficient (Fourier series). Non-periodic functions whose area under the curve is finite can be expressed as the integral of sines and/or cosines multiplied by a weighting function (Fourier transform). Both can be reconstructed completely via an inverse process with no loss of information.",
   "examTipsAr": [
    "Quiz 1 Q1 جه من الجملة دي حرفياً: الفرق بين Series (دورية/مجموع) و Transform (غير دورية/تكامل)."
   ]
  },
  {
   "id": "4.prelim",
   "code": "Preliminaries",
   "titleEn": "Complex Numbers, Continuous FT & the Box Function",
   "titleAr": "الأعداد المركبة وتحويل فورير المتصل ودالة الـ Box",
   "pages": [
    95,
    96,
    97,
    98,
    99
   ],
   "summaryAr": "الأعداد المركبة في الصورة الكارتيزية والقطبية وصيغة Euler، تحويل فورير المتصل، ومثال الـ Box function اللي تحويله sinc.",
   "contentAr": [
    "🔹 $C=R+jI$ ، $C^*=R-jI$ ، $|C|=\\sqrt{R^2+I^2}$ (طول المتجه من الأصل) و $\\theta$ (الزاوية مع المحور الحقيقي).\n🔹 Euler: $e^{j\\theta}=\\cos\\theta+j\\sin\\theta$ ⇒ $C=|C|e^{j\\theta}$. مثال: $1+j2=\\sqrt5 e^{j\\theta}$ و $\\theta=63.4^\\circ$.",
    "🔹 لازم **atan2** لأن $\\arctan(I/R)$ بيدي زوايا في $[-\\pi/2,\\pi/2]$ بس.\n🔹 $F(\\mu)=\\int f(t)e^{-j2\\pi\\mu t}dt$ و $f(t)=\\int F(\\mu)e^{j2\\pi\\mu t}d\\mu$.",
    "🔹 **Example 4.1:** تحويل Box بعرض $W$ وارتفاع $A$ هو $F(\\mu)=AW\\,\\dfrac{\\sin(\\pi\\mu W)}{\\pi\\mu W}$ (sinc). أصفاره عند $\\pm1/W,\\pm2/W,\\dots$ يعني **متناسبة عكسياً مع العرض**."
   ],
   "textbookEn": "C = R + jI; |C| = sqrt(R^2 + I^2) is the length of the vector from the origin to (R, I) and theta is the angle with the real axis. Euler: e^{jθ} = cos θ + j sin θ. The FT of a box of width W is AW sinc(μW); its zeros are inversely proportional to W.",
   "examTipsAr": [
    "الـ Polar form اتسأل مرتين (Q4 و Q13) — أقوى إشارة تكرار في الكويز.",
    "احفظ مثال $1+j2$ بالأرقام."
   ]
  },
  {
   "id": "4.3-4.5",
   "code": "4.3 – 4.5",
   "titleEn": "The 1-D and 2-D DFT",
   "titleAr": "تحويل فورير المتقطع في بعد وبعدين",
   "pages": [
    100,
    101,
    102
   ],
   "summaryAr": "تعريف الـ DFT والـ IDFT في بعد واحد وبعدين، ومثال حساب DFT لأربع عينات.",
   "contentAr": [
    "🔹 $F(u)=\\sum_{x=0}^{M-1}f(x)e^{-j2\\pi ux/M}$ و $f(x)=\\frac1M\\sum_{u=0}^{M-1}F(u)e^{j2\\pi ux/M}$.\n🔹 في 2-D: الـ $1/MN$ على الـ Inverse بس.",
    "🔹 **Example 4.2:** $f=\\{1,2,4,4\\}$ ⇒ $F(0)=11$ ، $F(1)=-3+2j$ ، $F(2)=-1$ ، $F(3)=-3-2j$."
   ],
   "textbookEn": "F(u,v) = ΣΣ f(x,y) e^{-j2π(ux/M+vy/N)}; f(x,y) = (1/MN) ΣΣ F(u,v) e^{j2π(ux/M+vy/N)}. Some books put 1/M in front of the inverse.",
   "examTipsAr": [
    "Q15: مكان الـ $1/MN$ وإشارة الأُس."
   ]
  },
  {
   "id": "4.6",
   "code": "4.6",
   "titleEn": "Properties of the 2-D DFT",
   "titleAr": "خواص الـ DFT",
   "pages": [
    102,
    103,
    104,
    105,
    106,
    107,
    108,
    109
   ],
   "summaryAr": "الـ Periodicity والـ Translation والـ Centering بـ $(-1)^{x+y}$، الـ Spectrum والـ Phase والـ Power، الـ dc term، ونظرية الـ Convolution.",
   "contentAr": [
    "🔹 **Periodicity:** $F(u,v)=F(u+k_1M,v)=F(u,v+k_2N)$ ⇒ الـ Spectrum الغير مُمركز بيبان فيه نقط منورة في **الأركان الأربعة**.\n🔹 **Centering:** $f(x,y)(-1)^{x+y}\\Leftrightarrow F(u-M/2,v-N/2)$.",
    "🔹 $|F|=\\sqrt{R^2+I^2}$ ، $\\phi=\\arctan(I/R)$ ، $P=|F|^2$. الـ Spectrum زوجي والـ Phase فردي.\n🔹 $F(0,0)=MN\\bar f$ (الـ dc term = متوسط الشدة × MN).",
    "🔹 **Convolution theorem:** $(f\\star h)\\Leftrightarrow F\\cdot H$. الضرب في الـ DFT = Convolution **دائري** ⇒ لازم Padding.\n🔹 Fig. 4.6: أصفار الـ Spectrum أقرب في الاتجاه الرأسي لأن المستطيل أطول رأسياً."
   ],
   "textbookEn": "Periodicity, translation, centering by (-1)^{x+y}, spectrum |F|, phase, power spectrum P = |F|^2, dc term F(0,0) = MN·mean(f), conjugate symmetry, and the convolution theorem (f ⋆ h ⇔ F·H, circular convolution).",
   "examTipsAr": [
    "⚠️ فخ ص 105: المذكرة كاتبة $F(u,v)=F(-u,-v)$ والصح $|F(u,v)|=|F(-u,-v)|$.",
    "⚠️ فخ ص 106: $|F(0,0)|=MN|\\bar f|$ (المتوسط مش f)."
   ]
  },
  {
   "id": "4.7",
   "code": "4.7",
   "titleEn": "Filtering Fundamentals & the 8 Steps",
   "titleAr": "أساسيات الفلترة والخطوات الثمانية",
   "pages": [
    109,
    110,
    111,
    112
   ],
   "summaryAr": "$g=\\mathrm{Real}\\{\\mathfrak F^{-1}[HF]\\}$، معنى الترددات المنخفضة والعالية، والخطوات الـ 8 بالـ Padding لـ $P=2M,Q=2N$.",
   "contentAr": [
    "🔹 الترددات المنخفضة = تغيرات بطيئة (حيطان، سما)، والعالية = حواف وضوضاء.\n🔹 الـ Offset HPF ($a=0.85$) بيحافظ على الـ dc term والـ Tonality.",
    "🔹 **الخطوات:** (1) $P=2M,Q=2N$ (2) Padding (zero/mirror/replicate) (3) ضرب في $(-1)^{x+y}$ (4) DFT (5) $H$ حقيقية ومتماثلة حوالين $(P/2,Q/2)$ (6) $G=HF$ (7) $g_p=\\mathrm{real}[\\mathfrak F^{-1}G](-1)^{x+y}$ (8) استخراج الربع العلوي الشمال $M\\times N$."
   ],
   "textbookEn": "g(x,y) = Real{IDFT[H(u,v)F(u,v)]}. Steps: pad to P = 2M, Q = 2N; multiply by (-1)^{x+y}; DFT; real symmetric H centred at (P/2, Q/2); G = HF; g_p = real(IDFT(G))·(-1)^{x+y}; extract the M×N top-left region.",
   "examTipsAr": [
    "Q7 (P = 2M) و Q9 (التمركز قبل الـ DFT وبعد الـ IDFT) و Q2 (المسافة للمركز) كلهم من هنا.",
    "⚠️ فخ ص 112: الخطوة 6 مكتوبة $0..M-1$ والصح $0..P-1$."
   ]
  },
  {
   "id": "4.8",
   "code": "4.8",
   "titleEn": "Lowpass (Smoothing) Filters: ILPF, GLPF, BLPF",
   "titleAr": "فلاتر التنعيم: المثالي والجاوسي وبتروورث",
   "pages": [
    112,
    113,
    114,
    115,
    116,
    117,
    118,
    119,
    120,
    121,
    122,
    123
   ],
   "summaryAr": "الـ ILPF بيعمل Ringing، الـ GLPF مالوش Ringing وقيمته 0.607 عند $D_0$، والـ BLPF في النص و n=2–3 أحسن اختيار. وتطبيقات: النصوص، الوشوش، صور الأقمار الصناعية.",
   "contentAr": [
    "🔹 **ILPF:** مش ممكن يتعمل بمكونات إلكترونية. Fig. 4.10: أنصاف أقطار 10, 30, 60, 160, 460 بتشيل 13.1, 7.2, 4.9, 2.4, 0.6% من الـ Power.\n🔹 الـ Ringing سببه الـ Side lobes بتاعة الـ Kernel الشبه sinc؛ الـ Lobe الأوسطاني هو اللي بيعمل Blur.",
    "🔹 **GLPF:** $e^{-D^2/2D_0^2}$ و $=0.607$ عند $D_0$ (Q8). **BLPF:** $1/(1+[D/D_0]^{2n})$ و $=0.5$ عند $D_0$.\n🔹 تطبيقات: نص قليل الدقة ($D_0=120$)، وشوش ($D_0=150,130$)، صورة قمر صناعي ($D_0=50$ للخطوط و $20$ للمعالم الكبيرة)."
   ],
   "textbookEn": "ILPF: H = 1 for D ≤ D0, else 0 (ringing). GLPF: H = e^{-D²/2D0²}, 0.607 at D0, no ringing. BLPF: H = 1/(1+[D/D0]^{2n}), 0.5 at D0; n = 2–3 is a good compromise.",
   "examTipsAr": [
    "Q8: قيمة الـ GLPF عند $D_0$ = 0.607.",
    "Q11: الـ Captions بتاعة الـ Mirror padding في الأمثلة دي."
   ]
  },
  {
   "id": "4.9",
   "code": "4.9",
   "titleEn": "Sharpening (Highpass) Filters, Laplacian, Unsharp Masking",
   "titleAr": "فلاتر التوضيح والـ Laplacian والـ Unsharp masking",
   "pages": [
    124,
    125,
    126,
    127,
    128,
    129,
    130,
    131,
    132,
    133,
    134
   ],
   "summaryAr": "$H_{HP}=1-H_{LP}$، مثال البصمة، الـ Laplacian الترددي $-4\\pi^2D^2$، والـ Unsharp masking/High-boost/High-frequency emphasis ومثال أشعة الصدر.",
   "contentAr": [
    "🔹 IHPF / GHPF $=1-e^{-D^2/2D_0^2}$ / BHPF $=1/(1+[D_0/D]^{2n})$. الـ Kernel المكاني $=\\delta-h_{LP}$.\n🔹 Example 4.7: $D_0=60$ شال ≈95% من طاقة الصورة.",
    "🔹 **Laplacian:** $H=-4\\pi^2D^2(u,v)$ و $g=f+c\\nabla^2f$ مع $c=-1$. لازم Normalization لأن القيم بتكبر جداً.\n🔹 **Unsharp/High-boost:** $g=\\mathfrak F^{-1}\\{[1+kH_{HP}]F\\}$؛ والعام $[k_1+k_2H_{HP}]$."
   ],
   "textbookEn": "H_HP = 1 − H_LP. Laplacian H = −4π²D²(u,v), g = f + c∇²f with c = −1. Unsharp masking/high-boost: g = IDFT{[1 + k·H_HP]F}; high-frequency emphasis: [k1 + k2·H_HP].",
   "examTipsAr": [
    "الـ Laplacian اتسأل مرتين في الكويز (Q5, Q12) في المكاني — ده المقابل الترددي.",
    "مثال الأشعة: $D_0=70$, $k_1=0.5$, $k_2=0.75$ ثم Histogram equalization."
   ]
  },
  {
   "id": "4.10",
   "code": "4.10",
   "titleEn": "Selective Filtering: Bandreject, Bandpass, Notch",
   "titleAr": "الفلترة الانتقائية",
   "pages": [
    134,
    135,
    136,
    137,
    138,
    139,
    140,
    141
   ],
   "summaryAr": "الـ Bandreject والـ Bandpass ($H_{BP}=1-H_{BR}$) والـ Notch ($H_{NP}=1-H_{NR}$)، ومثالي الـ Moiré وحلقات زحل.",
   "contentAr": [
    "🔹 متطلبات الـ Bandreject: قيم في $[0,1]$، **صفر عند $C_0$**، و $W$ قابلة للتحديد. الـ GBRF: $1-e^{-[(D^2-C_0^2)/(DW)]^2}$.",
    "🔹 الـ Notch لازم يكون أزواج متماثلة (Zero-phase-shift). Moiré: Butterworth notch $D_0=9$, $n=4$. زحل: مستطيل Notch رأسي ضيق."
   ],
   "textbookEn": "Bandreject requirements: values in [0,1], zero at C0, W specifiable. H_BP = 1 − H_BR; H_NP = 1 − H_NR. Notch filters must be symmetric pairs about the centre (zero phase shift).",
   "examTipsAr": [
    "⚠️ فخ ص 135: المذكرة كاتبة 'bandpass' والصح 'bandreject'.",
    "⚠️ الشابتر بينتهي هنا (ص 141) — مفيش Homomorphic."
   ]
  }
 ]
},
{
 "id": 5,
 "number": "Chapter 5",
 "titleEn": "Image Restoration and Reconstruction",
 "titleAr": "الفصل الخامس: استعادة الصور (Restoration)",
 "pages": "Pages 142 – 179",
 "pageRange": [
  142,
  179
 ],
 "icon": "fa-screwdriver-wrench",
 "color": "#ec4899",
 "badge": "ما اتسألش لا في الميد ولا في Quiz 1 — Noise PDFs, Mean & Order-Statistic, Adaptive, Inverse vs Wiener",
 "overviewAr": "الشابتر بيشرح نموذج التدهور $g=h\\star f+\\eta$ و $G=HF+N$، نماذج الضوضاء الست (Gaussian, Rayleigh, Erlang, Exponential, Uniform, Salt-and-pepper) والضوضاء الدورية، فلاتر الـ Mean الأربعة، فلاتر الـ Order-statistic، الفلترين التكيفيين (Adaptive local و Adaptive median)، الـ Notch للضوضاء الدورية، تقدير دالة التدهور بـ 3 طرق، والـ Inverse filtering والـ Wiener filtering. ⚠️ الـ Reconstruction from projections (CT) و Constrained least squares مش في المذكرة.",
 "overviewEn": "Degradation model, six noise PDFs and periodic noise, mean filters, order-statistic filters, adaptive local and adaptive median filters, notch filtering for periodic noise, estimating the degradation function, inverse filtering and Wiener filtering (pp. 142–179). Reconstruction from projections and constrained least squares are not in the notes.",
 "cheatSheet": {
  "titleAr": "ملخص ليلة الامتحان — شابتر 5 (Restoration)",
  "titleEn": "Chapter 5 Cheat Sheet & Formulas",
  "keyFormulas": [
   {
    "name": "Degradation model (صـ 142)",
    "formula": "g(x,y)=(h\\star f)(x,y)+\\eta(x,y)\\qquad G=HF+N",
    "descAr": "أساس الشابتر كله.",
    "descEn": "Foundation of the chapter."
   },
   {
    "name": "Gaussian & Rayleigh (صـ 143–144)",
    "formula": "p(z)=\\tfrac{1}{\\sqrt{2\\pi}\\sigma}e^{-\\frac{(z-\\bar z)^2}{2\\sigma^2}};\\quad \\text{Rayleigh: } \\bar z=a+\\sqrt{\\pi b/4},\\ \\sigma^2=\\tfrac{b(4-\\pi)}{4}",
    "descAr": "68% في $\\bar z\\pm\\sigma$ و 95% في $\\bar z\\pm2\\sigma$.",
    "descEn": "68% within ±σ, 95% within ±2σ."
   },
   {
    "name": "Erlang / Exponential / Uniform (صـ 144–145)",
    "formula": "\\text{Erlang: }\\bar z=\\tfrac{b}{a},\\ \\sigma^2=\\tfrac{b}{a^2};\\ \\ \\text{Exp: }\\bar z=\\tfrac1a,\\ \\sigma^2=\\tfrac1{a^2};\\ \\ \\text{Unif: }\\bar z=\\tfrac{a+b}{2},\\ \\sigma^2=\\tfrac{(b-a)^2}{12}",
    "descAr": "الـ Exponential = Erlang مع $b=1$.",
    "descEn": "Exponential is Erlang with b = 1."
   },
   {
    "name": "Salt & pepper (صـ 146–147)",
    "formula": "P=P_s+P_p,\\quad z\\in\\{0,\\ V,\\ 2^k-1\\}",
    "descAr": "⚠️ المذكرة كاتبة $2^{k-1}$ والصح $2^k-1$.",
    "descEn": "Notes write 2^{k-1}; correct is 2^k − 1."
   },
   {
    "name": "Mean filters (صـ 151–152)",
    "formula": "\\text{Contraharmonic: }\\hat f=\\frac{\\sum g^{Q+1}}{\\sum g^{Q}}\\quad (Q=0\\to\\text{arithmetic},\\ Q=-1\\to\\text{harmonic})",
    "descAr": "$Q>0$ يشيل Pepper و $Q<0$ يشيل Salt.",
    "descEn": "Q > 0 removes pepper, Q < 0 removes salt."
   },
   {
    "name": "Alpha-trimmed (صـ 156)",
    "formula": "\\hat f=\\frac{1}{mn-d}\\sum g_R(r,c),\\quad d=0\\to\\text{mean},\\ d=mn-1\\to\\text{median}",
    "descAr": "للضوضاء المختلطة (S&P + Gaussian).",
    "descEn": "For mixed noise."
   },
   {
    "name": "Adaptive local filter (صـ 160)",
    "formula": "\\hat f=g-\\frac{\\sigma_\\eta^2}{\\sigma_{S_{xy}}^2}\\big[g-\\bar z_{S_{xy}}\\big]",
    "descAr": "النسبة بتتقص لـ 1 لو $\\sigma_\\eta^2>\\sigma_{S_{xy}}^2$.",
    "descEn": "Ratio clipped to 1 if σ²η > σ²L."
   },
   {
    "name": "Inverse filter (صـ 173)",
    "formula": "\\hat F=\\frac{G}{H}=F+\\frac{N}{H}",
    "descAr": "لما $H$ صغيرة، $N/H$ بتسيطر.",
    "descEn": "N/H dominates where H is small."
   },
   {
    "name": "Wiener (صـ 175, 177)",
    "formula": "\\hat F=\\left[\\frac{1}{H}\\frac{|H|^2}{|H|^2+S_\\eta/S_f}\\right]G\\ \\approx\\ \\left[\\frac{1}{H}\\frac{|H|^2}{|H|^2+K}\\right]G",
    "descAr": "لو الضوضاء صفر بيرجع Inverse filter.",
    "descEn": "Reduces to the inverse filter when noise is zero."
   },
   {
    "name": "Turbulence model (صـ 172)",
    "formula": "H(u,v)=e^{-k(u^2+v^2)^{5/6}}",
    "descAr": "$k=0.0025$ شديد، $0.001$ متوسط، $0.00025$ خفيف.",
    "descEn": "k = 0.0025 severe, 0.001 mild, 0.00025 low."
   }
  ],
  "comparisons": [
   {
    "titleAr": "نوع الضوضاء ⟵ أنسب فلتر (من المذكرة)",
    "titleEn": "Noise type vs best filter",
    "headers": [
     "الضوضاء",
     "مصدرها",
     "أنسب فلتر"
    ],
    "rows": [
     [
      "Gaussian",
      "دوائر إلكترونية، حساسات (إضاءة ضعيفة/حرارة)",
      "Arithmetic/Geometric، Midpoint، Adaptive local"
     ],
     [
      "Uniform",
      "مولدات الأرقام العشوائية",
      "Arithmetic/Geometric، Midpoint"
     ],
     [
      "Salt & pepper",
      "Faulty switching",
      "Median (لو $<0.2$)، Adaptive median (أعلى)"
     ],
     [
      "Pepper بس",
      "—",
      "Max، Contraharmonic $Q>0$"
     ],
     [
      "Salt بس",
      "—",
      "Min، Contraharmonic $Q<0$، Harmonic"
     ],
     [
      "مختلطة",
      "—",
      "Alpha-trimmed"
     ],
     [
      "Periodic",
      "تداخل كهربي",
      "Notch في المجال الترددي"
     ]
    ]
   },
   {
    "titleAr": "Inverse vs Wiener (صـ 173–179)",
    "titleEn": "Inverse vs Wiener",
    "headers": [
     "",
     "Inverse",
     "Wiener"
    ],
    "rows": [
     [
      "بيستخدم الضوضاء؟",
      "لأ",
      "أيوه ($S_\\eta, S_f$)"
     ],
     [
      "مشكلة $H$ الصغيرة",
      "$N/H$ بتسيطر",
      "مفيش إلا لو المقام كله صفر"
     ],
     [
      "الحل العملي",
      "Cutoff radius ≈70 (Butterworth order 10)",
      "ثابت $K$ تفاعلي"
     ]
    ]
   }
  ],
  "goldenPointsAr": [
   "الـ Enhancement Subjective والـ Restoration Objective وبتستخدم معرفة مسبقة بالتدهور (ص 142).",
   "الـ Rayleigh مزاح عن الأصل ومايل لليمين؛ مفيد للـ Histograms المايلة.",
   "الـ Harmonic بينجح مع Salt ويفشل مع Pepper.",
   "اختيار إشارة $Q$ غلط في الـ Contraharmonic نتيجته كارثية (Fig. 5.9).",
   "الـ Max = 100th percentile، الـ Median = 50th، الـ Min = 0th.",
   "الـ Adaptive median: Level A يختبر هل $z_{med}$ Impulse، و Level B يختبر هل $z_{xy}$ Impulse.",
   "الـ Blind deconvolution = الترميم بدالة تدهور متقدّرة.",
   "⚠️ فخ ص 160: شرط قص النسبة مكتوب بالعكس.",
   "⚠️ مفيش CT/Radon ولا Constrained LS ولا Optimum notch في المذكرة."
  ]
 },
 "sections": [
  {
   "id": "5.1",
   "code": "Intro & 5.1",
   "titleEn": "Enhancement vs Restoration & the Degradation Model",
   "titleAr": "التحسين مقابل الاستعادة ونموذج التدهور",
   "pages": [
    142,
    143
   ],
   "summaryAr": "الـ Restoration موضوعية وبتستخدم معرفة مسبقة بالتدهور وبتطبق العملية العكسية. النموذج: $g=h\\star f+\\eta$ و $G=HF+N$.",
   "contentAr": [
    "🔹 **Enhancement:** Subjective. **Restoration:** Objective، بتعمل Model للتدهور وتطبق الـ Inverse process.",
    "🔹 لو $H$ خطي وثابت مكانياً: $g(x,y)=(h\\star f)(x,y)+\\eta(x,y)$ و $G(u,v)=H(u,v)F(u,v)+N(u,v)$.\n🔹 الأقسام 5.2–5.4: ضوضاء بس. من 5.5: الاتنين."
   ],
   "textbookEn": "Enhancement is largely subjective; restoration is largely objective and uses a priori knowledge of the degradation to apply the inverse process. g = h ⋆ f + η; G = HF + N.",
   "examTipsAr": [
    "⚠️ ص 142: 'H and I' والصح 'H and η'."
   ]
  },
  {
   "id": "5.2",
   "code": "5.2",
   "titleEn": "Noise Models (PDFs) & Periodic Noise",
   "titleAr": "نماذج الضوضاء",
   "pages": [
    143,
    144,
    145,
    146,
    147,
    148,
    149,
    150
   ],
   "summaryAr": "الـ PDFs الست بمتوسطها وتباينها، مصدر كل نوع، Example 5.1 والـ Histograms، والضوضاء الدورية كزوج Impulses في الطيف.",
   "contentAr": [
    "🔹 Gaussian، Rayleigh ($\\bar z=a+\\sqrt{\\pi b/4}$)، Erlang ($b/a$, $b/a^2$)، Exponential ($1/a$, $1/a^2$)، Uniform ($\\frac{a+b}{2}$, $\\frac{(b-a)^2}{12}$)، Salt & pepper ($P=P_s+P_p$).",
    "🔹 المصادر: Gaussian = دوائر وحساسات، Rayleigh = Range imaging، Exponential/Gamma = Laser imaging، Impulse = Faulty switching.\n🔹 Example 5.1: بس الـ Salt & pepper اللي بيتعرف بالعين (Fig. 5.4(i)).",
    "🔹 **Periodic noise:** من تداخل كهربي؛ الوحيدة اللي معتمدة على المكان؛ بتظهر كزوج Conjugate impulses في الطيف."
   ],
   "textbookEn": "Gaussian, Rayleigh, Erlang (Gamma), exponential (Erlang with b = 1), uniform and salt-and-pepper (impulse) PDFs with their means and variances; sources of each; periodic noise appears as conjugate impulse pairs in the spectrum.",
   "examTipsAr": [
    "⚠️ ص 146–147: $2^{k-1}$ والصح $2^k-1$.",
    "⚠️ ص 147: تباين الـ S&P ناقصه $-\\bar z$ في آخر حد.",
    "⚠️ ص 144: شرط Erlang $a>b$ والصح $a>0$."
   ]
  },
  {
   "id": "5.3-mean",
   "code": "5.3 (I)",
   "titleEn": "Mean Filters",
   "titleAr": "فلاتر المتوسط",
   "pages": [
    150,
    151,
    152,
    153,
    154
   ],
   "summaryAr": "Arithmetic (= Box)، Geometric (تفاصيل أقل ضياعاً)، Harmonic (Salt نعم/Pepper لأ)، Contraharmonic (Q>0 Pepper، Q<0 Salt).",
   "contentAr": [
    "🔹 $\\hat f=\\frac{1}{mn}\\sum g$ ، $\\left[\\prod g\\right]^{1/mn}$ ، $\\frac{mn}{\\sum 1/g}$ ، $\\frac{\\sum g^{Q+1}}{\\sum g^Q}$.",
    "🔹 Example 5.2: Gaussian تباين 400 ⇒ الـ Geometric أوضح. Pepper/Salt احتمال 0.1 ⇒ $Q=\\pm1.5$. Fig. 5.9: الإشارة الغلط = كارثة."
   ],
   "textbookEn": "Arithmetic, geometric, harmonic and contraharmonic mean filters. Contraharmonic: Q = 0 → arithmetic, Q = −1 → harmonic; Q > 0 removes pepper, Q < 0 removes salt; it cannot do both.",
   "examTipsAr": [
    "الحالات الخاصة $Q=0$ و $Q=-1$ مكان مثالي لـ Distractor."
   ]
  },
  {
   "id": "5.3-os",
   "code": "5.3 (II)",
   "titleEn": "Order-Statistic Filters",
   "titleAr": "فلاتر الإحصاء الترتيبي",
   "pages": [
    154,
    155,
    156,
    157,
    158
   ],
   "summaryAr": "Median (50th)، Max (100th، Pepper)، Min (0th، Salt)، Midpoint (Gaussian/Uniform)، Alpha-trimmed (مختلطة).",
   "contentAr": [
    "🔹 الـ Median ممتاز للـ Impulse مع Blur أقل من الفلاتر الخطية. التكرار الكتير بيعمل Blur.",
    "🔹 Alpha-trimmed: $d=0$ ⇒ Arithmetic، $d=mn-1$ ⇒ Median.\n🔹 Example 5.3: Uniform تباين 800 + S&P 0.1 بفلاتر 5×5 ⇒ الـ Median والـ Alpha-trimmed ($d=6$) أحسن."
   ],
   "textbookEn": "Median (50th percentile), max (100th, reduces pepper), min (0th, reduces salt), midpoint (Gaussian/uniform), alpha-trimmed mean (d = 0 → arithmetic, d = mn − 1 → median).",
   "examTipsAr": [
    "Max للـ Pepper و Min للـ Salt — سهل يتعكسوا في اختيار."
   ]
  },
  {
   "id": "5.3-adaptive",
   "code": "5.3 (Adaptive)",
   "titleEn": "Adaptive Local & Adaptive Median Filters",
   "titleAr": "الفلاتر التكيفية",
   "pages": [
    158,
    159,
    160,
    161,
    162,
    163,
    164
   ],
   "summaryAr": "الفلتر التكيفي المحلي $\\hat f=g-\\frac{\\sigma_\\eta^2}{\\sigma_L^2}(g-\\bar z_L)$ بشروطه الثلاثة، والـ Adaptive median بالمستويين A و B.",
   "contentAr": [
    "🔹 شروط الـ Adaptive local: $\\sigma_\\eta^2=0$ ⇒ $g$؛ $\\sigma_L^2\\gg\\sigma_\\eta^2$ ⇒ قريب من $g$ (حواف)؛ متساويين ⇒ المتوسط المحلي. Example 5.4: تباين 1000 و 7×7.",
    "🔹 **Level A:** لو $z_{min}<z_{med}<z_{max}$ روح B، وإلا كبّر النافذة لحد $S_{max}$. **Level B:** لو $z_{min}<z_{xy}<z_{max}$ طلّع $z_{xy}$ وإلا $z_{med}$.\n🔹 Example 5.5: $P_s=P_p=0.25$ و $S_{max}=7$."
   ],
   "textbookEn": "Adaptive local noise reduction: f̂ = g − (σ²η/σ²L)[g − z̄L], ratio clipped to 1. Adaptive median filter with levels A and B; objectives: remove impulses, smooth other noise, reduce boundary distortion.",
   "examTipsAr": [
    "⚠️ ص 160: النسبة بتتقص لـ 1 لما $\\sigma_\\eta^2>\\sigma_L^2$ (المذكرة كاتبة العكس)."
   ]
  },
  {
   "id": "5.4",
   "code": "5.4",
   "titleEn": "Periodic Noise Reduction with Notch Filters",
   "titleAr": "إزالة الضوضاء الدورية",
   "pages": [
    164,
    165,
    166,
    167,
    168,
    169
   ],
   "summaryAr": "$H_{NR}=\\prod H_kH_{-k}$، Butterworth notch بثلاث أزواج، $H_{NP}=1-H_{NR}$، ومثال القمر وصورة فلوريدا.",
   "contentAr": [
    "🔹 الـ Notch reject = حاصل ضرب Highpass filters متحركة لمراكز الـ Notches.\n🔹 Fig. 5.16: Ideal notch نصف قطره 2 بكسل. Fig. 5.18: مستطيل رأسي ضيق مع ترك المركز."
   ],
   "textbookEn": "Notch reject H_NR = Π H_k H_{−k}; notch pass H_NP = 1 − H_NR. Notches must be zero-phase-shift symmetric pairs.",
   "examTipsAr": [
    "⚠️ ص 165 بتوعد بـ Optimum notch filtering لكنه مش موجود."
   ]
  },
  {
   "id": "5.5",
   "code": "5.5",
   "titleEn": "Estimating the Degradation Function",
   "titleAr": "تقدير دالة التدهور",
   "pages": [
    170,
    171,
    172
   ],
   "summaryAr": "3 طرق: Observation ($H_s=G_s/\\hat F_s$)، Experimentation ($H=G/A$)، Modeling (Hufnagel–Stanley). والـ Blind deconvolution.",
   "contentAr": [
    "🔹 **Observation:** جزء صغير عالي التباين. **Experimentation:** تصوير نقطة ضوء (Impulse). **Modeling:** $H=e^{-k(u^2+v^2)^{5/6}}$."
   ],
   "textbookEn": "Observation, experimentation (image an impulse: H = G/A) and mathematical modeling (atmospheric turbulence). Restoring with an estimated H is called blind deconvolution.",
   "examTipsAr": [
    "⚠️ ص 172: 'Figure 5.20' والصح 5.21."
   ]
  },
  {
   "id": "5.6-5.7",
   "code": "5.6 – 5.7",
   "titleEn": "Inverse Filtering & Wiener (MMSE) Filtering",
   "titleAr": "الفلتر العكسي وفلتر Wiener",
   "pages": [
    173,
    174,
    175,
    176,
    177,
    178,
    179
   ],
   "summaryAr": "$\\hat F=G/H=F+N/H$ ومشكلة القيم الصغيرة وحلها بالـ Cutoff (≈70)، وفلتر Wiener بأشكاله الثلاثة، الـ SNR والـ MSE، وتقريب $K$.",
   "contentAr": [
    "🔹 Example 5.7: $k=0.0025$، أنصاف أقطار 40 / 70 / 85 بـ Butterworth order 10؛ 70 الأحسن.",
    "🔹 **Wiener:** يقلل $e^2=E\\{(f-\\hat f)^2\\}$؛ فرضيات: الضوضاء والصورة غير مرتبطين، واحد منهم متوسطه صفر، والتقدير خطي.\n🔹 $\\mathrm{MSE}=\\frac{1}{MN}\\sum\\sum[f-\\hat f]^2$ و $\\mathrm{SNR}=\\sum|F|^2/\\sum|N|^2$."
   ],
   "textbookEn": "Inverse filter F̂ = G/H = F + N/H; limit to a radius near the origin. Wiener filter minimizes E{(f − f̂)²}; reduces to the inverse filter when noise is zero; approximated with a constant K.",
   "examTipsAr": [
    "⚠️ رقمين معادلات 5-44 مكررين، وExample 5.9 بيستخدم '5-45'.",
    "⚠️ Example 5.9 الـ Caption بيقول Motion blur."
   ]
  }
 ]
},
{
 "id": 6,
 "number": "Chapter 6",
 "titleEn": "Image Segmentation",
 "titleAr": "الفصل السادس: تقسيم الصور (Segmentation)",
 "pages": "Pages 180 – 201",
 "pageRange": [
  180,
  201
 ],
 "icon": "fa-object-ungroup",
 "color": "#10b981",
 "badge": "ما اتسألش لا في الميد ولا في Quiz 1 — Point/Line/Edge, Sobel/Prewitt/Roberts, Canny, Thresholding, Region growing",
 "overviewAr": "الشابتر بيبدأ بالتعريف الرسمي والشروط الخمسة، بعدين التصنيف (Discontinuity vs Similarity)، كشف النقط بالـ Laplacian، كشف الخطوط بأربع Masks، كشف الحواف بالـ Gradient (Roberts, Prewitt, Sobel) و Canny بخطواته الخمسة، الـ Thresholding (Global والخوارزمية التكرارية، و Variable)، الـ Region growing والـ Split & merge، والـ Watershed. ⚠️ Otsu مذكور بالاسم بس، ومفيش LoG/Marr-Hildreth ولا Hough.",
 "overviewEn": "Formal definition (five conditions), discontinuity vs similarity, point detection (Laplacian masks), line detection (four masks), gradient edge detectors (Roberts, Prewitt, Sobel) and Canny, global/iterative and variable thresholding, region growing, split-and-merge and watershed (pp. 180–201). Otsu is named only; LoG/Marr–Hildreth and Hough are not in the notes.",
 "cheatSheet": {
  "titleAr": "ملخص ليلة الامتحان — شابتر 6 (Segmentation)",
  "titleEn": "Chapter 6 Cheat Sheet & Formulas",
  "keyFormulas": [
   {
    "name": "Segmentation conditions (صـ 180)",
    "formula": "\\bigcup_{i=1}^{n}R_i=R,\\quad R_i\\cap R_j=\\varnothing,\\quad Q(R_i)=\\text{TRUE},\\quad Q(R_i\\cup R_j)=\\text{FALSE}",
    "descAr": "+ كل $R_i$ Connected. ⚠️ $i=1..n$ مش $0..n$.",
    "descEn": "Plus each R_i is connected; i runs from 1 to n."
   },
   {
    "name": "Point detection masks (صـ 185)",
    "formula": "\\begin{bmatrix}0&-1&0\\\\-1&4&-1\\\\0&-1&0\\end{bmatrix}\\quad \\begin{bmatrix}-1&-1&-1\\\\-1&8&-1\\\\-1&-1&-1\\end{bmatrix}",
    "descAr": "Laplacian ثم Threshold.",
    "descEn": "Laplacian then threshold."
   },
   {
    "name": "Line detection (صـ 186)",
    "formula": "R(x,y)=\\max\\big(|R_1|,|R_2|,|R_3|,|R_4|\\big)>T",
    "descAr": "4 Masks: أفقي، 135°، رأسي، 45° (بترتيب Fig. 6.4).",
    "descEn": "Four masks: horizontal, 135°, vertical, 45°."
   },
   {
    "name": "Gradient (صـ 189–190)",
    "formula": "\\nabla f=\\begin{bmatrix}G_x\\\\G_y\\end{bmatrix},\\quad |\\nabla f|=\\sqrt{G_x^2+G_y^2}\\approx|G_x|+|G_y|,\\quad \\theta=\\tan^{-1}\\frac{|G_y|}{|G_x|}",
    "descAr": "⚠️ المذكرة كاتبة $\\Delta f$ والصح $\\nabla f$.",
    "descEn": "Notes write Δf; correct symbol is ∇f."
   },
   {
    "name": "Sobel (صـ 191)",
    "formula": "G_x=\\begin{bmatrix}-1&-2&-1\\\\0&0&0\\\\1&2&1\\end{bmatrix}\\quad G_y=\\begin{bmatrix}-1&0&1\\\\-2&0&2\\\\-1&0&1\\end{bmatrix}",
    "descAr": "Prewitt نفس الشكل بـ 1 بدل 2.",
    "descEn": "Prewitt has 1 instead of 2."
   },
   {
    "name": "Roberts (صـ 190)",
    "formula": "G_x=\\begin{bmatrix}-1&0\\\\0&1\\end{bmatrix}\\quad G_y=\\begin{bmatrix}0&-1\\\\1&0\\end{bmatrix}",
    "descAr": "بيفضّل الحواف القطرية؛ سريع وحساس للضوضاء.",
    "descEn": "Prefers diagonal edges; fast, noise-sensitive."
   },
   {
    "name": "Global thresholding (صـ 196–197)",
    "formula": "g=\\begin{cases}1 & f>T\\\\0 & f\\le T\\end{cases},\\quad T=\\frac{P_1+P_2}{2},\\quad T_{new}=\\frac{m_1+m_2}{2}",
    "descAr": "كرر لحد ما $\\Delta T<T_0$.",
    "descEn": "Repeat until ΔT < T0."
   }
  ],
  "comparisons": [
   {
    "titleAr": "Roberts vs Prewitt vs Sobel vs Canny (صـ 190–195)",
    "titleEn": "Edge detectors",
    "headers": [
     "",
     "Roberts",
     "Prewitt",
     "Sobel",
     "Canny"
    ],
    "rows": [
     [
      "الحجم",
      "2×2",
      "3×3",
      "3×3 (وزن 2)",
      "خوارزمية"
     ],
     [
      "السرعة",
      "أسرع",
      "سريع",
      "أبطأ من Roberts",
      "بطيء/صعب Real-time"
     ],
     [
      "الضوضاء",
      "الأكثر حساسية",
      "ضعيف مع الضوضاء",
      "أقل حساسية (تنعيم)",
      "دقيق مع الضوضاء (Gaussian)"
     ]
    ]
   },
   {
    "titleAr": "Region growing vs Split & merge (صـ 198–200)",
    "titleEn": "Region methods",
    "headers": [
     "",
     "Region growing",
     "Split & merge"
    ],
    "rows": [
     [
      "الاتجاه",
      "Bottom-up من Seeds",
      "Top-down من الصورة كلها"
     ],
     [
      "العملية",
      "ضم جيران متشابهين",
      "تقسيم لأرباع لو $Q$ FALSE ثم دمج"
     ],
     [
      "المشاكل",
      "اختيار الـ Seeds، المعيار، التكلفة العالية",
      "حدود Blocky"
     ]
    ]
   }
  ],
  "goldenPointsAr": [
   "Discontinuity = تغيرات مفاجئة (Point/Line/Edge)، Similarity = Thresholding و Region-based.",
   "أنواع الحواف: Step، Ramp، Line، Roof (بالتنعيم Step ⇐ Ramp و Line ⇐ Roof).",
   "معايير Canny الثلاثة: Detection، Localization، Number of responses.",
   "خطوات Canny: Gaussian ⇐ Gradient (Sobel) ⇐ Non-max suppression ⇐ Double threshold ⇐ Hysteresis (BLOB, 8-connected).",
   "Local thresholding: $T$ حسب الجيران. Adaptive: $T$ دالة في الإحداثيات.",
   "Watershed: المناطق الغامقة = Catchment basins والفاتحة = Watershed lines، والهدف إيجاد الـ Watershed lines.",
   "⚠️ نص Sobel في ص 191 عاكس الصفوف والأعمدة — ارسم من الشكل.",
   "⚠️ Otsu بالاسم بس، و LoG/Marr-Hildreth مش موجودين."
  ]
 },
 "sections": [
  {
   "id": "6.1",
   "code": "6.1",
   "titleEn": "Fundamentals & Formal Definition",
   "titleAr": "الأساسيات والتعريف الرسمي",
   "pages": [
    180,
    181,
    183
   ],
   "summaryAr": "التقسيم بيقسم $R$ لـ $R_1..R_n$ بخمس شروط (كامل، متصل، منفصلين، $Q$ صحيح لكل منطقة، وخاطئ لاتحاد أي منطقتين متجاورتين).",
   "contentAr": [
    "🔹 (a) $\\bigcup R_i=R$ (b) كل $R_i$ Connected (c) $R_i\\cap R_j=\\varnothing$ (d) $Q(R_i)=$TRUE (e) $Q(R_i\\cup R_j)=$FALSE للمتجاورين.",
    "🔹 مثال ص 181: منطقة ثابتة ⇐ Edge-based ينفع. منطقة Textured ⇐ نستخدم Standard deviation على Blocks 8×8 (نتيجة Blocky).\n🔹 التقسيم جزء من المستوى المتوسط والعالي، ومفيش تقنية قياسية واحدة."
   ],
   "textbookEn": "Segmentation partitions R into R1..Rn: union is R, each Ri connected, disjoint, Q(Ri) TRUE, Q(Ri ∪ Rj) FALSE for adjacent regions. Two categories: discontinuity and similarity.",
   "examTipsAr": [
    "⚠️ ص 180: $i=0..n$ والصح $1..n$.",
    "⚠️ Fig. 10.1 مش موجود في المذكرة (ص 182 فاضية)."
   ]
  },
  {
   "id": "6.2-6.3.2",
   "code": "6.2 – 6.3.2",
   "titleEn": "Classification, Point & Line Detection",
   "titleAr": "التصنيف وكشف النقط والخطوط",
   "pages": [
    184,
    185,
    186,
    187,
    188
   ],
   "summaryAr": "Fig. 6.1: Discontinuity / Thresholding / Region-based. النقط بـ Laplacian (4 أو 8) ثم Threshold. الخطوط بأربع Masks و $R=\\max|R_i|$.",
   "contentAr": [
    "🔹 **Point:** طبّق Mask Fig. 6.2 ثم Threshold. بديل: $\\max-\\min$ في الجوار > Threshold.",
    "🔹 **Line:** Masks أفقي/135°/رأسي/45°، ثم $R=\\max(|R_1|,..,|R_4|)>T$. Fig. 6.6: خط أفقي يدي 6 والرأسي يدي 0."
   ],
   "textbookEn": "Point detection: Laplacian mask then threshold. Line detection: four directional masks; R = max|Ri| > T.",
   "examTipsAr": [
    "الـ Laplacian اتسأل مرتين في الكويز (Q5, Q12) — هو نفسه Mask كشف النقط.",
    "⚠️ ترتيب 45°/135° مختلف بين Fig. 6.4 و Fig. 6.7."
   ]
  },
  {
   "id": "6.3.3",
   "code": "6.3.3",
   "titleEn": "Edge Detection: Gradient, Roberts, Prewitt, Sobel, Canny",
   "titleAr": "كشف الحواف",
   "pages": [
    188,
    189,
    190,
    191,
    192,
    193,
    194,
    195
   ],
   "summaryAr": "أنواع الحواف الأربعة، الـ Gradient (مقدار واتجاه)، Masks الـ Roberts/Prewitt/Sobel ومميزاتها، و Canny بمعاييره الثلاثة وخطواته الخمسة.",
   "contentAr": [
    "🔹 $|\\nabla f|=\\sqrt{G_x^2+G_y^2}$ و $\\theta=\\tan^{-1}(|G_y|/|G_x|)$. صورة المقدار اسمها Gradient image.",
    "🔹 Roberts 2×2 قطري وسريع وحساس للضوضاء. Prewitt 3×3 رخيص بس ضعيف مع الضوضاء. Sobel فيه 2 ⇒ تنعيم أكتر، حواف أتخن.",
    "🔹 **Canny (1986):** (1) Gaussian (2) Sobel gradient (3) Non-max suppression (4) Double threshold $L, H$ (5) Hysteresis بالـ BLOB analysis."
   ],
   "textbookEn": "Edge types: step, ramp, line, roof. Gradient magnitude and direction. Roberts (2×2, diagonal), Prewitt and Sobel (3×3; Sobel weights 2). Canny: Gaussian smoothing, Sobel gradients, non-maximum suppression, double thresholding, hysteresis edge tracking.",
   "examTipsAr": [
    "⚠️ $\\Delta f$ في المذكرة = $\\nabla f$.",
    "⚠️ جملة 'Prewitt يحل مشكلة Sobel بالتنعيم' (ص 192) غلط."
   ]
  },
  {
   "id": "6.4",
   "code": "6.4",
   "titleEn": "Thresholding",
   "titleAr": "التقسيم بالعتبة",
   "pages": [
    195,
    196,
    197
   ],
   "summaryAr": "Global: $T=(P_1+P_2)/2$ والخوارزمية التكرارية بـ $m_1,m_2$. Variable: Local (حسب الجيران) و Adaptive (دالة في الإحداثيات).",
   "contentAr": [
    "🔹 الخوارزمية: $T$ مبدئي (المتوسط) ⇐ قسّم $G_1>T$ و $G_2\\le T$ ⇐ $m_1,m_2$ ⇐ $T=(m_1+m_2)/2$ ⇐ كرر لحد $\\Delta T<T_0$.",
    "🔹 Otsu و Optimal و Multithresholding مذكورين بالاسم بس."
   ],
   "textbookEn": "Global thresholding g = 1 if f > T; T = (P1 + P2)/2 for a bimodal histogram; iterative algorithm T = (m1 + m2)/2 until ΔT < T0. Variable thresholding: local (neighbourhood) vs adaptive (function of coordinates).",
   "examTipsAr": [
    "⚠️ معادلات Otsu مش في المذكرة."
   ]
  },
  {
   "id": "6.5-6.6",
   "code": "6.5 – Watershed",
   "titleEn": "Region Growing, Split & Merge, Watershed",
   "titleAr": "نمو المناطق والتقسيم والدمج والـ Watershed",
   "pages": [
    198,
    199,
    200,
    201
   ],
   "summaryAr": "Region growing (3 شروط + خوارزمية 4 خطوات + مشاكله)، Split & merge بالـ Quadtree، والـ Watershed بفكرة الإغراق والسدود و 6 خطوات.",
   "contentAr": [
    "🔹 **Growing:** Bottom-up من Seeds؛ البكسل يتضم لو مش متخصص، وجار، والمنطقة تفضل Uniform. الخوارزمية بـ $S$ و $f_Q$ و 8-connectivity.",
    "🔹 **Split & merge:** $R_1=f$ ⇐ قسّم لأرباع لو $Q$ FALSE ⇐ ادمج المتجاورين لو $Q(R_i\\cup R_j)$ TRUE.",
    "🔹 **Watershed:** الصورة سطح طبوغرافي؛ إغراق من الـ Minima وبناء سدود؛ الخطوات: Grayscale ⇐ Gradient ⇐ Foreground ⇐ Background markers ⇐ Watershed ⇐ عرض."
   ],
   "textbookEn": "Region growing from seeds (three conditions, four-step algorithm, problems: seeds, criterion, cost). Split-and-merge with a quadtree using predicate Q. Watershed: topographic flooding with dams; goal is to find watershed lines.",
   "examTipsAr": [
    "⚠️ ص 200: المناطق الغامقة = Catchment basins مش 'watershed'."
   ]
  }
 ]
});
