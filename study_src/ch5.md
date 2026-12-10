# Chapter 5: Image Restoration and Reconstruction
@meta ص 142–179 | ماجاش في Quiz 1، بس مليان معادلات وخطوات ومقارنات من نوع أسئلة الدكتور

## 1) نموذج التلف والاستعادة 🔴 ص 142–143

@fig model

$$g(x,y)=(h\star f)(x,y)+\eta(x,y)\qquad G(u,v)=H(u,v)F(u,v)+N(u,v)$$

- $f$ الأصلية، $h$ دالة التلف (degradation)، $\eta$ الضوضاء (additive)، $g$ الصورة التالفة، $\hat f$ التقدير.
- **شرط المعادلة:** التلف **linear** و **position-invariant**.
- كل ما عرفنا أكتر عن $H$ و$\eta$ ← $\hat f$ أقرب لـ $f$.

:::exam الفرق عن Enhancement (ص 142)
Enhancement is largely a **subjective** process. Restoration is mostly **objective**: it uses **a priori knowledge** of the degradation, **models** it, and applies the **inverse process** to recover the original image.
:::

## 2) أنواع الضوضاء 🔴 ص 143–150

**المصادر:** وقت الـ **acquisition** (الإضاءة وحرارة الحساس) و/أو الـ **transmission** (تداخل في القناة، زي البرق على wireless).

@fig noise

| النوع | PDF | Mean | Variance | بييجي منين |
|---|---|---|---|---|
| **Gaussian** | $\frac{1}{\sqrt{2\pi}\sigma}e^{-(z-\bar z)^2/2\sigma^2}$ | $\bar z$ | $\sigma^2$ | electronic circuits، إضاءة ضعيفة، حرارة |
| **Rayleigh** | $\frac2b(z-a)e^{-(z-a)^2/b}$, $z\ge a$ | $a+\sqrt{\pi b/4}$ | $\frac{b(4-\pi)}{4}$ | range imaging |
| **Erlang (Gamma)** | $\frac{a^bz^{b-1}}{(b-1)!}e^{-az}$, $z\ge0$ | $\frac ba$ | $\frac b{a^2}$ | laser imaging |
| **Exponential** | $ae^{-az}$, $z\ge0$ | $\frac1a$ | $\frac1{a^2}$ | laser imaging |
| **Uniform** | $\frac1{b-a}$, $a\le z\le b$ | $\frac{a+b}2$ | $\frac{(b-a)^2}{12}$ | simulations (الأقل واقعية) |
| **Salt & pepper** | $P_s$ عند $2^k-1$، و$P_p$ عند $0$ | — | — | **faulty switching** |

نقط بيتسأل فيها:
- الـ **Exponential** = Erlang بـ $b=1$.
- الـ **Rayleigh** مزاح عن الأصل و**مايل لليمين** (skewed right)، كويس للـ skewed histograms.
- ليه الـ Gaussian مشهور؟ **mathematical tractability** في المكان والتردد.
- الـ Gaussian: احتمال $\bar z\pm\sigma$ حوالي **0.68**، و$\bar z\pm2\sigma$ حوالي **0.95**.
- أسماء الـ salt & pepper: bipolar impulse, data-drop-out, spike. و**unipolar** لو واحد من الاحتمالين صفر.
- من المظهر بس، الـ **salt & pepper هو الوحيد** اللي تعرف نوعه بالعين (Fig. 5.4). الباقي محتاج الـ histogram.

:::solve Noise density (ص 147)
$P_s=0.02$ و$P_p=0.01$ ← $P=P_s+P_p=0.03$. يعني حوالي 3% من الـ pixels تالفة. في صورة 512×512 ده حوالي $0.03\times262144\approx7864$ pixel.
:::

**Periodic noise** (ص 150): من تداخل كهربي أو electromechanical وقت الـ acquisition. هي النوع الوحيد **spatially dependent** في الشابتر. الـ sine في المكان = **زوج conjugate impulses** في الـ spectrum ← نشيلهم بـ **notch**.

## 3) Mean filters 🔴 ص 150–154

لما يبقى التلف **ضوضاء بس**: $g=f+\eta$. والحل المعتاد **spatial filtering**، لأن الضوضاء مجهولة فمانقدرش نطرحها.

