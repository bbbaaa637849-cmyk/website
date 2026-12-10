# Chapter 2: Digital Image Fundamentals
@meta ص 22–44 | الوزن: متوسط، فيه معادلة التخزين والـ adjacency والـ interpolation

## 1) الحساسات (Sensors) 🟠 ص 22–26

كل الأنواع فكرتها واحدة: **طاقة داخلة → جهد كهربي (voltage) → digitizing**.

| الترتيب | محتاج حركة؟ | الاستخدام |
|---|---|---|
| **Single sensing element** (photodiode) | في **الاتجاهين** x و y | high-precision scanning (drum) |
| **Sensor strip (line)** | في اتجاه واحد **عمودي** على الشريط | تصوير جوي، ولو الشريط **ring** يبقى CAT (مقاطع) |
| **Sensor array** (CCD) | **مفيش حركة** | الكاميرات الرقمية |

- حط **filter** قدام الحساس عشان تزود الـ **selectivity**.
- خرج الـ CCD متناسب مع **integral** الطاقة الضوئية. عشان كده نقدر نقلل الضوضاء لو سبناه يجمع الضوء دقايق أو ساعات (ص 25).
- الـ array ميزته الأساسية: صورة كاملة مرة واحدة.

### نموذج تكوين الصورة ص 26
$$0 \le f(x,y) < \infty$$
الصورة ليها مكونين: **illumination** (الضوء الواقع على المشهد) و **reflectance** (اللي الأجسام بتعكسه).

## 2) Sampling & Quantization 🔴 ص 26–28

:::exam اكتبها كده
Converting a continuous image to digital form needs two processes. **Sampling** = digitizing the **coordinate** values. **Quantization** = digitizing the **amplitude** (intensity) values.
:::

- جودة الصورة بتعتمد على عدد الـ samples وعدد الـ levels، **وكمان محتوى الصورة** (ص 28).
- دقة الـ quantization بتتأثر جداً بالـ **noise** في الإشارة (ص 27).
- مين بيحدد الـ sampling؟ الـ single: عدد خطوات الحركة. الـ strip: عدد الحساسات في اتجاه والحركة في التاني. الـ array: عدد الحساسات في الاتجاهين.

## 3) تمثيل الصورة والتخزين 🔴 ص 28–32

**3 طرق للتمثيل** (Fig. 2.7): surface plot، صورة معروضة (intensity array)، ومصفوفة أرقام. المصفوفة هي اللي الكمبيوتر بيستخدمها.

- الأصل (origin) **فوق على الشمال**، و$x$ **لتحت** (الصفوف) و$y$ **لليمين** (الأعمدة).
- المركز = $(\lfloor M/2\rfloor, \lfloor N/2\rfloor)$. مثال ص 31: صورة 1023×1024 مركزها **(511, 512)**.

$$L = 2^k \qquad b = M\times N\times k \qquad (M=N):\; b = N^2k$$

القيم من $0$ لـ $L-1$. صورة بـ 256 مستوى اسمها **8-bit image**.

- **Dynamic range**: أقل وأعلى intensity يقدر النظام يمثلهم.
- **Contrast** = **الفرق** بين أعلى وأقل intensity. **Contrast ratio** = **النسبة** بينهم.
- low dynamic range ← صورة باهتة (dull, washed-out gray).

:::solve مسائل التخزين
**(أ)** صورة 512×512 بـ 256 مستوى: $k=8$، يبقى $b = 512\times512\times8 = 2{,}097{,}152$ bits = 262,144 bytes.

**(ب)** نفس الحجم بالأنواع (ص 38–39): binary = 32,768 bytes، grayscale = 262,144 bytes، RGB = 786,432 bytes.

**(ج)** لو عندك 64 مستوى يبقى $k = 6$ لأن $2^6=64$.
:::

## 4) Spatial vs Intensity Resolution 🔴 ص 32–36

| | Spatial resolution | Intensity resolution |
|---|---|---|
| التعريف | أصغر **تفصيلة** نقدر نميزها | أصغر **تغير في الـ intensity** نقدر نميزه |
| القياس | line pairs أو **dpi** (لازم وحدة مسافة) | عدد **البتات** |
| لما تقل | تفاصيل ضايعة وحواف مكسرة | **False contouring** |

:::trap تركة
"الصورة 1024×1024 resolution" جملة **ناقصة** من غير أبعاد مكانية (ص 32). ورقم 300 dpi هو الحد الأدنى المعتاد لطباعة الكتب (ص 33).
:::

