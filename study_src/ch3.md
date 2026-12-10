# Chapter 3: Intensity Transformations & Spatial Filtering
@meta ص 45–92 | الوزن: عالي. جه منه 5 أسئلة في Quiz 1، كلهم من الـ Sharpening (ص 75–89)

## 1) الفكرة الأساسية 🟠 ص 45–47

$$g(x,y)=T[f(x,y)]$$

$T$ عملية على **neighborhood** حوالين النقطة. لو الـ neighborhood حجمه **1×1** يبقى $s=T(r)$ واسمها **intensity transformation** (أو point processing). لو أكبر يبقى **spatial filtering** (neighborhood processing).

- **Spatial domain** = شغل مباشر على الـ pixels. **Transform domain** = نحول، نشتغل، نرجع بالعكس.

## 2) التحويلات الأساسية 🔴 ص 47–53

@fig trans

| التحويل | المعادلة | بيعمل إيه | مثال المذكرة |
|---|---|---|---|
| **Negative** | $s=L-1-r$ | يقلب الصورة. يظهر تفاصيل بيضا أو رمادي جوه مناطق سودا كبيرة | mammogram |
| **Log** | $s=c\log(1+r)$ | **يوسع الغوامق** ويضغط الفواتح. بيضغط الـ dynamic range | Fourier spectrum (المدى بقى من 0 لـ 6.2) |
| **Power-law** | $s=c\,r^{\gamma}$ | $\gamma<1$ يفتّح، $\gamma>1$ يغمّق، $\gamma=c=1$ identity | MRI بـ $\gamma=0.4$، وصورة جوية بـ $\gamma=3,4,5$ |

**Gamma correction** (ص 50): شاشات الـ CRT بتستجيب بـ power law بأس من 1.8 لـ 2.5، فالصورة بتطلع **أغمق** من المطلوب. الحل: نجهز الصورة قبل العرض بـ $s=r^{1/2.5}=r^{0.4}$.

:::trap تركة
$\gamma$ أقل من 0.3 في مثال الـ MRI بيقلل الـ contrast وبتبقى washed-out (ص 51). يعني "كل ما نقلل gamma أحسن" **غلط**.
:::

:::solve مسألة
صورة 8-bit. $r=50$: الـ negative = $255-50=205$. ولو normalized $r=0.25$ بـ $\gamma=0.5$: $s=0.25^{0.5}=0.5$، يعني فتحت. وبـ $\gamma=2$: $s=0.0625$، يعني غمقت.
:::

## 3) Piecewise linear 🟠 ص 53–58

الميزة: الشكل ممكن يبقى معقد زي ما نحب. العيب: **محتاج مدخلات كتير من المستخدم**.

**أ) Contrast stretching** بنقطتين $(r_1,s_1)$ و$(r_2,s_2)$:
- $r_1=s_1$ و $r_2=s_2$ ← مفيش تغيير.
- $r_1=r_2$، $s_1=0$، $s_2=L-1$ ← **thresholding** (صورة binary).
- stretching كامل: $(r_{min},0)$ و$(r_{max},L-1)$.
- شرط $r_1\le r_2$ و$s_1\le s_2$ عشان الدالة تفضل **single valued و monotonically increasing** ومايظهرش artifacts.

**ب) Intensity-level slicing** (ص 54–55): إبراز مدى معين. طريقتين: **binary** (المدى أبيض والباقي أسود)، أو **نفتح المدى ونسيب الباقي زي ما هو**.

**ج) Bit-plane slicing** (ص 55–58): صورة 8-bit = 8 صور binary. الـ plane 8 هو الأعلى قيمة (MSB).
- الـ 4 العليا فيها معظم الشكل، والسفلى فيها التفاصيل الدقيقة.
- الـ plane 8 = threshold: من 0 لـ 127 ← 0، ومن 128 لـ 255 ← 1.
- الرجوع: اضرب الـ plane رقم $n$ في $2^{n-1}$ واجمع.
- تخزين أعلى 4 planes = **توفير 50%** بجودة مقبولة.