| الفلتر | المعادلة | كويس مع | العيب |
|---|---|---|---|
| **Arithmetic** | $\hat f=\frac1{mn}\sum g(r,c)$ | Gaussian, uniform | blur (هو نفسه الـ box) |
| **Geometric** | $\hat f=\left[\prod g(r,c)\right]^{1/mn}$ | Gaussian, uniform | تنعيم قريب من الأول بس **تفاصيل أكتر بتفضل** |
| **Harmonic** | $\hat f=\dfrac{mn}{\sum\frac1{g(r,c)}}$ | **salt** و Gaussian | **بيفشل مع pepper** |
| **Contraharmonic** | $\hat f=\dfrac{\sum g(r,c)^{Q+1}}{\sum g(r,c)^{Q}}$ | salt **أو** pepper | مش الاتنين مع بعض، ولازم تعرف النوع |

**الـ $Q$ بتاع الـ contraharmonic:**

| $Q$ | بيعمل إيه |
|---|---|
| $Q>0$ | يشيل **pepper** |
| $Q<0$ | يشيل **salt** |
| $Q=0$ | بيبقى **arithmetic** |
| $Q=-1$ | بيبقى **harmonic** |

:::tip حفظة سريعة
**P**ositive ← **P**epper. والإشارة الغلط نتيجتها "disastrous" (Fig. 5.9).
:::

:::solve أرقام توضح الفرق
قيم: {100, 100, 100, 0} فيها pepper واحد.
- Arithmetic = $300/4=75$
- Contraharmonic $Q=1$: $\frac{3\times100^2+0}{300}=100$ ✓ اتشال الـ pepper.
- Geometric = $0$ لأن فيه صفر في الضرب.

قيم: {100, 100, 100, 255} فيها salt: الـ harmonic $=\dfrac{4}{\frac3{100}+\frac1{255}}\approx117.9$ بدل 138.75 للـ arithmetic.
:::

## 4) Order-statistic filters 🔴 ص 154–158

| الفلتر | بياخد | كويس مع |
|---|---|---|
| **Median** | القيمة الوسطى (50th) | salt & pepper (bipolar و unipolar) |
| **Max** (100th) | الأكبر | **pepper**، ويلاقي ألمع نقط |
| **Min** (0th) | الأصغر | **salt**، ويلاقي أغمق نقط |
| **Midpoint** | $\frac12[\max+\min]$ | Gaussian, uniform |
| **Alpha-trimmed** | يشيل $d/2$ أقل و$d/2$ أعلى، ومتوسط الباقي $\frac1{mn-d}\sum g_R$ | **خليط** (S&P + Gaussian) |

- الـ alpha-trimmed: $d=0$ ← arithmetic. و$d=mn-1$ ← median.
- تكرار الـ median بيشيل أكتر بس بيعمل **blur**، فقلل المرات قدر الإمكان.
- العيب: الـ max بيشيل نقط غامقة من حدود الأجسام الغامقة، والـ min بيصغر الأجسام الفاتحة.

:::solve مسألة كاملة على شباك 3×3
القيم: 10, 12, 11, 13, 255, 12, 0, 11, 12. مرتبة: 0, 10, 11, 11, **12**, 12, 12, 13, 255.
- Median = **12**، Max = 255، Min = 0
- Midpoint = $(255+0)/2=127.5$ (وحش مع impulse)
- Alpha-trimmed بـ $d=2$: نشيل 0 و255، والمتوسط $=81/7\approx11.57$
- Arithmetic $=336/9\approx37.3$

الدرس: الـ median والـ alpha-trimmed هما اللي كسبوا.
:::

## 5) Adaptive filters 🔴 ص 158–164

سلوكهم **بيتغير** حسب إحصائيات المنطقة $S_{xy}$. أداء أحسن، والتمن **تعقيد أكتر**.

### أ) Adaptive local noise reduction (ص 159–162)
$$\hat f(x,y)=g(x,y)-\frac{\sigma_\eta^2}{\sigma_{S_{xy}}^2}\left[g(x,y)-\bar z_{S_{xy}}\right]$$

| الحالة | الناتج | ليه |
|---|---|---|
| $\sigma_\eta^2=0$ | $g$ زي ما هي | مفيش ضوضاء |
| $\sigma_{S_{xy}}^2\gg\sigma_\eta^2$ | قريب من $g$ | **حافة**، لازم نحافظ عليها |
| $\sigma_{S_{xy}}^2=\sigma_\eta^2$ | **المتوسط** $\bar z_{S_{xy}}$ | منطقة عادية، ننعم |

الحاجة الوحيدة اللي لازم نعرفها مسبقاً: $\sigma_\eta^2$. ولو $\sigma_\eta^2>\sigma_{S_{xy}}^2$ نخلي النسبة **1**، وده بيخلي الفلتر **nonlinear**.