- **False contouring** (ص 34): خطوط رفيعة زي خطوط الكنتور بتظهر في **المناطق الناعمة** بسبب **قلة عدد الـ intensity levels**. بتبقى مزعجة عند **16 مستوى أو أقل**. في مثال الـ CT: 128 و64 شبه الأصل، و32 بدأ يبان خفيف، و16 واضح.

## 5) أنواع الصور 🟠 ص 36–39

| النوع | bits/pixel | مثال |
|---|---|---|
| Binary | 1 | نصوص، بصمات، رسومات معمارية |
| Grayscale | 8 (من 0 لـ 255) | X-rays |
| True color (RGB) | 24 | $256^3 = 16{,}777{,}216$ لون |
| Indexed | index + color map | GIF (لحد 256 لون) |

في الـ **indexed**: قيمة الـ pixel **مش لون**، دي عنوان في جدول الألوان (palette).

## 6) Interpolation 🔴 ص 39–41

:::exam التعريف
**Interpolation** is the process of using **known data to estimate values at unknown locations**. It is used in zooming, shrinking, rotating and geometric correction.
:::

| | Nearest neighbor | Bilinear | Bicubic |
|---|---|---|---|
| كام جار؟ | **1** | **4** | **16** |
| المعادلة | قيمة أقرب pixel | $v=ax+by+cxy+d$ | $v=\sum_{i=0}^{3}\sum_{j=0}^{3}a_{ij}x^iy^j$ |
| النتيجة | سريع، بس بيكسر **الحواف المستقيمة** | أحسن بكتير، بزيادة حسابات بسيطة | الأحسن في التفاصيل الدقيقة، مستخدم في Photoshop |

:::solve مثال Bilinear صغير (للفهم)
أربع جيران: $f(0,0)=10$، $f(0,1)=20$، $f(1,0)=30$، $f(1,1)=40$. عند $(0,0)$: $d=10$. من $(1,0)$: $a=20$. من $(0,1)$: $b=10$. من $(1,1)$: $20+10+c+10=40$ يبقى $c=0$.

عند $(0.5,0.5)$: $v=20(0.5)+10(0.5)+0+10=25$.
:::

## 7) العلاقات بين الـ pixels 🔴 ص 41–44

- $N_4(p)$: فوق وتحت ويمين وشمال. $N_D(p)$: الأربع أقطار. $N_8(p)=N_4\cup N_D$.
- الـ neighborhood **closed** لو فيه $p$ نفسها، و**open** لو من غيرها.

| Adjacency | الشرط (والقيمتين من $V$) |
|---|---|
| 4 | $q\in N_4(p)$ |
| 8 | $q\in N_8(p)$ |
| **m (mixed)** | $q\in N_4(p)$، **أو** $q\in N_D(p)$ **و** $N_4(p)\cap N_4(q)$ مفيهوش أي pixel قيمته من $V$ |

@fig adj

**ليه اخترعوا الـ m؟** عشان نشيل **الغموض** (ambiguity) بتاع الـ 8-adjacency: ممكن يبقى فيه طريقين بين نفس النقطتين. الـ m بيسيب طريق واحد.

- **Path** طوله $n$، ولو البداية = النهاية يبقى **closed**.
- **Region** = مجموعة pixels **connected**. منطقتين **adjacent** لو **اتحادهم** connected، وإلا **disjoint**.
- **Foreground** = كل المناطق. **Background** = المكمل بتاعهم.
- **Boundary** = نقط المنطقة اللي ليها جار واحد على الأقل من الخلفية (ده الـ **inner** border). الـ **outer** border في الخلفية، وخوارزميات التتبع بتستخدمه عشان **يضمن closed path**.

| | Boundary | Edge |
|---|---|---|
| المفهوم | **Global** | **Local** |
| الأساس | closed path حوالين منطقة | derivative أكبر من threshold عند نقطة |

## تركات الشابتر

- ص 39 مكتوب "521 x 512" وهي **512 × 512**.
- ص 43 بيقول "Fig. 2.12(e)" والمقصود **Fig. 2.16(e)**.
- الـ contrast **فرق** مش نسبة. النسبة اسمها contrast **ratio**.

## اسأل نفسك

1. عندك صورة 100×200 بـ 16 مستوى، كام bit؟ ← *$k=4$، يبقى 80,000 bits.*
2. ليه $L$ دايماً قوة للـ 2؟ ← *بسبب الـ storage والـ quantizing hardware (ص 31).*
3. الـ bicubic بيحل كام معادلة؟ ← *16 معادلة في 16 مجهول.*
4. إيه اللي بيسبب false contouring؟ ← *عدد levels مش كفاية في مناطق ناعمة.*
5. الفرق بين inner و outer border؟ ← *الأول جوه المنطقة، والتاني في الخلفية وبيضمن closed path.*