:::solve مسألة ص 56
194 بالـ binary = **11000010** ($128+64+2$). يعني الـ planes 8 و7 و2 فيها 1 والباقي 0. لو رجعنا الصورة من plane 8 و7 بس تبقى القيمة 192، وأقصى عدد levels ممكن = 4 فهتظهر false contouring.
:::

## 4) Histogram 🔴 ص 58–63

$$h(r_k)=n_k \qquad p(r_k)=\frac{n_k}{MN}\quad(\text{مجموعهم}=1)$$

صورة غامقة: الـ bins متجمعة على الشمال. فاتحة: على اليمين. low contrast: histogram **ضيق**. high contrast: واسع وموزع.

**Histogram equalization**:
$$s_k=T(r_k)=(L-1)\sum_{j=0}^{k}p_r(r_j)$$

هي الـ **CDF** مضروبة في $(L-1)$. في المستمر الناتج بيبقى **uniform** PDF بقيمة $\frac{1}{L-1}$. في المتقطع **مش** بيبقى flat بالظبط.

:::solve Example 3.4 (ص 61–62): صورة 64×64 و L = 8
| $r_k$ | $n_k$ | $p_r$ | مجموع تراكمي | ×7 | $s_k$ |
|---|---|---|---|---|---|
| 0 | 790 | 0.19 | 0.19 | 1.33 | **1** |
| 1 | 1023 | 0.25 | 0.44 | 3.08 | **3** |
| 2 | 850 | 0.21 | 0.65 | 4.55 | **5** |
| 3 | 656 | 0.16 | 0.81 | 5.67 | **6** |
| 4 | 329 | 0.08 | 0.89 | 6.23 | **6** |
| 5 | 245 | 0.06 | 0.95 | 6.65 | **7** |
| 6 | 122 | 0.03 | 0.98 | 6.86 | **7** |
| 7 | 81 | 0.02 | 1.00 | 7.00 | **7** |

النتيجة: **5 مستويات بس** {1, 3, 5, 6, 7}. عند 6 فيه $656+329=985$ pixel، وعند 7 فيه $245+122+81=448$.
:::

## 5) Spatial filtering 🔴 ص 63–70

الـ linear filter = **sum of products** بين الـ kernel والصورة. أسماء الـ kernel: **mask, template, window**. دايماً حجمه فردي: $m=2a+1$، $n=2b+1$.

| | Correlation | Convolution |
|---|---|---|
| الخطوة | حرّك الـ kernel واجمع حاصل الضرب | **لف الـ kernel 180°** الأول، وبعدين نفس الشغل |
| المعادلة | $\sum_s\sum_t w(s,t)f(x+s,y+t)$ | $\sum_s\sum_t w(s,t)f(x-s,y-t)$ |
| مع unit impulse | نسخة **ملفوفة 180°** من الـ kernel | **نفس** الـ kernel |
| Commutative / associative | **لأ** | آه |

- الـ kernel متماثل حوالين مركزه؟ يبقى الاتنين **نفس النتيجة**.
- Padding: $(m-1)/2$ صفوف و$(n-1)/2$ أعمدة. للـ **full**: $(m-1)$ و$(n-1)$.

:::solve 1-D (ص 66–67)
$w=[1\;2\;4\;2\;8]$ و$f$ فيها 1 واحد. الـ correlation طلع **8 2 4 2 1** (مقلوب)، والـ convolution طلع **1 2 4 2 8** (زي ما هو).
:::

## 6) Smoothing (Lowpass) 🟠 ص 70–75

بيقلل الانتقالات الحادة ← **noise reduction**، بس بيعمل blur للحواف. استخداماته كمان: قبل الـ resampling لتقليل الـ aliasing، وإزالة التفاصيل غير المهمة، وتنعيم الـ false contours.

| | Box | Gaussian |
|---|---|---|
| القيم | كلها متساوية $\frac{1}{mn}$ | تقل كل ما نبعد عن المركز |
| Separable | آه (rank = 1) | آه |
| Isotropic | **لأ**، بيفضل الاتجاهات المتعامدة | **آه** |
| عيب/ميزة | تقريب وحش لعدسة مش مظبوطة | محتاج kernel **أكبر** لنفس الـ blur |