- التقدير **أقل** من الصح ← الناتج شبه الصورة الأصلية (تصحيح قليل). التقدير **أكبر** ← بيطرح المتوسط أكتر من اللازم.

:::solve مسألة
$g=120$، متوسط المنطقة 100، $\sigma_\eta^2=50$، $\sigma_{S_{xy}}^2=200$: $\hat f=120-\frac{50}{200}(20)=115$. ولو التباينين متساويين: $\hat f=100$.
:::

### ب) Adaptive median (ص 162–164) 🔴🔴

:::steps الخوارزمية
**Level A:** لو $z_{min}<z_{med}<z_{max}$ روح **Level B**. وإلا **كبّر** $S_{xy}$. لو $S_{xy}\le S_{max}$ كرر A، وإلا الناتج $z_{med}$.

**Level B:** لو $z_{min}<z_{xy}<z_{max}$ الناتج $z_{xy}$ (سيبها زي ما هي). وإلا الناتج $z_{med}$.
:::

- **A بيسأل:** الـ median نفسه impulse؟ **B بيسأل:** النقطة نفسها impulse؟
- **3 أهداف:** يشيل salt & pepper، ينعم ضوضاء تانية مش impulse، ويقلل الـ distortion (ترقيق أو تخانة الحدود).
- الـ median العادي كويس لحد $P_s,P_p<0.2$. الـ adaptive بيشتغل على **أكتر من كده** (مثال 0.25 بـ $S_{max}=7$).
- لو وصل $S_{max}$: مفيش ضمان إن الناتج مش impulse.

:::solve تتبع مرتين
**(1)** شباك فيه min=10، med=50، max=200، و$z_{xy}=200$. A: $10<50<200$ ✓ ← B: $200<200$ ✗ ← الناتج **50**.

**(2)** min=0، med=0، max=255: A: $0<0$ ✗ ← كبّر الشباك وعيد.
:::

### أنهي فلتر لأنهي ضوضاء؟ 🔴

| الضوضاء | الاختيار |
|---|---|
| Gaussian / uniform | geometric mean، midpoint، أو adaptive local |
| Salt & pepper خفيفة | median |
| Salt & pepper تقيلة | **adaptive median** |
| Pepper بس | max، أو contraharmonic $Q>0$ |
| Salt بس | min، harmonic، أو contraharmonic $Q<0$ |
| خليط | alpha-trimmed |
| Periodic | **notch** في التردد |

## 6) Periodic noise بالـ Notch 🔴 ص 165–169

الضوضاء الدورية = **concentrated bursts of energy** في الـ spectrum.

:::steps الخطوات
1. احسب الـ DFT وبص على الـ spectrum.
2. حدد أماكن الـ bursts (أزواج متماثلة).
3. اعمل notch reject مراكزه عليهم: $H_{NR}=\prod_{k}H_k H_{-k}$
4. اضرب وارجع بالـ IDFT.
5. عشان تطلع شكل الضوضاء: $H_{NP}=1-H_{NR}$ وفلتر بيه نفس الصورة.
:::

في صورة فلوريدا: الخطوط **أفقية** ← الطاقة على المحور **الرأسي** ← notch مستطيل رفيع رأسي، **من غير ما نقرب من المركز** عشان منشيلش الـ dc. وميزته عن الـ lowpass: **من غير blur**.

## 7) تقدير دالة التلف $H$ 🔴 ص 170–172

| الطريقة | الفكرة | المعادلة |
|---|---|---|
| **Observation** | جزء صغير من الصورة إشارته قوية، ونحسّنه | $H_s=\dfrac{G_s(u,v)}{\hat F_s(u,v)}$ |
| **Experimentation** | جهاز شبه الأصلي ونصور **impulse** (نقطة ضوء) | $H=\dfrac{G(u,v)}{A}$ |
| **Modeling** | نموذج رياضي فيزيائي | $H=e^{-k(u^2+v^2)^{5/6}}$ |

- $A$ ثابت بيوصف **قوة الـ impulse**، لأن الـ Fourier بتاع الـ impulse ثابت.
- معادلة **Hufnagel & Stanley** للـ atmospheric turbulence: $k=0.0025$ شديد، $0.001$ متوسط، $0.00025$ خفيف. من غير الـ $5/6$ تبقى شبه الـ **Gaussian lowpass**.
- **Blind deconvolution**: الاستعادة بدالة تلف **متقدرة**، لأن الحقيقية نادراً ما بتبقى معروفة.

