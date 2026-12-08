// Comprehensive Textbook-Accurate Question Bank for Chapters 1, 2, & 3 (125+ Questions)
// Covers Theory (نظري), Numerical/Math & Laws (مسائل وقوانين), and True/False (صح وغلط)
// Every question includes English text, Arabic translation, and detailed bilingual textbook explanation with exact page numbers.

window.DIP_QUESTIONS = [
  // ============================================================================
  // CHAPTER 1: INTRODUCTION (Pages 6 – 21)
  // ============================================================================
  {
    id: "ch1_01",
    chapter: 1,
    section: "1.1",
    page: 6,
    category: "theory",
    topic: "Introduction & Scope",
    qEn: "Interest in digital image processing methods stems from which two principal application areas?",
    qAr: "ينبع الاهتمام بطرق معالجة الصور الرقمية من أي مجالين تطبيق رئيسيين؟",
    optionsEn: [
      "Improvement of pictorial information for human interpretation, and processing of image data for storage, transmission, and extraction of pictorial information",
      "Hardware manufacturing of cameras, and designing operating systems",
      "Audio signal compression, and analog television broadcasting",
      "3D game rendering only, and database indexing"
    ],
    optionsAr: [
      "تحسين المعلومات التصويرية لتفسير الإنسان، ومعالجة بيانات الصور للتخزين والنقل واستخراج المعلومات التصويرية",
      "تصنيع عتاد الكاميرات، وتصميم أنظمة التشغيل",
      "ضغط الإشارات الصوتية، والبث التلفزيوني التناظري",
      "تصيير الألعاب ثلاثية الأبعاد فقط، وفهرسة قواعد البيانات"
    ],
    answer: 0,
    expAr: "كما ورد في بداية الفصل الأول (صفحة 6 - القسم 1.1): ينبع الاهتمام بمعالجة الصور الرقمية من مجالين رئيسيين: (1) تحسين المعلومات التصويرية لتفسيرها بواسطة الإنسان، و(2) معالجة بيانات الصور لمهام مثل التخزين والنقل واستخراج المعلومات.",
    expEn: "Page 6 (Section 1.1): 'Interest in digital image processing methods stems from two principal application areas: improvement of pictorial information for human interpretation, and processing of image data for tasks such as storage, transmission, and extraction of pictorial information.'"
  },
  {
    id: "ch1_02",
    chapter: 1,
    section: "1.2",
    page: 6,
    category: "theory",
    topic: "Image Definition",
    qEn: "In the mathematical definition of an image f(x, y), what is the amplitude of f at any pair of spatial coordinates (x, y) called?",
    qAr: "في التعريف الرياضي للصورة f(x, y)، ماذا تسمى سعة الدالة (Amplitude) عند أي زوج من الإحداثيات المكانية (x, y)؟",
    optionsEn: [
      "Spatial frequency or wavelength",
      "Intensity or gray level",
      "Sampling rate or bit depth",
      "Coordinate resolution"
    ],
    optionsAr: [
      "التردد المكاني أو الطول الموجي",
      "شدة الإضاءة (Intensity) أو مستوى الرمادي (Gray level)",
      "معدل أخذ العينات أو عمق البت",
      "دقة الإحداثيات"
    ],
    answer: 1,
    expAr: "في صفحة 6 (القسم 1.2): تُعرف الصورة كدالة ثنائية الأبعاد f(x, y) حيث (x, y) هي الإحداثيات المكانية، وسعة الدالة (Amplitude) عند أي نقطة (x, y) تسمى شدة الإضاءة (Intensity) أو مستوى الرمادي (Gray level).",
    expEn: "Page 6 (Section 1.2): 'An image may be defined as a two-dimensional function, f(x, y), where x and y are spatial (plane) coordinates, and the amplitude of f at any pair of coordinates (x, y) is called the intensity or gray level of the image at that point.'"
  },
  {
    id: "ch1_03",
    chapter: 1,
    section: "1.2",
    page: 6,
    category: "theory",
    topic: "Image Definition",
    qEn: "When is a two-dimensional image function f(x, y) called a 'digital image'?",
    qAr: "متى تسمى دالة الصورة ثنائية الأبعاد f(x, y) 'صورة رقمية' (Digital Image)؟",
    optionsEn: [
      "When x and y are continuous and f is discrete",
      "When x and y are discrete and f is continuous",
      "When x, y, and the intensity values of f are all finite, discrete quantities",
      "When the image is captured using an optical lens only"
    ],
    optionsAr: [
      "عندما تكون x و y متصلة وتكون f متقطعة",
      "عندما تكون x و y متقطعة وتكون f متصلة",
      "عندما تكون قيم x و y وقيم الشدة f كلها كميات محدودة ومتقطعة (Finite, discrete quantities)",
      "عندما يتم التقاط الصورة باستخدام عدسة بصرية فقط"
    ],
    answer: 2,
    expAr: "الشرط الأساسي لتكون الصورة رقمية (Digital Image - صفحة 6) هو أن تكون الإحداثيات المكانية (x, y) وكذلك قيم الشدة f(x, y) جميعها كميات محدودة (Finite) ومتقطعة/منفصلة (Discrete).",
    expEn: "Page 6 (Section 1.2): 'When x, y, and the intensity values of f are all finite, discrete quantities, we call the image a digital image.'"
  },
  {
    id: "ch1_04",
    chapter: 1,
    section: "1.2",
    page: 6,
    category: "theory",
    topic: "Image Definition",
    qEn: "Which of the following terms are used to denote the finite elements of a digital image?",
    qAr: "أي من المصطلحات التالية يُستخدم للإشارة إلى العناصر المحدودة للصورة الرقمية؟",
    optionsEn: [
      "Picture elements, image elements, pels, and pixels",
      "Voxels, quanta, photons, and waves",
      "Vectors, tensors, nodes, and edges",
      "Bytes, nibbles, words, and frames"
    ],
    optionsAr: [
      "Picture elements, image elements, pels, and pixels",
      "Voxels, quanta, photons, and waves",
      "Vectors, tensors, nodes, and edges",
      "Bytes, nibbles, words, and frames"
    ],
    answer: 0,
    expAr: "تتكون الصورة الرقمية من عدد محدود من العناصر، كل عنصر له موقع محدد وقيمة محددة، وتسمى هذه العناصر: Picture elements, image elements, pels, و pixels (وهو المصطلح الأكثر استخداماً - صفحة 6).",
    expEn: "Page 6: 'These elements are called picture elements, image elements, pels, and pixels. Pixel is the term used most widely to denote the elements of a digital image.'"
  },
  {
    id: "ch1_05",
    chapter: 1,
    section: "1.2",
    page: 7,
    category: "theory",
    topic: "Processing Continuum",
    qEn: "In the continuum from image processing to computer vision, how is a 'low-level process' characterized?",
    qAr: "في الطيف المتصل من معالجة الصور إلى الرؤية بالحاسوب، كيف تتميز 'عملية المستوى المنخفض' (Low-level process)؟",
    optionsEn: [
      "Its inputs are images, and its outputs are attributes such as edges and object identities",
      "Both its inputs and outputs are images (e.g., noise reduction, contrast enhancement, image sharpening)",
      "It performs cognitive functions associated with human vision",
      "Its inputs are attributes and its outputs are text descriptions"
    ],
    optionsAr: [
      "مدخلاتها صور، ومخرجاتها خصائص مثل الحواف وهوية الأجسام",
      "كل من مدخلاتها ومخرجاتها عبارة عن صور (مثل تقليل الضوضاء، تحسين التباين، وزيادة الحدة)",
      "تقوم بالوظائف الإدراكية المرتبطة بالرؤية البشرية",
      "مدخلاتها خصائص ومخرجاتها أوصاف نصية"
    ],
    answer: 1,
    expAr: "في صفحة 7: عمليات المستوى المنخفض (Low-level processes) تشمل عمليات أولية مثل تقليل الضوضاء (Noise reduction)، تحسين التباين (Contrast enhancement)، وزيادة الحدة (Image sharpening)، وتتميز بأن كلاً من مدخلاتها ومخرجاتها عبارة عن صور (Both its inputs and outputs are images).",
    expEn: "Page 7: 'Low-level processes involve primitive operations such as image preprocessing to reduce noise, contrast enhancement, and image sharpening. A low-level process is characterized by the fact that both its inputs and outputs are images.'"
  },
  {
    id: "ch1_06",
    chapter: 1,
    section: "1.2",
    page: 7,
    category: "theory",
    topic: "Processing Continuum",
    qEn: "Which level of processing involves segmentation, description of objects, and classification, where inputs are generally images and outputs are attributes extracted from those images?",
    qAr: "أي مستوى من المعالجة يتضمن تقسيم الصورة (Segmentation)، وصف الأجسام، والتصنيف، حيث تكون المدخلات صوراً والمخرجات خصائص مستخرجة (Attributes)؟",
    optionsEn: [
      "Low-level processing",
      "Mid-level processing",
      "High-level processing",
      "Hardware-level processing"
    ],
    optionsAr: [
      "المعالجة منخفضة المستوى (Low-level)",
      "المعالجة متوسطة المستوى (Mid-level)",
      "المعالجة عالية المستوى (High-level)",
      "معالجة مستوى العتاد (Hardware-level)"
    ],
    answer: 1,
    expAr: "في صفحة 7: المعالجة متوسطة المستوى (Mid-level processing) تشمل التقسيم (Segmentation)، الوصف (Description)، والتصنيف/التعرف (Classification/Recognition)، وتتميز بأن مدخلاتها صور ولكن مخرجاتها خصائص مستخرجة (Attributes) مثل الحواف والمحيط وهوية الأجسام.",
    expEn: "Page 7: 'Mid-level processing of images involves tasks such as segmentation, description of those objects, and classification (recognition) of individual objects. A mid-level process is characterized by the fact that its inputs generally are images, but its outputs are attributes extracted from those images.'"
  },
  {
    id: "ch1_07",
    chapter: 1,
    section: "1.2",
    page: 7,
    category: "theory",
    topic: "Processing Continuum",
    qEn: "What is the logical place of overlap between digital image processing and image analysis?",
    qAr: "ما هي منطقة التداخل المنطقية (Logical place of overlap) بين معالجة الصور الرقمية وتحليل الصور؟",
    optionsEn: [
      "Image acquisition using CCD sensors",
      "The area of recognition of individual regions or objects in an image",
      "Image compression using JPEG standards",
      "Converting analog voltage into digital bits"
    ],
    optionsAr: [
      "اكتساب الصور باستخدام حساسات CCD",
      "منطقة التعرف على المناطق أو الأجسام الفردية في الصورة (Recognition of individual regions or objects)",
      "ضغط الصور باستخدام معايير JPEG",
      "تحويل الجهد التناظري إلى بتات رقمية"
    ],
    answer: 1,
    expAr: "في أسفل صفحة 7: منطقة التداخل المنطقية بين معالجة الصور (Image processing) وتحليل الصور (Image analysis) هي منطقة التعرف على المناطق أو الأجسام الفردية في الصورة (Recognition of individual regions or objects in an image).",
    expEn: "Page 7: 'Based on the preceding comments, we see that a logical place of overlap between image processing and image analysis is the area of recognition of individual regions or objects in an image.'"
  },
  {
    id: "ch1_08",
    chapter: 1,
    section: "1.3",
    page: 8,
    category: "theory",
    topic: "EM Spectrum & Modalities",
    qEn: "What is the principal energy source for images in use today, and how are spectral bands ordered from highest energy per photon to lowest energy?",
    qAr: "ما هو مصدر الطاقة الرئيسي للصور المستخدمة اليوم، وكيف تُرتب النطاقات الطيفية من أعلى طاقة للفوتون إلى أقل طاقة؟",
    optionsEn: [
      "Acoustic spectrum: Ultrasound -> Sonar -> Radio",
      "Electromagnetic (EM) spectrum: Gamma rays -> X-rays -> Ultraviolet -> Visible -> Infrared -> Microwaves -> Radio waves",
      "Electromagnetic (EM) spectrum: Radio waves -> Microwaves -> Infrared -> Visible -> Ultraviolet -> X-rays -> Gamma rays",
      "Electronic spectrum: Electron beams -> Laser -> Visible -> Gamma rays"
    ],
    optionsAr: [
      "الطيف الصوتي: الموجات فوق الصوتية -> السونار -> الراديو",
      "الطيف الكهرومغناطيسي: أشعة جاما -> الأشعة السينية -> فوق البنفسجية -> المرئية -> تحت الحمراء -> الميكروويف -> موجات الراديو",
      "الطيف الكهرومغناطيسي: موجات الراديو -> الميكروويف -> تحت الحمراء -> المرئية -> فوق البنفسجية -> السينية -> جاما",
      "الطيف الإلكتروني: حزم الإلكترونات -> الليزر -> المرئية -> أشعة جاما"
    ],
    answer: 1,
    expAr: "في صفحتي 8 و 9 (Figure 1.1): المصدر الرئيسي للطاقة هو الطيف الكهرومغناطيسي (Electromagnetic energy spectrum)، وكل حزمة طاقة عديمة الكتلة تسمى فوتون (Photon). يترتب الطيف من أعلى طاقة (Gamma rays) إلى أقل طاقة (Radio waves).",
    expEn: "Pages 8–9 (Figure 1.1): 'The principal energy source for images in use today is the electromagnetic energy spectrum... ranging from gamma rays (highest energy) at one end to radio waves (lowest energy) at the other.'"
  },
  {
    id: "ch1_09",
    chapter: 1,
    section: "1.3",
    page: 9,
    category: "theory",
    topic: "EM Spectrum & Modalities",
    qEn: "In Positron Emission Tomography (PET), what happens when a positron emitted by the radioactive isotope meets an electron inside the patient?",
    qAr: "في التصوير المقطعي بالإصدار البوزيتروني (PET)، ماذا يحدث عندما يلتقي البوزيترون المنبعث من النظير المشع بإلكترون داخل جسم المريض؟",
    optionsEn: [
      "They bounce off each other and emit visible red light",
      "Both are annihilated and two gamma rays are given off",
      "They combine to form an X-ray tube cathode",
      "They generate ultrasonic acoustic waves"
    ],
    optionsAr: [
      "يرتدان عن بعضهما ويطلقان ضوءاً أحمر مرئياً",
      "يفنيان بعضهما (Annihilated) وينبعث شعاعان من أشعة جاما (Two gamma rays)",
      "يتحدان لتكوين مهبط أنبوب أشعة سينية",
      "يولدان موجات صوتية فوق صوتية"
    ],
    answer: 1,
    expAr: "في صفحة 9: في تقنية الـ PET يُعطى المريض نظيراً مشعاً يطلق بوزيترونات (Positrons) أثناء تحلله. عندما يلتقي البوزيترون بإلكترون، يفنيان بعضهما (Annihilated) وينطلق شعاعان من أشعة جاما (Two gamma rays) يتم التقاطهما لتكوين الصورة المقطعية.",
    expEn: "Page 9: 'The patient is given a radioactive isotope that emits positrons as it decays. When a positron meets an electron, both are annihilated and two gamma rays are given off.'"
  },
  {
    id: "ch1_10",
    chapter: 1,
    section: "1.3",
    page: 11,
    category: "theory",
    topic: "EM Spectrum & Modalities",
    qEn: "How does fluorescence microscopy using ultraviolet (UV) light produce a visible image?",
    qAr: "كيف ينتج الميكروسكوب الفلوري الذي يستخدم الأشعة فوق البنفسجية (UV) صورة مرئية؟",
    optionsEn: [
      "UV light is directly visible to the human eye without any interaction",
      "A UV photon collides with an electron, elevating it to a higher energy level; when the excited electron relaxes to a lower level, it emits a lower-energy photon in the visible (red) light region",
      "UV light heats a vacuum cathode to release high-speed X-rays",
      "UV light reflects off bones to create a 3D PET scan"
    ],
    optionsAr: [
      "الأشعة فوق البنفسجية مرئية مباشرة للعين البشرية بدون أي تفاعل",
      "يصطدم فوتون UV بإلكترون فيرفعه لمستوى طاقة أعلى؛ وعندما يعود الإلكترون المثار لمستوى أقل يطلق فوتوناً بطاقة أقل في منطقة الضوء المرئي (الأحمر)",
      "تسخن الأشعة فوق البنفسجية مهبطاً مفرغاً لإطلاق أشعة سينية عالية السرعة",
      "تنعكس الأشعة فوق البنفسجية عن العظام لتكوين مسح PET ثلاثي الأبعاد"
    ],
    answer: 1,
    expAr: "في صفحة 11 (Imaging in the Ultraviolet Band): الأشعة فوق البنفسجية غير مرئية بذاتها، لكن عندما يصطدم فوتون UV بإلكترون في مادة فلورية يرفعه لمستوى طاقة أعلى، ثم عندما يعود الإلكترون لمستوى أقل يبعث ضوءاً في شكل فوتون أقل طاقة في منطقة الضوء المرئي (الأحمر).",
    expEn: "Page 11: 'The ultraviolet light itself is not visible, but when a photon of ultraviolet radiation collides with an electron in an atom of a fluorescent material, it elevates the electron to a higher energy level. Subsequently, the excited electron relaxes to a lower level and emits light in the form of a lower-energy photon in the visible (red) light region.'"
  },
  {
    id: "ch1_11",
    chapter: 1,
    section: "1.4",
    page: 14,
    category: "theory",
    topic: "Applications of DIP",
    qEn: "In banking and finance applications of image processing, what is 'Remote Deposit Capture'?",
    qAr: "في تطبيقات البنوك والمالية لمعالجة الصور، ما هي خدمة 'Remote Deposit Capture'؟",
    optionsEn: [
      "A satellite system for tracking bank armored vehicles",
      "A banking facility that allows customers to deposit checks electronically using mobile devices or scanners by extracting data from the check image",
      "An infrared camera system used to detect counterfeit coins",
      "A robotic bolting system for bank vaults"
    ],
    optionsAr: [
      "نظام أقمار صناعية لتتبع سيارات نقل الأموال",
      "خدمة مصرفية تتيح للعملاء إيداع الشيكات إلكترونياً باستخدام الهواتف أو الماسحات الضوئية عبر استخراج البيانات من صورة الشيك",
      "نظام كاميرات تحت حمراء لكشف العملات المعدنية المزيفة",
      "نظام روبوتي لإغلاق خزائن البنوك"
    ],
    answer: 1,
    expAr: "في صفحة 14 (In banking and finance): 'Remote deposit capture' هي ميزة مصرفية تسمح للعملاء بإيداع الشيكات إلكترونياً باستخدام الهواتف المحمولة أو الماسحات الضوئية، حيث يتم استخراج البيانات من صورة الشيك واستخدامها بدلاً من الشيك الورقي.",
    expEn: "Page 14: \"'Remote deposit capture' is a banking facility that allows customers to deposit checks electronically using mobile devices or scanners. The data from the check image is extracted and used in place of a physical check.\""
  },
  {
    id: "ch1_12",
    chapter: 1,
    section: "1.4",
    page: 14,
    category: "theory",
    topic: "Applications of DIP",
    qEn: "According to the textbook, why is developing a robust system to verify handwritten signatures in banking challenging?",
    qAr: "وفقاً للكتاب، لماذا يمثل تطوير نظام قوي للتحقق من التوقيعات اليدوية في البنوك تحدياً كبيراً؟",
    optionsEn: [
      "Because handwritten signatures require gamma-ray scanners",
      "Because handwritten signatures are imprecise in nature: their corners are not always sharp, lines are not perfectly straight, and curves are not necessarily smooth",
      "Because ink cannot be captured by CCD cameras",
      "Because signatures always require 32-bit color resolution"
    ],
    optionsAr: [
      "لأن التوقيعات اليدوية تتطلب ماسحات أشعة جاما",
      "لأن التوقيعات اليدوية غير دقيقة بطبيعتها: زواياها ليست حادة دائماً، خطوطها ليست مستقيمة تماماً، ومنحنياتها ليست ناعمة بالضرورة",
      "لأن الحبر لا يمكن التقاطه بكاميرات CCD",
      "لأن التوقيعات تتطلب دائماً دقة ألوان 32-بت"
    ],
    answer: 1,
    expAr: "في صفحة 14: عملية التحقق من التوقيع اليدوي بها تحديات كثيرة لأن التوقيعات اليدوية غير دقيقة بطبيعتها (Imprecise in nature)، فزواياها ليست حادة دائماً، وخطوطها ليست مستقيمة تماماً، ومنحنياتها ليست ناعمة بالضرورة.",
    expEn: "Page 14: 'This process has many challenges because handwritten signatures are imprecise in nature, as their corners are not always sharp, lines are not perfectly straight, and curves are not necessarily smooth.'"
  },
  {
    id: "ch1_13",
    chapter: 1,
    section: "1.5",
    page: 16,
    category: "theory",
    topic: "Fundamental Steps in DIP",
    qEn: "What is the fundamental difference between 'Image Enhancement' and 'Image Restoration'?",
    qAr: "ما هو الفرق الجوهري بين تحسين الصورة (Image Enhancement) واستعادة/ترميم الصورة (Image Restoration)؟",
    optionsEn: [
      "Enhancement is objective and based on mathematical models, whereas Restoration is subjective",
      "Enhancement is subjective and based on human preferences for a specific application, whereas Restoration is objective and based on mathematical or probabilistic models of image degradation",
      "Enhancement only works on color images, whereas Restoration only works on binary images",
      "Enhancement outputs image attributes, whereas Restoration outputs images"
    ],
    optionsAr: [
      "التحسين موضوعي ومبني على نماذج رياضية، بينما الاستعادة ذاتية",
      "التحسين ذاتي (Subjective) ويعتمد على تفضيلات الإنسان لتطبيق محدد، بينما الاستعادة موضوعية (Objective) وتعتمد على نماذج رياضية أو احتمالية لتدهور الصورة",
      "التحسين يعمل فقط على الصور الملونة، بينما الاستعادة تعمل فقط على الصور الثنائية",
      "التحسين يخرج خصائص الصورة، بينما الاستعادة تخرج صوراً"
    ],
    answer: 1,
    expAr: "في صفحة 16 (سؤال امتحانات أساسي جداً!): Image Enhancement عملية ذاتية (Subjective) وموجهة لمشكلة محددة (Problem-oriented) حيث المشاهد هو الحكم النهائي، بينما Image Restoration عملية موضوعية (Objective) تعتمد على نماذج رياضية أو احتمالية لتدهور الصورة.",
    expEn: "Page 16: 'Unlike enhancement, which is subjective, image restoration is objective, in the sense that restoration techniques tend to be based on mathematical or probabilistic models of image degradation. Enhancement, on the other hand, is based on human subjective preferences.'"
  },
  {
    id: "ch1_14",
    chapter: 1,
    section: "1.5",
    page: 17,
    category: "theory",
    topic: "Fundamental Steps in DIP",
    qEn: "Which fundamental step deals with tools for extracting image components useful in the representation and description of shape, and begins the transition from processes that output images to processes that output image attributes?",
    qAr: "أي خطوة أساسية تتعامل مع أدوات استخراج مكونات الصورة المفيدة في تمثيل ووصف الشكل، وتمثل بداية الانتقال من العمليات التي تخرج صوراً إلى العمليات التي تخرج خصائص (Attributes)؟",
    optionsEn: [
      "Wavelets and multiresolution processing",
      "Morphological processing",
      "Image restoration",
      "Color image processing"
    ],
    optionsAr: [
      "المويجات والمعالجة متعددة الدقة (Wavelets)",
      "المعالجة المورفولوجية (Morphological processing)",
      "استعادة الصور (Image restoration)",
      "معالجة الصور الملونة (Color image processing)"
    ],
    answer: 1,
    expAr: "في صفحة 17: المعالجة المورفولوجية (Morphological processing) تتعامل مع أدوات استخراج مكونات الصورة المفيدة في تمثيل ووصف الشكل (Shape)، وتبدأ الانتقال من العمليات التي تخرج صوراً إلى العمليات التي تخرج خصائص للصورة.",
    expEn: "Page 17: 'Morphological processing deals with tools for extracting image components that are useful in the representation and description of shape. The material in this chapter begins a transition from processes that output images to processes that output image attributes.'"
  },
  {
    id: "ch1_15",
    chapter: 1,
    section: "1.5",
    page: 17,
    category: "theory",
    topic: "Fundamental Steps in DIP",
    qEn: "According to the textbook, which task is generally considered one of the most difficult tasks in digital image processing, where weak algorithms almost always guarantee eventual failure?",
    qAr: "وفقاً للكتاب، أي مهمة تُعتبر بشكل عام واحدة من أصعب المهام في معالجة الصور الرقمية، حيث تضمن الخوارزميات الضعيفة فيها الفشل النهائي دائماً؟",
    optionsEn: [
      "Image acquisition",
      "Autonomous segmentation",
      "Image display on flat monitors",
      "Converting bytes to kilobytes"
    ],
    optionsAr: [
      "اكتساب الصورة (Image acquisition)",
      "التقسيم التلقائي (Autonomous segmentation)",
      "عرض الصور على الشاشات المسطحة",
      "تحويل البايت إلى كيلوبايت"
    ],
    answer: 1,
    expAr: "في صفحة 17: التقسيم (Segmentation) يجزئ الصورة إلى أجزائها أو أجسامها، والتقسيم التلقائي (Autonomous segmentation) هو واحد من أصعب المهام في معالجة الصور الرقمية.",
    expEn: "Page 17: 'Segmentation partitions an image into its constituent parts or objects. In general, autonomous segmentation is one of the most difficult tasks in digital image processing.'"
  },
  {
    id: "ch1_16",
    chapter: 1,
    section: "1.5",
    page: 17,
    category: "theory",
    topic: "Fundamental Steps in DIP",
    qEn: "Feature extraction consists of two parts: feature detection and feature description. What should feature descriptors be as insensitive as possible to?",
    qAr: "يتكون استخراج الخصائص من جزئين: اكتشاف الخصائص ووصف الخصائص. ما الذي يجب أن تكون واصفات الخصائص (Feature descriptors) غير حساسة له قدر الإمكان؟",
    optionsEn: [
      "File format extensions like JPG and PNG",
      "Variations in parameters such as scale, translation, rotation, illumination, and viewpoint",
      "Hard disk storage capacity and network bandwidth",
      "Monitor refresh rate"
    ],
    optionsAr: [
      "امتدادات صيغ الملفات مثل JPG و PNG",
      "التغيرات في المعاملات مثل الحجم (Scale)، الإزاحة (Translation)، الدوران (Rotation)، الإضاءة (Illumination)، وزاوية الرؤية (Viewpoint)",
      "سعة تخزين القرص الصلب وعرض النطاق الترددي للشبكة",
      "معدل تحديث الشاشة"
    ],
    answer: 1,
    expAr: "في صفحتي 17 و 18: يتكون Feature extraction من Feature detection (إيجاد الخصائص) و Feature description (إعطاء صفات كمية لها)، ويجب أن تكون واصفات الخصائص غير حساسة (Insensitive) لتغيرات الحجم، الإزاحة، الدوران، الإضاءة، وزاوية الرؤية.",
    expEn: "Page 18: 'Feature descriptors should be as insensitive as possible to variations in parameters such as scale, translation, rotation, illumination, and viewpoint.'"
  },
  {
    id: "ch1_17",
    chapter: 1,
    section: "1.6",
    page: 19,
    category: "theory",
    topic: "System Components",
    qEn: "What two subsystems are required to acquire digital images, and what is the most distinguishing characteristic of the specialized front-end hardware (which includes an ALU)?",
    qAr: "ما هما النظامان الفرعيان المطلوبان لاكتساب الصور الرقمية، وما هي الصفة الأكثر تمييزاً لعتاد الواجهة الأمامية المتخصص (Front-end subsystem الذي يتضمن ALU)؟",
    optionsEn: [
      "A printer and a monitor; distinguished by color accuracy",
      "A physical sensor and a digitizer; the front-end hardware is distinguished by speed (e.g., 30 frames/s)",
      "A hard drive and cloud router; distinguished by archival capacity",
      "A keyboard and mouse; distinguished by user ergonomics"
    ],
    optionsAr: [
      "طابعة وشاشة؛ ويتميز بدقة الألوان",
      "حساس فيزيائي (Physical sensor) ومحول رقمي (Digitizer)؛ ويتميز عتاد الـ Front-end بالسرعة (Speed - مثل 30 إطار/ثانية)",
      "قرص صلب وراوتر سحابي؛ ويتميز بالسعة الأرشيفية",
      "لوحة مفاتيح وفأرة؛ ويتميز براحة المستخدم"
    ],
    answer: 1,
    expAr: "في صفحتي 19 و 20: يتطلب اكتساب الصور الرقمية نظامين فرعيين: (1) حساس فيزيائي (Physical sensor) و(2) محول رقمي (Digitizer). ويتكون العتاد المتخصص (Front-end subsystem) من الـ Digitizer ووحدة الحساب والمنطق (ALU)، وأهم صفة تميزه هي السرعة (Speed).",
    expEn: "Pages 19–20: 'Two subsystems are required to acquire digital images. The first is a physical sensor... The second, called a digitizer... This type of hardware sometimes is called a front-end subsystem, and its most distinguishing characteristic is speed.'"
  },
  {
    id: "ch1_18",
    chapter: 1,
    section: "1.6",
    page: 20,
    category: "theory",
    topic: "System Components & Storage",
    qEn: "Digital storage for image processing applications falls into which three principal categories?",
    qAr: "ينقسم التخزين الرقمي لتطبيقات معالجة الصور إلى أي ثلاث فئات رئيسية؟",
    optionsEn: [
      "Binary storage, grayscale storage, and RGB storage",
      "(1) Short-term storage for use during processing, (2) On-line storage for relatively fast recall, and (3) Archival storage characterized by infrequent access",
      "Floppy disks, cassette tapes, and paper printouts",
      "Cache level 1, cache level 2, and CPU registers"
    ],
    optionsAr: [
      "تخزين ثنائي، تخزين رمادي، وتخزين ملون",
      "(1) تخزين قصير المدى أثناء المعالجة (Short-term)، (2) تخزين متصل للاستدعاء السريع (On-line)، و(3) تخزين أرشيفي يتميز بندرة الوصول (Archival)",
      "الأقراص المرنة، أشرطة الكاسيت، والمطبوعات الورقية",
      "الكاش مستوى 1، الكاش مستوى 2، ومسجلات المعالج"
    ],
    answer: 1,
    expAr: "في صفحة 20: ينقسم التخزين الرقمي في معالجة الصور إلى 3 فئات رئيسية: (1) Short-term storage للاستخدام أثناء المعالجة، (2) On-line storage للاستدعاء السريع نسبياً، و(3) Archival storage ويتميز بندرة الوصول إليه (Infrequent access).",
    expEn: "Page 20: 'Digital storage for image processing applications falls into three principal categories: (1) short-term storage for use during processing; (2) on-line storage for relatively fast recall; and (3) archival storage, characterized by infrequent access.'"
  },
  {
    id: "ch1_19",
    chapter: 1,
    section: "1.6",
    page: 21,
    category: "theory",
    topic: "System Components",
    qEn: "Among hardcopy devices for recording images, which medium provides the highest possible resolution, and what is the key consideration in image transmission over networks?",
    qAr: "من بين أجهزة النسخ المطبوع (Hardcopy devices) لتسجيل الصور، أي وسط يوفر أعلى دقة ممكنة، وما هو الاعتبار الأساسي في نقل الصور عبر الشبكات؟",
    optionsEn: [
      "Paper provides the highest resolution; CPU clock speed is the key consideration in networking",
      "Film provides the highest possible resolution; bandwidth is the key consideration in image transmission",
      "Ink-jet provides the highest resolution; screen brightness is the key consideration in networking",
      "CD-ROM provides the highest resolution; mouse sensitivity is the key consideration"
    ],
    optionsAr: [
      "الورق يوفر أعلى دقة؛ وسرعة المعالج هي الاعتبار الأساسي في الشبكات",
      "الفيلم (Film) يوفر أعلى دقة ممكنة؛ وعرض النطاق الترددي (Bandwidth) هو الاعتبار الأساسي في نقل الصور",
      "طابعات Ink-jet توفر أعلى دقة؛ وسطوع الشاشة هو الاعتبار الأساسي في الشبكات",
      "أقراص CD-ROM توفر أعلى دقة؛ وحساسية الفأرة هي الاعتبار الأساسي"
    ],
    answer: 1,
    expAr: "في صفحة 21: الفيلم (Film) يوفر أعلى دقة ممكنة (Highest possible resolution) بينما الورق هو الخيار البديهي للمواد المكتوبة. وفي الشبكات والسحابة، الاعتبار الأساسي في نقل الصور هو عرض النطاق الترددي (Bandwidth).",
    expEn: "Page 21: 'Film provides the highest possible resolution, but paper is the obvious medium of choice for written material... Because of the large amount of data inherent in image processing applications, the key consideration in image transmission is bandwidth.'"
  },
  {
    id: "ch1_20",
    chapter: 1,
    section: "1.2",
    page: 7,
    category: "tf",
    topic: "Processing Continuum",
    qEn: "True or False: Defining image processing strictly as a discipline in which BOTH the input and output of a process are images is considered a limiting and somewhat artificial boundary, because under this definition even computing the average intensity of an image (which yields a single number) would not be considered an image processing operation.",
    qAr: "صح أم خطأ: تعريف معالجة الصور بصرامة بأنها مجال تكون فيه المدخلات والمخرجات معاً صوراً يُعتبر حداً مقيداً ومصطنعاً نوعاً ما، لأنه تحت هذا التعريف حتى حساب متوسط شدة الصورة (الذي ينتج رقماً واحداً) لن يُعتبر عملية معالجة صور.",
    optionsEn: ["True", "False"],
    optionsAr: ["صح (True)", "خطأ (False)"],
    answer: 0,
    expAr: "العبارة صحيحة تماماً (صفحة 7): يوضح الكتاب أن هذا التعريف محدود ومصطنع لأنه يستبعد حتى أبسط عملية مثل حساب متوسط شدة الإضاءة في الصورة التي تعطي رقماً واحداً.",
    expEn: "Page 7: 'We believe this to be a limiting and somewhat artificial boundary. For example, under this definition, even the trivial task of computing the average intensity of an image (which yields a single number) would not be considered an image processing operation.'"
  },
  {
    id: "ch1_21",
    chapter: 1,
    section: "1.5",
    page: 16,
    category: "tf",
    topic: "Fundamental Steps in DIP",
    qEn: "True or False: There is a single unified mathematical 'general theory' of image enhancement that automatically determines the best enhancement for any image without human judgment.",
    qAr: "صح أم خطأ: توجد 'نظرية عامة' رياضية موحدة لتحسين الصور (Image Enhancement) تحدد تلقائياً أفضل تحسين لأي صورة دون حكم بشري.",
    optionsEn: ["True", "False"],
    optionsAr: ["صح (True)", "خطأ (False)"],
    answer: 1,
    expAr: "العبارة خاطئة (صفحة 16): ينص الكتاب صراحة على أنه 'There is no general theory of image enhancement' (لا توجد نظرية عامة لتحسين الصور)، لأنها عملية ذاتية (Subjective) وموجهة للمشكلة، والمشاهد البشري هو الحكم النهائي.",
    expEn: "Page 16: 'There is no general \"theory\" of image enhancement. When an image is processed for visual interpretation, the viewer is the ultimate judge of how well a particular method works.'"
  },

  // ============================================================================
  // CHAPTER 2: DIGITAL IMAGE FUNDAMENTALS (Pages 22 – 44)
  // ============================================================================
  {
    id: "ch2_01",
    chapter: 2,
    section: "2.2",
    page: 23,
    category: "theory",
    topic: "Image Sensing & Acquisition",
    qEn: "To generate a 2-D image using a single sensing element (such as a silicon photodiode), what must occur?",
    qAr: "لتوليد صورة ثنائية الأبعاد (2-D image) باستخدام عنصر استشعار منفرد (مثل الـ Photodiode)، ما الذي يجب أن يحدث؟",
    optionsEn: [
      "No mechanical motion is needed at all",
      "There has to be relative displacements (mechanical motion) in both the x- and y-directions between the sensor and the area to be imaged",
      "Only circular motion in a ring configuration is used",
      "The object must emit positrons"
    ],
    optionsAr: [
      "لا حاجة لأي حركة ميكانيكية على الإطلاق",
      "يجب أن يكون هناك إزاحة نسبية (حركة ميكانيكية) في كلا الاتجاهين x و y بين الحساس والمنطقة المراد تصويرها",
      "تُستخدم حركة دائرية فقط في شكل حلقة",
      "يجب أن يطلق الجسم بوزيترونات"
    ],
    answer: 1,
    expAr: "في صفحة 23 (القسم 2.2.A): لتوليد صورة ثنائية الأبعاد باستخدام عنصر استشعار واحد (Single sensing element)، يجب وجود إزاحة نسبية في كلا اتجاهي x و y بين الحساس والمنطقة المصورة (مثل دوران الأسطوانة + حركة المسمار اللولبي في Figure 2.2).",
    expEn: "Page 23: 'In order to generate a 2-D image using a single sensing element, there has to be relative displacements in both the x- and y-directions between the sensor and the area to be imaged.'"
  },
  {
    id: "ch2_02",
    chapter: 2,
    section: "2.2",
    page: 24,
    category: "theory",
    topic: "Image Sensing & Acquisition",
    qEn: "Sensor strips mounted in a ring configuration (with a rotating X-ray source opposite the sensors) are the basis for which imaging technology?",
    qAr: "أشرطة الاستشعار المثبتة في شكل حلقي (Ring configuration مع مصدر أشعة سينية دوار مقابل الحساسات) هي الأساس لأي تقنية تصوير؟",
    optionsEn: [
      "Fluorescence light microscopy",
      "Medical and industrial Computerized Axial Tomography (CAT) imaging to obtain cross-sectional ('slice') images of 3-D objects",
      "Flatbed document scanning",
      "Nighttime infrared satellite imaging"
    ],
    optionsAr: [
      "الميكروسكوب الضوئي الفلوري",
      "التصوير المقطعي المحوسب (CAT) الطبي والصناعي للحصول على صور مقطعية (شرائح) للأجسام ثلاثية الأبعاد",
      "مسح المستندات المسطح",
      "تصوير الأقمار الصناعية الليلي بالأشعة تحت الحمراء"
    ],
    answer: 1,
    expAr: "في صفحة 24 (Figure 2.3b): أشرطة الاستشعار في ترتيب حلقي (Ring configuration) تُستخدم للحصول على صور مقطعية (Slice images) للأجسام ثلاثية الأبعاد، وهي الأساس للتصوير المقطعي المحوسب (CAT - Computerized Axial Tomography).",
    expEn: "Page 24: 'Sensor strips in a ring configuration are used in medical and industrial imaging to obtain cross-sectional (\"slice\") images of 3-D objects... This is the basis for medical and industrial computerized axial tomography (CAT) imaging.'"
  },
  {
    id: "ch2_03",
    chapter: 2,
    section: "2.2",
    page: 25,
    category: "theory",
    topic: "Image Sensing & Acquisition",
    qEn: "What are the two key advantages of 2-D CCD sensor arrays used in digital cameras and astronomical imaging?",
    qAr: "ما هما الميزتان الأساسيتان لمصفوفات الحساسات ثنائية الأبعاد (2-D CCD sensor arrays) المستخدمة في الكاميرات الرقمية والتصوير الفلكي؟",
    optionsEn: [
      "They require a rotating drum and a lead screw",
      "Motion is not necessary to capture a complete 2-D image, and noise reduction can be achieved by letting the sensor integrate the input light signal over minutes or hours",
      "They only capture binary 1-bit images without a digitizer",
      "They generate X-rays directly from silicon"
    ],
    optionsAr: [
      "تتطلب أسطوانة دوارة ومسماراً لولبياً",
      "لا تحتاج لأي حركة لالتقاط صورة كاملة ثنائية الأبعاد، ويمكن تقليل الضوضاء بترك الحساس يكامل إشارة الضوء الساقطة لدقائق أو ساعات",
      "تلتقط فقط صوراً ثنائية 1-بت بدون محول رقمي",
      "تولد أشعة سينية مباشرة من السيليكون"
    ],
    answer: 1,
    expAr: "في صفحة 25 (القسم 2.2.C): لأن مصفوفة الحساسات ثنائية الأبعاد، فميزتها الأساسية عدم الحاجة للحركة (Motion is not necessary)، كما أن استجابة كل حساس تتناسب مع تكامل طاقة الضوء (Integral of light energy) مما يتيح تقليل الضوضاء عبر التكامل لدقائق أو ساعات.",
    expEn: "Page 25: 'The response of each sensor is proportional to the integral of the light energy... Noise reduction is achieved by letting the sensor integrate the input light signal over minutes or even hours. Because the sensor array is two dimensional, its key advantage is that a complete image can be obtained... Motion obviously is not necessary.'"
  },
  {
    id: "ch2_04",
    chapter: 2,
    section: "2.2",
    page: 26,
    category: "theory",
    topic: "Image Formation Model",
    qEn: "In the simple image formation model, why must the image function satisfy 0 <= f(x, y) < infinity, and what two components characterize f(x, y)?",
    qAr: "في نموذج تكوين الصورة البسيط، لماذا يجب أن تحقق دالة الصورة الشرط 0 <= f(x,y) < infinity، وما هما المركبتان اللتان تميزان f(x,y)؟",
    optionsEn: [
      "Because pixel coordinates are negative; characterized by width and height",
      "Because f(x,y) is proportional to energy radiated by a physical source (nonnegative and finite); characterized by (1) source illumination incident on the scene and (2) illumination reflected by objects",
      "Because monitors only display 8 bits; characterized by red and blue channels",
      "Because of Fourier transform periodicity; characterized by phase and frequency"
    ],
    optionsAr: [
      "لأن إحداثيات البكسل سالبة؛ وتتميز بالعرض والارتفاع",
      "لأن f(x,y) تتناسب مع الطاقة الإشعاعية لمصدر فيزيائي (غير سالبة ومحدودة)؛ وتتميز بـ (1) كمية إضاءة المصدر الساقطة على المشهد و(2) كمية الإضاءة المنعكسة من الأجسام",
      "لأن الشاشات تعرض 8 بت فقط؛ وتتميز بقناتي الأحمر والأزرق",
      "بسبب دورية تحويل فورييه؛ وتتميز بالطور والتردد"
    ],
    answer: 1,
    expAr: "في صفحة 26: تتناسب قيم f(x,y) مع الطاقة الإشعاعية الفيزيائية ولذلك يجب أن تكون غير سالبة ومحدودة (0 <= f(x,y) < infinity)، وتتميز بمركبتين: (1) كمية الإضاءة الساقطة (Illumination) و(2) كمية الإضاءة المنعكسة (Reflectance).",
    expEn: "Page 26: 'values are proportional to energy radiated by a physical source... As a consequence, f(x,y) must be nonnegative and finite: 0 <= f(x,y) < infinity. Function f(x,y) is characterized by two components: (1) the amount of source illumination incident on the scene, and (2) the amount of illumination reflected by the objects.'"
  },
  {
    id: "ch2_05",
    chapter: 2,
    section: "2.3",
    page: 26,
    category: "theory",
    topic: "Sampling & Quantization",
    qEn: "When converting a continuous sensed image f into a digital image, what is the exact difference between 'sampling' and 'quantization'?",
    qAr: "عند تحويل صورة مستشعرة متصلة f إلى صورة رقمية، ما هو الفرق الدقيق بين 'أخذ العينات' (Sampling) و'التكميم' (Quantization)؟",
    optionsEn: [
      "Sampling is digitizing the amplitude values; quantization is digitizing the coordinate values",
      "Sampling is digitizing the coordinate values (x, y); quantization is digitizing the amplitude (intensity) values",
      "Sampling removes noise; quantization sharpens edges",
      "Sampling compresses the file size; quantization encrypts the pixels"
    ],
    optionsAr: [
      "الـ Sampling هو تحويل قيم السعة رقمياً؛ والـ Quantization هو تحويل قيم الإحداثيات رقمياً",
      "الـ Sampling هو تحويل قيم الإحداثيات المكانية (Coordinate values) رقمياً؛ والـ Quantization هو تحويل قيم السعة/الشدة (Amplitude/Intensity values) رقمياً",
      "الـ Sampling يزيل الضوضاء؛ والـ Quantization يزيد حدة الحواف",
      "الـ Sampling يضغط حجم الملف؛ والـ Quantization يشفر البكسلات"
    ],
    answer: 1,
    expAr: "في صفحة 26 (سؤال أساسي لا يخلو منه امتحان!): Digitizing the coordinate values is called sampling. Digitizing the amplitude values is called quantization.",
    expEn: "Page 26: 'To digitize it, we have to sample the function in both coordinates and also in amplitude. Digitizing the coordinate values is called sampling. Digitizing the amplitude values is called quantization.'"
  },
  {
    id: "ch2_06",
    chapter: 2,
    section: "2.3",
    page: 31,
    category: "math",
    topic: "Sampling & Storage",
    qEn: "According to the coordinate convention in Chapter 2 (origin at top-left (0,0)), what are the center coordinates of an M x N digital image of size 1023 x 1024?",
    qAr: "وفقاً لنظام الإحداثيات في الفصل الثاني (نقطة الأصل في أعلى اليسار (0,0))، ما هي إحداثيات مركز صورة رقمية M × N بحجم 1023 × 1024؟",
    optionsEn: [
      "(511.5, 512)",
      "(511, 512)",
      "(512, 512)",
      "(510, 511)"
    ],
    optionsAr: [
      "(511.5, 512)",
      "(511, 512)",
      "(512, 512)",
      "(510, 511)"
    ],
    answer: 1,
    expAr: "في صفحة 31: يُحسب مركز الصورة M × N بالقانون (floor(M/2), floor(N/2)) أي بالقسمة على 2 والتقريب للأصغر. إذن لـ 1023 × 1024: floor(1023/2) = 511 و floor(1024/2) = 512، فالمركز هو (511, 512).",
    expEn: "Page 31: 'The center of an M x N digital image with origin at (0,0) is obtained by dividing M and N by 2 and rounding down to the nearest integer (floor operator)... For example, the center of an image of size 1023 x 1024 is at (511, 512).'"
  },
  {
    id: "ch2_07",
    chapter: 2,
    section: "2.3",
    page: 31,
    category: "math",
    topic: "Sampling & Storage",
    qEn: "How many bits (b) and megabytes (MB, where 1 MB = 10^6 bytes) are required to store an uncompressed 1024 x 1024 image with 256 discrete intensity levels?",
    qAr: "كم عدد البتات (b) والميجابايت (MB) اللازمة لتخزين صورة غير مضغوطة بحجم 1024 × 1024 تحتوي على 256 مستوى شدة متقطع؟",
    optionsEn: [
      "b = 1,048,576 bits (approx 0.13 MB)",
      "b = 8,388,608 bits (1,048,576 bytes ≈ 1 MB)",
      "b = 268,435,456 bits (32 MB)",
      "b = 262,144 bits (32.768 KB)"
    ],
    optionsAr: [
      "b = 1,048,576 بت (حوالي 0.13 ميجابايت)",
      "b = 8,388,608 بت (1,048,576 بايت ≈ 1 ميجابايت)",
      "b = 268,435,456 بت (32 ميجابايت)",
      "b = 262,144 بت (32.768 كيلوبايت)"
    ],
    answer: 1,
    expAr: "بما أن عدد المستويات L = 256 = 2^8، فإن k = 8 bits. عدد البتات b = M × N × k = 1024 × 1024 × 8 = 8,388,608 bits. وبالقسمة على 8 نحصل على 1,048,576 Bytes ≈ 1 Megabyte (صفحة 20 وصفحة 31).",
    expEn: "Pages 20 & 31: L = 256 = 2^8 -> k = 8 bits. Total bits b = M x N x k = 1024 x 1024 x 8 = 8,388,608 bits = 1,048,576 bytes ≈ 1 MB."
  },
  {
    id: "ch2_08",
    chapter: 2,
    section: "2.3",
    page: 31,
    category: "theory",
    topic: "Sampling & Storage",
    qEn: "How is 'image contrast' defined in Chapter 2, and what visual appearance does an image with a low dynamic range typically have?",
    qAr: "كيف يُعرّف 'تباين الصورة' (Image contrast) في الفصل الثاني، وما هو المظهر البصري المعتاد للصورة ذات المدى الديناميكي المنخفض (Low dynamic range)؟",
    optionsEn: [
      "Contrast is the sum of all pixel values; low dynamic range looks overly sharp",
      "Contrast is the difference in intensity between the highest and lowest intensity levels in an image; an image with low dynamic range typically has a dull, washed-out gray look",
      "Contrast is the number of pixels per inch; low dynamic range causes checkerboard patterns",
      "Contrast is the ratio of width to height; low dynamic range causes color inversion"
    ],
    optionsAr: [
      "التباين هو مجموع كل قيم البكسلات؛ والمدى المنخفض يبدو حاداً للغاية",
      "التباين هو الفرق في الشدة بين أعلى وأقل مستوى شدة في الصورة؛ والصورة ذات المدى الديناميكي المنخفض تبدو باهتة ورمادية مغسولة (Dull, washed-out gray look)",
      "التباين هو عدد البكسلات لكل بوصة؛ والمدى المنخفض يسبب أنماط رقعة الشطرنج",
      "التباين هو نسبة العرض للطول؛ والمدى المنخفض يسبب انعكاس الألوان"
    ],
    answer: 1,
    expAr: "في صفحة 31: يُعرف التباين (Image contrast) بأنه الفرق في الشدة بين أعلى وأقل مستوى شدة في الصورة (بينما نسبة التباين Contrast ratio هي النسبة بينهما). والصورة ذات المدى الديناميكي المنخفض تبدو باهتة ورمادية (Dull, washed-out gray look).",
    expEn: "Page 31: 'image contrast, which we define as the difference in intensity between the highest and lowest intensity levels in an image. The contrast ratio is the ratio of these two quantities... an image with low dynamic range typically has a dull, washed-out gray look.'"
  },
  {
    id: "ch2_09",
    chapter: 2,
    section: "2.3",
    page: 34,
    category: "theory",
    topic: "Resolution",
    qEn: "What is 'false contouring', what causes it, and at how many intensity levels does it generally become quite objectionable?",
    qAr: "ما هي ظاهرة 'الكنتور الكاذب' (False contouring)، وما سببها، وعند كم مستوى شدة تصبح مزعجة وواضحة بشكل عام؟",
    optionsEn: [
      "Blurring of straight edges caused by bicubic interpolation at 300 dpi",
      "Fine ridge-like structures resembling topographic map contours in smooth areas, caused by using an insufficient number of intensity levels (objectionable at 16 or fewer intensity levels)",
      "Dark borders around an image caused by zero-padding in spatial filtering",
      "Color distortion caused by using 24-bit RGB instead of 8-bit indexed color"
    ],
    optionsAr: [
      "ضبابية الحواف المستقيمة بسبب الاستيفاء التكعيبي عند 300 dpi",
      "خطوط دقيقة تشبه خطوط الكنتور الطبوغرافية في المناطق الناعمة، تحدث بسبب عدم كفاية عدد مستويات الشدة (وتكون مزعجة وواضحة عند 16 مستوى شدة أو أقل)",
      "حدود مظلمة حول الصورة بسبب الحشو بالأصفار في الفلترة المكانية",
      "تشوه لوني بسبب استخدام 24-بت RGB بدلاً من 8-بت المفهرس"
    ],
    answer: 1,
    expAr: "في صفحة 34 (Figure 2.11): ظاهرة False contouring هي ظهور خطوط تشبه خطوط الكنتور في الخرائط داخل المناطق الناعمة بسبب استخدام عدد غير كافٍ من مستويات الشدة (Insufficient number of intensity levels)، وتكون واضحة ومزعجة عند عرض الصور بـ 16 مستوى شدة أو أقل (4-bit أو أقل).",
    expEn: "Page 34: 'This effect, caused by using an insufficient number of intensity levels in smooth areas of a digital image, is called false contouring, so named because the ridges resemble topographic contours in a map. False contouring generally is quite objectionable in images displayed using 16 or fewer uniformly spaced intensity levels.'"
  },
  {
    id: "ch2_10",
    chapter: 2,
    section: "2.3",
    page: 32,
    category: "theory",
    topic: "Resolution",
    qEn: "Why is stating that an image has a resolution of '1024 x 1024 pixels' NOT a meaningful statement of spatial resolution by itself?",
    qAr: "لماذا لا يُعد القول بأن دقة الصورة هي '1024 × 1024 بكسل' بياناً ذا معنى للدقة المكانية (Spatial resolution) بحد ذاته؟",
    optionsEn: [
      "Because spatial resolution must be stated with respect to spatial units (e.g., line pairs or dots/pixels per unit distance such as dpi)",
      "Because 1024 is not an integer power of 10",
      "Because spatial resolution only refers to the number of bits per pixel (intensity levels)",
      "Because only rectangular images have spatial resolution"
    ],
    optionsAr: [
      "لأن الدقة المكانية يجب أن تُذكر بالنسبة لوحدات مسافة مكانية (مثل أزواج الخطوط أو النقاط/البكسلات لكل وحدة مسافة مثل dpi)",
      "لأن 1024 ليس قوة صحيحة للعدد 10",
      "لأن الدقة المكانية تشير فقط إلى عدد البتات لكل بكسل",
      "لأن الصور المستطيلة فقط هي التي لها دقة مكانية"
    ],
    answer: 0,
    expAr: "في صفحة 32: الدقة المكانية تقيس أصغر تفصيلة مرئية، ولكي تكون ذات معنى يجب أن تُذكر بالنسبة لوحدة مسافة مكانية (مثل dots per inch - dpi). ذكر الحجم 1024×1024 وحده لا يخبرنا بالمساحة الفيزيائية التي تغطيها الصورة.",
    expEn: "Page 32: 'To be meaningful, measures of spatial resolution must be stated with respect to spatial units. Image size by itself does not tell the complete story. For example, to say that an image has a resolution of 1024 x 1024 pixels is not a meaningful statement without stating the spatial dimensions encompassed by the image.'"
  },
  {
    id: "ch2_11",
    chapter: 2,
    section: "2.3",
    page: 38,
    category: "theory",
    topic: "Image Types & File Sizes",
    qEn: "In an 'Indexed Color Image' (such as CompuServe GIF), what does the value stored at each pixel represent?",
    qAr: "في 'الصورة الملونة المفهرسة' (Indexed Color Image مثل صيغة GIF)، ماذا تمثل القيمة المخزنة في كل بكسل؟",
    optionsEn: [
      "A 24-bit concatenation of Red, Green, and Blue intensities directly",
      "An index pointing to a row in an associated color map (or color palette) that lists the RGB colors used in the image",
      "The spatial derivative of the pixel's 8-neighbors",
      "A binary 1-bit black or white threshold"
    ],
    optionsAr: [
      "دمج مباشر بـ 24-بت لشدة الأحمر والأخضر والأزرق",
      "فهرس (Index) يشير إلى صف في جدول ألوان مرتبط (Color map / Palette) يحتوي على قائمة الألوان المستخدمة في الصورة",
      "المشتقة المكانية لجيران البكسل الثمانية",
      "عتبة ثنائية 1-بت أبيض أو أسود"
    ],
    answer: 1,
    expAr: "في صفحة 38 (Figure 2.15): في الصور المفهرسة (Indexed images)، لا تعطي قيمة البكسل لونه مباشرة كما في RGB، بل تكون مجرد فهرس (Index) يشير إلى اللون داخل جدول الألوان (Color map / Color palette).",
    expEn: "Page 38: 'the image has an associated color map, or color palette, which is simply a list of all the colors used in that image. Each pixel has a value which does not give its color (as for an RGB image), but an index to the color in the map.'"
  },
  {
    id: "ch2_12",
    chapter: 2,
    section: "2.3",
    page: 38,
    category: "math",
    topic: "Image Types & File Sizes",
    qEn: "Assuming no compression and neglecting header information, what are the exact storage sizes in bytes for a 512 x 512 Binary image, a 512 x 512 Greyscale (8-bit) image, and a 512 x 512 True Color (24-bit RGB) image?",
    qAr: "بفرض عدم وجود ضغط وإهمال بيانات الترويسة، ما هي أحجام التخزين بالبايت لصورة 512×512 ثنائية (Binary)، وصورة 512×512 رمادية (Greyscale)، وصورة 512×512 ملونة حقيقية (RGB)؟",
    optionsEn: [
      "Binary: 32,768 bytes | Greyscale: 262,144 bytes | RGB: 786,432 bytes",
      "Binary: 262,144 bytes | Greyscale: 524,288 bytes | RGB: 1,048,576 bytes",
      "Binary: 64,000 bytes | Greyscale: 512,000 bytes | RGB: 1,536,000 bytes",
      "Binary: 16,384 bytes | Greyscale: 131,072 bytes | RGB: 393,216 bytes"
    ],
    optionsAr: [
      "ثنائية: 32,768 بايت | رمادية: 262,144 بايت | ملونة RGB: 786,432 بايت",
      "ثنائية: 262,144 بايت | رمادية: 524,288 بايت | ملونة RGB: 1,048,576 بايت",
      "ثنائية: 64,000 بايت | رمادية: 512,000 بايت | ملونة RGB: 1,536,000 بايت",
      "ثنائية: 16,384 بايت | رمادية: 131,072 بايت | ملونة RGB: 393,216 بايت"
    ],
    answer: 0,
    expAr: "الحساب بالتفصيل كما في صفحتي 38 و 39:\n1. عدد البكسلات = 512 × 512 = 262,144 بكسل.\n2. Binary (1 bit/pixel): 262,144 bits / 8 = 32,768 bytes (≈ 32.768 KB).\n3. Greyscale (1 byte/pixel): 262,144 × 1 = 262,144 bytes (≈ 262.14 KB).\n4. RGB Color (3 bytes/pixel): 262,144 × 3 = 786,432 bytes (≈ 786.43 KB).",
    expEn: "Pages 38–39: 512 x 512 = 262,144 pixels. Binary = 262,144 bits = 32,768 bytes. Greyscale = 262,144 x 1 byte = 262,144 bytes. RGB Color = 262,144 x 3 bytes = 786,432 bytes."
  },
  {
    id: "ch2_13",
    chapter: 2,
    section: "2.3",
    page: 39,
    category: "math",
    topic: "Image Types & File Sizes",
    qEn: "In the textbook's 'A picture is worth one thousand words' calculation (assuming 10 ASCII characters per word and 8 bits per character = 80,000 bits), what square image sizes correspond to 80,000 bits for Binary, Greyscale, and RGB images?",
    qAr: "في حسبة الكتاب لمقولة 'الصورة تساوي ألف كلمة' (بفرض أن الكلمة 10 حروف ASCII والحرف 8 بت = 80,000 بت)، ما هي أحجام الصور المربعة التي تكافئ 80,000 بت لكل من Binary و Greyscale و RGB؟",
    optionsEn: [
      "Binary: 283 x 283 | Greyscale: 100 x 100 | RGB: 58 x 58",
      "Binary: 1000 x 1000 | Greyscale: 500 x 500 | RGB: 250 x 250",
      "Binary: 512 x 512 | Greyscale: 256 x 256 | RGB: 128 x 128",
      "Binary: 800 x 800 | Greyscale: 100 x 100 | RGB: 33 x 33"
    ],
    optionsAr: [
      "ثنائية Binary: 283 × 283 | رمادية Greyscale: 100 × 100 | ملونة RGB: 58 × 58",
      "ثنائية Binary: 1000 × 1000 | رمادية Greyscale: 500 × 500 | ملونة RGB: 250 × 250",
      "ثنائية Binary: 512 × 512 | رمادية Greyscale: 256 × 256 | ملونة RGB: 128 × 128",
      "ثنائية Binary: 800 × 800 | رمادية Greyscale: 100 × 100 | ملونة RGB: 33 × 33"
    ],
    answer: 0,
    expAr: "في صفحة 39: 1000 كلمة × 10 حروف × 8 بت = 80,000 بت.\n- لصورة Binary (1 bit/pixel): √80,000 ≈ 283 × 283.\n- لصورة Greyscale (8 bits/pixel): 80,000 / 8 = 10,000 pixels -> √10,000 = 100 × 100.\n- لصورة RGB (24 bits/pixel): 80,000 / 24 = 3,333 pixels -> √3,333 ≈ 58 × 58.",
    expEn: "Page 39: 1000 x 10 x 8 = 80,000 bits. Equivalent to: 283 x 283 binary image, 100 x 100 greyscale image, or 58 x 58 RGB colour image."
  },
  {
    id: "ch2_14",
    chapter: 2,
    section: "2.3",
    page: 40,
    category: "theory",
    topic: "Image Interpolation",
    qEn: "How many nearest neighbors are used by Nearest Neighbor, Bilinear, and Bicubic interpolation respectively, and which one is the standard in Adobe Photoshop?",
    qAr: "كم عدد أقرب الجيران المستخدمين في كل من Nearest Neighbor و Bilinear و Bicubic interpolation على الترتيب، وأيها هو المعيار القياسي في برنامج Adobe Photoshop؟",
    optionsEn: [
      "1, 4, and 8 neighbors; Bilinear is the Photoshop standard",
      "1, 4, and 16 neighbors; Bicubic is the standard in commercial applications like Adobe Photoshop and Corel Photopaint",
      "4, 8, and 16 neighbors; Nearest Neighbor is the Photoshop standard",
      "2, 4, and 9 neighbors; Bicubic is only used for binary images"
    ],
    optionsAr: [
      "1، 4، و 8 جيران؛ و Bilinear هو معيار الفوتوشوب",
      "1، 4، و 16 جاراً؛ و Bicubic هو المعيار القياسي في البرامج التجارية مثل Adobe Photoshop و Corel Photopaint",
      "4، 8، و 16 جاراً؛ و Nearest Neighbor هو معيار الفوتوشوب",
      "2، 4، و 9 جيران؛ و Bicubic يُستخدم فقط للصور الثنائية"
    ],
    answer: 1,
    expAr: "في صفحتي 40 و 41: Nearest neighbor يستخدم أقرب بكسل واحد (ويسبب تشوهاً شديداً للحواف المستقيمة)، Bilinear يستخدم أقرب 4 جيران (v(x,y) = ax + by + cxy + d)، و Bicubic يستخدم أقرب 16 جاراً وهو المعيار القياسي في Adobe Photoshop و Corel Photopaint.",
    expEn: "Pages 40–41: Nearest neighbor uses 1 closest pixel; Bilinear uses the 4 nearest neighbors; Bicubic involves the 16 nearest neighbors and is the standard used in commercial image editing applications such as Adobe Photoshop and Corel Photopaint."
  },
  {
    id: "ch2_15",
    chapter: 2,
    section: "2.4",
    page: 41,
    category: "math",
    topic: "Pixel Relationships & Adjacency",
    qEn: "For a pixel p at coordinates (x, y) = (10, 20), which set of coordinates represents its 4-neighbors N4(p) and its diagonal neighbors ND(p)?",
    qAr: "لبكسل p عند الإحداثيات (x, y) = (10, 20)، أي مجموعة إحداثيات تمثل جيرانه الأربعة N4(p) وجيرانه القطريين ND(p)؟",
    optionsEn: [
      "N4(p) = {(11,20), (9,20), (10,21), (10,19)} and ND(p) = {(11,21), (11,19), (9,21), (9,19)}",
      "N4(p) = {(11,21), (11,19), (9,21), (9,19)} and ND(p) = {(11,20), (9,20), (10,21), (10,19)}",
      "N4(p) = {(10,20), (11,20), (12,20), (13,20)} and ND(p) = {(10,21), (10,22), (10,23), (10,24)}",
      "N4(p) = {(20,10), (21,10), (19,10), (20,11)} and ND(p) = {(0,0), (1,1), (2,2), (3,3)}"
    ],
    optionsAr: [
      "N4(p) = {(11,20), (9,20), (10,21), (10,19)} و ND(p) = {(11,21), (11,19), (9,21), (9,19)}",
      "N4(p) = {(11,21), (11,19), (9,21), (9,19)} و ND(p) = {(11,20), (9,20), (10,21), (10,19)}",
      "N4(p) = {(10,20), (11,20), (12,20), (13,20)} و ND(p) = {(10,21), (10,22), (10,23), (10,24)}",
      "N4(p) = {(20,10), (21,10), (19,10), (20,11)} و ND(p) = {(0,0), (1,1), (2,2), (3,3)}"
    ],
    answer: 0,
    expAr: "في صفحة 41: الجيران الأربعة N4(p) هم (x+1,y), (x-1,y), (x,y+1), (x,y-1) أي {(11,20), (9,20), (10,21), (10,19)}. والجيران القطريون ND(p) هم (x+1,y+1), (x+1,y-1), (x-1,y+1), (x-1,y-1) أي {(11,21), (11,19), (9,21), (9,19)}.",
    expEn: "Page 41: N4(p) = {(x+1,y), (x-1,y), (x,y+1), (x,y-1)}; ND(p) = {(x+1,y+1), (x+1,y-1), (x-1,y+1), (x-1,y-1)}."
  },
  {
    id: "ch2_16",
    chapter: 2,
    section: "2.4",
    page: 41,
    category: "theory",
    topic: "Pixel Relationships & Adjacency",
    qEn: "When is the neighborhood of a pixel p said to be 'closed' versus 'open'?",
    qAr: "متى يقال عن جوار البكسل (Neighborhood of p) أنه 'مغلق' (Closed) مقابل 'مفتوح' (Open)؟",
    optionsEn: [
      "It is closed if it is on the image border; open if it is in the center",
      "It is closed if it contains the pixel p itself; otherwise, it is open",
      "It is closed if all neighbors have value 0; open if they have value 255",
      "It is closed if 4-adjacency is used; open if 8-adjacency is used"
    ],
    optionsAr: [
      "يكون مغلقاً إذا كان على حافة الصورة؛ ومفتوحاً إذا كان في المركز",
      "يكون مغلقاً (Closed) إذا تضمن البكسل p نفسه؛ وإلا فيكون مفتوحاً (Open)",
      "يكون مغلقاً إذا كانت كل قيم الجيران 0؛ ومفتوحاً إذا كانت 255",
      "يكون مغلقاً عند استخدام 4-adjacency؛ ومفتوحاً عند استخدام 8-adjacency"
    ],
    answer: 1,
    expAr: "في صفحة 41: تسمى مجموعة مواقع جيران النقطة p جوار p (Neighborhood of p). يكون الجوار مغلقاً (Closed) إذا احتوى على النقطة p نفسها، وإلا يسمى مفتوحاً (Open).",
    expEn: "Page 41: 'The set of image locations of the neighbors of a point p is called the neighborhood of p. The neighborhood is said to be closed if it contains p. Otherwise, the neighborhood is said to be open.'"
  },
  {
    id: "ch2_17",
    chapter: 2,
    section: "2.4",
    page: 42,
    category: "theory",
    topic: "Pixel Relationships & Adjacency",
    qEn: "How is m-adjacency (mixed adjacency) between two pixels p and q (with values from V) defined, and why is it introduced?",
    qAr: "كيف يُعرف التجاور المختلط (m-adjacency) بين بكسلين p و q (بقيم من V)، ولماذا تم تقديمه؟",
    optionsEn: [
      "q is in N8(p) and N4(p) intersect N4(q) is full of pixels from V; introduced to blur images",
      "(a) q is in N4(p), OR (b) q is in ND(p) and the intersection N4(p) ∩ N4(q) has NO pixels whose values are from V; introduced to eliminate multiple-path ambiguities of 8-adjacency",
      "q is at distance 2 from p; introduced to replace 4-adjacency",
      "p and q have different intensity values; introduced for edge detection"
    ],
    optionsAr: [
      "أن يكون q في N8(p) وتقاطع الجيران الأربعة ممتلئاً ببكسلات من V؛ لتنعيم الصور",
      "(a) أن يكون q في N4(p)، أو (b) أن يكون q في ND(p) وتقاطع N4(p) ∩ N4(q) لا يحتوي على أي بكسلات قيمها من V؛ وتم تقديمه لإزالة غموض المسارات المتعددة في الـ 8-adjacency",
      "أن يكون q على مسافة 2 من p؛ لاستبدال 4-adjacency",
      "أن يكون لـ p و q قيم شدة مختلفة؛ لكشف الحواف"
    ],
    answer: 1,
    expAr: "في صفحة 42: يكون p و q متجاورين m-adjacent إذا تحقق: (a) q في N4(p)، أو (b) q في ND(p) وتقاطع N4(p) ∩ N4(q) خالٍ تماماً من أي بكسل ينتمي لـ V. والهدف منه إزالة الغموض (Ambiguities) الناتج عن استخدام 8-adjacency.",
    expEn: "Page 42: 'Two pixels p and q with values from V are m-adjacent if (a) q is in N4(p), or (b) q is in ND(p) and the set N4(p) ∩ N4(q) has no pixels whose values are from V. Mixed adjacency is a modification of 8-adjacency, and is introduced to eliminate the ambiguities that may result from using 8-adjacency.'"
  },
  {
    id: "ch2_18",
    chapter: 2,
    section: "2.4",
    page: 42,
    category: "math",
    topic: "Pixel Relationships & Adjacency",
    qEn: "Consider a 2x2 binary patch where the top-left pixel is p(0,0)=1, top-right is r(0,1)=1, bottom-left is s(1,0)=0, and bottom-right is q(1,1)=1, with V = {1}. Are p(0,0) and q(1,1) m-adjacent?",
    qAr: "في مصفوفة ثنائية 2×2 حيث البكسل أعلى اليسار p(0,0)=1، وأعلى اليمين r(0,1)=1، وأسفل اليسار s(1,0)=0، وأسفل اليمين q(1,1)=1، مع V={1}. هل p(0,0) و q(1,1) متجاوران m-adjacent؟",
    optionsEn: [
      "Yes, because q is in ND(p) and N4(p) ∩ N4(q) is empty",
      "No, because although q is in ND(p), their shared 4-neighbors N4(p) ∩ N4(q) contain r(0,1) which has value 1 ∈ V, violating condition (b)",
      "Yes, because any two pixels with value 1 are always m-adjacent",
      "No, because p and q are in N4(p)"
    ],
    optionsAr: [
      "نعم، لأن q في ND(p) وتقاطع الجيران الأربعة فارغ",
      "لا، لأنه رغم أن q قطري لـ p، فإن تقاطع جيرانهما الأربعة N4(p) ∩ N4(q) يحتوي على البكسل r(0,1)=1 المنتمي لـ V، مما يخالف الشرط (b)",
      "نعم، لأن أي بكسلين قيمتهما 1 يكونان دائماً m-adjacent",
      "لا، لأن p و q في N4(p)"
    ],
    answer: 1,
    expAr: "هذا هو نفس مثال الكتاب (Figure 2.16b,c صفحة 42-43)! البكسلان p(0,0) و q(1,1) قطريان، وجيرانهما الأربعة المشتركون N4(p) ∩ N4(q) هما {(0,1), (1,0)}. وبما أن (0,1) قيمته 1 (ينتمي لـ V)، فإن الشرط (b) لا يتحقق، وبالتالي فهما ليسا m-adjacent (بل يتصلان عبر (0,1) بمسار 4-path).",
    expEn: "Pages 42–43 (Figure 2.16): q(1,1) is in ND(p), and N4(p) ∩ N4(q) = {(0,1), (1,0)}. Since pixel (0,1) has value 1 (which is in V={1}), condition (b) is NOT satisfied. Therefore, p and q are NOT m-adjacent."
  },
  {
    id: "ch2_19",
    chapter: 2,
    section: "2.4",
    page: 43,
    category: "theory",
    topic: "Pixel Relationships & Adjacency",
    qEn: "Why do border-following algorithms usually follow the 'outer border' (in the background) rather than the 'inner border' of a region R?",
    qAr: "لماذا تتبع خوارزميات تتبع الحدود (Border-following algorithms) عادةً 'الحد الخارجي' (Outer border في الخلفية) بدلاً من 'الحد الداخلي' (Inner border) للمنطقة R؟",
    optionsEn: [
      "Because the outer border uses fewer bits per pixel",
      "To guarantee that the resulting boundary will always form a closed path (since the inner border of a 1-pixel thick line does not form a closed path)",
      "Because the inner border is always completely black",
      "Because outer borders do not require connectivity definitions"
    ],
    optionsAr: [
      "لأن الحد الخارجي يستهلك بتات أقل لكل بكسل",
      "لضمان أن النتيجة ستشكل دائماً مساراً مغلقاً (Closed path)، لأن الحد الداخلي لخط بسمك بكسل واحد لا يشكل مساراً مغلقاً",
      "لأن الحد الداخلي يكون أسود بالكامل دائماً",
      "لأن الحدود الخارجية لا تتطلب تعريفات اتصال"
    ],
    answer: 1,
    expAr: "في صفحة 43 (Figure 2.16f): الحد الداخلي (Inner border) لمنطقة بسمك بكسل واحد هو المنطقة نفسها ولا يحقق تعريف المسار المغلق (Closed path). أما الحد الخارجي (Outer border) في الخلفية فيشكل دائماً مساراً مغلقاً حول المنطقة.",
    expEn: "Page 43: 'Such algorithms usually are formulated to follow the outer boundary in order to guarantee that the result will form a closed path. For instance, the inner border of the 1-valued region in Fig. 2.16(f) is the region itself. This border does not satisfy the definition of a closed path. On the other hand, the outer border of the region does form a closed path.'"
  },
  {
    id: "ch2_20",
    chapter: 2,
    section: "2.4",
    page: 44,
    category: "theory",
    topic: "Pixel Relationships & Adjacency",
    qEn: "What is the key conceptual difference between the 'boundary' of a finite region and an 'edge' in a digital image?",
    qAr: "ما هو الفرق المفاهيمي الأساسي بين 'الحد' (Boundary) لمنطقة محدودة و'الحافة' (Edge) في الصورة الرقمية؟",
    optionsEn: [
      "A boundary is a local concept based on derivatives, whereas an edge is a global closed path",
      "The boundary of a finite region forms a closed path and is a 'global' concept, whereas an edge is formed from pixels with derivative values exceeding a preset threshold and is a 'local' concept based on intensity discontinuity at a point",
      "Boundaries only exist in RGB images, whereas edges only exist in binary images",
      "There is no difference; boundary and edge are 100% identical in all cases"
    ],
    optionsAr: [
      "الـ Boundary مفهوم محلي يعتمد على المشتقات، بينما الـ Edge مسار مغلق شامل",
      "الـ Boundary لمنطقة محدودة يشكل مساراً مغلقاً فهو مفهوم شامل ('Global' concept)، بينما الـ Edge يتكون من بكسلات تتجاوز قيم مشتقاتها عتبة محددة فهو مفهوم محلي ('Local' concept) يقيس عدم استمرارية الشدة عند نقطة",
      "الحدود توجد فقط في صور RGB، بينما الحواف توجد فقط في الصور الثنائية",
      "لا يوجد أي فرق؛ فالمصطلحان متطابقان 100% في جميع الحالات"
    ],
    answer: 1,
    expAr: "في صفحة 44 (فقرة مهمة جداً للامتحان): حد المنطقة المحدودة (Boundary) يشكل مساراً مغلقاً ولذلك فهو مفهوم شامل ('Global' concept)، بينما تتكون الحواف (Edges) من بكسلات تتجاوز قيم مشتقاتها عتبة مسبقة ولذلك فالـ Edge هو مفهوم محلي ('Local' concept) يعتمد على عدم استمرارية الشدة عند نقطة.",
    expEn: "Page 44: 'The boundary of a finite region forms a closed path and is thus a \"global\" concept. Edges are formed from pixels with derivative values that exceed a preset threshold. Thus, an edge is a \"local\" concept that is based on a measure of intensity-level discontinuity at a point.'"
  },
  {
    id: "ch2_21",
    chapter: 2,
    section: "2.3",
    page: 30,
    category: "tf",
    topic: "Sampling & Storage",
    qEn: "True or False: In the textbook's coordinate convention for digital images f(x, y), the origin (0,0) is at the top-left corner, the positive x-axis extends downward (rows), and the positive y-axis extends to the right (columns).",
    qAr: "صح أم خطأ: في نظام الإحداثيات المتبع في الكتاب للصور الرقمية f(x, y)، تقع نقطة الأصل (0,0) في الزاوية اليسرى العليا، ويمتد المحور x الموجب لأسفل (الصفوف)، ويمتد المحور y الموجب لليمين (الأعمدة).",
    optionsEn: ["True", "False"],
    optionsAr: ["صح (True)", "خطأ (False)"],
    answer: 0,
    expAr: "العبارة صحيحة (صفحتا 30 و 31 - Figure 2.8): نقطة الأصل (0,0) في أعلى اليسار، والمحور x يتجه لأسفل (يناظر الصفوف r)، والمحور y يتجه لليمين (يناظر الأعمدة c).",
    expEn: "Pages 30–31 (Figure 2.8): 'we define the origin of an image at the top left corner... the positive x-axis extends downward and the positive y-axis extends to the right.'"
  },

  // ============================================================================
  // CHAPTER 3: INTENSITY TRANSFORMATIONS & SPATIAL FILTERING (Pages 45 – 92)
  // ============================================================================
  {
    id: "ch3_01",
    chapter: 3,
    section: "3.1-3.2",
    page: 46,
    category: "theory",
    topic: "Spatial Domain Basics",
    qEn: "In spatial domain processing g(x, y) = T[f(x, y)], what happens when the neighborhood size is 1 x 1?",
    qAr: "في المعالجة في المجال المكاني g(x, y) = T[f(x, y)]، ماذا يحدث عندما يكون حجم الجوار 1 × 1؟",
    optionsEn: [
      "The operation becomes a 2-D Fourier transform",
      "g depends only on the value of f at a single point (x, y), and T becomes an intensity transformation function s = T(r) (point processing)",
      "The image is automatically padded with zeros",
      "The operation computes the median of 9 neighbors"
    ],
    optionsAr: [
      "تصبح العملية تحويل فورييه ثنائي الأبعاد",
      "تعتمد g فقط على قيمة f عند نقطة واحدة (x, y)، ويصبح T دالة تحويل شدة s = T(r) تسمى معالجة النقطة (Point processing)",
      "يتم حشو الصورة بالأصفار تلقائياً",
      "تحسب العملية وسيط 9 جيران"
    ],
    answer: 1,
    expAr: "في صفحتي 46 و 47: أصغر جوار ممكن هو بحجم 1 × 1، وفي هذه الحالة تعتمد g فقط على قيمة f عند نقطة واحدة (x, y) ويصبح T دالة تحويل شدة s = T(r) وتسمى هذه الطرق Point processing techniques.",
    expEn: "Pages 46–47: 'The smallest possible neighborhood is of size 1 x 1. In this case, g depends only on the value of f at a single point (x, y) and T becomes an intensity (also called a gray-level, or mapping) transformation function of the form s = T(r)... called point processing techniques.'"
  },
  {
    id: "ch3_02",
    chapter: 3,
    section: "3.3",
    page: 47,
    category: "math",
    topic: "Intensity Transformations",
    qEn: "What is the formula for the negative of an image with intensity levels in the range [0, L - 1], and for an 8-bit image (L = 256), what is the negative of a pixel with intensity r = 200?",
    qAr: "ما هي معادلة الصورة السالبة (Image Negative) لصورة مستويات شدتها في المدى [0, L-1]، ولصورة 8-بت (L=256) ما هي القيمة السالبة لبكسل شدته r = 200؟",
    optionsEn: [
      "s = L - r; for r = 200, s = 56",
      "s = L - 1 - r; for r = 200, s = 255 - 200 = 55",
      "s = 255 + r; for r = 200, s = 455",
      "s = r / 255; for r = 200, s = 0.78"
    ],
    optionsAr: [
      "s = L - r؛ وعند r = 200 تكون s = 56",
      "s = L - 1 - r؛ وعند r = 200 تكون s = 255 - 200 = 55",
      "s = 255 + r؛ وعند r = 200 تكون s = 455",
      "s = r / 255؛ وعند r = 200 تكون s = 0.78"
    ],
    answer: 1,
    expAr: "في صفحة 47: معادلة الصورة السالبة هي s = L - 1 - r. وفي صورة 8-bit يكون L = 256، أي s = 256 - 1 - 200 = 255 - 200 = 55. وتُستخدم لتعزيز التفاصيل البيضاء أو الرمادية المدفونة في مناطق مظلمة مهيمنة (مثل Digital mammogram).",
    expEn: "Page 47: 'The negative of an image with intensity levels in the range [0, L - 1] is obtained by using the negative transformation function: s = L - 1 - r.' For L = 256 and r = 200, s = 255 - 200 = 55."
  },
  {
    id: "ch3_03",
    chapter: 3,
    section: "3.3",
    page: 48,
    category: "theory",
    topic: "Intensity Transformations",
    qEn: "How does the Log Transformation s = c log(1 + r) map intensity levels, and what is its most important characteristic demonstrated on a Fourier spectrum image?",
    qAr: "كيف يحول التحويل اللوغاريتمي s = c log(1 + r) مستويات الشدة، وما هي أهم خاصية له كما ظهرت في صورة طيف فورييه (Fourier spectrum)؟",
    optionsEn: [
      "It maps a narrow range of high intensity values into a wider range; it sharpens edges",
      "It maps a narrow range of low (dark) intensity values into a wider range of output levels while compressing higher-level values; it compresses the dynamic range of pixel values (e.g., from [0, 1.5×10^6] to [0, 6.2])",
      "It converts grayscale images into binary images at threshold k",
      "It rotates the image by 180 degrees"
    ],
    optionsAr: [
      "يحول المدى الضيق من القيم العالية إلى مدى أوسع؛ ويزيد حدة الحواف",
      "يحول المدى الضيق من القيم المنخفضة (المظلمة) إلى مدى أوسع من مستويات الخرج بينما يضغط القيم العالية؛ وأهم خاصية له هي ضغط المدى الديناميكي (مثل ضغط طيف فورييه من [0, 1.5×10^6] إلى [0, 6.2])",
      "يحول الصور الرمادية إلى صور ثنائية عند العتبة k",
      "يدور الصورة بزاوية 180 درجة"
    ],
    answer: 1,
    expAr: "في صفحتي 48 و 49 (Figure 3.5): يمدد التحويل اللوغاريتمي s = c log(1+r) قيم البكسلات المظلمة ويضغط القيم العالية (والعكس للـ Inverse log). وأهم خاصية له هي أنه يضغط المدى الديناميكي الكبير للقيم كما في طيف فورييه.",
    expEn: "Pages 48–49: 'this transformation maps a narrow range of low intensity values in the input into a wider range of output levels... We use a transformation of this type to expand the values of dark pixels in an image, while compressing the higher-level values... The log function has the important characteristic that it compresses the dynamic range of pixel values.'"
  },
  {
    id: "ch3_04",
    chapter: 3,
    section: "3.3",
    page: 50,
    category: "math",
    topic: "Intensity Transformations",
    qEn: "Cathode Ray Tube (CRT) monitors have a power-law response with gamma varying from 1.8 to 2.5, tending to produce images that are darker than intended. If a monitor has γ = 2.5, what gamma correction transformation should be applied to preprocess the image?",
    qAr: "تمتلك شاشات CRT استجابة أسّية بـ جاما تتراوح من 1.8 إلى 2.5 مما يجعل الصور أغمق من المقصود. إذا كانت الشاشة لها γ = 2.5، فما هو تحويل تصحيح جاما (Gamma correction) الذي يجب تطبيقه مسبقاً على الصورة؟",
    optionsEn: [
      "s = r^2.5",
      "s = r^(1 / 2.5) = r^0.4",
      "s = 255 - r",
      "s = 2.5 * log(1 + r)"
    ],
    optionsAr: [
      "s = r^2.5",
      "s = r^(1 / 2.5) = r^0.4",
      "s = 255 - r",
      "s = 2.5 * log(1 + r)"
    ],
    answer: 1,
    expAr: "في صفحة 50 (Figure 3.7): لتصحيح شاشة لها γ = 2.5 (والتي تغمق الصورة)، نطبق تحويل تصحيح جاما (Gamma correction) بالأس العكسي 1/γ: s = r^(1/2.5) = r^0.4 قبل إدخال الصورة للشاشة.",
    expEn: "Page 50 (Figure 3.7): 'In this case, gamma correction consists of using the transformation s = r^(1/2.5) = r^0.4 to preprocess the image before inputting it into the monitor.'"
  },
  {
    id: "ch3_05",
    chapter: 3,
    section: "3.3",
    page: 51,
    category: "theory",
    topic: "Intensity Transformations",
    qEn: "In Power-Law transformations s = c r^γ, when should you use fractional values of γ (γ < 1, as in the dark MRI spine example) versus values of γ > 1 (as in the washed-out aerial runway image)?",
    qAr: "في تحويلات القوى s = c r^γ، متى نستخدم قيماً كسرية لـ γ (أي γ < 1 كما في صورة الرنين المغناطيسي المظلمة للعمود الفقري) مقابل قيم γ > 1 (كما في الصورة الجوية الباهتة لمدرج المطار)؟",
    optionsEn: [
      "Use γ < 1 to darken washed-out images; use γ > 1 to brighten dark images",
      "Use γ < 1 to expand dark input levels (brightening dark images like the MRI spine with γ = 0.4); use γ > 1 to compress intensity levels and increase contrast in washed-out bright images (like the aerial image with γ = 3.0, 4.0, 5.0)",
      "Both γ < 1 and γ > 1 produce binary images",
      "γ = 1 siempre inverts the image into a negative"
    ],
    optionsAr: [
      "نستخدم γ < 1 لتغميق الصور الباهتة؛ ونستخدم γ > 1 لتفتيح الصور المظلمة",
      "نستخدم γ < 1 لتمديد المستويات المظلمة (تفتيح الصور المظلمة مثل MRI العمود الفقري عند γ=0.4)؛ ونستخدم γ > 1 لضغط مستويات الشدة وزيادة التباين في الصور الباهتة الفاتحة (مثل الصورة الجوية عند γ=3, 4, 5)",
      "كل من γ < 1 و γ > 1 ينتجان صوراً ثنائية",
      "عند γ = 1 تنعكس الصورة إلى سالبة دائماً"
    ],
    answer: 1,
    expAr: "في صفحات 49–52 (Examples 3.1 & 3.2): المنحنيات ذات γ < 1 توسع المدى الضيق من القيم المظلمة فتفتح الصور الداكنة (مثل MRI العمود الفقري عند γ = 0.6, 0.4). أما γ > 1 فتعمل العكس تماماً وتصلح الصور الفاتحة الباهتة (Washed-out appearance) مثل الصورة الجوية عند γ = 3, 4, 5. وعند c = γ = 1 تصبح الدالة Identity.",
    expEn: "Pages 49–52: Fractional values of gamma (γ < 1) map a narrow range of dark input values into a wider range of output values (used in Example 3.1 MRI spine, best at γ=0.4). Values of γ > 1 compress intensity levels to fix washed-out images (used in Example 3.2 aerial image with γ=3.0, 4.0, 5.0)."
  },
  {
    id: "ch3_06",
    chapter: 3,
    section: "3.3",
    page: 53,
    category: "theory",
    topic: "Piecewise Linear Transformations",
    qEn: "In the piecewise linear Contrast Stretching function controlled by points (r1, s1) and (r2, s2), what condition creates a binary thresholding function, and why do we generally assume r1 <= r2 and s1 <= s2?",
    qAr: "في دالة مط التباين (Contrast Stretching) المحكومة بالنقطتين (r1, s1) و (r2, s2)، ما هو الشرط الذي يحولها إلى دالة عتبة ثنائية (Thresholding function)، ولماذا نفترض عموماً أن r1 <= r2 و s1 <= s2؟",
    optionsEn: [
      "r1 = s1 and r2 = s2 creates thresholding; r1 > r2 prevents blurring",
      "r1 = r2, s1 = 0, and s2 = L - 1 creates a binary thresholding function; r1 <= r2 and s1 <= s2 ensures the function is single-valued and monotonically increasing to preserve the order of intensity levels and prevent artifacts",
      "r1 = 0 and r2 = 255 creates thresholding; s1 > s2 creates color images",
      "r1 = L - 1 and r2 = 0 creates thresholding"
    ],
    optionsAr: [
      "الشرط r1 = s1 و r2 = s2 يصنع دالة عتبة؛ و r1 > r2 يمنع الضبابية",
      "الشرط r1 = r2, s1 = 0, s2 = L-1 يصنع دالة عتبة ثنائية؛ وشرط r1 <= r2 و s1 <= s2 يضمن أن الدالة وحيدة القيمة وتزايدية رتيبة للحفاظ على ترتيب مستويات الشدة ومنع التشوهات",
      "الشرط r1 = 0 و r2 = 255 يصنع دالة عتبة؛ و s1 > s2 يصنع صوراً ملونة",
      "الشرط r1 = L-1 و r2 = 0 يصنع دالة عتبة"
    ],
    answer: 1,
    expAr: "في صفحتي 53 و 54 (Figure 3.10): إذا كان r1 = s1 و r2 = s2 لا يحدث تغير في الشدة. وإذا كان r1 = r2, s1 = 0, s2 = L - 1 تصبح الدالة Thresholding function تنتج صورة ثنائية. ونفترض دائماً r1 <= r2 و s1 <= s2 لتكون الدالة وحيدة القيمة وتزايدية رتيبة (Single-valued and monotonically increasing) للحفاظ على ترتيب التدرج ومنع التشوهات.",
    expEn: "Pages 53–54: 'If r1 = r2, s1 = 0, and s2 = L - 1, the transformation becomes a thresholding function that creates a binary image... In general, r1 <= r2 and s1 <= s2 is assumed so that the function is single valued and monotonically increasing. This preserves the order of intensity levels, thus preventing the creation of intensity artifacts.'"
  },
  {
    id: "ch3_07",
    chapter: 3,
    section: "3.3",
    page: 56,
    category: "math",
    topic: "Piecewise Linear Transformations",
    qEn: "In Bit-Plane Slicing of an 8-bit image (planes 1 to 8, where plane 8 is the highest-order bit), how is the 8th bit plane obtained by thresholding, and what are the 8 bit-plane values (from plane 8 down to plane 1) for a pixel with decimal intensity 194?",
    qAr: "في تشريح مستويات البت (Bit-Plane Slicing) لصورة 8-بت (من المستوى 1 إلى 8 حيث 8 هو الأعلى أهمية)، كيف نحصل على المستوى الثامن بالعتبة، وما هي قيم المستويات الثمانية (من الثامن للأول) لبكسل شدته العشرية 194؟",
    optionsEn: [
      "Threshold 0..63 -> 0 and 64..255 -> 1; binary for 194 is 0 1 0 0 0 0 1 1",
      "Threshold 0..127 -> 0 and 128..255 -> 1; binary for 194 (from plane 8 to plane 1) is 1 1 0 0 0 0 1 0",
      "Threshold 0..194 -> 0 and 195..255 -> 1; binary for 194 is 1 1 1 1 0 0 0 0",
      "Threshold 0..100 -> 0 and 101..255 -> 1; binary for 194 is 1 0 1 0 1 0 1 0"
    ],
    optionsAr: [
      "عتبة تحول 0..63 إلى 0 و 64..255 إلى 1؛ والتمثيل الثنائي لـ 194 هو 0 1 0 0 0 0 1 1",
      "عتبة تحول 0..127 إلى 0 و 128..255 إلى 1؛ والتمثيل الثنائي لـ 194 (من المستوى 8 إلى 1) هو 1 1 0 0 0 0 1 0",
      "عتبة تحول 0..194 إلى 0 و 195..255 إلى 1؛ والتمثيل الثنائي لـ 194 هو 1 1 1 1 0 0 0 0",
      "عتبة تحول 0..100 إلى 0 و 101..255 إلى 1؛ والتمثيل الثنائي لـ 194 هو 1 0 1 0 1 0 1 0"
    ],
    answer: 1,
    expAr: "في صفحتي 56 و 57 (Figure 3.14): نحصل على المستوى الثامن (8th bit plane) بدالة عتبة تحول القيم بين 0 و 127 إلى 0، والقيم بين 128 و 255 إلى 1. والعدد 194 = 128 + 64 + 2، إذن تمثيله الثنائي من المستوى 8 إلى 1 هو: 1 1 0 0 0 0 1 0.",
    expEn: "Pages 56–57: 'The binary image for the 8th bit plane of an 8-bit image can be obtained by thresholding the input image with a transformation function that maps to 0 intensity values between 0 and 127, and maps to 1 values between 128 and 255.' For decimal 194 (128 + 64 + 2), the bits from plane 8 to plane 1 are 1 1 0 0 0 0 1 0."
  },
  {
    id: "ch3_08",
    chapter: 3,
    section: "3.3",
    page: 58,
    category: "math",
    topic: "Piecewise Linear Transformations",
    qEn: "When reconstructing an 8-bit grayscale image from its bit planes, what constant is the nth bit plane multiplied by, and how much storage is saved by storing only the 4 highest-order bit planes (planes 8, 7, 6, and 5)?",
    qAr: "عند إعادة بناء صورة رمادية 8-بت من مستويات البت الخاصة بها، في أي ثابت يُضرب المستوى رقم n، وكم نسبة التوفير في التخزين عند حفظ أعلى 4 مستويات فقط (8، 7، 6، 5)؟",
    optionsEn: [
      "Multiplied by 2^n (plane 8 by 256, plane 7 by 128); saves 25% storage",
      "Multiplied by 2^(n-1) (plane 8 by 128, plane 7 by 64, plane 6 by 32, plane 5 by 16); saves 50% storage",
      "Multiplied by n * 10; saves 75% storage",
      "Multiplied by 1/8; saves 80% storage"
    ],
    optionsAr: [
      "يُضرب في 2^n (المستوى 8 في 256، والسابع في 128)؛ ويوفر 25% من المساحة",
      "يُضرب في 2^(n-1) (المستوى 8 في 128، السابع في 64، السادس في 32، الخامس في 16)؛ ويوفر 50% من مساحة التخزين",
      "يُضرب في n * 10؛ ويوفر 75% من المساحة",
      "يُضرب في 1/8؛ ويوفر 80% من المساحة"
    ],
    answer: 1,
    expAr: "في صفحة 58 (Figure 3.15): تتم إعادة البناء بضرب بكسلات المستوى رقم n في الثابت 2^(n-1) (أي نضرب المستوى 8 في 128، والمستوى 7 في 64، ثم نجمع). وتخزين أعلى 4 مستويات بدلاً من 8 مستويات يوفر 50% من مساحة التخزين.",
    expEn: "Page 58: 'The reconstruction is done by multiplying the pixels of the nth plane by the constant 2^(n-1)... Thus, to obtain Fig. 3.15(a), we multiplied bit plane 8 by 128, bit plane 7 by 64, and added the two planes... Storing these four planes instead of the original image requires 50% less storage.'"
  },
  {
    id: "ch3_09",
    chapter: 3,
    section: "3.4",
    page: 58,
    category: "theory",
    topic: "Histogram Processing",
    qEn: "For an M x N digital image with intensity levels r_k in [0, L-1], how is the normalized histogram p(r_k) defined, and what does the sum of p(r_k) over all k equal?",
    qAr: "لصورة رقمية بحجم M × N ومستويات شدة r_k في المدى [0, L-1]، كيف يُعرّف الهيستوجرام المطبع p(r_k)، وماذا يساوي مجموع كل قيم p(r_k) لجميع قيم k؟",
    optionsEn: [
      "p(r_k) = n_k * MN; the sum over all k equals MN",
      "p(r_k) = n_k / MN (where n_k is the number of pixels with intensity r_k); the sum of p(r_k) for all values of k is always 1",
      "p(r_k) = r_k / (L - 1); the sum over all k equals 255",
      "p(r_k) = log(n_k); the sum over all k equals 0"
    ],
    optionsAr: [
      "p(r_k) = n_k * MN؛ والمجموع يساوي MN",
      "p(r_k) = n_k / MN (حيث n_k عدد البكسلات ذات الشدة r_k)؛ ومجموع p(r_k) لكل قيم k يساوي 1 دائماً",
      "p(r_k) = r_k / (L - 1)؛ والمجموع يساوي 255",
      "p(r_k) = log(n_k)؛ والمجموع يساوي 0"
    ],
    answer: 1,
    expAr: "في صفحتي 58 و 59: الهيستوجرام غير المطبع هو h(r_k) = n_k، والهيستوجرام المطبع هو p(r_k) = h(r_k)/MN = n_k/MN، ومجموع مركباته لجميع قيم k يساوي 1 دائماً لأنها تمثل تقديرات احتمالات ظهور مستويات الشدة.",
    expEn: "Pages 58–59: 'the normalized histogram of f is defined as p(r_k) = h(r_k)/MN = n_k/MN... The sum of p(r_k) for all values of k is always 1. The components of p(r_k) are estimates of the probabilities of intensity levels occurring in an image.'"
  },
  {
    id: "ch3_10",
    chapter: 3,
    section: "3.4",
    page: 61,
    category: "math",
    topic: "Histogram Equalization",
    qEn: "In Example 3.4 (Table 3.1, a 3-bit image with L = 8 levels [0..7] of size 64 x 64 = 4096 pixels), given probabilities p_r(r0)=0.19, p_r(r1)=0.25, p_r(r2)=0.21, what are the exact equalized integer output levels s0, s1, and s2 using s_k = (L - 1) * sum_{j=0}^k p_r(r_j)?",
    qAr: "في المثال 3.4 (جدول 3.1، صورة 3-بت بها L=8 مستويات [0..7] بحجم 64×64 = 4096 بكسل)، إذا كانت الاحتمالات p_r(r0)=0.19 و p_r(r1)=0.25 و p_r(r2)=0.21، فما هي قيم الخرج الصحيحة المقربة s0 و s1 و s2 بعد تسوية الهيستوجرام؟",
    optionsEn: [
      "s0 = 2, s1 = 4, s2 = 6",
      "s0 = 1.33 -> 1, s1 = 3.08 -> 3, s2 = 4.55 -> 5",
      "s0 = 0, s1 = 1, s2 = 2",
      "s0 = 1.52 -> 2, s1 = 3.52 -> 4, s2 = 5.20 -> 5"
    ],
    optionsAr: [
      "s0 = 2, s1 = 4, s2 = 6",
      "s0 = 1.33 -> 1, s1 = 3.08 -> 3, s2 = 4.55 -> 5",
      "s0 = 0, s1 = 1, s2 = 2",
      "s0 = 1.52 -> 2, s1 = 3.52 -> 4, s2 = 5.20 -> 5"
    ],
    answer: 1,
    expAr: "الحل بالتفصيل كما في صفحتي 61 و 62:\nبما أن L = 8 فإن L - 1 = 7:\n• s0 = 7 × (0.19) = 1.33 ≈ 1\n• s1 = 7 × (0.19 + 0.25) = 7 × 0.44 = 3.08 ≈ 3\n• s2 = 7 × (0.44 + 0.21) = 7 × 0.65 = 4.55 ≈ 5.",
    expEn: "Pages 61–62 (Example 3.4): With L - 1 = 7: s0 = 7 * 0.19 = 1.33 -> 1; s1 = 7 * (0.19 + 0.25) = 7 * 0.44 = 3.08 -> 3; s2 = 7 * (0.44 + 0.21) = 7 * 0.65 = 4.55 -> 5."
  },
  {
    id: "ch3_11",
    chapter: 3,
    section: "3.4",
    page: 62,
    category: "math",
    topic: "Histogram Equalization",
    qEn: "In Example 3.4 (Table 3.1), both r3 (656 pixels) and r4 (329 pixels) are mapped by histogram equalization to the same output intensity level s = 6 (while no other r_k maps to 6). How many pixels in the equalized image have intensity level 6, and what is its new probability p_s(6)?",
    qAr: "في المثال 3.4 (جدول 3.1)، يتحول كل من المستوى r3 (عدد بكسلاته 656) والمستوى r4 (عدد بكسلاته 329) إلى نفس مستوى الشدة الجديد s = 6. كم عدد البكسلات في الصورة الناتجة التي لها شدة 6، وما هي احتماليتها الجديدة p_s(6)؟",
    optionsEn: [
      "656 pixels; p_s(6) = 0.16",
      "985 pixels (656 + 329); p_s(6) = 985 / 4096 ≈ 0.24",
      "329 pixels; p_s(6) = 0.08",
      "448 pixels; p_s(6) = 0.11"
    ],
    optionsAr: [
      "656 بكسل؛ واحتماليتها 0.16",
      "985 بكسل (656 + 329)؛ واحتماليتها الجديدة p_s(6) = 985 / 4096 ≈ 0.24",
      "329 بكسل؛ واحتماليتها 0.08",
      "448 بكسل؛ واحتماليتها 0.11"
    ],
    answer: 1,
    expAr: "في صفحة 62: بما أن r3 = 3 (656 بكسل) و r4 = 4 (329 بكسل) تحولا معاً إلى القيمة 6، نجمع عدد بكسلاتهما: 656 + 329 = 985 بكسل، وتكون الاحتمالية في الهيستوجرام الجديد هي 985 / 4096 = 0.24.",
    expEn: "Page 62: 'However, both r3 and r4 were mapped to the same value, 6, so there are (656 + 329) = 985 pixels in the equalized image with this value... Dividing these numbers by MN = 4096 yielded the equalized histogram.'"
  },
  {
    id: "ch3_12",
    chapter: 3,
    section: "3.5",
    page: 65,
    category: "theory",
    topic: "Spatial Filtering: Correlation vs. Convolution",
    qEn: "What is the exact operational difference between spatial correlation and spatial convolution, and when do they yield the exact same result?",
    qAr: "ما هو الفرق العملي الدقيق بين الارتباط المكاني (Spatial correlation) والالتفاف المكاني (Spatial convolution)، ومتى يعطيان نفس النتيجة تماماً؟",
    optionsEn: [
      "Convolution multiplies pixels in the frequency domain; correlation adds pixels in the spatial domain",
      "The mechanics of spatial convolution are the same as correlation, EXCEPT that the filter kernel is pre-rotated by 180°; they yield the same result when the kernel values are symmetric about its center",
      "Correlation rotates the kernel by 90°; convolution rotates the image by 45°",
      "Correlation is commutative; convolution is neither commutative nor associative"
    ],
    optionsAr: [
      "الالتفاف يضرب البكسلات في مجال التردد؛ والارتباط يجمع البكسلات في المجال المكاني",
      "ميكانيكا الالتفاف (Convolution) هي نفسها الارتباط (Correlation) باستثناء أن الفلتر (Kernel) يُدوّر مسبقاً بزاوية 180 درجة؛ ويعطيان نفس النتيجة عندما تكون قيم الفلتر متماثلة حول مركزه",
      "الارتباط يدور الفلتر 90 درجة؛ والالتفاف يدور الصورة 45 درجة",
      "الارتباط عملية إبدالية؛ والالتفاف ليس إبدالياً ولا تجميعياً"
    ],
    answer: 1,
    expAr: "في صفحتي 65 و 67: عملية الـ Convolution هي نفسها الـ Correlation (تحريك مركز الفلتر وحساب مجموع الضرب) باستثناء تدوير الفلتر مسبقاً بزاوية 180 درجة. ويتساويان إذا كان الفلتر متماثلاً حول مركزه (Symmetric about its center).",
    expEn: "Page 65: 'The mechanics of spatial convolution are the same, except that the correlation kernel is rotated by 180°. Thus, when the values of a kernel are symmetric about its center, correlation and convolution yield the same result.'"
  },
  {
    id: "ch3_13",
    chapter: 3,
    section: "3.5",
    page: 67,
    category: "theory",
    topic: "Spatial Filtering: Correlation vs. Convolution",
    qEn: "What is the result of correlating a kernel w with a discrete unit impulse (a function containing a single 1 with the rest being 0s), versus convolving w with a discrete unit impulse?",
    qAr: "ما هي نتيجة عمل ارتباط (Correlation) لفلتر w مع نبضة وحدة متقطعة (Discrete unit impulse تحتوي على 1 واحد والباقي أصفار)، مقابل عمل التفاف (Convolution) للفلتر w مع نبضة الوحدة؟",
    optionsEn: [
      "Correlation yields all zeros; convolution yields a single 1",
      "Correlating w with a discrete unit impulse yields a copy of w rotated by 180°, whereas convolving w with a unit impulse yields an exact (unrotated) copy of w at the location of the impulse",
      "Correlating w yields an exact copy of w; convolving yields w rotated by 180°",
      "Both yield the average intensity of the image"
    ],
    optionsAr: [
      "الارتباط يعطي أصفاراً؛ والالتفاف يعطي 1 واحداً",
      "عمل Correlation للفلتر w مع نبضة الوحدة يعطي نسخة من w مدورة بزاوية 180 درجة، بينما عمل Convolution مع نبضة الوحدة يعطي نسخة طبق الأصل من w عند موقع النبضة",
      "الارتباط يعطي نسخة طبق الأصل؛ والالتفاف يعطي نسخة مدورة 180 درجة",
      "كلاهما يعطي متوسط شدة الإضاءة للصورة"
    ],
    answer: 1,
    expAr: "في صفحة 67 (Figure 3.20): في الـ 1-D مثال النبضة مع الفلتر [1 2 4 2 8]: الـ Correlation أنتج [8 2 4 2 1] (نسخة مدورة 180 درجة)، بينما الـ Convolution (بعد التدوير المسبق للفلتر) أنتج [1 2 4 2 8] أي نسخة طبق الأصل من الفلتر عند موقع النبضة!",
    expEn: "Page 67: 'Correlating a kernel with a discrete unit impulse yields a rotated version of the kernel (by 180°) at the location of the impulse... convolving a function with an impulse yields an exact copy of the function at the location of the impulse.'"
  },
  {
    id: "ch3_14",
    chapter: 3,
    section: "3.5",
    page: 68,
    category: "math",
    topic: "Spatial Filtering: Correlation vs. Convolution",
    qEn: "For a spatial filter kernel of odd size m x n applied to an M x N image, what is the minimum zero-padding required on each side for standard filtering, and what is the padding and output size Sv x Sh for 'full' (extended) convolution?",
    qAr: "لفلتر مكاني بحجم فردي m × n يطبق على صورة M × N، ما هو الحد الأدنى للحشو بالأصفار (Zero-padding) المطلوب في الفلترة القياسية، وما هو الحشو وحجم المصفوفة الناتجة في الالتفاف الكامل (Full/Extended convolution)؟",
    optionsEn: [
      "Standard padding: (m-1)/2 rows top/bottom and (n-1)/2 columns left/right (output M x N); Full padding: (m-1) rows and (n-1) columns with full output size (M + m - 1) x (N + n - 1)",
      "Standard padding: m rows and n columns; Full padding: 2m rows and 2n columns",
      "Standard padding: 1 row and 1 column for all kernel sizes; Full padding: 2 rows and 2 columns",
      "No padding is ever used in spatial correlation or convolution"
    ],
    optionsAr: [
      "الحشو القياسي: (m-1)/2 صفوف أعلى وأسفل و(n-1)/2 أعمدة يميناً ويساراً (والحجم الناتج M×N)؛ والحشو الكامل (Full): (m-1) صفاً و(n-1) عموداً بحجم ناتج (M + m - 1) × (N + n - 1)",
      "الحشو القياسي: m صفوف و n أعمدة؛ والحشو الكامل: 2m صفوف و 2n أعمدة",
      "الحشو القياسي: صف واحد وعمود واحد دائماً لأي حجم فلتر؛ والحشو الكامل: صفان وعمودان",
      "لا يُستخدم الحشو بالأصفار أبداً في الارتباط أو الالتفاف"
    ],
    answer: 0,
    expAr: "في صفحتي 68 و 69: للفلترة القياسية (حيث يزور مركز الفلتر كل بكسل في f) نحتاج حشواً قدره (m-1)/2 صفوف أعلى وأسفل و(n-1)/2 أعمدة يميناً ويساراً (مثلاً لفلتر 3×3 نحتاج صفاً واحداً وعموداً واحداً). أما للالتفاف الكامل (Full convolution حيث يزور كل عنصر من الفلتر كل بكسل) فيزيد الحشو إلى (m-1) و (n-1) ويكون الحجم الناتج (M+m-1) × (N+n-1).",
    expEn: "Pages 68–69: Standard padding requires (m-1)/2 rows top/bottom and (n-1)/2 columns left/right (size M x N). Extended/full convolution requires (m-1) elements above/below and (n-1) left/right, yielding size Sv x Sh = (M + m - 1) x (N + n - 1)."
  },
  {
    id: "ch3_15",
    chapter: 3,
    section: "3.6",
    page: 71,
    category: "theory",
    topic: "Smoothing (Lowpass) Filters",
    qEn: "In an m x n Box Filter kernel, why is a normalizing constant of 1/(mn) placed in front of the array of 1s, and why is a box kernel separable?",
    qAr: "في فلتر الصندوق (Box Filter) بحجم m × n، لماذا نضع ثابت التطبيع 1/(mn) أمام مصفوفة الواحدات، ولماذا يُعتبر فلتر الصندوق قابلاً للفصل (Separable)؟",
    optionsEn: [
      "To make the sum of coefficients equal 0; it is separable because its determinant is 1",
      "Normalization ensures (1) the average of a constant intensity area equals that same intensity in the filtered image, and (2) prevents introducing a bias so the sum of pixels in original and filtered images is the same; it is separable because all rows and columns are identical (Rank = 1)",
      "Normalization converts the image to binary; it is separable because it is circularly symmetric",
      "Normalization sharpens edges; it is separable only when m = n = 3"
    ],
    optionsAr: [
      "لجعل مجموع المعاملات يساوي صفراً؛ وهو قابل للفصل لأن محدد المصفوفة يساوي 1",
      "التطبيع يضمن (1) أن متوسط منطقة ذات شدة ثابتة يظل بنفس الشدة في الصورة المفلترة، و(2) يمنع إدخال انحياز (Bias) بحيث يتساوى مجموع بكسلات الصورة الأصلية والمفلترة؛ وهو قابل للفصل لأن كل صفوفه وأعمدته متطابقة (Rank = 1)",
      "التطبيع يحول الصورة لثنائية؛ وهو قابل للفصل لأنه متماثل دائرياً",
      "التطبيع يزيد حدة الحواف؛ وهو قابل للفصل فقط عندما m = n = 3"
    ],
    answer: 1,
    expAr: "في صفحة 71: التطبيع بـ 1/(mn) يجعل مجموع المعاملات = 1، وله هدفان: (1) بقاء المناطق ذات الشدة الثابتة بنفس قيمتها، و(2) منع الانحياز (Bias) فيبقى مجموع بكسلات الصورة ثابتاً. وبما أن كل الصفوف والأعمدة متطابقة فإن رتبة المصفوفة Rank = 1 مما يعني أنه قابل للفصل (Separable).",
    expEn: "Page 71: 'This normalization, which we apply to all lowpass kernels, has two purposes. First, the average value of an area of constant intensity would equal that intensity in the filtered image... Second, normalizing the kernel in this way prevents introducing a bias during filtering... Because in a box kernel all rows and columns are identical, the rank of these kernels is 1, which means that they are separable.'"
  },
  {
    id: "ch3_16",
    chapter: 3,
    section: "3.6",
    page: 73,
    category: "theory",
    topic: "Smoothing (Lowpass) Filters",
    qEn: "What unique mathematical property makes Gaussian kernels w(s,t) = K exp(-(s^2+t^2)/(2σ^2)) the kernels of choice over box filters, and what is the rule for choosing the standard odd kernel size for a given standard deviation σ?",
    qAr: "ما هي الخاصية الرياضية الفريدة التي تجعل فلاتر جاوس (Gaussian kernels) الخيار المفضل على فلاتر الصندوق، وما هي القاعدة لاختيار الحجم الفردي القياسي للفلتر بدلالة الانحراف المعياري σ؟",
    optionsEn: [
      "Gaussian kernels are the ONLY circularly symmetric (isotropic) kernels that are also separable; standard size is the smallest odd integer >= 6σ x 6σ (e.g., 21x21 for σ=3.5, and 43x43 for σ=7)",
      "Gaussian kernels have coefficients that sum to zero; standard size is 2σ x 2σ",
      "Gaussian kernels are nonlinear; standard size is always 3 x 3",
      "Gaussian kernels favor blurring along perpendicular directions; standard size is 10σ x 10σ"
    ],
    optionsAr: [
      "فلاتر جاوس هي الفلاتر الوحيدة المتماثلة دائرياً (Isotropic) والقابلة للفصل (Separable) في آن واحد؛ والحجم القياسي هو أقرب عدد فردي لـ ⌈6σ⌉ × ⌈6σ⌉ (مثل 21×21 عند σ=3.5، و 43×43 عند σ=7)",
      "فلاتر جاوس مجموع معاملاتها يساوي صفراً؛ والحجم القياسي هو 2σ × 2σ",
      "فلاتر جاوس غير خطية؛ والحجم القياسي هو 3×3 دائماً",
      "فلاتر جاوس تفضل التضبيب في الاتجاهات المتعامدة؛ والحجم القياسي هو 10σ × 10σ"
    ],
    answer: 0,
    expAr: "في صفحتي 73 و 74: يعيب فلتر الصندوق أنه يفضل الاتجاهات المتعامدة ولا يحاكي العدسات، بينما فلاتر جاوس هي الفلاتر الوحيدة المتماثلة دائرياً (Circularly symmetric / Isotropic) والقابلة للفصل (Separable) معاً! والحجم الفردي القياسي لها هو أصغر عدد فردي لا يقل عن 6σ × 6σ (واستخدام حجم أكبر من 6σ لا يضيف أي فرق ملحوظ).",
    expEn: "Pages 73–74: 'Gaussian kernels of the form w(s,t) = K e^(-(s^2+t^2)/2σ^2) are the only circularly symmetric (isotropic) kernels that are also separable... we use a size equal to the closest odd integer to ceil(6σ) x ceil(6σ). Thus, for σ = 3.5 we get 21 x 21; for σ = 7 we get 43 x 43.'"
  },
  {
    id: "ch3_17",
    chapter: 3,
    section: "3.7",
    page: 76,
    category: "theory",
    topic: "Sharpening & Derivatives",
    qEn: "How do the first-order derivative and second-order derivative behave along a constant-slope 'intensity ramp', and why is the second derivative much better suited for sharpening fine detail?",
    qAr: "كيف تتصرف المشتقة الأولى والمشتقة الثانية على طول منحدر شدة ثابت الميل (Intensity ramp)، ولماذا تُعد المشتقة الثانية أفضل بكثير لتعزيز التفاصيل الدقيقة وزيادة الحدة؟",
    optionsEn: [
      "Both derivatives are nonzero along a ramp; the first derivative is better for fine detail",
      "The first derivative is nonzero along a ramp (producing thick edges), whereas the second derivative is ZERO along a ramp and nonzero only at the onset and end (producing a thin double edge separated by a zero crossing, which enhances fine detail much better)",
      "The first derivative is zero everywhere on a ramp; the second derivative is constant along a ramp",
      "Neither derivative responds to step or ramp discontinuities"
    ],
    optionsAr: [
      "كلتا المشتقتين غير صفرية على طول المنحدر؛ والمشتقة الأولى أفضل للتفاصيل الدقيقة",
      "المشتقة الأولى غير صفرية على طول المنحدر (فتنتج حواف سميكة Thick edges)، بينما المشتقة الثانية تساوي صفراً على طول المنحدر وغير صفرية فقط عند البداية والنهاية (فتنتج حافة مزدوجة رفيعة بسمك بكسل واحد يفصلها Zero crossing، مما يعزز التفاصيل الدقيقة بشكل أفضل بكثير)",
      "المشتقة الأولى صفر على المنحدر؛ والمشتقة الثانية ثابتة على طول المنحدر",
      "لا تستجيب أي من المشتقتين للتغيرات السلمية أو المنحدرات"
    ],
    answer: 1,
    expAr: "في صفحتي 76 و 77 (Figure 3.24): المشتقة الأولى ∂f/∂x = f(x+1) - f(x) تكون غير صفرية طوال المنحدر (Ramp) فتنتج حواف سميكة (Thick edges). أما المشتقة الثانية ∂²f/∂x² = f(x+1) + f(x-1) - 2f(x) فتساوي صفراً على طول المنحدر وتكون غير صفرية فقط عند بداية ونهاية المنحدر، ولذلك تبرز التفاصيل الدقيقة بشكل أفضل بكثير وتتطلب عمليات أقل!",
    expEn: "Pages 76–77: 'Edges in digital images often are ramp-like transitions in intensity, in which case the first derivative of the image would result in thick edges because the derivative is nonzero along a ramp. On the other hand, the second derivative would produce a double edge one pixel thick, separated by zeros. From this, we conclude that the second derivative enhances fine detail much better than the first derivative.'"
  },
  {
    id: "ch3_18",
    chapter: 3,
    section: "3.7",
    page: 79,
    category: "math",
    topic: "Sharpening & Derivatives",
    qEn: "In Laplacian image sharpening g(x, y) = f(x, y) + c ∇²f(x, y), what is the discrete formula for the 4-neighbor Laplacian ∇²f, what do the coefficients of any Laplacian kernel sum to, and what value of c is used when the center coefficient of the kernel is -4 or -8?",
    qAr: "في زيادة حدة الصورة بمؤثر لابلاس g(x, y) = f(x, y) + c ∇²f(x, y)، ما هي الصيغة المتقطعة للابلاس ذي الـ 4 جيران، وما هو مجموع معاملات أي نواة لابلاس، وما قيمة c المستخدمة عندما يكون المعامل المركزي للفلتر -4 أو -8؟",
    optionsEn: [
      "∇²f = f(x+1,y) + f(x-1,y) + f(x,y+1) + f(x,y-1) - 4f(x,y); coefficients sum to 0; we use c = -1 when the center coefficient is negative (-4 or -8), and c = +1 when the center is positive (+4 or +8)",
      "∇²f = f(x+1,y) - f(x-1,y); coefficients sum to 1; we always use c = +1",
      "∇²f = 8f(x,y); coefficients sum to 8; we use c = 0",
      "∇²f = f(x,y)^2; coefficients sum to -1; we use c = 4"
    ],
    optionsAr: [
      "∇²f = f(x+1,y) + f(x-1,y) + f(x,y+1) + f(x,y-1) - 4f(x,y)؛ ومجموع المعاملات = 0؛ ونستخدم c = -1 عندما يكون معامل المركز سالباً (-4 أو -8)، و c = +1 عندما يكون المركز موجباً (+4 أو +8)",
      "∇²f = f(x+1,y) - f(x-1,y)؛ ومجموع المعاملات = 1؛ ونستخدم c = +1 دائماً",
      "∇²f = 8f(x,y)؛ ومجموع المعاملات = 8؛ ونستخدم c = 0",
      "∇²f = f(x,y)²؛ ومجموع المعاملات = -1؛ ونستخدم c = 4"
    ],
    answer: 0,
    expAr: "في صفحات 79–82 (Figure 3.25): معادلة لابلاس هي مجموع الجيران الأربعة ناقص 4f(x,y) (أو مجموع الجيران الثمانية ناقص 8f(x,y) ليكون متماثلاً كل 45 درجة). ومجموع معاملات كل فلاتر المشتقات يساوي صفراً دائماً. وعندما يكون المركز سالباً (-4 أو -8) نطرح صورة لابلاس من الأصلية أي نضع c = -1.",
    expEn: "Pages 79–82 (Figure 3.25): Discrete Laplacian is f(x+1,y)+f(x-1,y)+f(x,y+1)+f(x,y-1)-4f(x,y). The coefficients of each derivative kernel sum to zero. In g(x,y) = f(x,y) + c*∇²f(x,y), we let c = -1 if the kernel has a negative center (-4 or -8) and c = +1 if positive (+4 or +8)."
  },
  {
    id: "ch3_19",
    chapter: 3,
    section: "3.7",
    page: 82,
    category: "theory",
    topic: "Sharpening & Derivatives",
    qEn: "In Unsharp Masking and Highboost Filtering, given original image f(x, y) and blurred image f̄(x, y), how are the mask g_mask(x, y) and sharpened image g(x, y) defined, and what artifact occurs if the weight k > 1 is chosen too large?",
    qAr: "في الـ Unsharp Masking والـ Highboost Filtering، بمعلومية الصورة الأصلية f(x, y) والصورة المضببة f̄(x, y)، كيف يُعرّف القناع g_mask والصورة الحادة g(x, y)، وما العيب الذي يظهر إذا اختير الوزن k > 1 كبيراً جداً؟",
    optionsEn: [
      "g_mask = f + f̄ and g = f / k; large k causes checkerboard aliasing",
      "g_mask(x,y) = f(x,y) - f̄(x,y) and g(x,y) = f(x,y) + k * g_mask(x,y) (where k=1 is unsharp masking and k>1 is highboost filtering); if k is too large, negative intensities cause objectionable dark halos around edges",
      "g_mask = f̄ - f and g = k * f̄; large k blurs the entire image",
      "g_mask = f * f̄; k must always be 0"
    ],
    optionsAr: [
      "g_mask = f + f̄ و g = f / k؛ وكبر قيمة k يسبب تشوه رقعة الشطرنج",
      "g_mask(x,y) = f(x,y) - f̄(x,y) و g(x,y) = f(x,y) + k * g_mask(x,y) (حيث k=1 هو unsharp masking و k>1 هو highboost filtering)؛ وإذا كانت k كبيرة جداً تسبب القيم السالبة هالات داكنة (Dark halos) حول الحواف",
      "g_mask = f̄ - f و g = k * f̄؛ وكبر قيمة k يضبب الصورة بالكامل",
      "g_mask = f * f̄؛ ويجب أن تكون k صفراً دائماً"
    ],
    answer: 1,
    expAr: "في صفحات 82–84 (Figure 3.28 & 3.29): نطرح الصورة المضببة من الأصلية للحصول على القناع g_mask = f - f̄، ثم نضيفه بوزن k إلى الأصلية: g = f + k*g_mask. عند k=1 تسمى Unsharp masking، وعند k>1 تسمى Highboost filtering، وإذا كانت k كبيرة جداً (مثل 4.5) تظهر هالات داكنة (Dark halos) حول الحواف.",
    expEn: "Pages 82–84: 'g_mask(x,y) = f(x,y) - f_bar(x,y)... g(x,y) = f(x,y) + k * g_mask(x,y). When k = 1 we have unsharp masking. When k > 1, the process is referred to as highboost filtering... Negative values cause dark halos around edges that can become objectionable if k is too large.'"
  },
  {
    id: "ch3_20",
    chapter: 3,
    section: "3.7",
    page: 85,
    category: "theory",
    topic: "Sharpening & Derivatives",
    qEn: "When sharpening with first-order derivatives using the Gradient magnitude M(x, y) = sqrt(gx^2 + gy^2) ≈ |gx| + |gy|, is M(x, y) a linear operator, and why do the 3 x 3 Sobel operators use a weight of 2 in the center coefficient?",
    qAr: "عند زيادة الحدة بالمشتقة الأولى باستخدام مقدار الميل M(x, y) = sqrt(gx² + gy²) ≈ |gx| + |gy|، هل M(x, y) مؤثر خطي، ولماذا تستخدم معاملات Sobel بحجم 3×3 الوزن 2 في المعامل الأوسط؟",
    optionsEn: [
      "M(x, y) is strictly linear; Sobel uses weight 2 to make the sum of coefficients equal 4",
      "The partial derivatives gx and gy are linear, but the magnitude M(x, y) is NONLINEAR (because of squaring/square root or absolute values); Sobel uses a weight of 2 in the center coefficient to achieve some smoothing by giving more importance to the center point",
      "Both gx and M(x, y) are nonlinear; Sobel uses weight 2 to invert colors",
      "M(x, y) is linear only for Roberts 2x2 operators; Sobel uses weight 2 for zero-padding"
    ],
    optionsAr: [
      "M(x, y) خطي تماماً؛ ويستخدم Sobel الوزن 2 لجعل مجموع المعاملات يساوي 4",
      "المشتقتان الجزئيتان gx و gy خطيتان، لكن مقدار الميل M(x, y) غير خطي (Nonlinear بسبب التربيع والجذر أو القيمة المطلقة)؛ ويستخدم Sobel وزن 2 في المنتصف لتحقيق بعض التنعيم (Smoothing) عبر إعطاء أهمية أكبر للنقطة المركزية",
      "كل من gx و M(x, y) غير خطيين؛ ويستخدم Sobel الوزن 2 لعكس الألوان",
      "M(x, y) خطي فقط لمؤثرات Roberts؛ ويستخدم Sobel الوزن 2 للحشو بالأصفار"
    ],
    answer: 1,
    expAr: "في صفحات 85–87 (Figure 3.30): مركبتا متجه الميل gx و gy خطيتان، لكن مقدار المتجه M(x, y) ليس خطياً (Nonlinear) بسبب عمليات التربيع والجذر التربيعي أو القيمة المطلقة. وفكرة وضع وزن 2 في المنتصف في فلاتر Sobel هي تحقيق بعض التنعيم (Smoothing) عن طريق إعطاء أهمية أكبر للنقطة المركزية.",
    expEn: "Pages 85–87: 'Because the components of the gradient vector are derivatives, they are linear operators. However, the magnitude of this vector is not, because of the squaring and square root operations (or absolute values)... The kernels in Figs. 3.30(d) and (e) are called the Sobel operators. The idea behind using a weight value of 2 in the center coefficient is to achieve some smoothing by giving more importance to the center point.'"
  },
  {
    id: "ch3_21",
    chapter: 3,
    section: "3.8",
    page: 89,
    category: "theory",
    topic: "Filters from Lowpass",
    qEn: "How can a Highpass filter kernel in the spatial domain be constructed from a Lowpass filter kernel?",
    qAr: "كيف يمكن بناء نواة فلتر تمرير عالٍ (Highpass filter kernel) في المجال المكاني من نواة فلتر تمرير منخفض (Lowpass filter kernel)؟",
    optionsEn: [
      "By squaring all coefficients of the lowpass kernel",
      "By subtracting a lowpass filter kernel from a unit impulse with the same center as the kernel (corresponding to 1 - H_LP in the frequency domain)",
      "By rotating the lowpass kernel by 90 degrees",
      "By multiplying the lowpass kernel by zero"
    ],
    optionsAr: [
      "بتربيع كل معاملات فلتر التمرير المنخفض",
      "بطرح نواة فلتر التمرير المنخفض (Lowpass kernel) من نبضة وحدة (Unit impulse) لها نفس المركز (وهو ما يناظر 1 - H_LP في مجال التردد)",
      "بتدوير فلتر التمرير المنخفض بزاوية 90 درجة",
      "بضرب فلتر التمرير المنخفض في صفر"
    ],
    answer: 1,
    expAr: "في صفحتي 89 و 90 (Figure 3.32): في مجال التردد نطرح دالة الـ Lowpass من 1. وبما أن الثابت 1 في مجال التردد يكافئ نبضة وحدة (Unit impulse) في المجال المكاني، فإننا نحصل على نواة Highpass في المجال المكاني بطرح نواة Lowpass من نبضة وحدة لها نفس المركز.",
    expEn: "Pages 89–90: 'a highpass filter transfer function is obtained by subtracting a lowpass function from 1... a constant in the frequency domain is an impulse in the spatial domain. Thus, we obtain a highpass filter kernel in the spatial domain by subtracting a lowpass filter kernel from a unit impulse with the same center as the kernel.'"
  },
  {
    id: "ch3_22",
    chapter: 3,
    section: "3.9",
    page: 90,
    category: "math",
    topic: "Order-Statistic Filters",
    qEn: "Suppose a 3 x 3 neighborhood has intensity values (10, 20, 20, 20, 15, 20, 20, 25, 100). What are the output values of a 3 x 3 Median Filter (50th percentile), a Max Filter (100th percentile), and a Min Filter (0th percentile) at the center pixel?",
    qAr: "بفرض أن جواراً بحجم 3 × 3 يحتوي على القيم (10, 20, 20, 20, 15, 20, 20, 25, 100). ما هي قيمة الخرج لكل من فلتر الوسيط (Median Filter)، وفلتر القيمة العظمى (Max Filter)، وفلتر القيمة الصغرى (Min Filter)؟",
    optionsEn: [
      "Median = 15, Max = 100, Min = 10",
      "Median = 20 (5th value after sorting: 10, 15, 20, 20, 20, 20, 20, 25, 100), Max = 100, Min = 10",
      "Median = 27.78, Max = 25, Min = 15",
      "Median = 20, Max = 25, Min = 15"
    ],
    optionsAr: [
      "الوسيط Median = 15، العظمى Max = 100، الصغرى Min = 10",
      "الوسيط Median = 20 (القيمة الخامسة بعد الترتيب: 10, 15, 20, 20, 20, 20, 20, 25, 100)، العظمى Max = 100، الصغرى Min = 10",
      "الوسيط Median = 27.78، العظمى Max = 25، الصغرى Min = 15",
      "الوسيط Median = 20، العظمى Max = 25، الصغرى Min = 15"
    ],
    answer: 1,
    expAr: "هذا هو المثال الرقمي الوارد نصاً في صفحة 91! نرتب القيم التسع تصاعدياً: (10, 15, 20, 20, 20, 20, 20, 25, 100). في جوار 3×3 يكون الوسيط (Median - 50th percentile) هو القيمة رقم 5 وهي 20 (وفي جوار 5×5 هو القيمة رقم 13). والـ Max (100th percentile) هو 100، والـ Min (0th percentile) هو 10.",
    expEn: "Page 91: 'For example, suppose that a 3 x 3 neighborhood has values (10, 20, 20, 20, 15, 20, 20, 25, 100). These values are sorted as (10, 15, 20, 20, 20, 20, 20, 25, 100), which results in a median of 20.' Max (100th percentile) = 100; Min (0th percentile) = 10."
  },
  {
    id: "ch3_23",
    chapter: 3,
    section: "3.9",
    page: 90,
    category: "theory",
    topic: "Order-Statistic Filters",
    qEn: "Which filter is a nonlinear order-statistic filter that is particularly effective at removing impulse noise (salt-and-pepper noise) with considerably less blurring than linear smoothing filters?",
    qAr: "أي فلتر هو فلتر ترتيبي غير خطي فعال بشكل خاص في إزالة ضوضاء النبضات (ضوضاء الملح والفلفل Salt-and-pepper noise) مع ضبابية أقل بكثير من فلاتر التنعيم الخطية؟",
    optionsEn: [
      "Box lowpass filter",
      "Gaussian lowpass filter",
      "Median filter",
      "Laplacian highpass filter"
    ],
    optionsAr: [
      "فلتر الصندوق (Box lowpass filter)",
      "فلتر جاوس (Gaussian lowpass filter)",
      "فلتر الوسيط (Median filter)",
      "فلتر لابلاس (Laplacian highpass filter)"
    ],
    answer: 2,
    expAr: "في صفحتي 90 و 91 (Example 3.10 - Figure 3.33): فلتر الوسيط (Median filter) هو أفضل فلتر ترتيبي غير خطي لإزالة ضوضاء الملح والفلفل (Salt-and-pepper / Impulse noise) مع الحفاظ على حدة الصورة وضبابية أقل بكثير من الفلاتر الخطية.",
    expEn: "Pages 90–91: 'Median filters provide excellent noise reduction capabilities for certain types of random noise, with considerably less blurring than linear smoothing filters of similar size. Median filters are particularly effective in the presence of impulse noise (sometimes called salt-and-pepper noise).'"
  },
  {
    id: "ch3_24",
    chapter: 3,
    section: "3.5",
    page: 70,
    category: "tf",
    topic: "Spatial Filtering: Correlation vs. Convolution",
    qEn: "True or False: Spatial convolution is commutative and associative (so multistage filtering w1, w2, ..., wQ can be combined into a single kernel w = w1 * w2 * ... * wQ), whereas spatial correlation is neither commutative nor associative.",
    qAr: "صح أم خطأ: الالتفاف المكاني (Spatial convolution) عملية إبدالية وتجميعية (لذا يمكن دمج الفلترة متعددة المراحل في فلتر واحد)، بينما الارتباط المكاني (Spatial correlation) ليس إبدالياً ولا تجميعياً.",
    optionsEn: ["True", "False"],
    optionsAr: ["صح (True)", "خطأ (False)"],
    answer: 0,
    expAr: "العبارة صحيحة تماماً (صفحتا 69 و 70): الالتفاف (Convolution) إبدالي وتجميعي، بينما الارتباط (Correlation) ليس إبدالياً ولا تجميعياً ولذلك فإن ترتيب الدوال المدخلة في خوارزمية الارتباط يحدث فرقاً.",
    expEn: "Page 70: 'the order of the functions input into a correlation algorithm does make a difference, because correlation is neither commutative nor associative... Because of the commutative property of convolution, this multistage filtering can be done in a single filtering operation.'"
  },
  {
    id: "ch3_25",
    chapter: 3,
    section: "3.7",
    page: 82,
    category: "tf",
    topic: "Sharpening & Derivatives",
    qEn: "True or False: When an image is convolved with a derivative kernel whose coefficients sum to zero (such as the Laplacian or Sobel kernels), the sum of all pixels in the resulting filtered image will also equal zero, meaning the filtered image will generally contain negative intensity values.",
    qAr: "صح أم خطأ: عند عمل التفاف (Convolution) لصورة مع نواة مشتقة مجموع معاملاتها يساوي صفراً (مثل لابلاس أو سوبل)، فإن مجموع كل بكسلات الصورة المفلترة الناتجة سيساوي صفراً أيضاً، مما يعني أن الصورة المفلترة ستحتوي عموماً على قيم شدة سالبة.",
    optionsEn: ["True", "False"],
    optionsAr: ["صح (True)", "خطأ (False)"],
    answer: 0,
    expAr: "العبارة صحيحة تماماً (صفحة 82 وصفحة 87): عندما يكون مجموع معاملات الفلتر صفراً، فإن مجموع بكسلات الصورة المفلترة يساوي صفراً أيضاً، مما يعني وجود قيم سالبة تتطلب تدريجاً (Scaling) أو جمعها مع الصورة الأصلية.",
    expEn: "Page 82: 'When convolving an image with a kernel whose coefficients sum to zero, it turns out that the pixels of the filtered image will sum to zero also. This implies that images filtered with such kernels will have negative values.'"
  },

  // ============================================================================
  // ADDITIONAL DEEP-DIVE MIDTERM QUESTIONS ACROSS CHAPTERS 1, 2, & 3
  // ============================================================================
  {
    id: "ch1_22",
    chapter: 1,
    section: "1.3",
    page: 9,
    category: "theory",
    topic: "EM Spectrum & Modalities",
    qEn: "How are X-rays generated for medical and industrial imaging in an X-ray tube?",
    qAr: "كيف يتم توليد الأشعة السينية (X-rays) للتصوير الطبي والصناعي داخل أنبوب الأشعة السينية؟",
    optionsEn: [
      "By cooling a silicon photodiode with liquid nitrogen",
      "Using a vacuum tube with a cathode and anode: the cathode is heated, releasing free electrons that flow at high speed to the positively charged anode",
      "By bouncing ultrasonic waves off a rotating mirror",
      "By splitting radio waves through a glass prism"
    ],
    optionsAr: [
      "عن طريق تبريد ديود ضوئي سيليكوني بالنيتروجين السائل",
      "باستخدام أنبوب مفرغ به مهبط (Cathode) ومصعد (Anode): يتم تسخين المهبط فتنطلق إلكترونات حرة تتدفق بسرعة عالية نحو المصعد الموجب الشحنة",
      "عن طريق عكس الموجات فوق الصوتية عن مرآة دوارة",
      "عن طريق تحليل موجات الراديو عبر منشور زجاجي"
    ],
    answer: 1,
    expAr: "في صفحة 9: تتولد الأشعة السينية باستخدام أنبوب أشعة سينية (X-ray tube) وهو أنبوب مفرغ به مهبط (Cathode) ومصعد (Anode)؛ يُسخن المهبط فتتحرر إلكترونات تتدفق بسرعة عالية نحو المصعد الموجب الشحنة.",
    expEn: "Page 9: 'X-rays for medical and industrial imaging are generated using an X-ray tube, which is a vacuum tube with a cathode and anode. The cathode is heated, causing free electrons to be released. These electrons flow at high speed to the positively charged anode.'"
  },
  {
    id: "ch1_23",
    chapter: 1,
    section: "1.3",
    page: 11,
    category: "theory",
    topic: "EM Spectrum & Modalities",
    qEn: "In the textbook's Nighttime Lights of the World dataset example (Figure 1.6), which spectral band was used by the NOAA/DMSP satellite system to provide a global inventory of human settlements?",
    qAr: "في مثال مجموعة بيانات أضواء العالم ليلاً (Figure 1.6)، أي نطاق طيفي استخدمه نظام الأقمار الصناعية NOAA/DMSP لتقديم حصر عالمي للتجمعات البشرية؟",
    optionsEn: [
      "Gamma-ray band",
      "Infrared band",
      "Ultraviolet band",
      "Acoustic ultrasonic band"
    ],
    optionsAr: [
      "نطاق أشعة جاما",
      "نطاق الأشعة تحت الحمراء (Infrared band)",
      "النطاق فوق البنفسجي",
      "النطاق الصوتي فوق الصوتي"
    ],
    answer: 1,
    expAr: "في صفحتي 11 و 12 (Figure 1.6): تم توليد صور أضواء العالم ليلاً (Nighttime Lights of the World) بواسطة نظام تصوير بالأشعة تحت الحمراء (Infrared imaging system) مثبت على قمر الأرصاد الجوية NOAA/DMSP.",
    expEn: "Pages 11–12: 'Figure 1.6 shows an application of infrared imaging. These images are part of the Nighttime Lights of the World data set, which provides a global inventory of human settlements... generated by an infrared imaging system mounted on a NOAA/DMSP satellite.'"
  },
  {
    id: "ch1_24",
    chapter: 1,
    section: "1.4",
    page: 14,
    category: "theory",
    topic: "Applications of DIP",
    qEn: "According to Section 1.4, image processing combined with AI contributes to military and defense applications based on which two fundamental needs?",
    qAr: "وفقاً للقسم 1.4، تساهم معالجة الصور مع الذكاء الاصطناعي في التطبيقات العسكرية والدفاعية بناءً على أي حاجتين أساسيتين؟",
    optionsEn: [
      "Social media tagging and check deposit capture",
      "(1) Autonomous operation, and (2) the use of outputs from a diverse range of sophisticated sensors for predicting danger/threats",
      "Weed detection and fruit picking",
      "Film retouching and magazine printing"
    ],
    optionsAr: [
      "الإشارة للأشخاص في وسائل التواصل وإيداع الشيكات",
      "(1) التشغيل الذاتي (Autonomous operation)، و(2) استخدام مخرجات مجموعة متنوعة من الحساسات المتطورة للتنبؤ بالمخاطر والتهديدات",
      "كشف الأعشاب الضارة وقطف الفاكهة",
      "تنقيح الأفلام وطباعة المجلات"
    ],
    answer: 1,
    expAr: "في صفحة 14 (In defense): تساهم معالجة الصور مع الذكاء الاصطناعي في الدفاع بناءً على حاجتين أساسيتين للجيش: (1) التشغيل الذاتي (Autonomous operation)، و(2) استخدام مخرجات الحساسات المتطورة للتنبؤ بالمخاطر/التهديدات.",
    expEn: "Page 14: 'In defense: Image processing, along with artificial intelligence, is contributing to defense based on two fundamental needs of the military: one is autonomous operation and the other is the use of outputs from a diverse range of sophisticated sensors for predicting danger/threats.'"
  },
  {
    id: "ch1_25",
    chapter: 1,
    section: "1.4",
    page: 15,
    category: "theory",
    topic: "Applications of DIP",
    qEn: "What problems typically affect underwater images requiring image restoration and enhancement techniques?",
    qAr: "ما هي المشاكل التي تصيب الصور تحت الماء عادةً وتتطلب تقنيات استعادة وتحسين الصور؟",
    optionsEn: [
      "Noise, low contrast, blurring, and non-uniform lighting",
      "Excessive gamma-ray radiation and positron annihilation",
      "Over-sharpening and 32-bit quantization overflow",
      "High contrast and excessive brightness"
    ],
    optionsAr: [
      "الضوضاء (Noise)، ضعف التباين (Low contrast)، الضبابية (Blurring)، والإضاءة غير المنتظمة (Non-uniform lighting)",
      "الإشعاع الزائد لأشعة جاما وفناء البوزيترونات",
      "الحدة الزائدة وطفح التكميم 32-بت",
      "التباين العالي والسطوع المفرط"
    ],
    answer: 0,
    expAr: "في صفحة 15: الصور تحت الماء غالباً غير واضحة وتعاني من مشاكل متعددة مثل: الضوضاء (Noise)، ضعف التباين (Low contrast)، الضبابية (Blurring)، والإضاءة غير المنتظمة (Non-uniform lighting).",
    expEn: "Page 15: 'Underwater images are often not clear. These images have various problems, such as noise, low contrast, blurring, non-uniform lighting, etc.'"
  },
  {
    id: "ch1_26",
    chapter: 1,
    section: "1.5",
    page: 17,
    category: "theory",
    topic: "Fundamental Steps in DIP",
    qEn: "In the fundamental steps of DIP, what is the role of 'Wavelets'?",
    qAr: "في الخطوات الأساسية لمعالجة الصور، ما هو دور 'المويجات' (Wavelets)؟",
    optionsEn: [
      "They are physical sensors used to capture X-ray images",
      "They are the foundation for representing images in various degrees of resolution, used for image data compression and pyramidal representation",
      "They are display goggles used for stereo 3D viewing",
      "They are hardware buses used in 1980s workstations"
    ],
    optionsAr: [
      "هي حساسات فيزيائية تستخدم لالتقاط صور الأشعة السينية",
      "هي الأساس لتمثيل الصور بدرجات دقة متعددة (Various degrees of resolution)، وتُستخدم لضغط بيانات الصور والتمثيل الهرمي (Pyramidal representation)",
      "هي نظارات عرض تستخدم للرؤية المجسمة ثلاثية الأبعاد",
      "هي نواقل عتاد استخدمت في محطات عمل الثمانينيات"
    ],
    answer: 1,
    expAr: "في صفحة 17: المويجات (Wavelets) هي الأساس لتمثيل الصور بدرجات دقة متعددة، وتُستخدم في ضغط بيانات الصور وفي التمثيل الهرمي (Pyramidal representation) حيث تُقسم الصور تتابعياً إلى مناطق أصغر.",
    expEn: "Page 17: 'Wavelets are the foundation for representing images in various degrees of resolution. In particular, this material is used in the book for image data compression and for pyramidal representation, in which images are subdivided successively into smaller regions.'"
  },
  {
    id: "ch1_27",
    chapter: 1,
    section: "1.6",
    page: 20,
    category: "math",
    topic: "System Components & Storage",
    qEn: "According to page 20 of the textbook, how many bytes are in a Kilobyte (Kbyte), Megabyte (Mbyte), Gigabyte (Gbyte), and Terabyte (Tbyte)?",
    qAr: "وفقاً لصفحة 20 من الكتاب، كم عدد البايتات في كل من الكيلوبايت (Kbyte)، الميجابايت (Mbyte)، الجيجابايت (Gbyte)، والتيرابايت (Tbyte)؟",
    optionsEn: [
      "Kbyte = 10^2, Mbyte = 10^4, Gbyte = 10^6, Tbyte = 10^8 bytes",
      "Kbyte = 10^3, Mbyte = 10^6, Gbyte = 10^9, Tbyte = 10^12 bytes (with 1 byte = 8 bits)",
      "Kbyte = 10^3, Mbyte = 10^9, Gbyte = 10^12, Tbyte = 10^15 bytes",
      "Kbyte = 8, Mbyte = 64, Gbyte = 512, Tbyte = 4096 bytes"
    ],
    optionsAr: [
      "Kbyte = 10^2, Mbyte = 10^4, Gbyte = 10^6, Tbyte = 10^8 بايت",
      "Kbyte = 10^3, Mbyte = 10^6, Gbyte = 10^9, Tbyte = 10^12 بايت (حيث 1 بايت = 8 بت)",
      "Kbyte = 10^3, Mbyte = 10^9, Gbyte = 10^12, Tbyte = 10^15 بايت",
      "Kbyte = 8, Mbyte = 64, Gbyte = 512, Tbyte = 4096 بايت"
    ],
    answer: 1,
    expAr: "في صفحة 20: يُقاس التخزين بالبايت (8 bits)، الكيلوبايت (10^3 bytes)، الميجابايت (10^6 bytes)، الجيجابايت (10^9 bytes)، والتيرابايت (10^12 bytes).",
    expEn: "Page 20: 'Storage is measured in bytes (eight bits), Kbytes (10^3 bytes), Mbytes (10^6 bytes), Gbytes (10^9 bytes), and Tbytes (10^12 bytes).'"
  },
  {
    id: "ch2_22",
    chapter: 2,
    section: "2.3",
    page: 33,
    category: "theory",
    topic: "Resolution",
    qEn: "According to Example 2.1 (Figure 2.10, the chronometer watch), what is the typical minimum image spatial resolution (in dpi) used for book publishing?",
    qAr: "وفقاً للمثال في صفحة 33 (Figure 2.10 ساعة الكرونومتر)، ما هو الحد الأدنى المعتاد للدقة المكانية للصور (بوحدة dpi) المستخدم في نشر وطباعة الكتب؟",
    optionsEn: [
      "72 dpi",
      "150 dpi",
      "300 dpi",
      "930 dpi"
    ],
    optionsAr: [
      "72 dpi",
      "150 dpi",
      "300 dpi",
      "930 dpi"
    ],
    answer: 2,
    expAr: "في صفحة 33: يذكر الكتاب أن 300 dpi هو الحد الأدنى المعتاد للدقة المكانية للصور المستخدمة في نشر الكتب (Book publishing)، بينما عند 150 dpi و 72 dpi يبدأ التدهور البصري بالظهور بوضوح.",
    expEn: "Page 33: 'In fact, 300 dpi is the typical minimum image spatial resolution used for book publishing, so one would not expect to see much difference between these two images (930 dpi and 300 dpi).'"
  },
  {
    id: "ch2_23",
    chapter: 2,
    section: "2.3",
    page: 31,
    category: "math",
    topic: "Sampling & Storage",
    qEn: "If a square digital image has size N x N with M = N = 500 and is quantized using k = 10 bits per pixel (1024 intensity levels), how many bits (b) are required to store the image?",
    qAr: "إذا كانت صورة رقمية مربعة بحجم N × N حيث M = N = 500 وتم تكميمها باستخدام k = 10 بت لكل بكسل (1024 مستوى شدة)، فكم عدد البتات (b) اللازمة لتخزين الصورة؟",
    optionsEn: [
      "b = 250,000 bits",
      "b = N^2 * k = 500^2 * 10 = 2,500,000 bits",
      "b = 500 * 10 = 5,000 bits",
      "b = 500^2 * 1024 = 256,000,000 bits"
    ],
    optionsAr: [
      "b = 250,000 بت",
      "b = N² × k = 500² × 10 = 2,500,000 بت",
      "b = 500 × 10 = 5,000 بت",
      "b = 500² × 1024 = 256,000,000 بت"
    ],
    answer: 1,
    expAr: "انتبه للخدعة المشهورة في الامتحانات: في القانون b = M × N × k نضرب في عدد البتات k = 10 وليس في عدد المستويات L = 1024! إذن b = 500 × 500 × 10 = 2,500,000 بت.",
    expEn: "Page 31: When M = N, b = N^2 * k. Here N = 500 and k = 10 bits (since L = 2^10 = 1024). Thus b = 250,000 * 10 = 2,500,000 bits."
  },
  {
    id: "ch2_24",
    chapter: 2,
    section: "2.3",
    page: 37,
    category: "theory",
    topic: "Image Types & File Sizes",
    qEn: "How is a 24-bit True Color (RGB) image represented mathematically in terms of matrices?",
    qAr: "كيف تُمثل الصورة الملونة الحقيقية (24-bit True Color / RGB) رياضياً من حيث المصفوفات؟",
    optionsEn: [
      "As a single binary matrix of 0s and 1s",
      "As a 'stack' of three matrices representing the Red, Green, and Blue values (each 0–255) for each pixel",
      "As a 1-D vector of indices into a 16-color palette",
      "As a 4-D frequency tensor"
    ],
    optionsAr: [
      "كمصفوفة ثنائية واحدة من الأصفار والواحدات",
      "كـ 'كومة' (Stack) من ثلاث مصفوفات تمثل قيم الأحمر والأخضر والأزرق (كل منها 0–255) لكل بكسل",
      "كمتجه أحادي البعد من الفهارس في لوحة من 16 لوناً",
      "كموتر ترددي رباعي الأبعاد"
    ],
    answer: 1,
    expAr: "في صفحة 37 (Figure 2.14): يمكن اعتبار صورة الـ RGB (24-bit) مكونة من كومة (Stack) من ثلاث مصفوفات تمثل قيم الأحمر (Red) والأخضر (Green) والأزرق (Blue) لكل بكسل، أي أن لكل بكسل 3 قيم من 0 إلى 255.",
    expEn: "Page 37: 'Such an image may be considered as consisting of a \"stack\" of three matrices; representing the red, green and blue values for each pixel. This means that for every pixel there correspond three values.'"
  },
  {
    id: "ch2_25",
    chapter: 2,
    section: "2.4",
    page: 42,
    category: "theory",
    topic: "Pixel Relationships & Adjacency",
    qEn: "Let S represent a subset of pixels in an image. What is a 'connected component' of S, when is S called a 'connected set', and when is R called a 'region' of the image?",
    qAr: "لتكن S مجموعة جزئية من البكسلات في صورة. ما هي 'المركبة المتصلة' (Connected component) في S، ومتى تسمى S 'مجموعة متصلة' (Connected set)، ومتى تسمى R 'منطقة' (Region) في الصورة؟",
    optionsEn: [
      "For any pixel p in S, the set of pixels connected to p in S is a connected component; if S has only one connected component it is called a connected set; R is a region if R is a connected set",
      "S is a connected set if all pixels in the image are black; R is a region only if it touches the image border",
      "A connected component is any 3x3 filter kernel; a region is an unconnected set of isolated pixels",
      "Two regions are disjoint if their union forms a connected set"
    ],
    optionsAr: [
      "لأي بكسل p في S، مجموعة البكسلات المتصلة به في S تسمى مركبة متصلة (Connected component)؛ وإذا كان لـ S مركبة واحدة فقط متصلة تسمى مجموعة متصلة (Connected set)؛ وتسمى R منطقة (Region) إذا كانت مجموعة متصلة",
      "تكون S مجموعة متصلة إذا كانت كل بكسلات الصورة سوداء؛ وتكون R منطقة فقط إذا لمست حافة الصورة",
      "المركبة المتصلة هي أي فلتر 3×3؛ والمنطقة هي مجموعة غير متصلة من البكسلات المعزولة",
      "تكون منطقتان منفصلتين (Disjoint) إذا كان اتحادهما يشكل مجموعة متصلة"
    ],
    answer: 0,
    expAr: "في صفحة 42: لأي بكسل p في S، مجموعة البكسلات المتصلة به في S تسمى Connected component. وإذا كان لـ S مركبة واحدة فقط متصلة تسمى Connected set. وتسمى المجموعة الجزئية R منطقة (Region) إذا كانت Connected set. وتكون منطقتان متجاورتين إذا كان اتحادهما مجموعة متصلة، وإلا فهما منفصلتان (Disjoint).",
    expEn: "Page 42: 'For any pixel p in S, the set of pixels that are connected to it in S is called a connected component of S. If it only has one component, and that component is connected, then S is called a connected set. Let R represent a subset of pixels in an image. We call R a region of the image if R is a connected set.'"
  },
  {
    id: "ch2_26",
    chapter: 2,
    section: "2.4",
    page: 43,
    category: "theory",
    topic: "Pixel Relationships & Adjacency",
    qEn: "As a rule in Section 2.4, which type of connectivity is used to define adjacency between points in a region R and its background (complement of R) when determining the boundary of R?",
    qAr: "كقاعدة عامة في القسم 2.4، أي نوع من الاتصال (Connectivity) يُستخدم لتعريف التجاور بين نقاط المنطقة R وخلفيتها عند تحديد حدود المنطقة (Boundary of R)؟",
    optionsEn: [
      "4-connectivity only",
      "8-connectivity (so that corner pixels whose only connection to the background is diagonal are properly included in the boundary)",
      "No connectivity is needed",
      "16-connectivity"
    ],
    optionsAr: [
      "4-connectivity فقط",
      "8-connectivity (حتى يتم تضمين البكسلات الركنية التي يكون اتصالها الوحيد بالخلفية قطرياً ضمن الحدود بشكل صحيح)",
      "لا حاجة لأي تعريف اتصال",
      "16-connectivity"
    ],
    answer: 1,
    expAr: "في صفحة 43 (Figure 2.16e): النقطة المحاطة بدائرة في ركن المنطقة لا تُحسب ضمن الحدود لو استخدمنا 4-connectivity لأن اتصالها الوحيد بالخلفية قطري. ولذلك كقاعدة عامة، يُعرف التجاور بين المنطقة وخلفيتها باستخدام 8-connectivity.",
    expEn: "Page 43: 'the point circled in Fig. 2.16(e) is not a member of the border of the 1-valued region if 4-connectivity is used between the region and its background, because the only possible connection between that point and the background is diagonal. As a rule, adjacency between points in a region and its background is defined using 8-connectivity to handle situations such as this.'"
  },
  {
    id: "ch3_26",
    chapter: 3,
    section: "3.4",
    page: 59,
    category: "theory",
    topic: "Histogram Processing",
    qEn: "Match the four basic image characteristics — (1) Dark image, (2) Light image, (3) Low-contrast image, (4) High-contrast image — with the shapes of their histograms:",
    qAr: "طابق خصائص الصور الأربع الأساسية — (1) صورة مظلمة، (2) صورة ساطعة، (3) صورة منخفضة التباين، (4) صورة عالية التباين — مع أشكال الهيستوجرام الخاصة بها:",
    optionsEn: [
      "(1) Concentrated on lower/dark end; (2) Biased toward higher/bright end; (3) Narrow histogram concentrated in the middle; (4) Wide histogram covering a broad range of the intensity scale with nearly uniform distribution",
      "(1) Biased toward higher end; (2) Concentrated on lower end; (3) Wide uniform histogram; (4) Narrow spike",
      "All four image types have identical uniform histograms",
      "(1) Single bin at 255; (2) Single bin at 0; (3) Two bins at 0 and 255; (4) Empty histogram"
    ],
    optionsAr: [
      "(1) متركز في الطرف المنخفض/المظلم؛ (2) منحاز للطرف المرتفع/الفاتح؛ (3) هيستوجرام ضيق متجمع في المنتصف؛ (4) هيستوجرام عريض يغطي مدى واسعاً بتوزيع شبه متساوٍ",
      "(1) منحاز للطرف المرتفع؛ (2) متركز في الطرف المنخفض؛ (3) هيستوجرام عريض منتظم؛ (4) قمة ضيقة",
      "الأنواع الأربعة كلها لها نفس الهيستوجرام المنتظم",
      "(1) عمود واحد عند 255؛ (2) عمود واحد عند 0؛ (3) عمودان عند 0 و 255؛ (4) هيستوجرام فارغ"
    ],
    answer: 0,
    expAr: "في صفحة 59 (Figure 3.16): في الصورة المظلمة تتركز أعمدة الهيستوجرام في الطرف المنخفض، وفي الساطعة تنحاز للطرف المرتفع، وفي منخفضة التباين يكون الهيستوجرام ضيقاً (Narrow)، وفي عالية التباين يمتد على نطاق واسع بتوزيع شبه متساوٍ.",
    expEn: "Page 59 (Figure 3.16): Dark image: bins concentrated on lower end. Light image: bins biased toward higher end. Low-contrast image: narrow histogram. High-contrast image: wide, nearly uniform distribution across intensity scale."
  },
  {
    id: "ch3_27",
    chapter: 3,
    section: "3.4",
    page: 60,
    category: "theory",
    topic: "Histogram Equalization",
    qEn: "In continuous Histogram Equalization s = T(r) = (L - 1) ∫_0^r p_r(w) dw, what is the resulting probability density function p_s(s) of the transformed output intensity s?",
    qAr: "في تسوية الهيستوجرام المتصلة s = T(r) = (L - 1) ∫_0^r p_r(w) dw، ما هي دالة الكثافة الاحتمالية الناتجة p_s(s) لشدة الخرج s؟",
    optionsEn: [
      "A Gaussian bell curve centered at 0",
      "A uniform probability density function p_s(s) = 1 / (L - 1) for 0 <= s <= L - 1",
      "An exponential decay function",
      "A discrete unit impulse at s = L - 1"
    ],
    optionsAr: [
      "منحنى جاوس الجرسي متمركز عند 0",
      "دالة كثافة احتمالية منتظمة (Uniform PDF) قيمتها p_s(s) = 1 / (L - 1) في المدى 0 <= s <= L - 1",
      "دالة اضمحلال أسّي",
      "نبضة وحدة متقطعة عند s = L - 1"
    ],
    answer: 1,
    expAr: "في صفحتي 60 و 61: باشتقاق ds/dr = (L - 1) p_r(r) والتعويض في p_s(s) = p_r(r) |dr/ds|، نحصل على p_s(s) = 1 / (L - 1) وهي دالة كثافة احتمالية منتظمة (Uniform PDF) دائماً بغض النظر عن شكل p_r(r)!",
    expEn: "Pages 60–61: p_s(s) = p_r(r) |dr/ds| = p_r(r) * [1 / ((L-1)p_r(r))] = 1 / (L - 1) for 0 <= s <= L - 1, which is a uniform probability density function."
  },
  {
    id: "ch3_28",
    chapter: 3,
    section: "3.6",
    page: 71,
    category: "theory",
    topic: "Smoothing (Lowpass) Filters",
    qEn: "When smoothing an image with a Box or Gaussian filter using zero (black) padding, what visual artifact appears around the image borders as the kernel size increases (e.g., from 3x3 to 21x21)?",
    qAr: "عند تنعيم صورة بفلتر Box أو Gaussian مع استخدام الحشو بالأصفار (Zero/black padding)، ما هو الأثر البصري الذي يظهر حول حدود الصورة كلما زاد حجم الفلتر (مثلاً من 3×3 إلى 21×21)؟",
    optionsEn: [
      "A bright white glowing border",
      "A dark gray/black border that becomes proportionally thicker as the kernel size increases, arising from including black (0) padding pixels in the averaging process",
      "The image is cropped to half its size",
      "False contouring in the center of the image"
    ],
    optionsAr: [
      "إطار أبيض ساطع متوهج",
      "إطار رمادي داكن/أسود يزداد سمكه تناسبياً مع زيادة حجم الفلتر، نتيجة إدخال بكسلات الحشو السوداء (0) في عملية حساب المتوسط",
      "يتم قص الصورة إلى نصف حجمها",
      "كنتور كاذب في منتصف الصورة"
    ],
    answer: 1,
    expAr: "في صفحتي 71 و 72 (Example 3.5 - Figure 3.21): عند استخدام الحشو بالأصفار (Zero/black padding)، فإن عملية حساب المتوسط بالقرب من الحواف تدخل البكسلات السوداء (0) في المتوسط مما ينتج إطاراً رمادياً داكناً (Dark gray border) يزداد سمكه كلما كبر الفلتر (مثل 11×11 و 21×21).",
    expEn: "Pages 71–72: 'When zero (black) padding is used, the net result of smoothing at or near the border is a dark gray border that arises from including black pixels in the averaging process... The dark border resulting from zero padding is proportionally thicker than before.'"
  },
  {
    id: "ch3_29",
    chapter: 3,
    section: "3.7",
    page: 80,
    category: "theory",
    topic: "Sharpening & Derivatives",
    qEn: "In Example 3.7 (Figure 3.26, North Pole of the Moon), why did using the 8-neighbor Laplacian kernel (with -8 in the center and 1s in all 8 neighbors including diagonals) produce a significantly sharper image than the 4-neighbor Laplacian kernel (with -4 in the center)?",
    qAr: "في المثال 3.7 (Figure 3.26، القطب الشمالي للقمر)، لماذا أنتج استخدام نواة لابلاس ذات الـ 8 جيران (التي مركزها -8 وجميع الجيران 1 شاملة الأقطار) صورة أكثر حدة بشكل ملحوظ مقارنة بنواة لابلاس ذات الـ 4 جيران (التي مركزها -4)؟",
    optionsEn: [
      "Because the -8 kernel is a nonlinear median filter",
      "Because the -8 kernel includes the diagonal terms, providing additional differentiation (sharpening) in the diagonal directions (isotropic in increments of 45° instead of 90°)",
      "Because the -8 kernel blurs the image before sharpening",
      "Because the -4 kernel has coefficients that sum to 8"
    ],
    optionsAr: [
      "لأن الفلتر ذا المركز -8 هو فلتر وسيط غير خطي",
      "لأن الفلتر ذا المركز -8 يتضمن الحدود القطرية، مما يوفر تفاضلاً إضافياً (زيادة حدة) في الاتجاهات القطرية (متماثل الاتجاه كل 45 درجة بدلاً من 90 درجة)",
      "لأن الفلتر ذا المركز -8 يضبب الصورة قبل زيادة الحدة",
      "لأن الفلتر ذا المركز -4 مجموع معاملاته يساوي 8"
    ],
    answer: 1,
    expAr: "في صفحتي 79 و 80 (Figure 3.25b & 3.26d): الفلتر ذو المركز -4 متماثل للدوران كل 90 درجة، بينما الفلتر ذو المركز -8 يضيف الأربعة حدود القطرية فيصبح متماثلاً كل 45 درجة ويوفر تفاضلاً إضافياً (زيادة حدة) في الاتجاهات القطرية.",
    expEn: "Pages 79–80: 'The kernel in Fig. 3.25(a) is isotropic for rotations in increments of 90°. The diagonal directions can be incorporated... total subtracted is -8f(x,y). This kernel yields isotropic results in increments of 45°... providing additional differentiation (sharpening) in the diagonal directions.'"
  },
  {
    id: "ch3_30",
    chapter: 3,
    section: "3.7",
    page: 88,
    category: "theory",
    topic: "Sharpening & Derivatives",
    qEn: "In Example 3.8 (Figure 3.31, optical image of a contact lens with edge defects at 4 and 5 o'clock), what are the two main advantages of applying the Sobel gradient for automated industrial inspection?",
    qAr: "في المثال 3.8 (Figure 3.31، صورة العدسة اللاصقة التي بها عيوب في الحافة عند الساعة 4 و 5)، ما هما الميزتان الأساسيتان لتطبيق ميل سوبل (Sobel gradient) في الفحص الصناعي الآلي؟",
    optionsEn: [
      "It converts the lens to 24-bit color and increases background brightness",
      "(1) Constant or slowly varying shades of gray in the background are eliminated (simplifying computation for automated inspection), and (2) it enhances small discontinuities/specs in an otherwise flat gray field",
      "It repairs the physical lens defects and compresses the file to GIF format",
      "It replaces pixel values with the 50th percentile median"
    ],
    optionsAr: [
      "يحول العدسة إلى 24-بت ملونة ويزيد سطوع الخلفية",
      "(1) يتم التخلص من درجات الرمادي الثابتة أو المتغيرة ببطء في الخلفية (مما يبسط المهمة الحسابية للفحص الآلي بشكل كبير)، و(2) يعزز العيوب والشوائب الدقيقة في المناطق الرمادية المسطحة",
      "يصلح عيوب العدسة الفيزيائية ويضغط الملف لصيغة GIF",
      "يستبدل قيم البكسلات بالوسيط المئوي الخمسين"
    ],
    answer: 1,
    expAr: "في صفحتي 88 و 89 (Figure 3.31): تطبيق Sobel gradient يبرز عيوب حافة العدسة مع ميزة إضافية وهي القضاء على الخلفية الرمادية الثابتة أو المتغيرة ببطء (مما يبسط الفحص الآلي)، كما يبرز الشوائب والنقاط الصغيرة غير المرئية بسهولة.",
    expEn: "Pages 88–89: 'The edge defects are also quite visible in this image, but with the added advantage that constant or slowly varying shades of gray have been eliminated, thus simplifying considerably the computational task required for automated inspection. The gradient can be used also to highlight small specs...'"
  },
  {
    id: "ch3_31",
    chapter: 3,
    section: "3.8",
    page: 90,
    category: "theory",
    topic: "Filters from Lowpass",
    qEn: "How are Bandreject (Notch) and Bandpass filter transfer functions constructed from Lowpass and Highpass functions?",
    qAr: "كيف يتم بناء دوال نقل فلاتر رفض النطاق (Bandreject) وتمرير النطاق (Bandpass) من دوال الـ Lowpass والـ Highpass؟",
    optionsEn: [
      "Bandreject is constructed from the sum of a lowpass and a highpass function with different cut-off frequencies; Bandpass is obtained by subtracting the bandreject function from 1 (a unit impulse in the spatial domain)",
      "Bandreject is the product of two median filters; Bandpass is the square root of a box filter",
      "Bandreject passes all frequencies; Bandpass rejects all frequencies",
      "Both are identical to the identity transformation"
    ],
    optionsAr: [
      "يُبنى فلتر Bandreject من مجموع دالة Lowpass ودالة Highpass بترددات قطع مختلفة؛ ويُحصل على فلتر Bandpass بطرح دالة Bandreject من 1 (نبضة وحدة في المجال المكاني)",
      "الـ Bandreject هو حاصل ضرب فلتري وسيط؛ والـ Bandpass هو الجذر التربيعي لفلتر الصندوق",
      "الـ Bandreject يمرر كل الترددات؛ والـ Bandpass يرفض كل الترددات",
      "كلاهما مطابق لتحويل الهوية"
    ],
    answer: 0,
    expAr: "في صفحة 90 (Figure 3.32c,d): يمكن بناء دالة نقل فلتر Bandreject من مجموع دالة Lowpass ودالة Highpass بترددات قطع مختلفة. أما دالة نقل فلتر Bandpass فنحصل عليها بطرح دالة الـ Bandreject من 1 (أي من نبضة وحدة في المجال المكاني).",
    expEn: "Page 90: 'Figure 3.32(c) shows the transfer function of a bandreject filter. This transfer function can be constructed from the sum of a lowpass and a highpass function with different cut-off frequencies... The bandpass filter transfer function in Fig. 3.32(d) can be obtained by subtracting the bandreject function from 1 (a unit impulse in the spatial domain).'"
  },
  {
    id: "ch3_32",
    chapter: 3,
    section: "3.9",
    page: 91,
    category: "math",
    topic: "Order-Statistic Filters",
    qEn: "In an m x m Median Filter, isolated clusters of light or dark pixels are forced to take the median intensity value of their neighbors if their area is less than what fraction of the filter area, and which ranked value is the median in a 5 x 5 neighborhood?",
    qAr: "في فلتر الوسيط بحجم m × m، تُجبر التجمعات المعزولة من البكسلات الفاتحة أو المظلمة على أخذ قيمة الوسيط لجيرانها إذا كانت مساحتها أقل من أي كسر من مساحة الفلتر، وما هو ترتيب القيمة التي تمثل الوسيط في جوار بحجم 5 × 5؟",
    optionsEn: [
      "Area less than m^2 / 2 (one-half the filter area); in a 5 x 5 neighborhood (25 pixels), the median is the 13th largest value",
      "Area less than m^2; in a 5 x 5 neighborhood, the median is the 5th largest value",
      "Area less than 1 pixel; in a 5 x 5 neighborhood, the median is the 25th value",
      "Area less than m / 4; in a 5 x 5 neighborhood, the median is the 10th value"
    ],
    optionsAr: [
      "مساحتها أقل من m² / 2 (نصف مساحة الفلتر)؛ وفي جوار 5 × 5 (25 بكسل) يكون الوسيط هو القيمة رقم 13 بعد الترتيب",
      "مساحتها أقل من m²؛ وفي جوار 5 × 5 يكون الوسيط هو القيمة رقم 5",
      "مساحتها أقل من بكسل واحد؛ وفي جوار 5 × 5 يكون الوسيط هو القيمة رقم 25",
      "مساحتها أقل من m / 4؛ وفي جوار 5 × 5 يكون الوسيط هو القيمة رقم 10"
    ],
    answer: 0,
    expAr: "في صفحة 91: في جوار 3×3 (9 عناصر) الوسيط هو القيمة رقم 5، وفي جوار 5×5 (25 عنصراً) الوسيط هو القيمة رقم 13. والتجمعات المعزولة التي تقل مساحتها عن نصف مساحة الفلتر (One-half the filter area = m²/2) يتم القضاء عليها وإجبارها على قيمة الوسيط.",
    expEn: "Page 91: 'in a 3 x 3 neighborhood the median is the 5th largest value, in a 5 x 5 neighborhood it is the 13th largest value, and so on... Isolated clusters of pixels that are light or dark with respect to their neighbors, and whose area is less than m^2 / 2 (one-half the filter area), are forced by an m x m median filter to have the value of the median intensity.'"
  },
  {
    id: "ch3_33",
    chapter: 3,
    section: "3.7",
    page: 76,
    category: "math",
    topic: "Sharpening & Derivatives",
    qEn: "Given the 1-D horizontal intensity scan line values [6, 6, 6, 5, 4, 3, 2, 1, 1, 1, 1, 6, 6, 6] (from Figure 3.24), what are the first derivative ∂f/∂x = f(x+1) - f(x) and second derivative ∂²f/∂x² = f(x+1) + f(x-1) - 2f(x) at the interior points of the ramp (where f transitions 5 -> 4 -> 3 -> 2)?",
    qAr: "بمعلومية قيم خط المسح الأفقي أحادي البعد [6, 6, 6, 5, 4, 3, 2, 1, 1, 1, 1, 6, 6, 6] (من الشكل 3.24)، ما هي قيمة المشتقة الأولى ∂f/∂x = f(x+1) - f(x) والمشتقة الثانية ∂²f/∂x² = f(x+1) + f(x-1) - 2f(x) عند النقاط الداخلية للمنحدر (حيث تتدرج القيم 5 -> 4 -> 3 -> 2)؟",
    optionsEn: [
      "1st derivative = 0; 2nd derivative = -1",
      "1st derivative = -1 (nonzero along the ramp); 2nd derivative = 0 (zero along the constant-slope ramp)",
      "1st derivative = +5; 2nd derivative = +5",
      "Both derivatives equal +6"
    ],
    optionsAr: [
      "المشتقة الأولى = 0؛ والمشتقة الثانية = -1",
      "المشتقة الأولى = -1 (غير صفرية على طول المنحدر)؛ والمشتقة الثانية = 0 (صفر على طول المنحدر ثابت الميل)",
      "المشتقة الأولى = +5؛ والمشتقة الثانية = +5",
      "كلتا المشتقتين تساويان +6"
    ],
    answer: 1,
    expAr: "في صفحتي 77 و 78 (Figure 3.24b): عند النقاط الداخلية للمنحدر (مثلاً عند f(x)=4 حيث السابق 5 والتالي 3):\n• المشتقة الأولى = f(x+1) - f(x) = 3 - 4 = -1 (غير صفرية طوال المنحدر).\n• المشتقة الثانية = f(x+1) + f(x-1) - 2f(x) = 3 + 5 - 2(4) = 8 - 8 = 0 (صفر طوال المنحدر!).",
    expEn: "Pages 77–78 (Figure 3.24b): Along the ramp (6, 5, 4, 3, 2, 1), at an interior point like f(x)=4: 1st derivative = f(x+1) - f(x) = 3 - 4 = -1. 2nd derivative = f(x+1) + f(x-1) - 2f(x) = 3 + 5 - 8 = 0."
  },
  {
    id: "ch3_34",
    chapter: 3,
    section: "3.7",
    page: 86,
    category: "math",
    topic: "Sharpening & Derivatives",
    qEn: "In a 3 x 3 image region [z1 z2 z3; z4 z5 z6; z7 z8 z9], how do the Roberts cross-gradient operators define gx and gy, and how do the 3 x 3 Sobel operators define gx and gy?",
    qAr: "في منطقة صورة 3×3 [z1 z2 z3; z4 z5 z6; z7 z8 z9]، كيف تعرّف مؤثرات Roberts القطرية كلاً من gx و gy، وكيف تعرّف مؤثرات Sobel بحجم 3×3 كلاً من gx و gy؟",
    optionsEn: [
      "Roberts: gx = (z9 - z5), gy = (z8 - z6) | Sobel: gx = (z7 + 2z8 + z9) - (z1 + 2z2 + z3), gy = (z3 + 2z6 + z9) - (z1 + 2z4 + z7)",
      "Roberts: gx = (z1 + z9), gy = (z3 + z7) | Sobel: gx = z5 - z1, gy = z5 - z9",
      "Roberts and Sobel use the exact same 3x3 equations",
      "Roberts: gx = z8 - z5, gy = z6 - z5 | Sobel: gx = z9 - z1, gy = z7 - z3"
    ],
    optionsAr: [
      "Roberts: gx = (z9 - z5), gy = (z8 - z6) | Sobel: gx = (z7 + 2z8 + z9) - (z1 + 2z2 + z3), gy = (z3 + 2z6 + z9) - (z1 + 2z4 + z7)",
      "Roberts: gx = (z1 + z9), gy = (z3 + z7) | Sobel: gx = z5 - z1, gy = z5 - z9",
      "Roberts و Sobel يستخدمان نفس المعادلات 3×3 تماماً",
      "Roberts: gx = z8 - z5, gy = z6 - z5 | Sobel: gx = z9 - z1, gy = z7 - z3"
    ],
    answer: 0,
    expAr: "في صفحتي 86 و 87 (Figure 3.30): يستخدم Roberts الفروق القطرية gx = (z9 - z5) و gy = (z8 - z6). بينما يستخدم Sobel (3×3) الفرق بين الصف الثالث والأول لـ gx = (z7 + 2z8 + z9) - (z1 + 2z2 + z3)، والفرق بين العمود الثالث والأول لـ gy = (z3 + 2z6 + z9) - (z1 + 2z4 + z7).",
    expEn: "Pages 86–87: Roberts cross-gradient operators use gx = (z9 - z5) and gy = (z8 - z6). Sobel 3x3 operators use gx = (z7 + 2z8 + z9) - (z1 + 2z2 + z3) and gy = (z3 + 2z6 + z9) - (z1 + 2z4 + z7)."
  },
  {
    id: "ch1_28",
    chapter: 1,
    section: "1.4",
    page: 13,
    category: "theory",
    topic: "Applications of DIP",
    qEn: "Which of the following medical equipment pieces mentioned in Section 1.4 are based on digital image processing?",
    qAr: "أي من الأجهزة الطبية التالية المذكورة في القسم 1.4 تعتمد على معالجة الصور الرقمية؟",
    optionsEn: [
      "X-rays, CT scan, PET, Single-Photon Emission Computed Tomography (SPECT), Nuclear Magnetic Resonance (NMR) spectroscopy, and Ultra-Sonography",
      "Mercury thermometers and mechanical stethoscopes only",
      "Audio hearing aids and analog pacemakers",
      "Mechanical blood pressure cuffs only"
    ],
    optionsAr: [
      "الأشعة السينية (X-rays)، الأشعة المقطعية (CT scan)، مسح PET، مسح SPECT، مطيافية الرنين المغناطيسي النووي (NMR)، والموجات فوق الصوتية (Ultra-Sonography)",
      "مقاييس الحرارة الزئبقية والسماعات الطبية الميكانيكية فقط",
      "سماعات الأذن الصوتية ومنظمات ضربات القلب التناظرية",
      "أجهزة قياس ضغط الدم الميكانيكية فقط"
    ],
    answer: 0,
    expAr: "في صفحة 13 (In medicine): يذكر الكتاب نصاً هذه الأجهزة الستة: X-radiation (X-rays), CT scan, PET, SPECT, NMR spectroscopy, و Ultra-Sonography.",
    expEn: "Page 13: 'X-radiation (X-rays), computed tomography scan (CT scan), positron-emission tomography (PET), Single-photon emission computed tomography (SPECT), nuclear magnetic resonance (NMR) spectroscopy and Ultra-Sonography are some popular pieces of medical equipment based on image processing.'"
  },
  {
    id: "ch1_29",
    chapter: 1,
    section: "1.5",
    page: 18,
    category: "theory",
    topic: "Fundamental Steps in DIP",
    qEn: "What is 'Image Pattern Classification', and what are the classical and modern approaches mentioned in Section 1.5?",
    qAr: "ما هو 'تصنيف أنماط الصور' (Image Pattern Classification)، وما هي الطرق الكلاسيكية والحديثة المذكورة له في القسم 1.5؟",
    optionsEn: [
      "The process of compressing an image into JPEG; uses zip and rar algorithms",
      "The process that assigns a label (e.g., 'vehicle') to an object based on its feature descriptors; ranges from classical approaches (minimum-distance, correlation, and Bayes classifiers) to modern approaches using deep neural networks",
      "The process of converting analog signals to digital voltage; uses CCD chips",
      "The process of printing an image onto film transparencies"
    ],
    optionsAr: [
      "عملية ضغط الصورة إلى JPEG؛ وتستخدم خوارزميات zip و rar",
      "العملية التي تعين تسمية (Label مثل 'مركبة') لجسم بناءً على واصفات خصائصه؛ وتتراوح من الطرق الكلاسيكية (Minimum-distance, Correlation, Bayes classifiers) إلى الطرق الحديثة باستخدام الشبكات العصبية العميقة (Deep neural networks)",
      "عملية تحويل الإشارات التناظرية لجهد رقمي؛ وتستخدم شرائح CCD",
      "عملية طباعة الصورة على شرائح أفلام شفافة"
    ],
    answer: 1,
    expAr: "في صفحة 18: Image pattern classification هي العملية التي تعطي تسمية (Label مثل 'vehicle') للجسم بناءً على واصفات خصائصه (Feature descriptors)، وتتراوح من الطرق الكلاسيكية (Minimum-distance, correlation, Bayes classifiers) إلى الطرق الحديثة المنفذة بالشبكات العصبية العميقة (Deep neural networks).",
    expEn: "Page 18: 'Image pattern classification is the process that assigns a label (e.g., \"vehicle\") to an object based on its feature descriptors. The methods of image pattern classification ranges from \"classical\" approaches such as minimum-distance, correlation, and Bayes classifiers, to more modern approaches implemented using deep neural networks.'"
  },
  {
    id: "ch1_30",
    chapter: 1,
    section: "1.6",
    page: 18,
    category: "theory",
    topic: "System Components",
    qEn: "In the late 1990s and early 2000s, what new class of add-on boards was introduced for 3-D applications (like games) and soon became essential for large-scale matrix implementations in image processing and deep convolutional networks?",
    qAr: "في أواخر التسعينيات وأوائل الألفينيات، ما هي الفئة الجديدة من اللوحات الإضافية التي قُدمت لتطبيقات 3D والألعاب وسرعان ما أصبحت أساسية لتطبيقات المصفوفات الضخمة في معالجة الصور والشبكات العصبية العميقة؟",
    optionsEn: [
      "Graphics Processing Units (GPUs)",
      "Vacuum tube cathodes",
      "Mechanical drum scanners",
      "Optical CD-ROM drives"
    ],
    optionsAr: [
      "وحدات معالجة الرسوميات (GPUs)",
      "مهبط الأنابيب المفرغة",
      "الماسحات الأسطوانية الميكانيكية",
      "محركات الأقراص الضوئية CD-ROM"
    ],
    answer: 0,
    expAr: "في صفحة 18 (القسم 1.6): في أواخر التسعينيات وأوائل الألفينيات ظهرت وحدات معالجة الرسوميات (GPUs) لتطبيقات 3D والألعاب، وسرعان ما دخلت بقوة في تطبيقات معالجة الصور التي تتضمن مصفوفات كبيرة مثل تدريب الشبكات العصبية الالتفافية العميقة.",
    expEn: "Page 18: 'In the late 1990s and early 2000s, a new class of add-on boards, called graphics processing units (GPUs) were introduced for work on 3-D applications, such as games... It was not long before GPUs found their way into image processing applications involving large-scale matrix implementations, such as training deep convolutional networks.'"
  },
  {
    id: "ch2_27",
    chapter: 2,
    section: "2.3",
    page: 35,
    category: "theory",
    topic: "Resolution",
    qEn: "As a rough guideline in Section 2.3 (assuming integer powers of 2), what is about the lowest spatial and intensity resolution image (printed on a 5 x 5 cm format) that can be expected to be reasonably free of objectionable sampling distortions and false contouring?",
    qAr: "كإرشاد تقريبي في القسم 2.3 (بفرض قوى صحيحة للعدد 2)، ما هي أقل دقة مكانية ودقة شدة لصورة (مطبوعة بحجم 5×5 سم) يُتوقع أن تكون خالية بشكل معقول من تشوهات أخذ العينات والكنتور الكاذب المزعج؟",
    optionsEn: [
      "16 x 16 pixels with 2 intensity levels",
      "256 x 256 pixels with 64 intensity levels (6-bit)",
      "4096 x 4096 pixels with 32-bit intensity levels",
      "64 x 64 pixels with 4 intensity levels"
    ],
    optionsAr: [
      "16 × 16 بكسل مع مستويين للشدة",
      "256 × 256 بكسل مع 64 مستوى شدة (6-bit)",
      "4096 × 4096 بكسل مع مستويات شدة 32-بت",
      "64 × 64 بكسل مع 4 مستويات شدة"
    ],
    answer: 1,
    expAr: "في صفحتي 34 و 35: كإرشاد تقريبي، الصور بحجم 256 × 256 بكسل مع 64 مستوى شدة (ومطبوعة بحجم حوالي 5 × 5 سم) هي تقريباً أقل دقة مكانية ودقة شدة يمكن توقع خلوها بشكل معقول من تشوهات أخذ العينات والـ False contouring.",
    expEn: "Pages 34–35: 'As a very rough guideline, and assuming integer powers of 2 for convenience, images of size 256 x 256 pixels with 64 intensity levels, and printed on a size format on the order of 5 x 5 cm, are about the lowest spatial and intensity resolution images that can be expected to be reasonably free of objectionable sampling distortions and false contouring.'"
  },
  {
    id: "ch2_28",
    chapter: 2,
    section: "2.4",
    page: 42,
    category: "math",
    topic: "Pixel Relationships & Adjacency",
    qEn: "In a digital path (x0, y0), (x1, y1), ..., (xn, yn) from pixel p(x0, y0) to pixel q(xn, yn), what is the length of the path, and when is the path called a 'closed path'?",
    qAr: "في المسار الرقمي (x0, y0), (x1, y1), ..., (xn, yn) من البكسل p(x0, y0) إلى البكسل q(xn, yn)، ما هو طول المسار، ومتى يسمى المسار 'مساراً مغلقاً' (Closed path)؟",
    optionsEn: [
      "Length is n + 1; closed when x0 = 0",
      "Length is n (the number of steps between adjacent pixels); if (x0, y0) = (xn, yn), the path is a closed path",
      "Length is 2n; closed when all pixels have intensity 255",
      "Length is n/2; closed when it touches the image border"
    ],
    optionsAr: [
      "الطول هو n + 1؛ ويكون مغلقاً عندما x0 = 0",
      "الطول هو n (عدد الخطوات بين البكسلات المتجاورة)؛ وإذا كان (x0, y0) = (xn, yn) يسمى مساراً مغلقاً (Closed path)",
      "الطول هو 2n؛ ويكون مغلقاً عندما تكون شدة كل البكسلات 255",
      "الطول هو n/2؛ ويكون مغلقاً عندما يلمس حافة الصورة"
    ],
    answer: 1,
    expAr: "في صفحة 42: المسار الرقمي من (x0, y0) إلى (xn, yn) حيث النقاط المتتالية متجاورة لـ 1 <= i <= n يكون طوله هو n. وإذا كانت نقطة البداية هي نفسها نقطة النهاية (x0, y0) = (xn, yn) يسمى المسار مغلقاً (Closed path).",
    expEn: "Page 42: 'where points (x_i, y_i) and (x_{i-1}, y_{i-1}) are adjacent for 1 <= i <= n. In this case, n is the length of the path. If (x0, y0) = (xn, yn) the path is a closed path.'"
  },
  {
    id: "ch3_35",
    chapter: 3,
    section: "3.3",
    page: 54,
    category: "theory",
    topic: "Piecewise Linear Transformations",
    qEn: "What are the two basic approaches to implementing 'Intensity-Level Slicing' (Figure 3.11) to highlight a specific intensity range [A, B]?",
    qAr: "ما هما الطريقتان الأساسيتان لتنفيذ 'تشريح مستويات الشدة' (Intensity-Level Slicing - Figure 3.11) لإبراز مدى محدد من الشدة [A, B]؟",
    optionsEn: [
      "(1) Display all values in range [A, B] in one value (e.g., white) and all other intensities in another (e.g., black), producing a binary image; (2) Brighten (or darken) the desired range [A, B] while leaving all other intensity levels unchanged",
      "(1) Rotate the range [A, B] by 180°; (2) Apply a median filter to [A, B]",
      "(1) Delete all pixels in [A, B]; (2) Compress the file by 50%",
      "(1) Multiply [A, B] by zero; (2) Take the Fourier transform"
    ],
    optionsAr: [
      "(1) عرض كل القيم في المدى [A, B] بقيمة واحدة (مثل الأبيض) وكل القيم الأخرى بقيمة أخرى (مثل الأسود) مما ينتج صورة ثنائية؛ (2) تفتيح (أو تغميق) المدى المطلوب [A, B] مع ترك باقي مستويات الشدة الأخرى بدون تغيير",
      "(1) تدوير المدى [A, B] بزاوية 180 درجة؛ (2) تطبيق فلتر الوسيط على [A, B]",
      "(1) حذف كل البكسلات في [A, B]؛ (2) ضغط الملف بنسبة 50%",
      "(1) ضرب [A, B] في صفر؛ (2) أخذ تحويل فورييه"
    ],
    answer: 0,
    expAr: "في صفحتي 54 و 55 (Figure 3.11 & 3.12): الطريقة الأولى تجعل المدى [A, B] بقيمة عالية (أبيض) والباقي أسود فتنتج صورة ثنائية (مفيدة لدراسة شكل الأوعية الدموية). والطريقة الثانية تفتح أو تغمق المدى [A, B] مع الحفاظ على باقي تدريجات الرمادي الأخرى كما هي.",
    expEn: "Pages 54–55 (Figure 3.11): 'One approach is to display in one value (say, white) all the values in the range of interest and in another (say, black) all other intensities. This transformation produces a binary image. The second approach brightens (or darkens) the desired range of intensities, but leaves all other intensity levels in the image unchanged.'"
  },
  {
    id: "ch3_36",
    chapter: 3,
    section: "3.5",
    page: 64,
    category: "math",
    topic: "Spatial Filtering: Correlation vs. Convolution",
    qEn: "In linear spatial filtering using an m x n kernel where m = 2a + 1 and n = 2b + 1, if the kernel size is 5 x 7, what are the values of the nonnegative integers a and b?",
    qAr: "في الفلترة المكانية الخطية باستخدام نواة بحجم m × n حيث m = 2a + 1 و n = 2b + 1، إذا كان حجم النواة 5 × 7، فما هي قيم العددين الصحيحين a و b؟",
    optionsEn: [
      "a = 5, b = 7",
      "a = (5 - 1)/2 = 2, and b = (7 - 1)/2 = 3",
      "a = 2.5, b = 3.5",
      "a = 1, b = 1"
    ],
    optionsAr: [
      "a = 5, b = 7",
      "a = (5 - 1)/2 = 2, و b = (7 - 1)/2 = 3",
      "a = 2.5, b = 3.5",
      "a = 1, b = 1"
    ],
    answer: 1,
    expAr: "في صفحة 64 وصفحة 69: بما أن m = 2a + 1 و n = 2b + 1، فإن a = (m - 1)/2 = (5 - 1)/2 = 2، و b = (n - 1)/2 = (7 - 1)/2 = 3. وتتراوح إحداثيات الفلتر s من -2 إلى +2 و t من -3 إلى +3.",
    expEn: "Pages 64 & 69: a = (m - 1)/2 and b = (n - 1)/2. For m = 5 and n = 7, a = 2 and b = 3."
  },
  {
    id: "ch3_37",
    chapter: 3,
    section: "3.6",
    page: 73,
    category: "math",
    topic: "Smoothing (Lowpass) Filters",
    qEn: "Using the textbook's rule for the smallest odd Gaussian kernel size ceil(6σ) x ceil(6σ), what kernel size should be used for σ = 5 (as in Example 3.8, page 84)?",
    qAr: "باستخدام قاعدة الكتاب لاختيار أصغر حجم فردي لفلتر جاوس ⌈6σ⌉ × ⌈6σ⌉، ما هو حجم الفلتر الذي يجب استخدامه عندما يكون الانحراف المعياري σ = 5 (كما في المثال 3.8 صفحة 84)؟",
    optionsEn: [
      "15 x 15",
      "30 x 30",
      "31 x 31 (since 6 * 5 = 30, and the smallest odd integer no less than 30 is 31)",
      "5 x 5"
    ],
    optionsAr: [
      "15 × 15",
      "30 × 30",
      "31 × 31 (لأن 6 × 5 = 30، وأصغر عدد صحيح فردي لا يقل عن 30 هو 31)",
      "5 × 5"
    ],
    answer: 2,
    expAr: "في صفحة 84 (Example 3.8): عند σ = 5، يكون 6σ = 30. وبما أن حجم الفلتر يجب أن يكون عدداً فردياً لا يقل عن 6σ × 6σ، فإن أصغر عدد فردي لا يقل عن 30 هو 31، فيكون حجم الفلتر 31 × 31!",
    expEn: "Page 84 (Example 3.8): 'Figure 3.29(b) was obtained using a Gaussian smoothing filter of size 31x31 with σ = 5. As explained in our earlier discussion of Gaussian lowpass kernels, the size of the kernel we used here is the smallest odd integer no less than 6σ x 6σ.'"
  },
  {
    id: "ch3_38",
    chapter: 3,
    section: "3.2",
    page: 46,
    category: "math",
    topic: "Spatial Domain Basics",
    qEn: "Suppose a 3 x 3 neighborhood operator T is defined as 'compute the average intensity of the pixels in the neighborhood'. At location (100, 150), how is the output g(100, 150) computed?",
    qAr: "بفرض أن مؤثر الجوار T بحجم 3 × 3 معرّف بأنه 'احسب متوسط شدة البكسلات في الجوار'. عند الموقع (100, 150)، كيف تُحسب قيمة الخرج g(100, 150)؟",
    optionsEn: [
      "It is f(100, 150) divided by 9",
      "It is the sum of f(100, 150) and its 8-neighbors, divided by 9",
      "It is the maximum of f(100, 150) and its 4-neighbors",
      "It is 255 minus f(100, 150)"
    ],
    optionsAr: [
      "هي قيمة f(100, 150) مقسومة على 9",
      "هي مجموع f(100, 150) وجيرانه الثمانية (8-neighbors)، مقسوماً على 9",
      "هي القيمة العظمى لـ f(100, 150) وجيرانه الأربعة",
      "هي 255 ناقص f(100, 150)"
    ],
    answer: 1,
    expAr: "في صفحة 46: عند الموقع (100, 150)، تكون النتيجة في الصورة الناتجة g(100, 150) هي مجموع البكسل f(100, 150) وجيرانه الثمانية (8-neighbors)، مقسوماً على 9.",
    expEn: "Page 46: 'Consider an arbitrary location in an image, say (100,150). The result at that location in the output image, g(100,150), is the sum of f(100,150) and its 8-neighbors, divided by 9.'"
  }
];

// Dynamically expand the question bank with additional targeted variations so students have 90+ rich questions across all topics and difficulties
(function expandQuestionBank() {
  const extraQuestions = [
    // Chapter 1 Extra Questions
    {
      id: "ch1_31",
      chapter: 1,
      section: "1.2",
      page: 6,
      category: "tf",
      topic: "EM Spectrum & Modalities",
      qEn: "True or False: Unlike humans, who are limited to the visual band of the electromagnetic (EM) spectrum, imaging machines cover almost the entire EM spectrum, ranging from gamma to radio waves.",
      qAr: "صح أم خطأ: على عكس البشر المقتصرين على النطاق المرئي من الطيف الكهرومغناطيسي، تغطي آلات التصوير كل الطيف الكهرومغناطيسي تقريباً من أشعة جاما إلى موجات الراديو.",
      optionsEn: ["True", "False"],
      optionsAr: ["صح (True)", "خطأ (False)"],
      answer: 0,
      expAr: "العبارة صحيحة تماماً (صفحة 6): يقتصر البشر على النطاق المرئي، بينما تغطي آلات التصوير كامل الطيف الكهرومغناطيسي تقريباً من أشعة جاما إلى موجات الراديو، بالإضافة للموجات فوق الصوتية والميكروسكوب الإلكتروني.",
      expEn: "Page 6: 'However, unlike humans, who are limited to the visual band of the electromagnetic (EM) spectrum, imaging machines cover almost the entire EM spectrum, ranging from gamma to radio waves.'"
    },
    {
      id: "ch1_32",
      chapter: 1,
      section: "1.2",
      page: 7,
      category: "theory",
      topic: "Processing Continuum",
      qEn: "In the textbook's automated analysis of text example (page 8), which task is viewed as being in the domain of 'image analysis' and 'computer vision' rather than digital image processing?",
      qAr: "في مثال التحليل الآلي للنصوص في الكتاب (صفحة 8)، أي مهمة تُعتبر ضمن مجال 'تحليل الصور' و'الرؤية بالحاسوب' وليس ضمن معالجة الصور الرقمية؟",
      optionsEn: [
        "Acquiring an image of the area containing the text",
        "Preprocessing the image and extracting (segmenting) the individual characters",
        "Describing and recognizing the individual characters",
        "'Making sense' of the content of the page"
      ],
      optionsAr: [
        "التقاط صورة للمنطقة التي تحتوي على النص",
        "المعالجة المبدئية للصورة وفصل الحروف الفردية (Segmentation)",
        "وصف والتعرف على الحروف الفردية",
        "'فهم معنى' محتوى الصفحة ('Making sense' of the content of the page)"
      ],
      answer: 3,
      expAr: "في صفحة 8: التقاط صورة النص، المعالجة المبدئية، فصل الحروف، وصفها، والتعرف على كل حرف منفرداً كلها تقع في نطاق Digital Image Processing. أما 'فهم معنى محتوى الصفحة' (Making sense of the content) فيقع في مجال Image Analysis و Computer Vision.",
      expEn: "Page 8: 'acquiring an image... preprocessing... extracting (segmenting) individual characters, describing... and recognizing those individual characters are in the scope of what we call digital image processing in this book. Making sense of the content of the page may be viewed as being in the domain of image analysis and even computer vision.'"
    },
    {
      id: "ch1_33",
      chapter: 1,
      section: "1.4",
      page: 13,
      category: "theory",
      topic: "Applications of DIP",
      qEn: "In agriculture applications of image processing (page 13), which imaging techniques are used for irrigated land mapping, determination of vegetation indices, and canopy measurement?",
      qAr: "في التطبيقات الزراعية لمعالجة الصور (صفحة 13)، أي تقنيات تصوير تُستخدم لرسم خرائط الأراضي المروية وتحديد مؤشرات الغطاء النباتي وقياس المظلة النباتية؟",
      optionsEn: [
        "Imaging in various spectrums, such as hyperspectral imaging and infrared",
        "Positron emission tomography (PET) only",
        "Electron beam lithography",
        "Stereo headgear goggles"
      ],
      optionsAr: [
        "التصوير في أطياف متنوعة مثل التصوير فائق الطيف (Hyperspectral imaging) والأشعة تحت الحمراء (Infrared)",
        "التصوير المقطعي بالإصدار البوزيتروني (PET) فقط",
        "الطباعة بحزم الإلكترونات",
        "نظارات العرض المجسمة"
      ],
      answer: 0,
      expAr: "في صفحة 13 (In agriculture): يتم كشف الأعشاب وتصنيف الأغذية وقطف الفاكهة ورسم خرائط الأراضي المروية ومؤشرات الغطاء النباتي بدقة عالية باستخدام التصوير في أطياف مختلفة مثل Hyperspectral imaging و Infrared.",
      expEn: "Page 13: 'Irrigated land mapping, determination of vegetation indices, canopy measurement, etc., are possible with good accuracy through the use of imaging techniques in various spectrums, such as hyper spectral imaging, infrared, etc.'"
    },
    {
      id: "ch1_34",
      chapter: 1,
      section: "1.4",
      page: 14,
      category: "theory",
      topic: "Applications of DIP",
      qEn: "In industrial automation (page 14), what are the main objectives of automated inspection of surface imperfections using image processing?",
      qAr: "في الأتمتة الصناعية (صفحة 14)، ما هي الأهداف الرئيسية للفحص الآلي لعيوب الأسطح باستخدام معالجة الصور؟",
      optionsEn: [
        "To determine object quality and detect any abnormality in the products (as well as classification of products by shape)",
        "To forecast rainfall intensity using meteorological radars",
        "To suggest user name tags on social media uploads",
        "To verify handwritten bank checks"
      ],
      optionsAr: [
        "تحديد جودة الجسم واكتشاف أي شذوذ أو عيب في المنتجات (إلى جانب تصنيف المنتجات حسب الشكل)",
        "التنبؤ بشدة الأمطار باستخدام رادارات الأرصاد",
        "اقتراح أسماء المستخدمين عند رفع الصور في وسائل التواصل",
        "التحقق من الشيكات المصرفية المكتوبة يدوياً"
      ],
      answer: 0,
      expAr: "في صفحة 14 (In industrial automation): الأهداف الرئيسية لفحص عيوب الأسطح هي تحديد جودة الجسم واكتشاف أي شذوذ في المنتجات (Determine object quality and detect any abnormality)، بالإضافة لاكتشاف موضع واتجاه القطع في خطوط التجميع وروبوتات ربط المسامير.",
      expEn: "Page 14: 'Automation of inspection of surface imperfection is possible due to image processing. The main objectives are to determine object quality and detect any abnormality in the products. Many industries also use classification of products by shape automation.'"
    },
    {
      id: "ch1_35",
      chapter: 1,
      section: "1.5",
      page: 17,
      category: "theory",
      topic: "Fundamental Steps in DIP",
    qEn: "In Feature Extraction, what is the difference between 'Feature Detection' and 'Feature Description'?",
      qAr: "في مرحلة استخراج الخصائص (Feature Extraction)، ما هو الفرق بين 'اكتشاف الخصائص' (Feature Detection) و'وصف الخصائص' (Feature Description)؟",
      optionsEn: [
        "Feature detection compresses the image; feature description deletes the background",
        "Feature detection refers to finding the features in an image, region, or boundary; feature description assigns quantitative attributes to the detected features (e.g., orientation and location of corners)",
        "Feature detection is a high-level AI process; feature description is a hardware sensor",
        "They are two names for image acquisition"
      ],
      optionsAr: [
        "اكتشاف الخصائص يضغط الصورة؛ ووصف الخصائص يحذف الخلفية",
        "اكتشاف الخصائص (Feature detection) يعني إيجاد الخصائص في الصورة أو المنطقة أو الحدود؛ ووصف الخصائص (Feature description) يعين صفات كمية (Quantitative attributes) للخصائص المكتشفة (مثل اتجاه وموقع الزوايا)",
        "اكتشاف الخصائص عملية ذكاء اصطناعي عالية المستوى؛ ووصف الخصائص حساس مادي",
        "هما اسمان لعملية اكتساب الصورة"
      ],
      answer: 1,
      expAr: "في صفحة 17: يتكون Feature extraction من: (1) Feature detection وهو إيجاد الخصائص في الصورة أو المنطقة أو الحدود، و(2) Feature description وهو إعطاء صفات كمية (Quantitative attributes) للخصائص المكتشفة مثل موقع واتجاه الزوايا.",
      expEn: "Page 17: 'Feature extraction consists of feature detection and feature description. Feature detection refers to finding the features in an image, region, or boundary. Feature description assigns quantitative attributes to the detected features. For example, we might detect corners in a region, and describe those corners by their orientation and location.'"
    },
    {
      id: "ch1_36",
      chapter: 1,
      section: "1.5",
      page: 18,
      category: "theory",
      topic: "Fundamental Steps in DIP",
      qEn: "In Figure 1.7 (Fundamental Steps in DIP), what are the two functions of the 'Knowledge Base'?",
      qAr: "في الشكل 1.7 (الخطوات الأساسية في معالجة الصور)، ما هما وظيفتا 'قاعدة المعرفة' (Knowledge Base)؟",
      optionsEn: [
        "It guides the operation of each processing module, and it also controls the interaction between modules",
        "It converts AC power to DC voltage and cools the GPU",
        "It prints hardcopy transparencies and proyekts stereo images",
        "It only stores uncompressed binary images"
      ],
      optionsAr: [
        "توجيه عمل كل وحدة معالجة (Module)، والتحكم في التفاعل بين الوحدات المختلفة",
        "تحويل التيار المتردد إلى مستمر وتبريد وحدة GPU",
        "طباعة الشفافيات وعرض الصور المجسمة",
        "تخزين الصور الثنائية غير المضغوطة فقط"
      ],
      answer: 0,
      expAr: "في صفحة 18: بالإضافة إلى توجيه عمل كل وحدة معالجة (Guiding the operation of each processing module)، تتحكم قاعدة المعرفة أيضاً في التفاعل بين الوحدات (Controls the interaction between modules).",
      expEn: "Page 18: 'In addition to guiding the operation of each processing module, the knowledge base also controls the interaction between modules.'"
    },

    // Chapter 2 Extra Questions
    {
      id: "ch2_29",
      chapter: 2,
      section: "2.2",
      page: 23,
      category: "theory",
      topic: "Image Sensing & Acquisition",
      qEn: "What is the effect of placing an optical filter in front of a single sensing element (such as a photodiode)?",
      qAr: "ما هو تأثير وضع فلتر بصري أمام عنصر استشعار منفرد (مثل الـ Photodiode)؟",
      optionsEn: [
        "It eliminates the need for mechanical motion",
        "It improves the sensor's selectivity to a specific wavelength or spectral band",
        "It converts the photodiode into a 2-D CCD array",
        "It quantizes the voltage into 32 bits"
      ],
      optionsAr: [
        "يلغي الحاجة إلى الحركة الميكانيكية",
        "يحسن انتقائية الحساس (Improves its selectivity) لطول موجي أو نطاق طيفي محدد",
        "يحول الديود الضوئي إلى مصفوفة CCD ثنائية الأبعاد",
        "يكمم الجهد الكهربائي إلى 32 بت"
      ],
      answer: 1,
      expAr: "في صفحة 23: استخدام فلتر أمام الحساس يحسن انتقائيته (Using a filter in front of a sensor improves its selectivity)، فمثلاً فلتر أخضر يفضل الضوء في منتصف الطيف المرئي.",
      expEn: "Page 23: 'A familiar sensor of this type is the photodiode, which is constructed of silicon materials and whose output is a voltage proportional to light intensity. Using a filter in front of a sensor improves its selectivity.'"
    },
    {
      id: "ch2_30",
      chapter: 2,
      section: "2.3",
      page: 31,
      category: "math",
      topic: "Sampling & Storage",
      qEn: "What are the center coordinates (floor(M/2), floor(N/2)) of a digital image of size M x N = 512 x 512 with origin at (0,0)?",
      qAr: "ما هي إحداثيات المركز (floor(M/2), floor(N/2)) لصورة رقمية بحجم M × N = 512 × 512 نقطة أصلها عند (0,0)؟",
      optionsEn: [
        "(255, 255)",
        "(256, 256)",
        "(512, 512)",
        "(128, 128)"
      ],
      optionsAr: [
        "(255, 255)",
        "(256, 256)",
        "(512, 512)",
        "(128, 128)"
      ],
      answer: 1,
      expAr: "حسب قانون صفحة 31: المركز هو (floor(M/2), floor(N/2)) سواء كانت M و N زوجية أو فردية. إذن لـ 512 × 512 يكون المركز (floor(512/2), floor(512/2)) = (256, 256).",
      expEn: "Page 31: Center = (floor(M/2), floor(N/2)) = (floor(512/2), floor(512/2)) = (256, 256)."
    },
    {
      id: "ch2_31",
      chapter: 2,
      section: "2.3",
      page: 31,
      category: "math",
      topic: "Sampling & Storage",
      qEn: "If an image has 64 discrete intensity levels (L = 64), how many bits per pixel (k) are used to quantize it, and what is the integer range of its intensity levels?",
      qAr: "إذا كانت الصورة تحتوي على 64 مستوى شدة متقطع (L = 64)، فكم عدد البتات لكل بكسل (k) المستخدمة لتكميمها، وما هو المدى الصحيح لمستويات الشدة فيها؟",
      optionsEn: [
        "k = 8 bits; range [0, 255]",
        "k = 6 bits (since 2^6 = 64); range [0, 63]",
        "k = 64 bits; range [1, 64]",
        "k = 4 bits; range [0, 15]"
      ],
      optionsAr: [
        "k = 8 بت؛ والمدى [0, 255]",
        "k = 6 بت (لأن 2^6 = 64)؛ والمدى [0, 63]",
        "k = 64 بت؛ والمدى [1, 64]",
        "k = 4 بت؛ والمدى [0, 15]"
      ],
      answer: 1,
      expAr: "في صفحة 31: L = 2^k، وبما أن L = 64 = 2^6 فإن k = 6 bits، وتكون المستويات في المدى [0, L - 1] أي [0, 63].",
      expEn: "Page 31: L = 2^k -> 64 = 2^6 -> k = 6 bits per pixel. Intensity range is [0, L - 1] = [0, 63]."
    },
    {
      id: "ch2_32",
      chapter: 2,
      section: "2.3",
      page: 36,
      category: "theory",
      topic: "Image Types & File Sizes",
      qEn: "For which of the following applications is a 1-bit Binary image representation most suitable according to Section 2.3?",
      qAr: "لأي من التطبيقات التالية يكون تمثيل الصورة الثنائية (1-bit Binary image) هو الأنسب وفقاً للقسم 2.3؟",
      optionsEn: [
        "Text (printed or handwriting), fingerprints, or architectural plans",
        "Full-color satellite weather photography",
        "Medical PET brain tumor color overlays",
        "24-bit cinematic movie rendering"
      ],
      optionsAr: [
        "النصوص (المطبوعة أو المكتوبة يدوياً)، بصمات الأصابع (Fingerprints)، أو المخططات المعمارية (Architectural plans)",
        "تصوير الطقس الفضائي بالألوان الكاملة",
        "تركيبات ألوان أورام المخ في مسح PET",
        "تصيير الأفلام السينمائية 24-بت"
      ],
      answer: 0,
      expAr: "في صفحة 36: الصور التي يناسبها التمثيل الثنائي (Binary - 1 bit per pixel) تشمل النصوص (المطبوعة أو المكتوبة باليد)، البصمات، والمخططات المعمارية.",
      expEn: "Page 36: 'Images for which a binary representation may be suitable include text (printed or handwriting), fingerprints, or architectural plans.'"
    },
    {
      id: "ch2_33",
      chapter: 2,
      section: "2.4",
      page: 43,
      category: "theory",
      topic: "Pixel Relationships & Adjacency",
      qEn: "If R happens to be an entire M x N image, how is its boundary (or border) defined?",
      qAr: "إذا تصادف أن كانت المنطقة R هي الصورة الكاملة بحجم M × N، فكيف يتم تعريف حدودها (Boundary / Border)؟",
      optionsEn: [
        "It has no boundary at all",
        "As the set of pixels in the first and last rows and columns of the image (because an image has no neighbors beyond its border)",
        "As the single center pixel (floor(M/2), floor(N/2))",
        "As all pixels with intensity 0"
      ],
      optionsAr: [
        "ليس لها حدود على الإطلاق",
        "كمجموعة البكسلات الموجودة في الصفين الأول والأخير والعمودين الأول والأخير من الصورة (لأن الصورة ليس لها جيران خارج إطارها)",
        "كبكسل المركز الوحيد (floor(M/2), floor(N/2))",
        "كجميع البكسلات التي شدتها 0"
      ],
      answer: 1,
      expAr: "في صفحة 43: إذا كانت R هي الصورة بأكملها، فإن حدودها (Boundary or border) تُعرّف بأنها مجموعة البكسلات في الصفين الأول والأخير والعمودين الأول والأخير من الصورة، لأن الصورة ليس لها جيران خارج حدودها.",
      expEn: "Page 43: 'If R happens to be an entire image, then its boundary (or border) is defined as the set of pixels in the first and last rows and columns of the image. This extra definition is required because an image has no neighbors beyond its border.'"
    },

    // Chapter 3 Extra Questions
    {
      id: "ch3_39",
      chapter: 3,
      section: "3.3",
      page: 47,
      category: "math",
      topic: "Intensity Transformations",
      qEn: "In a 4-bit image (L = 16, intensity range [0, 15]), what is the negative intensity s of a pixel with input intensity r = 4?",
      qAr: "في صورة 4-بت (L = 16، مدى الشدة [0, 15])، ما هي شدة الصورة السالبة s لبكسل شدة دخله r = 4؟",
      optionsEn: [
        "s = 12",
        "s = 16 - 1 - 4 = 11",
        "s = 255 - 4 = 251",
        "s = 4"
      ],
      optionsAr: [
        "s = 12",
        "s = 16 - 1 - 4 = 11",
        "s = 255 - 4 = 251",
        "s = 4"
      ],
      answer: 1,
      expAr: "من القانون s = L - 1 - r: بما أن الصورة 4-bit فإن L = 2^4 = 16، وبالتالي s = 16 - 1 - 4 = 15 - 4 = 11.",
      expEn: "Page 47: s = L - 1 - r. For a 4-bit image, L = 2^4 = 16, so s = 16 - 1 - 4 = 11."
    },
    {
      id: "ch3_40",
      chapter: 3,
      section: "3.4",
      page: 62,
      category: "math",
      topic: "Histogram Equalization",
      qEn: "In Example 3.4 (Table 3.1, 3-bit image with L = 8), the original image had 8 intensity levels (0 through 7). How many distinct intensity levels existed in the final histogram-equalized image, and why?",
      qAr: "في المثال 3.4 (جدول 3.1، صورة 3-بت بها L=8)، كانت الصورة الأصلية تحتوي على 8 مستويات شدة (من 0 إلى 7). كم عدد مستويات الشدة المتميزة (Distinct levels) التي نتجت في الصورة النهائية بعد تسوية الهيستوجرام، ولماذا؟",
      optionsEn: [
        "8 distinct levels, because histogram equalization never merges bins",
        "5 distinct levels {1, 3, 5, 6, 7}, because rounding the fractional s_k values mapped r3 and r4 both to 6, and mapped r5, r6, and r7 all to 7 (and nothing mapped to 0, 2, or 4)",
        "2 distinct levels {0, 7}, because histogram equalization is a binary threshold",
        "256 distinct levels"
      ],
      optionsAr: [
        "8 مستويات متميزة، لأن تسوية الهيستوجرام لا تدمج الأعمدة أبداً",
        "5 مستويات متميزة فقط هي {1, 3, 5, 6, 7}، لأن تقريب القيم الكسرية لـ s_k لأقرب عدد صحيح دمج r3 و r4 في القيمة 6، ودمج r5 و r6 و r7 في القيمة 7 (ولم يذهب شيء إلى 0 أو 2 أو 4)",
        "مستويان فقط {0, 7}، لأن تسوية الهيستوجرام هي عتبة ثنائية",
        "256 مستوى متميزاً"
      ],
      answer: 1,
      expAr: "في صفحة 62: أنتج التحويل 5 مستويات شدة متميزة فقط هي {1, 3, 5, 6, 7} لأن قيم s_k الكسرية يتم تقريبها لأقرب عدد صحيح، فاندجمت r3 و r4 في المستوى 6، واندجمت r5 و r6 و r7 في المستوى 7.",
      expEn: "Page 62: 'Observe that the transformation yielded only five distinct intensity levels {1, 3, 5, 6, 7}.' Both r3 and r4 mapped to 6, and r5, r6, r7 all mapped to 7 after rounding."
    },
    {
      id: "ch3_41",
      chapter: 3,
      section: "3.7",
      page: 80,
      category: "math",
      topic: "Sharpening & Derivatives",
      qEn: "Consider a 3 x 3 image patch where the center pixel is f(x,y) = 50 and its four horizontal/vertical neighbors are 40, 40, 40, 40. Using the 4-neighbor Laplacian kernel [0 1 0; 1 -4 1; 0 1 0], what is the Laplacian response ∇²f(x,y) and what is the sharpened pixel value g(x,y) = f(x,y) - ∇²f(x,y)?",
      qAr: "في رقعة صورة 3×3 حيث البكسل المركزي f(x,y) = 50 وجيرانه الأربعة الأفقيون والرأسيون هم 40, 40, 40, 40. باستخدام نواة لابلاس [0 1 0; 1 -4 1; 0 1 0]، ما هي استجابة لابلاس ∇²f(x,y) وما هي قيمة البكسل بعد زيادة الحدة g(x,y) = f(x,y) - ∇²f(x,y)؟",
      optionsEn: [
        "∇²f = +40; sharpened g(x,y) = 50 + 40 = 90",
        "∇²f = (40 + 40 + 40 + 40) - 4(50) = 160 - 200 = -40; sharpened g(x,y) = 50 - (-40) = 90",
        "∇²f = 0; sharpened g(x,y) = 50",
        "∇²f = -40; sharpened g(x,y) = 50 + (-40) = 10"
      ],
      optionsAr: [
        "∇²f = +40؛ والقيمة بعد زيادة الحدة g(x,y) = 50 + 40 = 90",
        "∇²f = (40 + 40 + 40 + 40) - 4(50) = 160 - 200 = -40؛ والقيمة بعد زيادة الحدة g(x,y) = 50 - (-40) = 90",
        "∇²f = 0؛ والقيمة بعد زيادة الحدة g(x,y) = 50",
        "∇²f = -40؛ والقيمة بعد زيادة الحدة g(x,y) = 50 + (-40) = 10"
      ],
      answer: 1,
      expAr: "مسألة مهمة جداً لفهم إشارة c = -1! هنا البكسل المركزي (50) أسطع من جيرانه (40). عند حساب لابلاس بالفلتر ذي المركز -4: ∇²f = 40+40+40+40 - 4(50) = 160 - 200 = -40. ولكي نزيد حدة هذا البكسل الساطع نستخدم c = -1 أي نطرح لابلاس: g = 50 - (-40) = 90 فيزداد بروزاً وحدة!",
      expEn: "Pages 79–80: ∇²f = 40 + 40 + 40 + 40 - 4(50) = 160 - 200 = -40. Since the kernel center is -4 (negative), we use c = -1: g(x,y) = f(x,y) - ∇²f(x,y) = 50 - (-40) = 90."
    },
    {
      id: "ch3_42",
      chapter: 3,
      section: "3.7",
      page: 83,
      category: "math",
      topic: "Sharpening & Derivatives",
      qEn: "At a pixel (x, y), suppose the original intensity is f(x, y) = 120 and the blurred intensity is f̄(x, y) = 100. What is the unsharp mask value g_mask(x, y), the Unsharp Masking output (k = 1), and the Highboost Filtering output with k = 2?",
      qAr: "عند بكسل (x, y)، بفرض أن الشدة الأصلية f(x, y) = 120 والشدة بعد التضبيب f̄(x, y) = 100. ما هي قيمة قناع الـ Unsharp mask، وقيمة الخرج عند Unsharp Masking (k=1)، وقيمة الخرج عند Highboost Filtering بـ k=2؟",
      optionsEn: [
        "g_mask = -20 | Unsharp (k=1) = 100 | Highboost (k=2) = 80",
        "g_mask = 120 - 100 = 20 | Unsharp (k=1) = 120 + 1(20) = 140 | Highboost (k=2) = 120 + 2(20) = 160",
        "g_mask = 220 | Unsharp (k=1) = 340 | Highboost (k=2) = 560",
        "g_mask = 20 | Unsharp (k=1) = 120 | Highboost (k=2) = 240"
      ],
      optionsAr: [
        "g_mask = -20 | Unsharp (k=1) = 100 | Highboost (k=2) = 80",
        "g_mask = 120 - 100 = 20 | Unsharp (k=1) = 120 + 1(20) = 140 | Highboost (k=2) = 120 + 2(20) = 160",
        "g_mask = 220 | Unsharp (k=1) = 340 | Highboost (k=2) = 560",
        "g_mask = 20 | Unsharp (k=1) = 120 | Highboost (k=2) = 240"
      ],
      answer: 1,
      expAr: "من معادلات صفحة 83:\n1. g_mask = f - f̄ = 120 - 100 = 20.\n2. عند k = 1 (Unsharp masking): g = f + 1 × g_mask = 120 + 20 = 140.\n3. عند k = 2 (Highboost filtering): g = f + 2 × g_mask = 120 + 40 = 160.",
      expEn: "Page 83: g_mask = f - f_bar = 120 - 100 = 20. For k = 1 (unsharp masking), g = 120 + 1*20 = 140. For k = 2 (highboost), g = 120 + 2*20 = 160."
    }
  ];

  window.DIP_QUESTIONS.push(...extraQuestions);
})();

// ============================================================================
// DYNAMIC PARAMETRIC NUMERICAL & CONCEPTUAL QUESTION GENERATOR
// Generates fresh textbook-style exam problems with step-by-step solutions!
// ============================================================================
window.generateDynamicDIPQuestions = function(chapterFilter, categoryFilter, countNeeded, seedStr) {
  // Simple deterministic PRNG if seedStr is provided (used in Competitive Arena Rooms!)
  let seed = 1337;
  if (seedStr) {
    for (let i = 0; i < seedStr.length; i++) {
      seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
    }
  } else {
    seed = Math.floor(Math.random() * 1000000);
  }
  function nextRand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  const generated = [];

  // 1. Chapter 2 Storage & Center Coordinate Parametric Problems
  const sizes = [
    [256, 256, 8],
    [512, 512, 6],
    [1024, 768, 8],
    [600, 400, 4],
    [2047, 1024, 8],
    [800, 800, 12]
  ];
  sizes.forEach((sz, idx) => {
    const [M, N, k] = sz;
    const L = Math.pow(2, k);
    const bits = M * N * k;
    const bytes = bits / 8;
    const cx = Math.floor(M / 2);
    const cy = Math.floor(N / 2);
    generated.push({
      id: `dyn_ch2_storage_${idx}`,
      chapter: 2,
      section: "2.3",
      page: 31,
      category: "math",
      topic: "Sampling & Storage",
      qEn: `An uncompressed digital image has dimensions M × N = ${M} × ${N} pixels and is quantized into L = ${L} discrete intensity levels. What is the number of bits per pixel (k), the total storage in bits (b), and the coordinates of its center pixel?`,
      qAr: `صورة رقمية غير مضغوطة أبعادها M × N = ${M} × ${N} بكسل ومكممة إلى L = ${L} مستوى شدة متقطع. ما هو عدد البتات لكل بكسل (k)، وإجمالي مساحة التخزين بالبت (b)، وإحداثيات بكسل المركز؟`,
      optionsEn: [
        `k = ${k} bits | b = ${bits.toLocaleString()} bits (${bytes.toLocaleString()} bytes) | Center = (${cx}, ${cy})`,
        `k = ${L} bits | b = ${(M * N * L).toLocaleString()} bits | Center = (${M / 2}, ${N / 2})`,
        `k = ${k - 1} bits | b = ${(M * N * (k - 1)).toLocaleString()} bits | Center = (${cx + 1}, ${cy + 1})`,
        `k = 8 bits | b = ${(M + N) * 8} bits | Center = (0, 0)`
      ],
      optionsAr: [
        `k = ${k} بت | b = ${bits.toLocaleString()} بت (${bytes.toLocaleString()} بايت) | المركز = (${cx}, ${cy})`,
        `k = ${L} بت | b = ${(M * N * L).toLocaleString()} بت | المركز = (${M / 2}, ${N / 2})`,
        `k = ${k - 1} بت | b = ${(M * N * (k - 1)).toLocaleString()} بت | المركز = (${cx + 1}, ${cy + 1})`,
        `k = 8 بت | b = ${(M + N) * 8} بت | المركز = (0, 0)`
      ],
      answer: 0,
      expAr: `الحل خطوة بخطوة (صفحة 31):\n1. بما أن L = 2^k = ${L} فإن k = log2(${L}) = ${k} bits/pixel.\n2. عدد البتات b = M × N × k = ${M} × ${N} × ${k} = ${bits.toLocaleString()} bits = ${bytes.toLocaleString()} bytes.\n3. إحداثيات المركز = (floor(${M}/2), floor(${N}/2)) = (${cx}, ${cy}).`,
      expEn: `Page 31: (1) L = 2^k = ${L} => k = ${k} bits. (2) Total bits b = M × N × k = ${M} × ${N} × ${k} = ${bits.toLocaleString()} bits (${bytes.toLocaleString()} bytes). (3) Center = (floor(${M}/2), floor(${N}/2)) = (${cx}, ${cy}).`
    });
  });

  // 2. Chapter 3 Median / Max / Min / Box / Laplacian 3x3 Patch Problems
  const patches = [
    [12, 18, 25, 18, 95, 20, 15, 18, 22],
    [5, 10, 10, 10, 0, 12, 8, 10, 250],
    [30, 40, 30, 40, 80, 40, 30, 40, 30],
    [100, 105, 110, 95, 10, 100, 102, 98, 108]
  ];
  patches.forEach((p, idx) => {
    const sorted = [...p].sort((a, b) => a - b);
    const median = sorted[4];
    const maxVal = sorted[8];
    const minVal = sorted[0];
    generated.push({
      id: `dyn_ch3_order_${idx}`,
      chapter: 3,
      section: "3.9",
      page: 91,
      category: "math",
      topic: "Order-Statistic Filters",
      qEn: `A 3 × 3 image neighborhood contains the pixel intensities: [${p.join(", ")}]. What is the output at the center pixel when filtered with a 3 × 3 Median filter, a 3 × 3 Max filter, and a 3 × 3 Min filter?`,
      qAr: `يحتوي جوار صورة بحجم 3 × 3 على قيم الشدة التالية: [${p.join(", ")}]. ما هي قيمة الخرج عند البكسل المركزي عند تطبيق فلتر الوسيط (Median 3×3)، وفلتر القيمة العظمى (Max)، وفلتر القيمة الصغرى (Min)؟`,
      optionsEn: [
        `Median = ${median} (5th sorted value in [${sorted.join(", ")}]) | Max = ${maxVal} | Min = ${minVal}`,
        `Median = ${p[4]} (original center) | Max = ${sorted[7]} | Min = ${sorted[1]}`,
        `Median = ${Math.round(p.reduce((a, b) => a + b, 0) / 9)} (average) | Max = ${maxVal} | Min = ${minVal}`,
        `Median = ${sorted[3]} | Max = ${minVal} | Min = ${maxVal}`
      ],
      optionsAr: [
        `الوسيط Median = ${median} (القيمة الخامسة بعد الترتيب [${sorted.join(", ")}]) | العظمى Max = ${maxVal} | الصغرى Min = ${minVal}`,
        `الوسيط Median = ${p[4]} (المركز الأصلي) | العظمى Max = ${sorted[7]} | الصغرى Min = ${sorted[1]}`,
        `الوسيط Median = ${Math.round(p.reduce((a, b) => a + b, 0) / 9)} (المتوسط الحسابي) | العظمى Max = ${maxVal} | الصغرى Min = ${minVal}`,
        `الوسيط Median = ${sorted[3]} | العظمى Max = ${minVal} | الصغرى Min = ${maxVal}`
      ],
      answer: 0,
      expAr: `الحل خطوة بخطوة (صفحة 91):\n1. نرتب القيم التسع تصاعدياً: [${sorted.join(", ")}].\n2. الوسيط (Median - 50th percentile) هو القيمة رقم 5 في الترتيب = ${median}.\n3. فلتر Max (100th percentile) يأخذ أكبر قيمة = ${maxVal}.\n4. فلتر Min (0th percentile) يأخذ أصغر قيمة = ${minVal}.`,
      expEn: `Page 91: (1) Sort the 9 values in ascending order: [${sorted.join(", ")}]. (2) The median (50th percentile) is the 5th value = ${median}. (3) Max (100th percentile) = ${maxVal}. (4) Min (0th percentile) = ${minVal}.`
    });
  });

  return generated;
};

// Append generated problems into the main DIP_QUESTIONS pool so the bank has 88 ready questions!
window.DIP_QUESTIONS.push(...window.generateDynamicDIPQuestions());


// ============================================================================
// PAST EXAMS & QUESTION BANK (Mansoura Univ IT142/IT321P + Final Jan 2025)
// Extracted & Deduplicated from بنك اسئله.pdf & 7 Past Exam Papers
// Chapters 1, 2, & 3 carry source: "past_exam"
// Post-Midterm topics carry chapter: "post_midterm", source: "past_exam"
// ============================================================================
(function appendPastExamQuestions() {
  const pastMidtermQuestions = [
    // --- CHAPTER 1 (PAST EXAMS) ---
    {
      id: "pe_ch1_01",
      chapter: 1,
      section: "1.5",
      page: 16,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #1",
      topic: "Fundamental Steps in DIP",
      qEn: ".............. is the process of manipulating an image so that the result is more suitable than the original for a specific application.",
      qAr: ".............. هي عملية معالجة الصورة بحيث تصبح النتيجة أكثر ملاءمة من الأصل لتطبيق محدد.",
      optionsEn: ["Image enhancement", "Image Sharpening", "Image Restoration", "Image Blurring"],
      optionsAr: ["تحسين الصورة (Image enhancement)", "زيادة حدة الصورة (Image Sharpening)", "استعادة الصورة (Image Restoration)", "تضبيب الصورة (Image Blurring)"],
      answer: 0,
      expAr: "نصاً من الكتاب (صفحة 16): Image enhancement هي عملية تعديل الصورة لجعل النتيجة أكثر ملاءمة من الصورة الأصلية لتطبيق محدد (Specific application)، وهي عملية ذاتية (Subjective).",
      expEn: "Page 16: 'Image enhancement is the process of manipulating an image so the result is more suitable than the original for a specific application.'"
    },
    {
      id: "pe_ch1_02",
      chapter: 1,
      section: "1.5",
      page: 16,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #2 & Midterm Quiz #6",
      topic: "Fundamental Steps in DIP",
      qEn: "Image .............. is a subjective process, while image .............. is an objective process.",
      qAr: "عملية .............. هي عملية ذاتية (Subjective)، بينما عملية .............. هي عملية موضوعية (Objective).",
      optionsEn: ["Restoration / Enhancement", "Sharpening / Smoothing", "Enhancement / Restoration", "Smoothing / Sharpening"],
      optionsAr: ["الاستعادة / التحسين", "زيادة الحدة / التنعيم", "التحسين (Enhancement) / الاستعادة (Restoration)", "التنعيم / زيادة الحدة"],
      answer: 2,
      expAr: "سؤال متكرر في كل امتحانات السنين الماضية (صفحة 16): Image Enhancement عملية ذاتية (Subjective) تحكمها تفضيلات المشاهد، بينما Image Restoration عملية موضوعية (Objective) تعتمد على نماذج رياضية واحتمالية لتدهور الصورة.",
      expEn: "Page 16: 'unlike enhancement, which is subjective, image restoration is objective, in the sense that restoration techniques tend to be based on mathematical or probabilistic models of image degradation.'"
    },
    {
      id: "pe_ch1_03",
      chapter: 1,
      section: "1.5",
      page: 18,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #3",
      topic: "Fundamental Steps in DIP",
      qEn: "Recognition is the process that assigns a .............. to an object based on its descriptors.",
      qAr: "التعرف (Recognition) هو العملية التي تُعيّن .............. لجسم ما بناءً على واصفاته (Descriptors).",
      optionsEn: ["Label", "Tag", "Weight", "Value"],
      optionsAr: ["تسمية (Label)", "وسم (Tag)", "وزن (Weight)", "قيمة (Value)"],
      answer: 0,
      expAr: "صفحة 18: Image pattern classification (Recognition) هي العملية التي تعطي تسمية (Label مثل \"vehicle\") للجسم بناءً على واصفات خصائصه (Feature descriptors).",
      expEn: "Page 18: 'Image pattern classification is the process that assigns a label (e.g., \"vehicle\") to an object based on its feature descriptors.'"
    },
    {
      id: "pe_ch1_04",
      chapter: 1,
      section: "1.5",
      page: 17,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #16 & Midterm Model 2 #4",
      topic: "Fundamental Steps in DIP",
      qEn: ".............. deals with techniques for reducing the storage required to save an image, or the bandwidth required to transmit it.",
      qAr: "يتعامل .............. مع تقنيات تقليل مساحة التخزين المطلوبة لحفظ الصورة، أو عرض النطاق الترددي المطلوب لنقلها.",
      optionsEn: ["Image Restoration", "Image Compression", "Image Segmentation", "Image Acquisition"],
      optionsAr: ["استعادة الصور", "ضغط الصور (Image Compression)", "تقسيم الصور", "اكتساب الصور"],
      answer: 1,
      expAr: "صفحة 17: ضغط الصور (Image Compression) يتعامل مع تقليل مساحة التخزين (Storage) أو عرض النطاق الترددي (Bandwidth) اللازم لنقل الصورة، مثل معيار JPEG.",
      expEn: "Page 17: 'Compression, as the name implies, deals with techniques for reducing the storage required to save an image, or the bandwidth required to transmit it.'"
    },
    {
      id: "pe_ch1_05",
      chapter: 1,
      section: "1.5",
      page: 16,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #17 & Final Jan 2025 #44",
      topic: "Fundamental Steps in DIP",
      qEn: ".............. techniques tend to be based on mathematical or probabilistic models of image degradation (using a priori knowledge of the degradation phenomenon).",
      qAr: "تعتمد تقنيات .............. على نماذج رياضية أو احتمالية لتدهور الصورة (باستخدام معرفة مسبقة بظاهرة التدهور).",
      optionsEn: ["Image enhancement", "Image Sharpening", "Image Restoration", "Image Blurring"],
      optionsAr: ["تحسين الصورة", "زيادة حدة الصورة", "استعادة/ترميم الصورة (Image Restoration)", "تضبيب الصورة"],
      answer: 2,
      expAr: "صفحة 16: Image Restoration عملية موضوعية تعتمد على نماذج رياضية أو احتمالية لتدهور الصورة لاستعادة الصورة الأصلية.",
      expEn: "Page 16: 'restoration techniques tend to be based on mathematical or probabilistic models of image degradation.'"
    },
    {
      id: "pe_ch1_06",
      chapter: 1,
      section: "1.5",
      page: 17,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #18",
      topic: "Fundamental Steps in DIP",
      qEn: ".............. deals with tools for extracting image components that are useful in the representation and description of shape.",
      qAr: "تتعامل .............. مع أدوات استخراج مكونات الصورة المفيدة في تمثيل ووصف الشكل (Shape).",
      optionsEn: ["Compression", "Morphological processing", "Overlapping", "Segmentation"],
      optionsAr: ["الضغط", "المعالجة المورفولوجية (Morphological processing)", "التداخل", "التقسيم"],
      answer: 1,
      expAr: "صفحة 17: Morphological processing تتعامل مع أدوات استخراج مكونات الصورة المفيدة في تمثيل ووصف الشكل (Representation and description of shape)، وتمثل بداية الانتقال لمخرجات الخصائص.",
      expEn: "Page 17: 'Morphological processing deals with tools for extracting image components that are useful in the representation and description of shape.'"
    },
    {
      id: "pe_ch1_07",
      chapter: 1,
      section: "1.5",
      page: 17,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #19",
      topic: "Fundamental Steps in DIP",
      qEn: "Image representation and description (feature extraction) almost always follow the output of .............. stage.",
      qAr: "تلي مرحلة تمثيل ووصف الصورة (استخراج الخصائص) دائماً مخرجات مرحلة ..............",
      optionsEn: ["Segmentation", "Compression", "Recognition", "Restoration"],
      optionsAr: ["التقسيم (Segmentation)", "الضغط", "التعرف", "الاستعادة"],
      answer: 0,
      expAr: "صفحة 17: يتبع استخراج الخصائص (Representation/Description/Feature Extraction) دائماً مخرجات مرحلة التقسيم (Segmentation) والتي تكون عادة بيانات بكسل خام للحدود أو المناطق.",
      expEn: "Page 17: 'Feature extraction (representation and description) almost always follows the output of a segmentation stage, which usually is raw pixel data.'"
    },
    {
      id: "pe_ch1_08",
      chapter: 1,
      section: "1.5",
      page: 15,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #20",
      topic: "Fundamental Steps in DIP",
      qEn: "Image .............. is the first process in digital image processing.",
      qAr: "عملية .............. الصورة هي أول خطوة في معالجة الصور الرقمية.",
      optionsEn: ["Acquisition", "Filtering", "Selection", "Quantization"],
      optionsAr: ["اكتساب (Acquisition)", "فلترة", "تحديد", "تكميم"],
      answer: 0,
      expAr: "صفحة 15: Image acquisition (اكتساب الصورة) هي العملية الأولى دائماً في معالجة الصور الرقمية.",
      expEn: "Page 15: 'Image acquisition is the first process.'"
    },
    {
      id: "pe_ch1_09",
      chapter: 1,
      section: "1.6",
      page: 19,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #1",
      topic: "System Components",
      qEn: "A digital image processing system requires ..............",
      qAr: "يتطلب نظام معالجة الصور الرقمية ..............",
      optionsEn: ["Imaging sensors", "Computer", "Image Processing software", "All of These"],
      optionsAr: ["حساسات تصوير (Imaging sensors)", "حاسوب (Computer)", "برمجيات معالجة الصور (Software)", "جميع ما سبق (All of These)"],
      answer: 3,
      expAr: "صفحة 19 (Figure 1.8): يتكون نظام معالجة الصور القياسي من حساسات الصور، الحاسوب، برمجيات معالجة الصور، بالإضافة للعتاد المتخصص والتخزين الضخم والشاشات والطابعات والشبكات — إذن الإجابة All of These.",
      expEn: "Page 19 (Figure 1.8): A general-purpose image processing system includes imaging sensors, a computer, image processing software, specialized hardware, mass storage, displays, hardcopy, and networking."
    },
    {
      id: "pe_ch1_10",
      chapter: 1,
      section: "1.5",
      page: 17,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #2",
      topic: "Fundamental Steps in DIP",
      qEn: ".............. transform is used for image data compression and for pyramidal representation, in which images are subdivided successively into smaller regions.",
      qAr: "يُستخدم تحويل .............. لضغط بيانات الصور وللتمثيل الهرمي (Pyramidal representation)، حيث تُقسّم الصور تتابعياً إلى مناطق أصغر.",
      optionsEn: ["Fourier", "Wavelet", "Inverse Fourier", "Discrete Fourier"],
      optionsAr: ["فورييه (Fourier)", "المويجات (Wavelet)", "فورييه العكسي", "فورييه المتقطع"],
      answer: 1,
      expAr: "صفحة 17: المويجات (Wavelets) هي الأساس لتمثيل الصور بدرجات دقة متعددة، وتُستخدم في ضغط البيانات وفي التمثيل الهرمي (Pyramidal representation) حيث تُقسّم الصور تتابعياً لمناطق أصغر.",
      expEn: "Page 17: 'Wavelets are the foundation for representing images in various degrees of resolution. In particular, this material is used in the book for image data compression and for pyramidal representation, in which images are subdivided successively into smaller regions.'"
    },
    {
      id: "pe_ch1_11",
      chapter: 1,
      section: "1.5",
      page: 17,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #3",
      topic: "Fundamental Steps in DIP",
      qEn: "In Feature extraction phase, feature .............. is concerned with assigning quantitative values to the detected features.",
      qAr: "في مرحلة استخراج الخصائص، يهتم .............. الخصائص بتعيين قيم كمية (Quantitative values) للخصائص المكتشفة.",
      optionsEn: ["Detection", "Selection", "Description", "Reduction"],
      optionsAr: ["اكتشاف (Detection)", "اختيار (Selection)", "وصف (Description)", "اختزال (Reduction)"],
      answer: 2,
      expAr: "صفحة 17: Feature description يعين صفات/قيماً كمية (Quantitative attributes) للخصائص التي تم اكتشافها في خطوة Feature detection.",
      expEn: "Page 17: 'Feature description assigns quantitative attributes to the detected features.'"
    },
    {
      id: "pe_ch1_12",
      chapter: 1,
      section: "1.3",
      page: 8,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #4",
      topic: "EM Spectrum & Modalities",
      qEn: "The principal energy source for GAMMA-RAY and X-RAY images is .............. source.",
      qAr: "مصدر الطاقة الرئيسي لصور أشعة جاما والأشعة السينية (X-RAY) هو مصدر ..............",
      optionsEn: ["Electromagnetic energy spectrum", "Acoustic", "Ultrasonic", "Electronic"],
      optionsAr: ["الطيف الكهرومغناطيسي (Electromagnetic energy spectrum)", "صوتي (Acoustic)", "فوق صوتي (Ultrasonic)", "إلكتروني (Electronic)"],
      answer: 0,
      expAr: "صفحة 8: المصدر الرئيسي للطاقة في الصور المستخدمة اليوم (ومنها أشعة جاما و X-rays والضوء المرئي والأشعة تحت الحمراء) هو الطيف الكهرومغناطيسي (Electromagnetic energy spectrum).",
      expEn: "Page 8: 'The principal energy source for images in use today is the electromagnetic energy spectrum... ranging from gamma rays (highest energy) to radio waves (lowest energy).'"
    },

    // --- CHAPTER 2 (PAST EXAMS) ---
    {
      id: "pe_ch2_01",
      chapter: 2,
      section: "2.3",
      page: 32,
      category: "theory",
      source: "past_exam",
      examRef: "Midterm Model 2 #1 & Key #5",
      topic: "Resolution",
      qEn: ".............. refers to the smallest discernible change in intensity level.",
      qAr: "يشير مصطلح .............. إلى أصغر تغير يمكن تمييزه في مستوى الشدة (Intensity level).",
      optionsEn: ["Spatial Resolution", "Intensity Resolution", "Histogram Equalization", "Filtering"],
      optionsAr: ["الدقة المكانية (Spatial Resolution)", "دقة الشدة (Intensity Resolution)", "تسوية الهيستوجرام", "الفلترة"],
      answer: 1,
      expAr: "صفحة 32: تشير دقة الشدة (Intensity resolution) إلى أصغر تغير يمكن تمييزه في مستوى شدة الإضاءة (وعادة يُعبّر عنها بعدد البتات مثل 8 bits).",
      expEn: "Page 32: 'Intensity resolution similarly refers to the smallest discernible change in intensity level.'"
    },
    {
      id: "pe_ch2_02",
      chapter: 2,
      section: "2.3",
      page: 31,
      category: "theory",
      source: "past_exam",
      examRef: "Midterm Model 2 #3 & Midterm Quiz #9",
      topic: "Sampling & Storage",
      qEn: "The number of bits required to store a digital image depends on ..............",
      qAr: "يعتمد عدد البتات المطلوبة لتخزين صورة رقمية على ..............",
      optionsEn: ["Type of digital image", "Number of pixels", "All of These", "None of These"],
      optionsAr: ["نوع الصورة الرقمية (عدد البتات/بكسل k)", "عدد البكسلات (M × N)", "جميع ما سبق (All of These)", "لا شيء مما سبق"],
      answer: 2,
      expAr: "صفحتا 31 و 38: من القانون $b = M \\times N \\times k$، يعتمد حجم التخزين بالبتات على عدد البكسلات ($M \\times N$) وكذلك نوع الصورة الرقمية الذي يحدد $k$ (1-bit Binary, 8-bit Greyscale, 24-bit RGB)؛ إذن الإجابة All of These.",
      expEn: "Pages 31 & 38: Since b = M x N x k, storage depends on both the number of pixels (M x N) and the type of digital image (k bits per pixel)."
    },
    {
      id: "pe_ch2_03",
      chapter: 2,
      section: "2.3",
      page: 26,
      category: "theory",
      source: "past_exam",
      examRef: "Midterm Model 2 #7 & Final Jan 2025 #10",
      topic: "Sampling & Quantization",
      qEn: "Digitizing the .............. values is called Sampling. (Also phrased in Final Exam as: To digitize an analog signal, we have to sample it in .............. Coordinate(s).)",
      qAr: "تحويل قيم .............. إلى قيم رقمية يسمى أخذ العينات (Sampling). (تنبيه مهم: فرق نموذج إجابة الامتحان عن نص الكتاب!)",
      optionsEn: ["Time", "Amplitude", "Frequency", "All of these"],
      optionsAr: ["الزمن (Time — إجابة نموذج الامتحان)", "السعة (Amplitude — هذا هو التكميم Quantization)", "التردد (Frequency)", "كل ما سبق"],
      answer: 0,
      expAr: "⚠️ **ملاحظة ذهبية للامتحان:**\n- في نموذج إجابة امتحانات الكلية (عندما تأتي الاختيارات `Time / Amplitude / Frequency`)، الإجابة المعتمدة في الامتحان هي **Time** (باعتبار رقمنة الإشارات التناظرية عبر الزمن).\n- بينما في **نص كتاب الصور صفحة 26 (Section 2.3)**، التعريف الحرفي للصور ثنائية الأبعاد هو: **Digitizing the coordinate values $(x,y)$ is called sampling** (تقطيع الإحداثيات المكانية)، بينما **Digitizing the amplitude values is called quantization** (تقطيع السعة/الشدة).",
      expEn: "Exam Key Note: In the university's past exam key (with options Time/Amplitude/Frequency), the accepted answer is 'Time' (sampling an analog signal along the time coordinate). In the 2-D DIP textbook (Page 26), Sampling is defined as digitizing the spatial coordinate values (x, y), while Quantization is digitizing the amplitude values."
    },
    {
      id: "pe_ch2_04",
      chapter: 2,
      section: "2.3",
      page: 26,
      category: "theory",
      source: "past_exam",
      examRef: "Midterm Quiz #2",
      topic: "Sampling & Quantization",
      qEn: "Digitizing the amplitude values is called ..............",
      qAr: "تحويل قيم السعة (Amplitude / الشدة) إلى قيم رقمية يسمى ..............",
      optionsEn: ["Sampling", "Quantization", "Equalization", "Resolution"],
      optionsAr: ["أخذ العينات (Sampling)", "التكميم (Quantization)", "التسوية (Equalization)", "الدقة (Resolution)"],
      answer: 1,
      expAr: "صفحة 26: تحويل قيم السعة/الشدة (Amplitude values) إلى كميات رقمية منفصلة يسمى التكميم (Quantization).",
      expEn: "Page 26: 'Digitizing the amplitude values is called quantization.'"
    },
    {
      id: "pe_ch2_05",
      chapter: 2,
      section: "2.3",
      page: 36,
      category: "theory",
      source: "past_exam",
      examRef: "Midterm Model 2 #8 & Key #4",
      topic: "Image Types & File Sizes",
      qEn: ".............. image is efficient in terms of storage.",
      qAr: "تُعد الصورة .............. الأعلى كفاءة من حيث مساحة التخزين.",
      optionsEn: ["RGB", "Binary", "Indexed", "Gray"],
      optionsAr: ["الملونة RGB (24-bit)", "الثنائية Binary (1-bit)", "المفهرسة Indexed (8-bit)", "الرمادية Gray (8-bit)"],
      answer: 1,
      expAr: "صفحة 36: في الصورة الثنائية (Binary image) كل بكسل يكون أبيض أو أسود فقط ويحتاج 1 bit فقط لكل بكسل، ولذلك فهي الأعلى كفاءة في التخزين (`very efficient in terms of storage`).",
      expEn: "Page 36: 'we only need one bit per pixel. Such images (Binary) can therefore be very efficient in terms of storage.'"
    },
    {
      id: "pe_ch2_06",
      chapter: 2,
      section: "2.3",
      page: 28,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #4",
      topic: "Sampling & Quantization",
      qEn: "The quality of the digital image is determined by ..............",
      qAr: "تتحدد جودة الصورة الرقمية بواسطة ..............",
      optionsEn: ["The number of samples", "All of these", "The number of intensity levels", "None of these"],
      optionsAr: ["عدد العينات (Samples)", "جميع ما سبق (All of these)", "عدد مستويات الشدة (Intensity levels)", "لا شيء مما سبق"],
      answer: 1,
      expAr: "صفحة 28: تتحدد جودة الصورة الرقمية بدرجة كبيرة بكلٍّ من عدد العينات المكانية (Number of samples) وعدد مستويات الشدة المتقطعة (Discrete intensity levels).",
      expEn: "Page 28: 'The quality of a digital image is determined to a large degree by the number of samples and discrete intensity levels used in sampling and quantization.'"
    },
    {
      id: "pe_ch2_07",
      chapter: 2,
      section: "2.3",
      page: 39,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #5 & Final Jan 2025 #8",
      topic: "Image Interpolation",
      qEn: "A basic tool (process of using known data to estimate values at unknown locations) used in tasks such as zooming, shrinking, and rotating is called ..............",
      qAr: "تسمى الأداة الأساسية (استخدام بيانات معروفة لتقدير القيم في مواقع غير معروفة) المستخدمة في التكبير والتصغير والتدوير بـ ..............",
      optionsEn: ["Interpolation", "Morphological processing", "Filtering", "Solarization"],
      optionsAr: ["الاستيفاء (Interpolation)", "المعالجة المورفولوجية", "الفلترة", "التشميس (Solarization)"],
      answer: 0,
      expAr: "صفحة 39 و 40: الاستيفاء (Interpolation) هو استخدام بيانات معروفة لتقدير القيم في مواقع غير معروفة، ويستخدم في التكبير (Zooming) والتصغير (Shrinking) والتدوير (Rotating).",
      expEn: "Pages 39–40: 'Interpolation is used in tasks such as zooming, shrinking, rotating, and geometrically correcting digital images. Interpolation is the process of using known data to estimate values at unknown locations.'"
    },
    {
      id: "pe_ch2_08",
      chapter: 2,
      section: "2.3",
      page: 31,
      category: "math",
      source: "past_exam",
      examRef: "Question Bank Part 1 #6",
      topic: "Sampling & Storage",
      qEn: "Consider a 64 x 64 (8-bit) intensity image; the number of bits used in this image equals .............. bits.",
      qAr: "باعتبار صورة شدة رمادية (8-بت) بحجم 64 × 64، فإن عدد البتات المستخدمة في هذه الصورة يساوي .............. بت.",
      optionsEn: ["32,768", "262,144", "98,304", "4096"],
      optionsAr: ["32,768 بت", "262,144 بت", "98,304 بت", "4096 بت"],
      answer: 0,
      expAr: "حسبة مباشرة (صفحة 31): صورة الشدة (Intensity / Greyscale image) الافتراضية تكون 8-bit، إذن $b = M \\times N \\times k = 64 \\times 64 \\times 8 = 4096 \\times 8 = 32,768\\text{ bits}$. *(انتبه للفرق مع الصورة الـ Binary التي تضرب في 1 فتساوي 4,096 بت!)*",
      expEn: "For a 64 x 64 8-bit intensity image: b = 64 x 64 x 8 = 32,768 bits."
    },
    {
      id: "pe_ch2_09",
      chapter: 2,
      section: "2.3",
      page: 36,
      category: "math",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #11",
      topic: "Sampling & Storage",
      qEn: "Consider a 64 x 64 BINARY image; the number of bits used in this image equals .............. bits.",
      qAr: "باعتبار صورة ثنائية (BINARY) بحجم 64 × 64، فإن عدد البتات المستخدمة في هذه الصورة يساوي .............. بت.",
      optionsEn: ["98,304", "262,144", "4096", "32,768"],
      optionsAr: ["98,304 بت", "262,144 بت", "4096 بت (64 × 64 × 1)", "32,768 بت (هذا للرمادي 8-بت وليس Binary!)"],
      answer: 2,
      expAr: "⚠️ **خدعة خطيرة في ورقة امتحان يناير 2025:** الصورة الثنائية (**Binary image**) تستخدم **1 bit لكل بكسل فقط** (صفحة 36)! لذا يكون عدد البتات = $64 \\times 64 \\times 1 = \\mathbf{4,096\\text{ bits}}$. *(أما الرقم 32,768 فيخص صورة 8-bit grayscale وليس Binary!)*",
      expEn: "Page 36: A binary image uses only 1 bit per pixel. Thus 64 x 64 x 1 = 4,096 bits. (Note: 32,768 bits would be for an 8-bit intensity image, not a binary image!)"
    },
    {
      id: "pe_ch2_10",
      chapter: 2,
      section: "2.4",
      page: 42,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #7",
      topic: "Pixel Relationships & Adjacency",
      qEn: "Two pixels p and q with values from V are .............. if q is in the set of ND(p) and the set of N4(p) ∩ N4(q) has no pixels from V.",
      qAr: "البكسلان p و q بقيم من V يكونان .............. إذا كان q في المجموعة ND(p) ومجموعة التقاطع N4(p) ∩ N4(q) لا تحتوي على بكسلات من V.",
      optionsEn: ["4-adjacent", "m-adjacent", "8-adjacent", "D-adjacent"],
      optionsAr: ["متجاورين 4-adjacent", "متجاورين مختلطاً m-adjacent", "متجاورين 8-adjacent", "متجاورين D-adjacent"],
      answer: 1,
      expAr: "صفحة 42: هذا هو التعريف الحرفي للشرط الثاني من الـ m-adjacency (Mixed adjacency) المصمم لإزالة غموض تعدد المسارات في 8-adjacency.",
      expEn: "Page 42: Condition (b) of m-adjacency: q is in ND(p) and the set N4(p) ∩ N4(q) has no pixels whose values are from V."
    },
    {
      id: "pe_ch2_11",
      chapter: 2,
      section: "2.4",
      page: 43,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #25",
      topic: "Pixel Relationships & Adjacency",
      qEn: "The .............. of the region R is the set of pixels in the region that have one or more neighbors that are not in R.",
      qAr: "يُعرّف .............. للمنطقة R بأنه مجموعة البكسلات داخل المنطقة التي لها جار واحد أو أكثر ليس في R.",
      optionsEn: ["Path", "Neighbors", "Boundary", "None of these"],
      optionsAr: ["المسار (Path)", "الجيران (Neighbors)", "الحد (Boundary)", "لا شيء مما سبق"],
      answer: 2,
      expAr: "صفحة 43: حد المنطقة (Boundary / Border) هو مجموعة البكسلات في R التي تجاور بكسلات في مكملة R (أي في الخلفية).",
      expEn: "Page 43: 'The boundary (also called the border or contour) of a region R is the set of pixels in R that are adjacent to pixels in the complement of R.'"
    },
    {
      id: "pe_ch2_12",
      chapter: 2,
      section: "2.4",
      page: 42,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #5",
      topic: "Pixel Relationships & Adjacency",
      qEn: "Two regions, R1 and R2 are said to be adjacent if their union forms a ..............",
      qAr: "يُقال عن منطقتين R1 و R2 أنهما متجاورتان (Adjacent) إذا كان اتحادهما يشكل ..............",
      optionsEn: ["Connected component", "Connected set", "Border", "Boundary"],
      optionsAr: ["مركبة متصلة (Connected component)", "مجموعة متصلة (Connected set)", "إطار (Border)", "حد (Boundary)"],
      answer: 1,
      expAr: "صفحة 42: منطقتان R_i و R_j تكونان متجاورتين (Adjacent) إذا كان اتحادهما يشكل مجموعة متصلة (Connected set)، وإلا فهما منفصلتان (Disjoint).",
      expEn: "Page 42: 'Two regions, R_i and R_j are said to be adjacent if their union forms a connected set. Regions that are not adjacent are said to be disjoint.'"
    },
    {
      id: "pe_ch2_13",
      chapter: 2,
      section: "2.4",
      page: 41,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #6",
      topic: "Pixel Relationships & Adjacency",
      qEn: "Two pixels p and q with values from V are .............. if q is in the set of N8(p).",
      qAr: "البكسلان p و q بقيم من V يكونان .............. إذا كان q ضمن المجموعة N8(p).",
      optionsEn: ["4-adjacent", "m-adjacent", "8-adjacent", "D-adjacent"],
      optionsAr: ["4-adjacent", "m-adjacent", "8-adjacent", "D-adjacent"],
      answer: 2,
      expAr: "صفحة 41: تعريف الـ 8-adjacency هو أن يكون ق∈N8(p) وكلا البكسلين قيمتهما تنتمي إلى V.",
      expEn: "Page 41: '8-adjacency. Two pixels p and q with values from V are 8-adjacent if q is in the set N8(p).'"
    },
    {
      id: "pe_ch2_14",
      chapter: 2,
      section: "2.3",
      page: 31,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #7",
      topic: "Sampling & Storage",
      qEn: "Digital storage and quantizing hardware considerations usually lead to the number of intensity levels (L) being an integer power of ..............",
      qAr: "تؤدي اعتبارات التخزين الرقمي وعتاد التكميم عادةً إلى أن يكون عدد مستويات الشدة (L) قوة صحيحة للعدد ..............",
      optionsEn: ["2", "3", "4", "5"],
      optionsAr: ["2 ($L = 2^k$)", "3", "4", "5"],
      answer: 0,
      expAr: "صفحة 31: تقود اعتبارات العتاد والتخزين إلى أن يكون $L = 2^k$ أي قوة صحيحة للعدد 2.",
      expEn: "Page 31: 'digital storage and quantizing hardware considerations usually lead to the number of intensity levels, L, being an integer power of two; that is L = 2^k.'"
    },
    {
      id: "pe_ch2_15",
      chapter: 2,
      section: "2.3",
      page: 38,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #9",
      topic: "Image Types & File Sizes",
      qEn: "For convenience of storage and file handling, .............. image has an associated colormap, which is simply a list of all the colors used in that image.",
      qAr: "لسهولة التخزين ومعالجة الملفات، تمتلك الصورة .............. جدول ألوان مرتبطاً (Colormap) وهو ببساطة قائمة بكل الألوان المستخدمة فيها.",
      optionsEn: ["Grey-scale", "True colored", "Indexed", "Binary"],
      optionsAr: ["التدرج الرمادي", "الملونة الحقيقية", "المفهرسة (Indexed)", "الثنائية"],
      answer: 2,
      expAr: "صفحة 38: الصورة المفهرسة (Indexed color image) مثل GIF تحتوي على جدول ألوان (Color map / Palette) وقيمة كل بكسل فيها هي فهرس (Index) للون داخل الجدول.",
      expEn: "Page 38: 'For convenience of storage and file handling, the (Indexed) image has an associated color map, or color palette, which is simply a list of all the colors used in that image.'"
    },
    {
      id: "pe_ch2_16",
      chapter: 2,
      section: "2.3",
      page: 37,
      category: "math",
      source: "past_exam",
      examRef: "Midterm Quiz #5",
      topic: "Image Types & File Sizes",
      qEn: "Within an RGB image, each pixel contains a vector of red, green, and blue, represented by .............. bits.",
      qAr: "داخل صورة RGB، يحتوي كل بكسل على متجه من الأحمر والأخضر والأزرق ممثلاً بواسطة .............. بت.",
      optionsEn: ["16", "24", "8", "4"],
      optionsAr: ["16 بت", "24 بت (3 قنوات × 8 بت)", "8 بت", "4 بت"],
      answer: 1,
      expAr: "صفحة 37: كل قناة (R, G, B) تأخذ 8 bits، وبالتالي إجمالي البتات لكل بكسل في صورة True Color RGB هو $3 \\times 8 = 24\\text{ bits}$ (وتسمى 24-bit color images).",
      expEn: "Page 37: 'Since the total number of bits required for each pixel is 24, such images are also called 24-bit color images.'"
    },

    // --- CHAPTER 3 (PAST EXAMS) ---
    {
      id: "pe_ch3_01",
      chapter: 3,
      section: "3.1",
      page: 45,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #8 & Midterm Model 2 #6",
      topic: "Spatial Domain Basics",
      qEn: "With .............. domain enhancement, techniques are based on direct manipulation of pixels in an image.",
      qAr: "في التحسين في نطاق ..............، تعتمد التقنيات على التعديل المباشر لبكسلات الصورة نفسها.",
      optionsEn: ["Spatial", "Frequency", "All of these", "None of these"],
      optionsAr: ["المجال المكاني (Spatial)", "مجال التردد (Frequency)", "كل ما سبق", "لا شيء مما سبق"],
      answer: 0,
      expAr: "صفحة 45: يشير مصطلح Spatial domain إلى مستوى الصورة نفسه، وتعتمد تقنياته على المعالجة المباشرة للبكسلات (Direct manipulation of pixels).",
      expEn: "Page 45: 'The term spatial domain refers to the image plane itself, and image processing methods in this category are based on direct manipulation of pixels in an image.'"
    },
    {
      id: "pe_ch3_02",
      chapter: 3,
      section: "3.3",
      page: 48,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #10 & Midterm Quiz #10",
      topic: "Intensity Transformations",
      qEn: ".............. transform expands the values of high pixels while compressing the darker-level values.",
      qAr: "يقوم تحويل .............. بتمديد قيم البكسلات العالية (الفاتحة) بينما يضغط قيم المستويات المظلمة.",
      optionsEn: ["Linear", "Inverse log", "Log", "Slicing"],
      optionsAr: ["الخطي (Linear)", "اللوغاريتمي العكسي (Inverse log)", "اللوغاريتمي (Log)", "التشريح (Slicing)"],
      answer: 1,
      expAr: "صفحة 48: التحويل اللوغاريتمي (Log) يوسع القيم المظلمة ويضغط الفاتحة، أما العكس تماماً (توسيع القيم العالية/الفاتحة وضغط القيم المظلمة) فيقوم به التحويل اللوغاريتمي العكسي (**Inverse log**).",
      expEn: "Page 48: 'We use a (log) transformation to expand the values of dark pixels while compressing the higher-level values. The opposite is true of the inverse log (exponential) transformation.'"
    },
    {
      id: "pe_ch3_03",
      chapter: 3,
      section: "3.3",
      page: 48,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #22 & Final Jan 2025 #16",
      topic: "Intensity Transformations",
      qEn: ".............. transform expands the values of dark pixels while compressing higher values of lighter pixels.",
      qAr: "يقوم تحويل .............. بتمديد قيم البكسلات المظلمة بينما يضغط القيم العالية للبكسلات الفاتحة.",
      optionsEn: ["Inverse Log", "Linear", "Slicing", "Log"],
      optionsAr: ["اللوغاريتمي العكسي (Inverse Log)", "الخطي (Linear)", "التشريح (Slicing)", "اللوغاريتمي (Log)"],
      answer: 3,
      expAr: "صفحة 48: التحويل اللوغاريتمي $s = c \\log(1+r)$ يمدد القيم المنخفضة (المظلمة) ويضغط القيم المرتفعة (الفاتحة).",
      expEn: "Page 48: 'We use a (Log) transformation of this type to expand the values of dark pixels in an image, while compressing the higher-level values.'"
    },
    {
      id: "pe_ch3_04",
      chapter: 3,
      section: "3.3",
      page: 50,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #11",
      topic: "Intensity Transformations",
      qEn: "Many image capturing and printing devices use .............. process to enhance the given image by power-law response phenomena.",
      qAr: "تستخدم العديد من أجهزة التقاط الصور والطباعة عملية .............. لتحسين الصورة وفق ظاهرة الاستجابة الأسّية (Power-law).",
      optionsEn: ["Gamma correction", "Gamma Thresholding", "Log slicing", "None of these"],
      optionsAr: ["تصحيح جاما (Gamma correction)", "عتبة جاما", "تشريح لوغاريتمي", "لا شيء مما سبق"],
      answer: 0,
      expAr: "صفحة 50: العملية المستخدمة لتصحيح ظاهرة الاستجابة الأسّية (Power-law response) لأجهزة الالتقاط والعرض والطباعة تسمى Gamma correction (أو Gamma encoding).",
      expEn: "Page 50: 'The response of many devices used for image capture, printing, and display obey a power law... The process used to correct these power-law response phenomena is called gamma correction.'"
    },
    {
      id: "pe_ch3_05",
      chapter: 3,
      section: "3.3",
      page: 49,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #12",
      topic: "Intensity Transformations",
      qEn: "For gamma .............. one, power-law transformation maps a narrow range of dark input values into a wider range of output values.",
      qAr: "عندما تكون قيمة جاما .............. الواحد، يحول تحويل القوى (Power-law) مدىً ضيقاً من قيم الدخل المظلمة إلى مدى أوسع من قيم الخرج.",
      optionsEn: ["less than", "greater than", "equal", "None of These"],
      optionsAr: ["أقل من (less than: $\\gamma < 1$)", "أكبر من (greater than: $\\gamma > 1$)", "تساوي (equal)", "لا شيء مما سبق"],
      answer: 0,
      expAr: "صفحة 49: المنحنيات ذات القيم الكسرية لجاما ($\\gamma < 1$) تمدد المدى الضيق من القيم المظلمة لتفتح الصورة المظلمة (مثل MRI العمود الفقري).",
      expEn: "Page 49: 'power-law curves with fractional values of γ (γ < 1) map a narrow range of dark input values into a wider range of output values.'"
    },
    {
      id: "pe_ch3_06",
      chapter: 3,
      section: "3.3",
      page: 53,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #12",
      topic: "Piecewise Linear Transformations",
      qEn: "The technique used to increase the dynamic range of the intensity levels in the image is called ..............",
      qAr: "التقنية المستخدمة لزيادة المدى الديناميكي (Dynamic range) لمستويات الشدة في الصورة تسمى ..............",
      optionsEn: ["Thresholding", "Slicing", "Gamma correction", "Contrast stretch"],
      optionsAr: ["العتبة (Thresholding)", "التشريح (Slicing)", "تصحيح جاما", "مط التباين (Contrast stretch)"],
      answer: 3,
      expAr: "صفحة 53: Contrast stretching تمدد مدى مستويات الشدة في الصورة ليغطي كامل المدى المثالي لجهاز العرض أو التسجيل.",
      expEn: "Page 53: 'Contrast stretching expands the range of intensity levels in an image so that it spans the ideal full intensity range.'"
    },
    {
      id: "pe_ch3_07",
      chapter: 3,
      section: "3.3",
      page: 56,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #13",
      topic: "Piecewise Linear Transformations",
      qEn: "We could highlight the contribution made by each bit to the total image representation using ..............",
      qAr: "يمكننا إبراز مساهمة كل بت (Bit) في التمثيل الكلي للصورة باستخدام ..............",
      optionsEn: ["Gray-level slicing", "All of these", "Bit-plane slicing", "None of these"],
      optionsAr: ["تشريح مستويات الرمادي", "كل ما سبق", "تشريح مستويات البت (Bit-plane slicing)", "لا شيء مما سبق"],
      answer: 2,
      expAr: "صفحة 56: Bit-plane slicing يبرز المساهمة التي يقدمها كل بت محدد في المظهر الكلي للصورة (حيث تتكون الصورة 8-bit من 8 مستويات ثنائية).",
      expEn: "Page 56: 'we could highlight the contribution made to total image appearance by specific bits (Bit-plane slicing).'"
    },
    {
      id: "pe_ch3_08",
      chapter: 3,
      section: "3.3",
      page: 56,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #14 & Midterm Quiz #3",
      topic: "Piecewise Linear Transformations",
      qEn: ".............. -order bits contain the majority of the visually significant data within an image.",
      qAr: "تحتوي البتات ذات الرتبة .............. على معظم البيانات ذات الأهمية البصرية في الصورة.",
      optionsEn: ["Lower", "Higher", "Mid", "None of these"],
      optionsAr: ["الأقل (Lower)", "الأعلى (Higher - مثل Plane 8, 7, 6, 5)", "المتوسطة (Mid)", "لا شيء مما سبق"],
      answer: 1,
      expAr: "صفحة 56: مستويات البت الأربع ذات الرتبة الأعلى (Higher-order bit planes) وخاصة أول مستويين (8 و 7) تحتوي على معظم البيانات المرئية المهمة.",
      expEn: "Page 56: 'Observe that the four higher-order bit planes, especially the first two, contain a significant amount of the visually-significant data.'"
    },
    {
      id: "pe_ch3_09",
      chapter: 3,
      section: "3.3",
      page: 54,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #14 & Midterm Model 2 #10",
      topic: "Piecewise Linear Transformations",
      qEn: "The technique used to .............. a specific range of intensity levels in a given image is called gray-level slicing.",
      qAr: "التقنية المستخدمة لـ .............. مدىً محدداً من مستويات الشدة في صورة تسمى تشريح مستويات الرمادي (Gray-level slicing).",
      optionsEn: ["Highlight", "Smooth", "Sharpen", "Filter"],
      optionsAr: ["إبراز/تسليط الضوء على (Highlight)", "تنعيم (Smooth)", "زيادة حدة (Sharpen)", "فلترة (Filter)"],
      answer: 0,
      expAr: "صفحة 54: Intensity-level (Gray-level) slicing تُستخدم لإبراز (Highlight) مدى معين من مستويات الشدة في الصورة (مثل الأوعية الدموية أو المسطحات المائية).",
      expEn: "Page 54: 'There are applications in which it is of interest to highlight a specific range of intensities in an image... The method, called intensity-level (gray-level) slicing...'"
    },
    {
      id: "pe_ch3_10",
      chapter: 3,
      section: "3.3",
      page: 55,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #13",
      topic: "Piecewise Linear Transformations",
      qEn: ".............. displays in one value all the values in the range of interest and in another intensity all other intensities, producing a binary image.",
      qAr: "تعرض .............. بقيمة واحدة كل القيم في المدى المطلوب وبشدة أخرى بقية القيم، مما ينتج صورة ثنائية.",
      optionsEn: ["Bit-plane slicing", "Gray-level slicing", "Contrast stretch", "Equalization"],
      optionsAr: ["تشريح البتات (Bit-plane slicing)", "تشريح مستويات الرمادي (Gray-level slicing)", "مط التباين", "التسوية"],
      answer: 1,
      expAr: "صفحة 55: الطريقة الأولى في Gray-level slicing تعرض المدى المطلوب [A, B] بالأبيض وبقية القيم بالأسود فتنتج صورة ثنائية (Binary image).",
      expEn: "Page 55: 'One approach (of gray-level slicing) is to display in one value (say, white) all the values in the range of interest and in another (say, black) all other intensities... produces a binary image.'"
    },
    {
      id: "pe_ch3_11",
      chapter: 3,
      section: "3.4",
      page: 59,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #15, Final #18 & Midterm Quiz #1",
      topic: "Histogram Processing",
      qEn: "The method used to increase the dynamic range of the gray-level in a narrow-contrast image to cover the full range of gray levels is called ..............",
      qAr: "الطريقة المستخدمة لزيادة المدى الديناميكي للرمادي في صورة ضيقة التباين لتغطي كامل مدى الرمادي تسمى ..............",
      optionsEn: ["Thresholding", "Quantization", "Histogram equalization", "Smoothing"],
      optionsAr: ["العتبة (Thresholding)", "التكميم (Quantization)", "تسوية الهيستوجرام (Histogram equalization)", "التنعيم (Smoothing)"],
      answer: 2,
      expAr: "صفحتا 59–61: تسوية الهيستوجرام (Histogram equalization) تعيد توزيع مستويات الشدة تلقائياً لتغطي كامل المدى وتوسع التباين في الصور ضيقة التباين.",
      expEn: "Pages 59–61: Histogram equalization redistributes pixel intensities across the full [0, L-1] gray-level range automatically."
    },
    {
      id: "pe_ch3_12",
      chapter: 3,
      section: "3.4",
      page: 59,
      category: "theory",
      source: "past_exam",
      examRef: "Midterm Model 2 #2 & Key #9",
      topic: "Histogram Processing",
      qEn: "In a .............. image, components of the histogram are concentrated on the high side of the gray scale.",
      qAr: "في الصورة ..............، تتركز مكونات الهيستوجرام في الجانب المرتفع (الأيمن) من تدريج الرمادي.",
      optionsEn: ["Binary", "Bright", "High-contrast", "Dark"],
      optionsAr: ["الثنائية (Binary)", "الساطعة (Bright / Light)", "عالية التباين", "المظلمة (Dark)"],
      answer: 1,
      expAr: "صفحة 59 (Figure 3.16b): في الصورة الساطعة (Light / Bright image)، تنحاز أعمدة الهيستوجرام نحو الطرف الأعلى (الفاتح) من مقياس الرمادي.",
      expEn: "Page 59: 'the most populated bins of the light (bright) image are biased toward the higher end of the scale.'"
    },
    {
      id: "pe_ch3_13",
      chapter: 3,
      section: "3.4",
      page: 59,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #21",
      topic: "Histogram Processing",
      qEn: "In a .............. image, components of the histogram are concentrated on the low side of the gray scale.",
      qAr: "في الصورة ..............، تتركز مكونات الهيستوجرام في الجانب المنخفض (الأيسر) من تدريج الرمادي.",
      optionsEn: ["Bright", "Dark", "Low-contrast", "High-contrast"],
      optionsAr: ["الساطعة (Bright)", "المظلمة (Dark)", "منخفضة التباين", "عالية التباين"],
      answer: 1,
      expAr: "صفحة 59 (Figure 3.16a): في الصورة المظلمة (Dark image)، تتركز الأعمدة الأكثر امتلاءً في الطرف السفلي (المظلم) من التدريج.",
      expEn: "Page 59: 'We note in the dark image that the most populated histogram bins are concentrated on the lower (dark) end of the intensity scale.'"
    },
    {
      id: "pe_ch3_14",
      chapter: 3,
      section: "3.4",
      page: 59,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #23",
      topic: "Histogram Processing",
      qEn: "In a .............. image, the histogram is narrow and centered towards the middle of the gray level.",
      qAr: "في الصورة ..............، يكون الهيستوجرام ضيقاً ومتمركزاً نحو منتصف تدريج الرمادي.",
      optionsEn: ["Bright", "Dark", "Low-contrast", "High-contrast"],
      optionsAr: ["الساطعة", "المظلمة", "منخفضة التباين (Low-contrast)", "عالية التباين"],
      answer: 2,
      expAr: "صفحة 59 (Figure 3.16c): الصورة منخفضة التباين (Low-contrast image) لها هيستوجرام ضيق (Narrow) متمركز حول المنتصف.",
      expEn: "Page 59 (Figure 3.16c): 'An image with low contrast has a narrow histogram (centered toward the middle of the gray scale).'"
    },
    {
      id: "pe_ch3_15",
      chapter: 3,
      section: "3.2",
      page: 47,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #15",
      topic: "Spatial Domain Basics",
      qEn: "With .............. operations, intensity values change without any knowledge of their surroundings.",
      qAr: "في عمليات ..............، تتغير قيم شدة البكسل دون أي معرفة بجيرانه أو محيطه.",
      optionsEn: ["Point processing", "Transform", "Neighborhood", "Intensity"],
      optionsAr: ["معالجة النقطة (Point processing)", "التحويل (Transform)", "الجوار (Neighborhood)", "الشدة"],
      answer: 0,
      expAr: "صفحتا 46–47: عندما يكون الجوار 1×1، تعتمد النتيجة على قيمة البكسل نفسه فقط دون النظر لجيرانه، وتسمى هذه العمليات Point processing.",
      expEn: "Pages 46–47: 'Approaches whose results depend only on the intensity at a point sometimes are called point processing techniques, as opposed to the neighborhood processing techniques.'"
    },
    {
      id: "pe_ch3_16",
      chapter: 3,
      section: "3.2",
      page: 45,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #17",
      topic: "Spatial Domain Basics",
      qEn: "Image .............. is used routinely for enhancing differences between images.",
      qAr: "يُستخدم .............. الصور بشكل روتيني لإبراز الفروق بين صورتين.",
      optionsEn: ["Thresholding", "Addition", "Slicing", "Subtraction"],
      optionsAr: ["العتبة", "الجمع", "التشريح", "الطرح (Subtraction)"],
      answer: 3,
      expAr: "طرح الصور (Image subtraction) $g(x,y) = f(x,y) - h(x,y)$ يُستخدم روتينياً لإظهار الفروق بين صورتين (مثل الأشعة قبل وبعد حقن الصبغة أو كشف الحركة).",
      expEn: "Image subtraction computes the pixel-by-pixel difference between two images to enhance differences."
    },
    {
      id: "pe_ch3_17",
      chapter: 3,
      section: "3.2",
      page: 45,
      category: "math",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #32",
      topic: "3-bit Arithmetic Saturation",
      qEn: "Applying the arithmetic operation b = (a * 2) / 3 (for input a and output b) on a 3-bit intensity image, the corresponding output value of a pixel with intensity a = 6 equals ..............",
      qAr: "بتطبيق العملية الحسابية $b = (a \\times 2) / 3$ على صورة شدة 3-بت (المدى $[0, 7]$)، فإن قيمة الخرج لبكسل شدته $a = 6$ تساوي ..............",
      optionsEn: ["2", "4", "6", "8"],
      optionsAr: ["2", "4", "6", "8"],
      answer: 1,
      expAr: "حل المسألة خطوة بخطوة:\n- الصورة **3-bit** تعني أن مستويات الشدة المسموحة هي $[0, 2^3 - 1] = [0, 7]$.\n- بالتعويض بـ $a = 6$: $b = (6 \\times 2) / 3 = 12 / 3 = \\mathbf{4}$.\n- القيمة $4$ تقع داخل المدى المسموح $[0, 7]$ فتبقى **4**.",
      expEn: "For a 3-bit image, valid intensity range is [0, 7]. With a = 6: b = (6 * 2) / 3 = 12 / 3 = 4, which lies within [0, 7]."
    },
    {
      id: "pe_ch3_18",
      chapter: 3,
      section: "3.2",
      page: 45,
      category: "math",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #34",
      topic: "3-bit Arithmetic Saturation",
      qEn: "Applying the arithmetic operation b = a + 4 (for input a and output b) on a 3-bit intensity image, the corresponding output value of a pixel with intensity a = 4 equals ..............",
      qAr: "بتطبيق العملية الحسابية $b = a + 4$ على صورة شدة 3-بت (المدى $[0, 7]$)، فإن قيمة الخرج لبكسل شدته $a = 4$ تساوي ..............",
      optionsEn: ["8", "-8", "7", "-7"],
      optionsAr: ["8 (خطأ! خارج مدى الـ 3-بت)", "-8", "7 (تشبع/تقليم عند الحد الأقصى للـ 3-بت)", "-7"],
      answer: 2,
      expAr: "🔥 **مسألة تشبّع (Saturation/Clipping) مهمة جداً في الامتحان:**\n- في صورة **3-bit**، عدد المستويات $L = 2^3 = 8$، والمدى المسموح للقيم هو **$[0, 7]$** فقط (مستحيل تخزين 8 في 3 بت!).\n- بالتعويض بـ $a = 4$: $b = 4 + 4 = 8$.\n- وبما أن $8$ تتجاوز الحد الأقصى $7$، يحدث لها تشبع (Saturation / Clipping) عند الحد الأقصى فتصبح النتيجة **7**!",
      expEn: "In a 3-bit image, valid pixel intensities are in [0, 7] (max = 2^3 - 1 = 7). Evaluating b = 4 + 4 = 8 exceeds 7, so saturation/clipping clamps the output value to 7."
    },
    {
      id: "pe_ch3_19",
      chapter: 3,
      section: "3.5",
      page: 64,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #1 & Midterm Quiz #4",
      topic: "Spatial Filtering: Correlation vs. Convolution",
      qEn: "In neighborhood operations working with image pixel values and a subimage of the same dimension as the neighborhood, the subimage (array whose size defines the neighborhood and coefficients determine the nature of the filter) is referred to as ..............",
      qAr: "في عمليات الجوار، المصفوفة الفرعية التي يحدد حجمها جوار العملية ومعاملاتها تحدد طبيعة الفلتر يُشار إليها باسم ..............",
      optionsEn: ["Filter / Kernel", "Template", "Mask / Window", "All of these"],
      optionsAr: ["Filter / Kernel", "Template", "Mask / Window", "جميع ما سبق (All of these)"],
      answer: 3,
      expAr: "صفحة 64: المصطلحات المستخدمة للإشارة إلى نواة الفلتر (Filter kernel) هي: Mask, Template, Window, و Filter؛ إذن الإجابة All of these.",
      expEn: "Page 64: 'Other terms used to refer to a spatial filter kernel are mask, template, and window.'"
    },
    {
      id: "pe_ch3_20",
      chapter: 3,
      section: "3.5",
      page: 64,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #2",
      topic: "Spatial Filtering: Correlation vs. Convolution",
      qEn: "The response for linear spatial filtering is given by the relationship ..............",
      qAr: "تُعطى استجابة الفلترة المكانية الخطية (Linear spatial filtering) بالعلاقة ..............",
      optionsEn: [
        "Sum of filter coefficient's product and corresponding image pixel under filter mask",
        "Difference of filter coefficient's product and corresponding image pixel under filter mask",
        "Product of filter coefficient's product and corresponding image pixel under filter mask",
        "None of these"
      ],
      optionsAr: [
        "مجموع حاصل ضرب معامل الفلتر في بكسل الصورة المناظر تحت القناع (Sum of products)",
        "الفرق بين حاصل ضرب معامل الفلتر وبكسل الصورة المناظر",
        "حاصل ضرب نواتج ضرب المعاملات",
        "لا شيء مما سبق"
      ],
      answer: 0,
      expAr: "صفحة 64: الفلتر الخطي ينفذ عملية مجموع حاصل الضرب (Sum-of-products) بين معاملات الفلتر وبكسلات الصورة الواقعة تحته.",
      expEn: "Page 64: 'A linear spatial filter performs a sum-of-products operation between an image f and a filter kernel, w.'"
    },
    {
      id: "pe_ch3_21",
      chapter: 3,
      section: "3.6",
      page: 71,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #20",
      topic: "Smoothing (Lowpass) Filters",
      qEn: "Convolving a smoothing kernel with an image blurs the image, with the degree of blurring being determined by ..............",
      qAr: "يؤدي التفاف نواة التنعيم مع الصورة إلى تضبيبها، وتتحدد درجة التضبيب بواسطة ..............",
      optionsEn: ["The size of the kernel", "The values of its coefficients", "All of These", "None of These"],
      optionsAr: ["حجم النواة (Size of kernel)", "قيم معاملاتها (Values of coefficients)", "جميع ما سبق (All of These)", "لا شيء مما سبق"],
      answer: 2,
      expAr: "صفحة 71 (نصاً من الكتاب): تتحدد درجة التضبيب (Degree of blurring) بحجم النواة وقيم معاملاتها معاً (All of These).",
      expEn: "Page 71: 'Convolving a smoothing kernel with an image blurs the image, with the degree of blurring being determined by the size of the kernel and the values of its coefficients.'"
    },
    {
      id: "pe_ch3_22",
      chapter: 3,
      section: "3.6",
      page: 70,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #3 & Final Jan 2025 #24",
      topic: "Smoothing (Lowpass) Filters",
      qEn: "Smoothing filter is used for which of the following work(s)?",
      qAr: "يُستخدم فلتر التنعيم (Smoothing filter) لأي من المهام التالية؟",
      optionsEn: ["Blurring", "All of these", "Noise reduction", "None of these"],
      optionsAr: ["التضبيب (Blurring)", "جميع ما سبق (All of these)", "تقليل الضوضاء (Noise reduction)", "لا شيء مما سبق"],
      answer: 1,
      expAr: "صفحتا 70–71: تُستخدم فلاتر التنعيم للتضبيب وتقليل التفاصيل غير المهمة وتقليل الضوضاء (Noise reduction) وتنعيم الكنتور الكاذب.",
      expEn: "Pages 70–71: Smoothing filters are used for blurring and noise reduction."
    },
    {
      id: "pe_ch3_23",
      chapter: 3,
      section: "3.6",
      page: 70,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #16 & #17",
      topic: "Smoothing (Lowpass) Filters",
      qEn: "What is the output of a smoothing linear spatial filter, and what is its main disadvantage?",
      qAr: "ما هو خرج فلتر التنعيم المكاني الخطي، وما هو عيبه الأساسي؟",
      optionsEn: [
        "Median of pixels; increases salt-and-pepper noise",
        "Average of pixels; blurs edges (removes sharp transitions)",
        "Maximum of pixels; darkens the whole image",
        "Minimum of pixels; sharpens fine details"
      ],
      optionsAr: [
        "وسيط البكسلات؛ ويزيد ضوضاء الملح والفلفل",
        "متوسط البكسلات (Average of pixels)؛ وعيبه أنه يضبب الحواف (Blur edges)",
        "أكبر قيمة؛ ويغمق الصورة",
        "أصغر قيمة؛ ويزيد حدة التفاصيل"
      ],
      answer: 1,
      expAr: "صفحة 70: فلتر التنعيم الخطي يحسب متوسط البكسلات (Average of pixels)، ومن عيوبه أنه يضبب الحواف (Blur edges) ويضعف الانتقالات الحادة.",
      expEn: "Pages 70 & 90: A smoothing linear spatial filter computes the average of pixels, which blurs edges."
    },
    {
      id: "pe_ch3_24",
      chapter: 3,
      section: "3.6",
      page: 71,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #22",
      topic: "Smoothing (Lowpass) Filters",
      qEn: "Filter g(x, y) is said to be .............. if it can be written as the product of two 1-D functions, g1(x) and g2(y).",
      qAr: "يُقال عن الفلتر $g(x, y)$ أنه .............. إذا أمكن كتابته كحاصل ضرب دالتين أحاديتي البعد $g_1(x)$ و $g_2(y)$.",
      optionsEn: ["Separable", "Adjacent", "Transformed", "Reflected"],
      optionsAr: ["قابل للفصل (Separable)", "متجاور (Adjacent)", "محوّل (Transformed)", "منعكس (Reflected)"],
      answer: 0,
      expAr: "صفحتا 71 و 73: يكون الفلتر ثنائي الأبعاد قابلاً للفصل (Separable) إذا أمكن كتابته كحاصل ضرب دالتين 1-D (مثل Box filter و Gaussian filter).",
      expEn: "Pages 71 & 73: A 2-D filter kernel is separable if it can be expressed as the outer product of two 1-D vectors g1(x) and g2(y)."
    },
    {
      id: "pe_ch3_25",
      chapter: 3,
      section: "3.5",
      page: 71,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #27",
      topic: "Spatial Filtering: Correlation vs. Convolution",
      qEn: "In .............. padding, values outside the boundary are set equal to the nearest image border value.",
      qAr: "في الحشو من نوع ..............، تُعيّن القيم خارج حدود الصورة مساوية لأقرب قيمة على حافة الصورة.",
      optionsEn: ["Zero", "Replicate", "Mirror", "None of These"],
      optionsAr: ["الصفري (Zero)", "المكرر (Replicate)", "المرآتي (Mirror)", "لا شيء مما سبق"],
      answer: 1,
      expAr: "في طرق الحشو (Padding): الحشو بـ Zero يضع أصفاراً (فيسبب إطاراً داكناً)، أما Replicate padding فيكرر قيمة أقرب بكسل على حدود الصورة لتجنب الإطار الداكن.",
      expEn: "Replicate padding extends the image border by setting outside pixels equal to the nearest image border pixel value."
    },
    {
      id: "pe_ch3_26",
      chapter: 3,
      section: "3.9",
      page: 90,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #4, #18 & Final Jan 2025 #25, #33",
      topic: "Order-Statistic Filters",
      qEn: ".............. filters (such as the Median filter) are nonlinear spatial filters whose response is based on ordering (ranking) the pixels contained in the region encompassed by the filter.",
      qAr: "فلاتر .............. (مثل فلتر الوسيط Median) هي فلاتر مكانية غير خطية تعتمد استجابتها على ترتيب (Ranking) البكسلات داخل منطقة الفلتر.",
      optionsEn: ["Lowpass", "Highpass", "Bandpass", "Order-statistic"],
      optionsAr: ["التمرير المنخفض (Lowpass)", "التمرير العالي (Highpass)", "تمرير النطاق (Bandpass)", "الإحصاء الترتيبي (Order-statistic)"],
      answer: 3,
      expAr: "صفحة 90: Order-statistic filters هي فلاتر مكانية غير خطية تعتمد على ترتيب قيم البكسلات (Ranking)، وأشهرها فلتر الوسيط (Median filter).",
      expEn: "Page 90: 'Order-statistic filters are nonlinear spatial filters whose response is based on ordering (ranking) the pixels contained in the region encompassed by the filter.'"
    },
    {
      id: "pe_ch3_27",
      chapter: 3,
      section: "3.9",
      page: 91,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #5",
      topic: "Order-Statistic Filters",
      qEn: "An image contains noise having appearance as black and white dots superimposed on the image. Which of the following noises has the same appearance?",
      qAr: "تحتوي صورة على ضوضاء تظهر كنقاط سوداء وبيضاء متراكبة فوق الصورة. أي نوع من الضوضاء التالية له هذا المظهر؟",
      optionsEn: ["Salt-and-pepper noise", "Gaussian noise", "Uniform noise", "Periodic noise"],
      optionsAr: ["ضوضاء الملح والفلفل (Salt-and-pepper noise)", "ضوضاء جاوس (Gaussian noise)", "الضوضاء المنتظمة", "الضوضاء الدورية"],
      answer: 0,
      expAr: "صفحة 91: ضوضاء النبضات تسمى Salt-and-pepper noise عندما تظهر كنقاط بيضاء وسوداء فوق الصورة (ويزيلها فلتر Median بكفاءة فائقة). *(ملاحظة: في بعض نسخ الـ PDF تم تظليل All of these سهواً لكن الصحيح علمياً ومن الكتاب هو Salt-and-pepper noise فقط)*.",
      expEn: "Page 91: 'impulse noise (sometimes called salt-and-pepper noise, when it manifests itself as white and black dots superimposed on an image).'"
    },
    {
      id: "pe_ch3_28",
      chapter: 3,
      section: "3.9",
      page: 91,
      category: "math",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #29",
      topic: "Order-Statistic Filters",
      qEn: "While performing median filtering, suppose a 3*3 neighborhood has values (10, 5, 20, 7, 15, 6, 20, 25, 100), then what is the value to be given to the center pixel under the filter?",
      qAr: "أثناء تنفيذ فلتر الوسيط (Median filtering)، بفرض أن جواراً بحجم 3×3 له القيم (10, 5, 20, 7, 15, 6, 20, 25, 100)، فما هي القيمة التي ستُعطى للبكسل المركزي تحت الفلتر؟",
      optionsEn: ["5", "10", "15", "20"],
      optionsAr: ["5", "10", "15", "20"],
      answer: 2,
      expAr: "حل مسألة الامتحان النهائي (يناير 2025 رقم 29) خطوة بخطوة:\n1. نرتب القيم الـ 9 تصاعدياً: `[5, 6, 7, 10, 15, 20, 20, 25, 100]`.\n2. في جوار $3 \\times 3$، الوسيط (Median) هو القيمة رقم **5** في الترتيب = **15**.\n*(انتبه: في مثال الكتاب صـ 91 كانت الأرقام تحتوي على 20,20 بدلاً من 5,7,6 فكان الوسيط 20، أما هنا في الامتحان تغيرت الأرقام فأصبح الوسيط 15!)*",
      expEn: "Sort the 9 pixels in ascending order: [5, 6, 7, 10, 15, 20, 20, 25, 100]. The 5th (middle) value is 15."
    },
    {
      id: "pe_ch3_29",
      chapter: 3,
      section: "3.9",
      page: 91,
      category: "math",
      source: "past_exam",
      examRef: "Question Bank Part 2 #6",
      topic: "Order-Statistic Filters",
      qEn: "While performing MAX filtering, suppose a 3*3 neighborhood has values (10, 20, 20, 20, 15, 20, 20, 25, 100), then what is the value to be given to the pixel under the filter?",
      qAr: "أثناء تنفيذ فلتر القيمة العظمى (MAX filtering)، بفرض أن جواراً 3×3 له القيم (10, 20, 20, 20, 15, 20, 20, 25, 100)، فما القيمة المعطاة للبكسل؟",
      optionsEn: ["15", "100", "20", "25"],
      optionsAr: ["15", "100 (أكبر قيمة - 100th percentile)", "20", "25"],
      answer: 1,
      expAr: "صفحة 91: فلتر Max (100th percentile) يأخذ أكبر قيمة في الجوار، وأكبر قيمة هنا هي **100**.",
      expEn: "Page 91: The 3x3 max filter (100th percentile) selects the maximum intensity value in the neighborhood, which is 100."
    },
    {
      id: "pe_ch3_30",
      chapter: 3,
      section: "3.7",
      page: 82,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #10 & #11",
      topic: "Sharpening & Derivatives",
      qEn: "Obtaining a high-pass filtered image by subtracting from the given image a lowpass filtered version of itself is called .............., and its generalized form (with weight k > 1) is called ..............",
      qAr: "الحصول على صورة تمرير عالٍ بطرح نسخة مفلترة بالتمرير المنخفض من الصورة الأصلية يسمى ..............، وصورته المعممة (عند $k > 1$) تسمى ..............",
      optionsEn: [
        "Emphasis filtering / Lowpass filtering",
        "Unsharp masking / High-boost filtering",
        "Butterworth filtering / Gaussian filtering",
        "Histogram equalization / Contrast stretching"
      ],
      optionsAr: [
        "فلترة التأكيد / التمرير المنخفض",
        "Unsharp masking / High-boost filtering",
        "فلترة بتروورث / جاوس",
        "تسوية الهيستوجرام / مط التباين"
      ],
      answer: 1,
      expAr: "صفحتا 82–83: طرح النسخة المضببة من الأصلية ثم جمع القناع للأصلية ($k=1$) يسمى Unsharp masking، وعند استخدام معامل وزن $k > 1$ يسمى High-boost filtering.",
      expEn: "Pages 82–83: Subtracting a blurred version from the original and adding it back is unsharp masking (k = 1); its generalized form with k > 1 is high-boost filtering."
    },
    {
      id: "pe_ch3_31",
      chapter: 3,
      section: "3.7",
      page: 78,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #13",
      topic: "Sharpening & Derivatives",
      qEn: "The Laplacian is which of the following operators?",
      qAr: "يُصنف مؤثر لابلاس (The Laplacian) كأي نوع من المؤثرات التالية؟",
      optionsEn: ["Nonlinear operator", "Linear operator", "Order-Statistic operator", "None of these"],
      optionsAr: ["مؤثر غير خطي", "مؤثر خطي (Linear operator)", "مؤثر إحصاء ترتيبي", "لا شيء مما سبق"],
      answer: 1,
      expAr: "صفحة 78 (نصاً): لأن المشتقات من أي رتبة هي عمليات خطية، فإن مؤثر لابلاس هو مؤثر خطي (The Laplacian is a linear operator).",
      expEn: "Page 78: 'Because derivatives of any order are linear operations, the Laplacian is a linear operator.'"
    },
    {
      id: "pe_ch3_32",
      chapter: 3,
      section: "3.7",
      page: 79,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #30",
      topic: "Sharpening & Derivatives",
      qEn: "To sharpen an image by .............. its second derivatives .............. the original image, given that the center of the mask is a negative value.",
      qAr: "لزيادة حدة الصورة عن طريق .............. مشتقاتها الثانية .............. الصورة الأصلية، علماً بأن مركز القناع (Mask) له قيمة سالبة (مثل -4 أو -8).",
      optionsEn: ["Adding / to", "Subtracting / from", "Dividing / by", "Multiplying / with"],
      optionsAr: ["جمع / إلى", "طرح / من (Subtracting / from، أي $c = -1$)", "قسمة / على", "ضرب / في"],
      answer: 1,
      expAr: "صفحة 79 (نصاً): إذا كان تعريف لابلاس المستخدم له معامل مركزي سالب (-4 أو -8)، فإننا نطرح (Subtract) صورة لابلاس من (from) الصورة الأصلية للحصول على نتيجة حادة ($g = f - \\nabla^2 f$).",
      expEn: "Page 79: 'If the definition used has a negative center coefficient, then we subtract the Laplacian image from the original to obtain a sharpened result.'"
    },
    {
      id: "pe_ch3_33",
      chapter: 3,
      section: "3.7",
      page: 87,
      category: "math",
      source: "past_exam",
      examRef: "Question Bank Part 2 #14 & Final Jan 2025 #28",
      topic: "Sharpening & Derivatives",
      qEn: "What is the sum of the coefficients of a mask defined using the gradient operator (such as Sobel or Roberts)?",
      qAr: "ما هو مجموع معاملات القناع (Mask) المعرّف باستخدام مؤثر الميل (Gradient operator مثل Sobel أو Roberts)؟",
      optionsEn: ["1", "0", "-1", "2"],
      optionsAr: ["1", "0", "-1", "2"],
      answer: 1,
      expAr: "صفحة 87: مجموع المعاملات في جميع أقنعة المشتقات والميل (Sobel, Roberts, Laplacian) يساوي **0** حتى تعطي استجابة صفرية في مناطق الشدة الثابتة.",
      expEn: "Page 87: 'The coefficients in all the kernels in Fig. 3.30 sum to zero, so they would give a response of zero in areas of constant intensity, as expected of a derivative operator.'"
    },
    {
      id: "pe_ch3_34",
      chapter: 3,
      section: "3.7",
      page: 75,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #19, #20 & Final #23",
      topic: "Sharpening & Derivatives",
      qEn: "What is the primary objective of sharpening an image, and which operation is performed on pixels in the spatial domain to achieve sharpening?",
      qAr: "ما هو الهدف الأساسي من زيادة حدة الصورة (Sharpening)، وأي عملية يتم إجراؤها على البكسلات في المجال المكاني لتحقيق الحدة؟",
      optionsEn: [
        "Blurring the image; Integration",
        "Highlight fine details in the image; Differentiation",
        "Increase brightness; Addition",
        "Reduce file size; Quantization"
      ],
      optionsAr: [
        "تضبيب الصورة؛ التكامل",
        "إبراز التفاصيل الدقيقة والانتقالات الحادة؛ التفاضل (Differentiation)",
        "زيادة السطوع؛ الجمع",
        "تقليل حجم الملف؛ التكميم"
      ],
      answer: 1,
      expAr: "صفحة 75: التنعيم يكافئ التكامل (Integration)، أما زيادة الحدة فتهدف لإبراز التفاصيل الدقيقة والانتقالات في الشدة وتتحقق عبر التفاضل (Spatial differentiation).",
      expEn: "Page 75: 'Sharpening highlights transitions in intensity (fine details)... sharpening can be accomplished by spatial differentiation.'"
    },
    {
      id: "pe_ch3_35",
      chapter: 3,
      section: "3.7",
      page: 75,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #21 & Final Jan 2025 #26",
      topic: "Sharpening & Derivatives",
      qEn: "In spatial-domain filtering, high frequency components are characterized by .............. changes in gray values over small distance, and a highpass filtered image features ..............",
      qAr: "في الفلترة بالمجال المكاني، تتميز الترددات العالية بتغيرات .............. في قيم الرمادي عبر مسافة صغيرة، والصورة الناتجة عن التمرير العالي تتميز بـ ..............",
      optionsEn: [
        "Little changes; blurred edges",
        "Large changes; less gray-level variation in smooth areas, emphasized transitional details, and an overall sharper image (All of these)",
        "No changes; pure black background",
        "Uniform changes; lower contrast"
      ],
      optionsAr: [
        "تغيرات طفيفة؛ حواف ضبابية",
        "تغيرات كبيرة (Large)؛ تباين أقل في المناطق الناعمة وتفاصيل انتقالية بارزة وصورة أكثر حدة بشكل عام (All of these)",
        "لا تغيرات؛ خلفية سوداء تماماً",
        "تغيرات منتظمة؛ تباين أقل"
      ],
      answer: 1,
      expAr: "صفحة 75: الترددات العالية تعبر عن تغيرات كبيرة وسريعة في الشدة (Large changes over small distance)، وفلتر التمرير العالي يمرر التفاصيل الحادة والانتقالات ويوهّن المناطق المتدرجة ببطء.",
      expEn: "Page 75: High frequencies correspond to large changes in intensity over small spatial distances; highpass filtering emphasizes transitional details and yields an overall sharper image."
    },
    {
      id: "pe_ch3_36",
      chapter: 3,
      section: "3.6",
      page: 70,
      category: "theory",
      source: "past_exam",
      examRef: "Midterm Model 2 #5 & Midterm Quiz #7",
      topic: "Smoothing (Lowpass) Filters",
      qEn: ".............. filter is the filter that passes over low frequency components and eliminates high frequency components.",
      qAr: "فلتر .............. هو الفلتر الذي يمرر الترددات المنخفضة ويلغي مكونات الترددات العالية.",
      optionsEn: ["Low-pass filter", "High-pass filter", "Band-pass filter", "Band-reject filter"],
      optionsAr: ["التمرير المنخفض (Low-pass filter)", "التمرير العالي (High-pass filter)", "تمرير النطاق", "رفض النطاق"],
      answer: 0,
      expAr: "صفحة 64 و 89: فلتر التمرير المنخفض (Low-pass filter) يمرر الترددات المنخفضة ويلغي أو يوهن الترددات العالية مما يؤدي لتنعيم الصورة.",
      expEn: "Pages 64 & 89: 'lowpass filters attenuate or delete high frequencies, while passing low frequencies.'"
    },
    {
      id: "pe_ch3_37",
      chapter: 3,
      section: "3.8",
      page: 90,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #19",
      topic: "Filters from Lowpass",
      qEn: ".............. transfer function can be constructed from the sum of a lowpass and a highpass function with different cut-off frequencies.",
      qAr: "يمكن بناء دالة نقل فلتر .............. من مجموع دالة تمرير منخفض (Lowpass) ودالة تمرير عالٍ (Highpass) بترددات قطع مختلفة.",
      optionsEn: ["Bandreject", "Bandpass", "Notch", "Order statistic"],
      optionsAr: ["رفض النطاق (Bandreject)", "تمرير النطاق (Bandpass)", "الشق (Notch)", "الإحصاء الترتيبي"],
      answer: 0,
      expAr: "صفحة 90 (نصاً): يمكن بناء دالة نقل فلتر Bandreject من مجموع دالة Lowpass ودالة Highpass بترددات قطع مختلفة (بينما يُحصل على Bandpass بطرح Bandreject من 1).",
      expEn: "Page 90: 'Figure 3.32(c) shows the transfer function of a bandreject filter. This transfer function can be constructed from the sum of a lowpass and a highpass function with different cut-off frequencies.'"
    },
    {
      id: "pe_ch3_38",
      chapter: 3,
      section: "3.8",
      page: 90,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #4",
      topic: "Filters from Lowpass",
      qEn: "The filter that performs opposite to a band-reject filter is called a ..............",
      qAr: "الفلتر الذي يؤدي الوظيفة المعاكسة لفلتر رفض النطاق (Band-reject filter) يسمى ..............",
      optionsEn: ["Low-pass filter", "High-pass filter", "Bandpass filter", "Max filter"],
      optionsAr: ["فلتر تمرير منخفض", "فلتر تمرير عالٍ", "فلتر تمرير النطاق (Bandpass filter)", "فلتر القيمة العظمى"],
      answer: 2,
      expAr: "صفحة 90: فلتر تمرير النطاق (Bandpass filter) هو المعاكس لفلتر رفض النطاق، ونحصل عليه بطرح Bandreject من 1.",
      expEn: "Page 90: 'The bandpass filter transfer function can be obtained by subtracting the bandreject function from 1.'"
    },
    {
      id: "pe_ch3_39",
      chapter: 3,
      section: "3.5",
      page: 63,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #25",
      topic: "Spatial Filtering: Correlation vs. Convolution",
      qEn: "What is accepting or rejecting certain frequency components called as?",
      qAr: "ماذا تُسمى عملية قبول أو رفض مكونات ترددية معينة في الصورة؟",
      optionsEn: ["Filtering", "Slicing", "Eliminating", "None of the Mentioned"],
      optionsAr: ["الفلترة (Filtering)", "التشريح (Slicing)", "الحذف (Eliminating)", "لا شيء مما سبق"],
      answer: 0,
      expAr: "صفحة 63: استُعير مصطلح 'Filtering' من معالجة مجال التردد حيث يشير إلى تمرير أو تعديل أو رفض مكونات ترددية محددة في الصورة.",
      expEn: "Page 63: '\"filtering\" refers to passing, modifying, or rejecting specified frequency components of an image.'"
    },
    {
      id: "pe_ch3_40",
      chapter: 3,
      section: "3.7",
      page: 76,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #13",
      topic: "Sharpening & Derivatives",
      qEn: "Second-derivative approximation says that along a ramp it is zero, and it is nonzero only at .............. (and end of a step or ramp).",
      qAr: "ينص تقريب المشتقة الثانية على أنها تساوي صفراً على طول المنحدر، وتكون غير صفرية فقط عند .............. (ونهاية التغير السلمي أو المنحدر).",
      optionsEn: ["Ramp", "Onset", "Constant region", "Background"],
      optionsAr: ["المنحدر (Ramp)", "البداية (Onset)", "المنطقة الثابتة", "الخلفية"],
      answer: 1,
      expAr: "صفحة 76: المشتقة الثانية تساوي صفراً في المناطق الثابتة وعلى طول المنحدر، وتكون غير صفرية عند بداية (Onset) ونهاية التغير السلمي أو المنحدر.",
      expEn: "Page 76: 'any definition of a second derivative: 1. Must be zero in areas of constant intensity. 2. Must be nonzero at the onset and end of an intensity step or ramp. 3. Must be zero along intensity ramps.'"
    }
  ];

  // ============================================================================
  // POST-MIDTERM PAST EXAM QUESTIONS (Chapters 4, 5, 6, Compression)
  // Isolated under chapter: "post_midterm" so they NEVER appear in midterm exams!
  // ============================================================================
  const postMidtermQuestions = [
    {
      id: "post_01",
      chapter: "post_midterm",
      section: "Ch.4",
      page: 109,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 1 #9 & #24",
      topic: "Frequency Domain Filtering (Post-Midterm)",
      qEn: "With frequency domain enhancement, techniques are based on modifying .............. of an image.",
      qAr: "في التحسين في مجال التردد (Frequency domain)، تعتمد التقنيات على تعديل .............. للصورة.",
      optionsEn: ["Neighbors", "The Fourier Transform", "Bits", "Spatial coordinates directly"],
      optionsAr: ["الجيران", "تحويل فورييه (The Fourier Transform)", "البتات", "الإحداثيات المكانية مباشرة"],
      answer: 1,
      expAr: "من الشابتر الرابع (بعد الميدتيرم): الفلترة في مجال التردد تعتمد على تعديل تحويل فورييه للصورة ثم أخذ التحويل العكسي.",
      expEn: "Chapter 4 (Post-Midterm): Frequency domain processing modifies the Fourier transform of an image."
    },
    {
      id: "post_02",
      chapter: "post_midterm",
      section: "Ch.4",
      page: 112,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #7 & Final Jan 2025 #31",
      topic: "Frequency Domain Filtering (Post-Midterm)",
      qEn: "A spatial domain filter of the corresponding filter in frequency domain can be obtained by applying which operation on the filter in frequency domain?",
      qAr: "يمكن الحصول على الفلتر المكاني المناظر لفلتر في مجال التردد بتطبيق أي عملية على الفلتر في مجال التردد؟",
      optionsEn: ["Wavelet Transform", "Fourier Transform", "Inverse Fourier Transform", "None of These"],
      optionsAr: ["تحويل المويجات", "تحويل فورييه", "تحويل فورييه العكسي (Inverse Fourier Transform)", "لا شيء مما سبق"],
      answer: 2,
      expAr: "للانتقال من مجال التردد إلى المجال المكاني نطبق تحويل فورييه العكسي (Inverse Fourier Transform)، والعكس باستخدام Fourier Transform.",
      expEn: "Chapter 4: Applying the Inverse Fourier Transform converts a frequency-domain filter back into its corresponding spatial-domain filter."
    },
    {
      id: "post_03",
      chapter: "post_midterm",
      section: "Ch.4",
      page: 112,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #22",
      topic: "Frequency Domain Filtering (Post-Midterm)",
      qEn: "A frequency domain filter of the corresponding filter in spatial domain can be obtained by applying which operation on the filter in spatial domain?",
      qAr: "يمكن الحصول على فلتر مجال التردد المناظر لفلتر في المجال المكاني بتطبيق أي عملية على الفلتر المكاني؟",
      optionsEn: ["Fourier transform", "Inverse Fourier transform", "Laplacian transform", "All of the mentioned"],
      optionsAr: ["تحويل فورييه (Fourier transform)", "تحويل فورييه العكسي", "تحويل لابلاس", "كل ما سبق"],
      answer: 0,
      expAr: "لتحويل الفلتر من المجال المكاني إلى مجال التردد نطبق تحويل فورييه (Fourier transform).",
      expEn: "Chapter 4: Applying the Fourier transform to a spatial-domain filter yields its frequency-domain transfer function."
    },
    {
      id: "post_04",
      chapter: "post_midterm",
      section: "Ch.4",
      page: 113,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #8, #24 & Final Jan 2025 #38",
      topic: "Frequency Domain Filtering (Post-Midterm)",
      qEn: "Which lowpass frequency-domain filter covers a very sharp cutoff function where all frequencies inside a circle of radius D0 are passed unattenuated and all frequencies outside D0 are completely attenuated?",
      qAr: "أي فلتر تمرير منخفض في مجال التردد له دالة قطع حادة جداً حيث تمر كل الترددات داخل دائرة نصف قطرها $D_0$ وتُحجب تماماً خارجها؟",
      optionsEn: ["Ideal lowpass filter", "Gaussian lowpass filter", "Butterworth lowpass filter", "All of These"],
      optionsAr: ["الفلتر المثالي (Ideal lowpass filter)", "فلتر جاوس (Gaussian)", "فلتر بتروورث (Butterworth)", "كل ما سبق"],
      answer: 0,
      expAr: "الفلتر المثالي (Ideal Lowpass Filter - ILPF) له قطع حاد جداً عند $D_0$ (ويسبب ظاهرة Ringing في الخرج).",
      expEn: "Chapter 4: The Ideal Lowpass Filter passes all frequencies inside radius D0 and cuts off all frequencies outside D0 sharply."
    },
    {
      id: "post_05",
      chapter: "post_midterm",
      section: "Ch.4",
      page: 118,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #9 & Final Jan 2025 #40",
      topic: "Frequency Domain Filtering (Post-Midterm)",
      qEn: "The shape of a .............. filter is controlled by a parameter called the filter order (n); if the filter order value is very high, it approaches the .............. filter.",
      qAr: "يتم التحكم في شكل فلتر .............. بواسطة معامل يسمى رتبة الفلتر (Filter order)؛ وإذا كانت رتبة الفلتر عالية جداً فإنه يقترب من الفلتر ..............",
      optionsEn: ["Gaussian / Ideal", "Butterworth / Ideal lowpass", "Ideal / Gaussian", "Laplacian / Butterworth"],
      optionsAr: ["جاوس / المثالي", "بتروورث (Butterworth) / المثالي (Ideal lowpass)", "المثالي / جاوس", "لابلاس / بتروورث"],
      answer: 1,
      expAr: "فلتر Butterworth يتحكم في حدة انحداره معامل رتبة الفلتر $n$؛ وعندما تكبر $n$ جداً يقترب من Ideal filter.",
      expEn: "Chapter 4: Butterworth filter sharpness is controlled by filter order n; as n becomes very large, it approaches the Ideal filter."
    },
    {
      id: "post_06",
      chapter: "post_midterm",
      section: "Ch.4",
      page: 116,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 2 #12, #23 & Final Jan 2025 #37",
      topic: "Frequency Domain Filtering (Post-Midterm)",
      qEn: "Which frequency domain filter assures NO ringing in the output (and corresponds directly to Gaussian smoothing in the spatial domain)?",
      qAr: "أي فلتر في مجال التردد يضمن عدم وجود تموجات (No ringing) في الخرج؟",
      optionsEn: ["Ideal Lowpass Filter", "Gaussian Lowpass Filter", "Butterworth Lowpass Filter", "All of the mentioned"],
      optionsAr: ["الفلتر المثالي", "فلتر جاوس (Gaussian Lowpass Filter)", "فلتر بتروورث", "كل ما سبق"],
      answer: 1,
      expAr: "فلتر جاوس في مجال التردد (GLPF) تحويله العكسي هو دالة جاوس في المجال المكاني أيضاً، لذا لا يسبب أي تموجات (No ringing) إطلاقاً.",
      expEn: "Chapter 4: Gaussian Lowpass Filter guarantees zero ringing artifacts because the inverse Fourier transform of a Gaussian is also a Gaussian."
    },
    {
      id: "post_07",
      chapter: "post_midterm",
      section: "Ch.4",
      page: 114,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #35",
      topic: "Frequency Domain Filtering (Post-Midterm)",
      qEn: "With low-pass frequency domain filters, increasing the cutoff frequency D0 .............. image smoothing (blurring).",
      qAr: "في فلاتر التمرير المنخفض بمجال التردد، زيادة تردد القطع $D_0$ تؤدي إلى .............. تنعيم/تضبيب الصورة.",
      optionsEn: ["increase", "decrease", "doesn't change", "None of These"],
      optionsAr: ["زيادة", "تقليل (decrease)", "لا تغير", "لا شيء مما سبق"],
      answer: 1,
      expAr: "كلما زاد نصف قطر القطع $D_0$، تمر ترددات أعلى (تفاصيل أكثر)، وبالتالي يقل التضبيب والتنعيم (Decrease image smoothing).",
      expEn: "Chapter 4: Increasing cutoff frequency D0 passes more high-frequency detail, thereby decreasing smoothing/blurring."
    },
    {
      id: "post_08",
      chapter: "post_midterm",
      section: "Ch.4",
      page: 105,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #36",
      topic: "Frequency Domain Filtering (Post-Midterm)",
      qEn: "In the frequency domain, the .............. component is the largest component of the spectrum by a factor that can be several orders of magnitude larger than other terms.",
      qAr: "في مجال التردد، يمثل المركب .............. أكبر مكون في الطيف بعدة رتب مقارنة بباقي الحدود.",
      optionsEn: ["DC", "AC", "BC", "CB"],
      optionsAr: ["DC (F(0,0) - متوسط شدة الصورة)", "AC", "BC", "CB"],
      answer: 0,
      expAr: "مركب التردد الصفري $F(0,0)$ يسمى الـ DC component ويتناسب مع متوسط شدة الصورة، وهو دائماً أكبر مكون في طيف فورييه.",
      expEn: "Chapter 4: The DC component F(0,0) corresponds to the average intensity and is typically orders of magnitude larger than other spectrum terms."
    },
    {
      id: "post_09",
      chapter: "post_midterm",
      section: "Ch.4",
      page: 120,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #39",
      topic: "Frequency Domain Filtering (Post-Midterm)",
      qEn: "A document with distorted shapes due to lack of resolution, where many of the characters are broken, can be restored using .............. filters.",
      qAr: "يمكن ترميم مستند ذي أشكال مشوهة بسبب ضعف الدقة حيث تتقطع فيه العديد من الحروف باستخدام فلاتر ..............",
      optionsEn: ["lowpass", "highpass", "Bandpass", "bandreject"],
      optionsAr: ["التمرير المنخفض (lowpass — توصل أجزاء الحروف المكسورة ببعضها)", "التمرير العالي", "تمرير النطاق", "رفض النطاق"],
      answer: 0,
      expAr: "مثال مشهور في شابتر 4: استخدام فلتر Lowpass (Gaussian LPF) يضبب الفجوات الصغيرة فيصل أجزاء الحروف المتقطعة ببعضها لتحسين قراءتها.",
      expEn: "Chapter 4: Lowpass filtering bridges small breaks in distorted, low-resolution text characters."
    },
    {
      id: "post_10",
      chapter: "post_midterm",
      section: "Ch.4",
      page: 107,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #41",
      topic: "Frequency Domain Filtering (Post-Midterm)",
      qEn: "Convolution of two matrices in the spatial domain corresponds to .............. of their transforms in the frequency domain.",
      qAr: "الالتفاف (Convolution) لمصفوفتين في المجال المكاني يناظر .............. لتحويلاتهما في مجال التردد.",
      optionsEn: ["Division", "Multiplication", "Subtraction", "Integration"],
      optionsAr: ["القسمة", "الضرب (Multiplication — نظرية الالتفاف Convolution Theorem)", "الطرح", "التكامل"],
      answer: 1,
      expAr: "نظرية الالتفاف ثنائية الأبعاد (2-D Convolution Theorem): الالتفاف في المجال المكاني يكافئ الضرب المباشر في مجال التردد.",
      expEn: "Chapter 4 (Convolution Theorem): Convolution in the spatial domain corresponds to element-wise multiplication in the frequency domain."
    },
    {
      id: "post_11",
      chapter: "post_midterm",
      section: "Ch.4",
      page: 96,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #42",
      topic: "Frequency Domain Filtering (Post-Midterm)",
      qEn: "Fourier series states that any .............. function can be expressed as the .............. of sines and/or cosines of different frequencies, each multiplied by a different coefficient.",
      qAr: "تنص متسلسلة فورييه (Fourier series) على أن أي دالة .............. يمكن التعبير عنها كـ .............. من دوال الجيب وجيب التمام بترددات مختلفة.",
      optionsEn: ["periodic / integral", "aperiodic / integral", "aperiodic / sum", "periodic / sum"],
      optionsAr: ["دورية / تكامل", "غير دورية / تكامل", "غير دورية / مجموع", "دورية / مجموع (periodic / sum)"],
      answer: 3,
      expAr: "متسلسلة فورييه تنطبق على الدوال الدورية (Periodic) وتعبر عنها كمجموع (Sum) من الـ sines و cosines (بينما تحويل فورييه للدوال غير الدورية بالتكامل).",
      expEn: "Chapter 4: Fourier series expresses any periodic function as a sum of sines and/or cosines of different frequencies."
    },
    {
      id: "post_12",
      chapter: "post_midterm",
      section: "Ch.5",
      page: 142,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #1",
      topic: "Image Restoration (Post-Midterm)",
      qEn: "Principal sources of noise arise during image ..............",
      qAr: "تنشأ المصادر الرئيسية للضوضاء أثناء .............. الصورة.",
      optionsEn: ["Destruction", "Restoration", "Degradation", "Acquisition"],
      optionsAr: ["تدمير الصورة", "استعادة الصورة", "تدهور الصورة", "اكتساب ونقل الصورة (Acquisition)"],
      answer: 3,
      expAr: "شابتر 5: تنشأ المصادر الرئيسية للضوضاء في الصور الرقمية أثناء عملية الاكتساب (Acquisition) والنقل (Transmission).",
      expEn: "Chapter 5: The principal sources of noise in digital images arise during image acquisition and/or transmission."
    },
    {
      id: "post_13",
      chapter: "post_midterm",
      section: "Ch.5",
      page: 142,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #2",
      topic: "Image Restoration (Post-Midterm)",
      qEn: "The purpose of image restoration is to gain ..............",
      qAr: "الغرض من استعادة/ترميم الصورة (Restoration) هو استرداد ..............",
      optionsEn: ["Degraded image", "Pixels", "The original image", "Coordinates"],
      optionsAr: ["الصورة المتدهورة", "البكسلات", "الصورة الأصلية (The original image)", "الإحداثيات"],
      answer: 2,
      expAr: "شابتر 5: تهدف استعادة الصور (Restoration) إلى استرجاع الصورة الأصلية غير المتدهورة باستخدام نماذج التدهور.",
      expEn: "Chapter 5: Image restoration attempts to reconstruct or recover an image that has been degraded to obtain the original image."
    },
    {
      id: "post_14",
      chapter: "post_midterm",
      section: "Ch.5",
      page: 142,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #3",
      topic: "Image Restoration (Post-Midterm)",
      qEn: "Degraded image is produced using degradation function and ..............",
      qAr: "تُنتج الصورة المتدهورة باستخدام دالة التدهور و ..............",
      optionsEn: ["Additive noise", "All of these", "Convolution", "None of these"],
      optionsAr: ["الضوضاء المضافة (Additive noise)", "كل ما سبق", "الالتفاف", "لا شيء مما سبق"],
      answer: 0,
      expAr: "شابتر 5: نموذج التدهور الخطي: $g(x,y) = H[f(x,y)] + \\eta(x,y)$ أي دالة التدهور مع الضوضاء المضافة (Additive noise).",
      expEn: "Chapter 5: The degradation model produces g(x,y) using a degradation function H and an additive noise term η(x,y)."
    },
    {
      id: "post_15",
      chapter: "post_midterm",
      section: "Ch.5",
      page: 146,
      category: "theory",
      source: "past_exam",
      examRef: "Final Exam Jan 2025 Model 1 #43",
      topic: "Image Restoration (Post-Midterm)",
      qEn: "The probability, P, that a pixel is corrupted by salt or pepper noise is called noise ..............",
      qAr: "الاحتمال $P$ بأن يكون البكسل مشوهاً بضوضاء الملح أو الفلفل يسمى .............. الضوضاء.",
      optionsEn: ["histogram", "cutoff", "entropy", "density"],
      optionsAr: ["هيستوجرام", "تردد قطع", "إنتروبيا", "كثافة الضوضاء (density)"],
      answer: 3,
      expAr: "شابتر 5: يُسمى احتمال تلوث البكسل بنبضة ملح أو فلفل بكثافة الضوضاء (Noise density).",
      expEn: "Chapter 5: The probability P that a pixel is corrupted by impulse (salt-and-pepper) noise is referred to as the noise density."
    },
    {
      id: "post_16",
      chapter: "post_midterm",
      section: "Ch.5",
      page: 152,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #5",
      topic: "Image Restoration (Post-Midterm)",
      qEn: "Contra-harmonic mean filter produces ..............",
      qAr: "ينتج فلتر الوسط التوافقي المضاد (Contra-harmonic mean filter) ..............",
      optionsEn: ["degraded image", "restored image", "original image", "plane"],
      optionsAr: ["صورة متدهورة", "صورة مستعادة (restored image)", "صورة أصلية", "مستوى"],
      answer: 1,
      expAr: "شابتر 5: يُستخدم فلتر Contra-harmonic mean لإزالة ضوضاء الملح أو الفلفل (حسب إشارة Q) فينتج صورة مستعادة (Restored image).",
      expEn: "Chapter 5: The contraharmonic mean filter is a spatial restoration filter that produces a restored image."
    },
    {
      id: "post_17",
      chapter: "post_midterm",
      section: "Ch.5",
      page: 165,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #6",
      topic: "Image Restoration (Post-Midterm)",
      qEn: "Band-reject filters are used where the noise components are usually ..............",
      qAr: "تُستخدم فلاتر رفض النطاق (Band-reject) حيث تكون مكونات الضوضاء عادةً ..............",
      optionsEn: ["Rejected", "Known", "Unknown", "Taken"],
      optionsAr: ["مرفوضة", "معروفة الموقع/التردد (Known)", "غير معروفة", "مأخوذة"],
      answer: 1,
      expAr: "شابتر 5: تُستخدم فلاتر Band-reject لإزالة الضوضاء الدورية عندما يكون موقع مكونات الضوضاء معروفاً (Known) تقريباً في مجال التردد.",
      expEn: "Chapter 5: Band-reject filters are used to remove periodic noise when the general location of the noise components is known."
    },
    {
      id: "post_18",
      chapter: "post_midterm",
      section: "Ch.5",
      page: 165,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #7",
      topic: "Image Restoration (Post-Midterm)",
      qEn: "Frequencies in predefined neighborhood are rejected by ..............",
      qAr: "تُرفض الترددات الواقعة في جوار محدد مسبقاً بواسطة ..............",
      optionsEn: ["Notch filter", "High-pass filter", "Bandpass filter", "Max filter"],
      optionsAr: ["فلتر الشق (Notch filter)", "فلتر التمرير العالي", "فلتر تمرير النطاق", "فلتر Max"],
      answer: 0,
      expAr: "شابتر 5 (صفحة 165): فلتر Notch يرفض (أو يمرر) الترددات داخل جوار محدد مسبقاً حول تردد مركزي محدد.",
      expEn: "Chapter 5: A notch filter rejects (or passes) frequencies in predefined neighborhoods about a center frequency."
    },
    {
      id: "post_19",
      chapter: "post_midterm",
      section: "Ch.5",
      page: 156,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #8",
      topic: "Image Restoration (Post-Midterm)",
      qEn: "Filter that computes the average between min and max value is called ..............",
      qAr: "الفلتر الذي يحسب المتوسط الحسابي بين أصغر قيمة وأكبر قيمة يسمى ..............",
      optionsEn: ["max filter", "median filter", "midpoint filter", "alpha-trimmed mean filter"],
      optionsAr: ["فلتر Max", "فلتر Median", "فلتر نقطة المنتصف (midpoint filter)", "فلتر Alpha-trimmed"],
      answer: 2,
      expAr: "شابتر 5 (صفحة 156): فلتر Midpoint يحسب $\\hat{f}(x,y) = \\frac{1}{2}[\\max + \\min]$ ويعمل جيداً مع الضوضاء العشوائية مثل Gaussian و Uniform.",
      expEn: "Chapter 5: The midpoint filter computes the midpoint between the maximum and minimum values: (max + min) / 2."
    },
    {
      id: "post_20",
      chapter: "post_midterm",
      section: "Compression",
      page: 1,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #9",
      topic: "Image Compression (Post-Midterm)",
      qEn: "Image compression is comprised of ..............",
      qAr: "يتكون نظام ضغط الصور (Image compression) من ..............",
      optionsEn: ["Encoder", "All of these", "Decoder", "None of these"],
      optionsAr: ["المشفّر (Encoder)", "جميع ما سبق (All of these: Encoder & Decoder)", "فاك التشفير (Decoder)", "لا شيء مما سبق"],
      answer: 1,
      expAr: "يتكون نظام ضغط الصور من وحدتين رئيسيتين: المشفر (Encoder) وفاك التشفير (Decoder).",
      expEn: "An image compression system consists of two structural blocks: an encoder and a decoder."
    },
    {
      id: "post_21",
      chapter: "post_midterm",
      section: "Compression",
      page: 2,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #10",
      topic: "Image Compression (Post-Midterm)",
      qEn: "If pixels can be reconstructed without error, mapping is called ..............",
      qAr: "إذا أمكن إعادة بناء البكسلات بدون أي خطأ، يُسمى التحويل ..............",
      optionsEn: ["Reversible", "Temporal", "Irreversible", "None of these"],
      optionsAr: ["قابل للعكس (Reversible / Lossless)", "زمني", "غير قابل للعكس (Irreversible / Lossy)", "لا شيء مما سبق"],
      answer: 0,
      expAr: "في ضغط الصور: التحويل الذي يسمح باسترجاع البكسلات دون فقدان أو خطأ يسمى Reversible (Lossless).",
      expEn: "A mapping is called reversible if the original pixels can be reconstructed without error."
    },
    {
      id: "post_22",
      chapter: "post_midterm",
      section: "Compression",
      page: 2,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #11",
      topic: "Image Compression (Post-Midterm)",
      qEn: "Replication of pixels is called ..............",
      qAr: "تكرار البكسلات (Replication of pixels) يُعرف بـ ..............",
      optionsEn: ["spatial redundancy", "All of these", "temporal redundancy", "None of these"],
      optionsAr: ["الفائض المكاني (spatial redundancy)", "جميع ما سبق (All of these — نموذج البنك)", "الفائض الزمني (temporal redundancy)", "لا شيء مما سبق"],
      answer: 1,
      expAr: "في بنك الأسئلة (Part 3 #11): الإجابة المحددة هي **All of these** (لأن تكرار البكسلات المتجاورة داخل نفس الإطار يسبب Spatial redundancy، وتكرارها عبر الإطارات المتتالية في الفيديو يسبب Temporal redundancy).",
      expEn: "Question Bank Key: All of these (pixel replication causes spatial redundancy within a frame and temporal redundancy across video frames)."
    },
    {
      id: "post_23",
      chapter: "post_midterm",
      section: "Ch.6",
      page: 188,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #12",
      topic: "Image Segmentation (Post-Midterm)",
      qEn: "Step edge detection is between pixels over the distance of ..............",
      qAr: "يكون كشف الحافة السلمية (Step edge detection) بين بكسلات عبر مسافة قدرها ..............",
      optionsEn: ["1-pixel", "3-pixel", "2-pixel", "4-pixel"],
      optionsAr: ["1-pixel (بكسل واحد)", "3-pixel", "2-pixel", "4-pixel"],
      answer: 0,
      expAr: "شابتر 6: الحافة السلمية المثالية (Ideal step edge) تمثل انتقالاً مفاجئاً في الشدة عبر مسافة 1-pixel.",
      expEn: "Chapter 6: An ideal step edge represents an abrupt transition in intensity between two levels over a distance of 1-pixel."
    },
    {
      id: "post_24",
      chapter: "post_midterm",
      section: "Ch.6",
      page: 184,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #14",
      topic: "Image Segmentation (Post-Midterm)",
      qEn: "Discontinuity approach of image segmentation depends upon ..............",
      qAr: "يعتمد نهج عدم الاستمرارية (Discontinuity approach) في تقسيم الصور على ..............",
      optionsEn: ["low frequencies", "abrupt changes", "smooth changes", "contrast"],
      optionsAr: ["الترددات المنخفضة", "التغيرات المفاجئة في الشدة (abrupt changes)", "التغيرات الناعمة", "التباين"],
      answer: 1,
      expAr: "شابتر 6 (صفحة 184): تقسيم الصور المبني على عدم الاستمرارية يجزئ الصورة بناءً على التغيرات المفاجئة (Abrupt changes) في الشدة مثل النقاط والخطوط والحواف.",
      expEn: "Chapter 6: Discontinuity-based segmentation partitions an image based on abrupt changes in intensity (points, lines, and edges)."
    },
    {
      id: "post_25",
      chapter: "post_midterm",
      section: "Compression",
      page: 3,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #15",
      topic: "Image Compression (Post-Midterm)",
      qEn: "Information per source is called ..............",
      qAr: "متوسط المعلومات لكل مصدر (Information per source) يسمى ..............",
      optionsEn: ["Entropy", "Quantization", "Sampling", "Normalization"],
      optionsAr: ["الإنتروبيا (Entropy)", "التكميم", "أخذ العينات", "التطبيع"],
      answer: 0,
      expAr: "في نظرية المعلومات والضغط: الإنتروبيا (Entropy) تقيس متوسط كمية المعلومات لكل رمز صادر عن المصدر.",
      expEn: "Entropy measures the average information per source symbol."
    },
    {
      id: "post_26",
      chapter: "post_midterm",
      section: "Ch.6",
      page: 186,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #16",
      topic: "Image Segmentation (Post-Midterm)",
      qEn: "For line detection, we use a mask that is ..............",
      qAr: "لكشف الخطوط (Line detection) في التقسيم، نستخدم قناعاً من نوع ..............",
      optionsEn: ["Gaussian", "Ideal", "Laplacian", "Butterworth"],
      optionsAr: ["جاوس", "المثالي", "لابلاس (Laplacian)", "بتروورث"],
      answer: 2,
      expAr: "شابتر 6: بما أن استجابة المشتقة الثانية أقوى على الخطوط الرفيعة، يُستخدم قناع لابلاس (Laplacian / Second-derivative mask) في كشف النقاط والخطوط.",
      expEn: "Chapter 6: Line detection uses Laplacian (second-derivative) masks whose coefficients sum to zero."
    },
    {
      id: "post_27",
      chapter: "post_midterm",
      section: "Ch.6",
      page: 188,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #17",
      topic: "Image Segmentation (Post-Midterm)",
      qEn: "Second derivatives in image segmentation produce ..............",
      qAr: "تنتج المشتقات الثانية (Second derivatives) في تقسيم الصور ..............",
      optionsEn: ["Thick edges", "Fine edges", "Thin edges", "No edges"],
      optionsAr: ["حواف سميكة (المشتقة الأولى)", "حواف دقيقة (Fine edges)", "حواف رفيعة", "بلا حواف"],
      answer: 1,
      expAr: "بنك الأسئلة (Part 3 #17): المشتقات الثانية تبرز التفاصيل الدقيقة وتنتج Fine edges (مقارنة بالمشتقة الأولى التي تنتج Thick edges).",
      expEn: "Question Bank Part 3 #17: Second derivatives produce fine edges (and double edges on ramps)."
    },
    {
      id: "post_28",
      chapter: "post_midterm",
      section: "Ch.6",
      page: 188,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #18",
      topic: "Image Segmentation (Post-Midterm)",
      qEn: "Gradient of image is obtained through ..............",
      qAr: "يُحصل على ميل الصورة (Gradient) من خلال ..............",
      optionsEn: ["Differentiation", "Subtraction", "Summation", "Integration"],
      optionsAr: ["التفاضل (Differentiation)", "الطرح", "الجمع", "التكامل"],
      answer: 0,
      expAr: "شابتر 3 و 6: متجه الميل (Gradient) يعتمد على المشتقات المكانية من الرتبة الأولى أي التفاضل (Differentiation).",
      expEn: "The image gradient is computed using first-order spatial differentiation."
    },
    {
      id: "post_29",
      chapter: "post_midterm",
      section: "Ch.6",
      page: 198,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #19",
      topic: "Image Segmentation (Post-Midterm)",
      qEn: "Examples of region approach in segmentation are in ..............",
      qAr: "من أمثلة نهج المناطق (Region approach) في تقسيم الصور ..............",
      optionsEn: ["Region growing", "All of these", "Region splitting", "None of these"],
      optionsAr: ["نمو المناطق (Region growing)", "جميع ما سبق (All of these)", "تقسيم المناطق (Region splitting)", "لا شيء مما سبق"],
      answer: 1,
      expAr: "شابتر 6 (صفحات 198–199): يشمل التقسيم القائم على المناطق كلاً من Region Growing و Region Splitting and Merging.",
      expEn: "Chapter 6: Region-based segmentation methods include Region Growing and Region Splitting & Merging."
    },
    {
      id: "post_30",
      chapter: "post_midterm",
      section: "Compression",
      page: 4,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #20",
      topic: "Image Compression (Post-Midterm)",
      qEn: "Compressed image can be recovered back by ..............",
      qAr: "يمكن استرداد الصورة المضغوطة مرة أخرى عن طريق ..............",
      optionsEn: ["Image enhancement", "Image contrast", "Image decompression", "Image equalization"],
      optionsAr: ["تحسين الصورة", "تباين الصورة", "فك ضغط الصورة (Image decompression)", "تسوية الصورة"],
      answer: 2,
      expAr: "تُستعاد الصورة المضغوطة عن طريق عملية فك الضغط (Image decompression).",
      expEn: "A compressed image is reconstructed via image decompression (decoding)."
    },
    {
      id: "post_31",
      chapter: "post_midterm",
      section: "Compression",
      page: 4,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #21",
      topic: "Image Compression (Post-Midterm)",
      qEn: "Digital video is a sequence of ..............",
      qAr: "الفيديو الرقمي هو تتابع من ..............",
      optionsEn: ["Frames", "Pixels", "Matrix", "Coordinates"],
      optionsAr: ["الإطارات (Frames)", "البكسلات", "المصفوفة", "الإحداثيات"],
      answer: 0,
      expAr: "الفيديو الرقمي عبارة عن تتابع زمني من الصور الثابتة تسمى إطارات (Frames).",
      expEn: "Digital video is a sequence of still images called frames."
    },
    {
      id: "post_32",
      chapter: "post_midterm",
      section: "Compression",
      page: 4,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #22",
      topic: "Image Compression (Post-Midterm)",
      qEn: "Information is ..............",
      qAr: "المعلومات (Information) هي ..............",
      optionsEn: ["Data", "Meaningful data", "Raw data", "All of these"],
      optionsAr: ["بيانات", "بيانات ذات معنى (Meaningful data)", "بيانات خام", "كل ما سبق"],
      answer: 1,
      expAr: "في ضغط البيانات: البيانات (Data) هي الوسيلة التي تنقل بها المعلومات، أما المعلومات (Information) فهي البيانات ذات المعنى (Meaningful data).",
      expEn: "Data is the means by which information is conveyed; information is meaningful data."
    },
    {
      id: "post_33",
      chapter: "post_midterm",
      section: "Compression",
      page: 4,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #23",
      topic: "Image Compression (Post-Midterm)",
      qEn: "Every run-length code introduces new ..............",
      qAr: "كل كود في ترميز طول التتابع (Run-length code) يقدّم .............. جديدة.",
      optionsEn: ["Frames", "Matrix", "Pixels", "Intensities"],
      optionsAr: ["إطارات", "مصفوفة", "بكسلات", "شدات إضاءة (Intensities)"],
      answer: 3,
      expAr: "في ترميز Run-length encoding (RLE)، يُخزن كل تتابع من نفس اللون كزوج (القيمة/الشدة + عدد التكرارات)، لذا كل كود جديد يقدم شدة إضاءة (Intensities) جديدة.",
      expEn: "Each run-length pair specifies a new intensity value (run value) and its run length."
    },
    {
      id: "post_34",
      chapter: "post_midterm",
      section: "Compression",
      page: 4,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #24",
      topic: "Image Compression (Post-Midterm)",
      qEn: "In the coding redundancy technique, we use ..............",
      qAr: "في تقنية التخلص من فائض الترميز (Coding redundancy)، نستخدم ..............",
      optionsEn: ["Fixed length code", "All of these", "Variable length code", "None of these"],
      optionsAr: ["كود ثابت الطول", "جميع ما سبق (All of these)", "كود متغير الطول (مثل هوفمان)", "لا شيء مما سبق"],
      answer: 1,
      expAr: "بنك الأسئلة (Part 3 #24): يُدرس في Coding redundancy مقارنة الكود ثابت الطول (Fixed-length code) بالكود متغير الطول (Variable-length code مثل Huffman).",
      expEn: "Question Bank Part 3 #24: Coding redundancy compares fixed-length codes and variable-length codes (All of these)."
    },
    {
      id: "post_35",
      chapter: "post_midterm",
      section: "Compression",
      page: 4,
      category: "theory",
      source: "past_exam",
      examRef: "Question Bank Part 3 #25",
      topic: "Image Compression (Post-Midterm)",
      qEn: "Information ignored by the human eyes represents ..............",
      qAr: "المعلومات التي تتجاهلها العين البشرية تمثل ..............",
      optionsEn: ["Coding redundancy", "Temporal redundancy", "Spatial redundancy", "Irrelevant information"],
      optionsAr: ["فائض الترميز", "الفائض الزمني", "الفائض المكاني", "معلومات غير ذات صلة (Irrelevant information)"],
      answer: 3,
      expAr: "المعلومات البصرية التي لا تدركها أو تتجاهلها العين البشرية (Psychovisual redundancy) تُعرف في الكتاب باسم Irrelevant information.",
      expEn: "Information ignored by the human visual system (psychovisual redundancy) is termed irrelevant information."
    }
  ];

  // Filter out any accidental ID collisions before pushing
  const existingIds = new Set(window.DIP_QUESTIONS.map(q => q.id));
  [...pastMidtermQuestions, ...postMidtermQuestions].forEach(q => {
    if (!existingIds.has(q.id)) {
      window.DIP_QUESTIONS.push(q);
      existingIds.add(q.id);
    }
  });
})();