$$w(s,t)=K\,e^{-\frac{s^2+t^2}{2\sigma^2}} \qquad \text{size} \approx 6\sigma\times6\sigma \;(\text{أقرب رقم فردي})$$

**ليه نقسم على المجموع (normalize)؟** (ص 71) **أولاً** المنطقة الثابتة تفضل بنفس قيمتها. **ثانياً** مجموع الـ pixels قبل وبعد واحد، يعني **مفيش bias**.

- $\sigma=7$ ← $6\times7=42$ ← الـ kernel **43×43**. لو كبرناه 85×85 مفيش فرق يتشاف (أقصى فرق 0.75).
- الـ **zero padding** بيعمل **إطار غامق** حوالين الصورة، وكل ما الـ kernel كبر الإطار عرض.

## 7) Sharpening 🔴🔴 ص 75–89 (أهم جزء في الشابتر)

المنطق: الـ averaging زي **integration**، يبقى الـ sharpening زي **differentiation**. الـ derivative بيقوي الحواف **والضوضاء كمان**، ويضعف المناطق الهادية.

### المشتقات (Q14 في الكويز: "defined in terms of differences")

$$\frac{\partial f}{\partial x}=f(x+1)-f(x) \qquad \frac{\partial^2 f}{\partial x^2}=f(x+1)+f(x-1)-2f(x)$$

| | First derivative | Second derivative |
|---|---|---|
| منطقة ثابتة | **zero** | **zero** |
| بداية step أو ramp | nonzero | nonzero عند **البداية والنهاية** |
| على طول الـ ramp | **nonzero** | **zero** |
| شكل الحافة | **thick** | **double edge** سُمكها pixel، بينهم أصفار |
| الأنسب لـ | إبراز الحواف والعيوب | **sharpening** والتفاصيل الدقيقة، وعملياته أقل |

@fig deriv

الـ second derivative **بيغير إشارته** عند بداية ونهاية الـ step، ومن هنا جه الـ **zero crossing**.

### Laplacian (Q5 و Q12 في الكويز)

$$\nabla^2f=f(x+1,y)+f(x-1,y)+f(x,y+1)+f(x,y-1)-4f(x,y)$$

@masks 0,1,0;1,-4,1;0,1,0|(a) 90° ~ 1,1,1;1,-8,1;1,1,1|(b) 45° ~ 0,-1,0;-1,4,-1;0,-1,0|(c) ~ -1,-1,-1;-1,8,-1;-1,-1,-1|(d)

$$g(x,y)=f(x,y)+c\,\nabla^2f(x,y)\qquad c=\begin{cases}-1 & \text{المركز سالب (a), (b)}\\ +1 & \text{المركز موجب (c), (d)}\end{cases}$$

- هو **أبسط isotropic derivative operator**، وهو **linear**.
- (a) isotropic كل 90°، و(b) كل 45° لأنه ضاف الأقطار، وعشان كده **أقوى sharpening**.
- مجموع المعاملات **صفر** ← المنطقة الثابتة تطلع صفر.
- الصورة الناتجة فيها قيم سالبة: العرض بيقصها (أسود). لو عملنا لها scaling تطلع **رمادي**.

:::solve مسألة Laplacian
الجيران: فوق 10، تحت 10، يمين 10، شمال 10، والمركز 20. بالـ mask (a): $\nabla^2f=40-80=-40$. وبما إن المركز سالب $c=-1$: $g=20-(-40)=60$. النقطة زاد تباينها.
:::

### Unsharp masking و Highboost 🔴 ص 82–84

1. **Blur** الصورة الأصلية ← $\bar f$
2. **اطرح**: $g_{mask}=f-\bar f$
3. **اجمع**: $g=f+k\,g_{mask}$

- $k=1$ ← **unsharp masking**. $k>1$ ← **highboost filtering**. $k<1$ ← بيقلل تأثير الـ mask.
- الـ mask شبه نتيجة الـ **second-order derivative**.
- لو $k$ كبير: قيم سالبة ← **dark halos** حوالين الحواف. في المثال $k=4.5$ كان على الحد.

@fig unsharp