## 8) Inverse filtering 🔴 ص 173–174

$$\hat F(u,v)=\frac{G(u,v)}{H(u,v)}=F(u,v)+\frac{N(u,v)}{H(u,v)}$$

**مشكلتين:**
1. $N$ مجهولة، فمش هنرجع الأصل **بالظبط** حتى لو عارفين $H$.
2. لو $H$ صفر أو صغيرة جداً ← $N/H$ بيكبر **ويغطي على** $F$.

**الحل الجزئي:** نكتفي بالترددات القريبة من المركز. في Example 5.7: أنصاف أقطار 40 (لسه blur)، **70 (الأحسن)**، 85 (ستارة ضوضاء).

## 9) Wiener (Minimum Mean Square Error) 🔴🔴 ص 174–179

$$e^2=E\{(f-\hat f)^2\}$$
$$\hat F(u,v)=\left[\frac{1}{H(u,v)}\cdot\frac{|H(u,v)|^2}{|H(u,v)|^2+S_\eta(u,v)/S_f(u,v)}\right]G(u,v)$$

$S_\eta=|N|^2$ و$S_f=|F|^2$ (power spectrum للضوضاء وللصورة الأصلية).

**الافتراضات:** الضوضاء والصورة **uncorrelated**، وواحد منهم على الأقل **zero mean**، والـ levels في التقدير **linear function** من التالفة.

لما الـ spectra مش معروفة:
$$\hat F(u,v)=\left[\frac1{H(u,v)}\cdot\frac{|H(u,v)|^2}{|H(u,v)|^2+K}\right]G(u,v)$$

| | Inverse | Wiener |
|---|---|---|
| بيحسب حساب الضوضاء؟ | **لأ** | **آه** |
| مشكلة الأصفار في $H$ | آه | لأ، إلا لو **المقام كله** صفر |
| محتاج إيه | $H$ | $H$ + $S_\eta/S_f$ أو $K$ |
| لو الضوضاء صفر | — | **بيبقى inverse filter** |

$$SNR=\frac{\sum\sum|F|^2}{\sum\sum|N|^2}\qquad MSE=\frac1{MN}\sum\sum[f-\hat f]^2$$

SNR عالي = ضوضاء قليلة. والأرقام دي **مش دايماً** ماشية مع اللي العين بتشوفه (ص 177).

:::solve إحساس بالأرقام
$H=0.1$، $K=0.01$: معامل الـ inverse $=1/0.1=10$. معامل Wiener $=10\times\frac{0.01}{0.01+0.01}=5$. ولو $H=0.01$: الـ inverse $=100$، والـ Wiener $=100\times\frac{0.0001}{0.0101}\approx0.99$. يعني الـ Wiener **بيكتم** الترددات اللي $H$ فيها ضعيفة بدل ما يفجر الضوضاء.
:::

## تركات الشابتر في المذكرة

| ص | المكتوب | الصح |
|---|---|---|
| 144 | Erlang: $a>b$ | $a>0$ و$b$ عدد صحيح موجب |
| 146–147 | الـ salt قيمته $2^{k-1}$ | $2^k-1$ (لـ 8 بت = **255** مش 128) |
| 147 | آخر حد في الـ variance من غير $-\bar z$ | $(2^k-1-\bar z)^2P_s$ |
| 160 | النسبة تبقى 1 لو $\sigma_\eta^2\le\sigma_{S}^2$ | العكس: لو $\sigma_\eta^2>\sigma_{S}^2$ |
| 177 | معادلتين برقم 5-44 | التانية (بتاعة $K$) هي 5-45 |

**مش في المذكرة:** CT وإعادة البناء من projections، وConstrained least squares، وOptimum notch (وعد بيه ص 165 وماكملوش).

## اسأل نفسك

1. إمتى الـ Wiener يبقى inverse؟ ← *لما الضوضاء صفر.*
2. Contraharmonic بـ $Q=-1.5$ بيشيل إيه؟ ← *salt.*
3. ليه الـ geometric أحسن من الـ arithmetic؟ ← *تفاصيل أقل بتضيع.*
4. Level B بيعمل إيه؟ ← *بيشوف النقطة نفسها impulse ولا لأ.*
5. إيه الـ 3 طرق لتقدير $H$؟ ← *observation, experimentation, modeling.*
6. الـ periodic noise بيبان إزاي في الـ spectrum؟ ← *أزواج impulses متماثلة.*
7. ليه نحدد نصف قطر للـ inverse filter؟ ← *عشان نبعد عن قيم $H$ الصغيرة.*
