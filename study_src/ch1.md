# Chapter 1: Introduction
@meta ص 6–21 | الوزن: خفيف، بس منه أسئلة تعريفات ومقارنات سهلة

## 1) يعني إيه Digital Image؟ 🔴 ص 6

الصورة دالة في متغيرين $f(x,y)$: المكان هو $(x,y)$، والقيمة هي شدة الإضاءة (intensity أو gray level) في المكان ده. امتى نقول عليها **رقمية**؟ لما $x$ و$y$ وقيم $f$ التلاتة يبقوا **محدودين ومتقطعين** (finite, discrete).

:::exam اكتبها كده
A **digital image** is a 2-D function $f(x,y)$ in which the coordinates $x, y$ and the intensity values are all **finite and discrete**. Its elements are called **pixels** (also *picture elements, image elements, pels*). **Digital image processing** means processing such images with a digital computer.
:::

## 2) المستويات التلاتة للمعالجة 🔴 ص 7

| Level | Input | Output | أمثلة |
|---|---|---|---|
| **Low** | image | **image** | noise reduction, contrast enhancement, sharpening |
| **Mid** | image | **attributes** (edges, contours, identity of objects) | segmentation, description, classification |
| **High** | recognized objects | معنى ("making sense") | image analysis, cognitive functions |

الفرق كله في **نوع الخرج**. لو سألك عن الـ Sobel يبقى low أو mid؟ خد بالك: الـ segmentation نفسها mid-level لأن خرجها أجزاء وصفات مش صورة محسّنة.

- الـ **Image analysis** (أو image understanding) واقعة في النص بين image processing و computer vision. مفيش حدود قاطعة بينهم.
- الـ **Computer vision** هدفها تقلد نظر الإنسان، وهي فرع من الـ AI.

## 3) مصادر الصور (EM spectrum) 🟠 ص 8–12

الترتيب من **أعلى طاقة لأقل طاقة** (Fig. 1.1): Gamma → X-ray → Ultraviolet → Visible → Infrared → Microwaves → Radio. الحزم مش منفصلة، بتدخل في بعضها بالتدريج. والـ photon هو حزمة الطاقة.

| النوع | بيستخدم في | الفكرة |
|---|---|---|
| **Gamma** | nuclear medicine, astronomy | المريض بياخد **radioactive isotope** بيطلع gamma وهو بيتحلل |
| **PET** | tumors (3-D) | النظير بيطلع **positron**، يقابل إلكترون، الاتنين يفنوا ويطلع **شعاعين gamma** |
| **X-ray** | medical, industry, astronomy | X-ray tube: الـ cathode يسخن، الإلكترونات تجري للـ anode الموجب |
| **Ultraviolet** | fluorescence microscopy | الفوتون يرفع الإلكترون لمستوى أعلى، وهو راجع يطلع ضوء **مرئي** بطاقة أقل |
| **Visible / Infrared** | microscopy, satellites | أوسع استخدام. الـ Infrared غالباً معاه visible (Nighttime Lights) |

:::trap تركة
الفرق بين PET والـ X-ray tomography (ص 9): المبدأ واحد، بس الـ PET **مالوش مصدر أشعة خارجي**. المصدر جوه جسم المريض.
:::

## 4) الخطوات الأساسية (Fig. 1.7) 🔴 ص 15–18

احفظهم بالترتيب ده. **الأولانيين خرجهم صور، والباقي خرجهم صفات**:

1. **Image acquisition**: أول خطوة، وممكن يبقى فيها preprocessing زي scaling.
2. **Filtering & enhancement**: نخلي الصورة **أنسب لتطبيق معين**. كلمة *specific* هي المهمة.
3. **Restoration**: تحسين برضه بس **objective**، مبني على نموذج رياضي للتلف.
4. **Color image processing**
5. **Wavelets**: تمثيل الصورة بدرجات resolution مختلفة.
6. **Compression**: تقليل التخزين أو الـ bandwidth (زي JPEG).
7. **Morphological processing**: أدوات لاستخراج مكونات تفيد في وصف الشكل. من هنا بيبدأ التحول لـ **attributes**.
8. **Segmentation**: تقسيم الصورة لأجزائها. من **أصعب** المهام.
9. **Feature extraction** = **detection** (نلاقي الـ feature) + **description** (نديها أرقام).
10. **Pattern classification**: ندي الـ object اسم (label) زي "vehicle".

وكل ده حواليه **Knowledge base**: بتوجه كل مرحلة **وبتتحكم في التفاعل بين المراحل**. والرسمة **مش** معناها إن كل صورة لازم تعدي على كل الخطوات.

### Enhancement vs Restoration 🔴 ص 16 و142

| | Enhancement | Restoration |
|---|---|---|
| الطبيعة | **Subjective** | **Objective** |
| الأساس | ذوق المشاهد | mathematical / probabilistic models للتلف |
| فيه نظرية عامة؟ | لأ، problem-oriented | آه، نمذجة التلف وتطبيق العكس |
| الحكم | عين المشاهد | قربها من الصورة الأصلية |

## 5) مكونات النظام (Fig. 1.8) 🟠 ص 18–21

- **Sensing** محتاج حاجتين: **physical sensor** (بيحس بالطاقة) + **digitizer** (يحول خرجه لأرقام).
- **Specialized hardware**: الـ digitizer + **ALU** بيشتغل على الصورة كلها بالتوازي. أهم ميزة فيه **السرعة**، واسمه front-end subsystem. مثال: averaging للفيديو بسرعة 30 frames/s لتقليل الضوضاء.
- **Computer** من PC لحد supercomputer، و**Software** زي MATLAB Image Processing Toolbox.
- **Mass storage** تلات أنواع: **short-term** (وقت المعالجة)، **on-line** (استرجاع سريع)، **archival** (نادر الاستخدام).
- **Displays**، و**Hardcopy** (الـ film أعلى resolution، والورق الأنسب للكتابة)، و**Network/Cloud** (العامل الأساسي فيها هو الـ **bandwidth**).

:::solve مسألة سريعة (ص 20)
صورة 1024×1024 وكل pixel 8 بت، محتاجة كام من غير ضغط؟
$$1024\times1024\times 8 \text{ bits} = 1{,}048{,}576 \text{ bytes} \approx 1 \text{ MB}$$
:::

## اسأل نفسك

1. إيه اللي لازم يبقى discrete عشان الصورة تبقى digital؟ ← *المكان $x,y$ وقيم الـ intensity.*
2. ليه مفيش general theory للـ enhancement؟ ← *لأنه بيعتمد على التطبيق وعلى حكم المشاهد.*
3. الـ digitizer بيعمل إيه؟ ← *يحول خرج الـ physical sensor لصورة رقمية.*
4. الـ feature extraction من إيه؟ ← *detection + description.*
5. إيه دور الـ knowledge base غير التوجيه؟ ← *تتحكم في التفاعل بين الـ modules.*