:::trap غلطة مطبعية ص 83
مكتوب "Choosing k = 1 reduces the contribution" والصح **k < 1**.
:::

### Gradient (Q3 و Q10 في الكويز) 🔴 ص 85–88

$$\nabla f=\begin{bmatrix}g_x\\g_y\end{bmatrix}=\begin{bmatrix}\partial f/\partial x\\\partial f/\partial y\end{bmatrix}\qquad M(x,y)=\sqrt{g_x^2+g_y^2}\approx|g_x|+|g_y|$$

الـ gradient vector **بيشاور على اتجاه أكبر معدل تغير**. و$M(x,y)$ اسمها **gradient image** بنفس حجم الصورة.

| | مكونات الـ gradient ($g_x,g_y$) | الـ magnitude ($M$) |
|---|---|---|
| Linear؟ | **آه** | **لأ** (تربيع وجذر) |
| Rotation invariant؟ | **لأ** | **آه** |

**Roberts** (2×2، cross differences): $g_x=z_9-z_5$ و $g_y=z_8-z_6$

**Sobel** (3×3):
$$g_x=(z_7+2z_8+z_9)-(z_1+2z_2+z_3)\qquad g_y=(z_3+2z_6+z_9)-(z_1+2z_4+z_7)$$

@masks -1,-2,-1;0,0,0;1,2,1|Sobel gx ~ -1,0,1;-2,0,2;-1,0,1|Sobel gy ~ -1,0;0,1|Roberts gx ~ 0,-1;1,0|Roberts gy

- **ليه الـ 2 في النص؟** عشان **smoothing** بإننا ندي أهمية أكتر للنقطة الوسطى.
- ليه بنفضل الأحجام الفردية؟ عشان ليها **مركز تماثل** صحيح.
- التطبيق: **industrial inspection**، زي عيوب العدسة اللاصقة (ص 88–89). بيبرز العيوب ويشيل الخلفية البطيئة التغير.

## 8) من Lowpass لباقي الفلاتر 🟠 ص 89–90

- **Highpass** = $1-$ lowpass في التردد = **unit impulse − lowpass kernel** في المكان.
- **Bandreject** = lowpass + highpass بترددات قطع مختلفة.
- **Bandpass** = $1-$ bandreject.

## 9) Order-statistic (Nonlinear) 🔴 ص 90–92

الـ **median**: رتّب القيم وخد النص. ممتاز مع **salt-and-pepper**، وبـ **blur أقل** من الـ linear filter بنفس الحجم. الـ **max** (percentile 100) يجيب ألمع نقطة، والـ **min** (percentile 0) أغمق نقطة.

في 3×3 الـ median هو الرقم **الخامس**، وفي 5×5 الرقم **13**. ومجموعات النقط المعزولة اللي مساحتها أقل من $m^2/2$ بيشيلها.

:::solve مثال ص 91
(10, 20, 20, 20, 15, 20, 20, 25, 100) ← مرتبة: 10, 15, 20, 20, **20**, 20, 20, 25, 100 ← الـ median = **20**. بالمقارنة المتوسط = 27.8 لأن الـ 100 شدته.
:::

## اسأل نفسك

1. ليه بنستخدم second derivative للـ sharpening؟ ← *بيقوي التفاصيل الدقيقة أكتر، وعملياته أقل.*
2. لو الـ Laplacian مركزه −8، $c$ بكام؟ ← *−1.*
3. إيه اللي يحصل لو ضربنا $k=4.5$؟ ← *highboost، وممكن يظهر dark halos.*
4. convolution مع impulse بيدي إيه؟ ← *نسخة طبق الأصل من الـ kernel مكان الـ impulse.*
5. مين linear: $g_x$ ولا $M$؟ ← *$g_x$.*
6. ليه مجموع معاملات الـ smoothing = 1 والـ derivative = 0؟ ← *عشان المنطقة الثابتة تفضل زي ما هي في الأول، وتبقى صفر في التاني.*
7. الفرق بين $L-1$ و $L$ في معادلة الـ negative؟ ← *$s=L-1-r$. لو كتبت $L-r$ تبقى وقعت في الاختيار الغلط.*
