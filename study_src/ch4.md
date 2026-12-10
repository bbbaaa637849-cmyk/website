# Chapter 4: Filtering in the Frequency Domain
@meta ص 93–141 | الوزن: الأعلى. 10 من 15 سؤال في Quiz 1 جم من هنا

## 1) ليه نروح للتردد؟ 🟠 ص 93–95

في الـ **spatial domain** بنبص على قيمة الـ pixel. في الـ **frequency domain** بنبص على **سرعة تغير** القيم. تغير بطيء (حيطة، سما) = **تردد واطي**. تغير حاد (حافة، ضوضاء) = **تردد عالي**.

| | Fourier **series** | Fourier **transform** |
|---|---|---|
| الدالة | **periodic** | مش periodic بس مساحتها تحت المنحنى **finite** |
| بتتكتب كـ | **sum** من sines و cosines | **integral** من sines و cosines مضروبة في weighting function |

الاتنين نقدر **نرجع منهم للدالة الأصلية بالكامل من غير فقد معلومات**. ودي أهم خاصية، لأنها بتخلينا نشتغل في التردد ونرجع.

تواريخ سريعة: فكرة فورييه 1807، الكتاب 1822، والـ **FFT** أوائل الستينات. وأول تطبيق كان **heat diffusion**.

## 2) الأعداد المركبة 🔴 ص 95–96 (Q4 و Q13 في الكويز)

$$C=R+jI \qquad C^*=R-jI \qquad j=\sqrt{-1}$$
$$|C|=\sqrt{R^2+I^2} \qquad \theta=\arctan(I/R) \qquad C=|C|(\cos\theta+j\sin\theta)=|C|e^{j\theta}$$

- $|C|$ = **طول المتجه** من نقطة الأصل لـ $(R,I)$. و$\theta$ = الزاوية مع **المحور الحقيقي**.
- Euler: $e^{j\theta}=\cos\theta+j\sin\theta$
- **ليه atan2؟** الـ arctan العادي بيرجع زوايا في $[-\pi/2,\pi/2]$ بس. و$R$ و$I$ إشاراتهم مستقلة، فمحتاجين $[-\pi,\pi]$، وده بيحصل بـ **four-quadrant arctangent** زي `atan2(Imag, Real)`.

:::solve مثال ص 96
$1+j2$: الطول $=\sqrt{1+4}=\sqrt5$، والزاوية $=\arctan 2=63.4°\approx1.1$ rad، يبقى $\sqrt5\,e^{j1.1}$.

جرب $-1-j2$: الـ arctan العادي هيقول 63.4° وده **غلط**، لأن النقطة في الربع التالت. الصح بـ atan2 هو $-116.6°$.
:::

## 3) من الـ Series للـ Transform 🟠 ص 96–99

$$f(t)=\sum_{n=-\infty}^{\infty}c_n e^{j\frac{2\pi n}{T}t}\qquad c_n=\frac1T\int_{-T/2}^{T/2}f(t)e^{-j\frac{2\pi n}{T}t}dt$$
$$F(\mu)=\int_{-\infty}^{\infty}f(t)e^{-j2\pi\mu t}dt\qquad f(t)=\int_{-\infty}^{\infty}F(\mu)e^{j2\pi\mu t}d\mu$$

**الإشارة:** forward **سالب**، inverse **موجب**. ووحدة التردد = cycles لكل وحدة من المتغير (ثانية ← Hz، متر ← cycles/meter).

:::solve Example 4.1: Fourier transform للـ box (ص 98–99)
$$F(\mu)=\int_{-W/2}^{W/2}A e^{-j2\pi\mu t}dt=AW\,\frac{\sin(\pi\mu W)}{\pi\mu W}$$
النتيجة اسمها **sinc**، وفيها 3 خواص يتسأل فيهم:
1. أماكن الأصفار **عكسية** مع العرض $W$ (عند $\pm1/W,\pm2/W,\dots$).
2. ارتفاع الـ lobes بيقل كل ما نبعد عن المركز.
3. الدالة ممتدة لـ $\pm\infty$.
:::

@fig box

## 4) الـ DFT 🔴 ص 100–102 (Q15 في الكويز)

| | Forward | Inverse |
|---|---|---|
| **1-D** | $F(u)=\sum_{x=0}^{M-1}f(x)e^{-j2\pi ux/M}$ | $f(x)=\frac1M\sum_{u=0}^{M-1}F(u)e^{j2\pi ux/M}$ |
| **2-D** | $F(u,v)=\sum_{x=0}^{M-1}\sum_{y=0}^{N-1}f(x,y)e^{-j2\pi(ux/M+vy/N)}$ | $f(x,y)=\frac{1}{MN}\sum_{u=0}^{M-1}\sum_{v=0}^{N-1}F(u,v)e^{j2\pi(ux/M+vy/N)}$ |

:::trap التركة اللي جت في الكويز
الـ $\frac{1}{MN}$ على الـ **inverse** في مذكرة الدكتور. والـ forward أسه **سالب**. الاختيارات الغلط بتلعب في الحاجتين دول.
:::

:::solve Example 4.2: الـ DFT لأربع قيم {1, 2, 4, 4} (ص 100–101)
- $F(0)=1+2+4+4=11$ (مجموع القيم)
- $F(1)=1+2e^{-j\pi/2}+4e^{-j\pi}+4e^{-j3\pi/2}=1-2j-4+4j=-3+2j$
- $F(2)=1-2+4-4=-1$
- $F(3)=-3-2j$ (مرافق $F(1)$)
- التأكد: $f(0)=\frac14(11-3+2j-1-3-2j)=\frac44=1$ ✓
:::

## 5) خواص الـ 2-D DFT 🔴 ص 102–109

**أ) Translation:** الضرب في exponential بينقل الـ origin في التردد، والضرب في exponential سالب في التردد بينقل الصورة.

**ب) Periodicity:** الـ DFT والـ IDFT **periodic لا نهائي** في $u$ و$v$.

**ج) التوسيط (Centering):**
$$f(x,y)(-1)^{x+y}\Leftrightarrow F(u-M/2,\;v-N/2)$$
**ليه؟** لأن من غيره الـ spectrum بيبقى **4 أرباع متقابلين** عند النص، والطاقة العالية في **الأركان الأربعة**. بعد التوسيط $F(0,0)$ بيروح للمركز وتبقى فترة واحدة كاملة.

**د) Spectrum و Phase:**
$$F(u,v)=|F(u,v)|e^{j\phi(u,v)}$$
$$|F|=\sqrt{R^2+I^2}\qquad \phi=\arctan\frac{I}{R}\qquad P=|F|^2=R^2+I^2$$

| الاسم | الرمز | انتبه |
|---|---|---|
| Fourier (frequency) **spectrum** | $\lvert F\rvert$ | **فيها** جذر |
| **Power** spectrum | $P$ | **مفيهاش** جذر |
| **Phase** angle/spectrum | $\phi$ | atan2 |

التماثل للصورة الحقيقية: الـ spectrum **even**: $|F(u,v)|=|F(-u,-v)|$، والـ phase **odd**: $\phi(u,v)=-\phi(-u,-v)$.

**هـ) الـ dc term:**
$$F(0,0)=\sum\sum f(x,y)=MN\bar f\qquad |F(0,0)|=MN|\bar f|$$
اسمه **dc** لأن تردده صفر (current of zero frequency). وهو **أكبر** عنصر غالباً لأن $MN$ رقم كبير. عشان كده بنستخدم $\log(1+|F|)$ عشان نشوف الباقي (Fig. 4.6).

:::solve مسألة dc
صورة 64×64 متوسطها 100. $F(0,0)=64\times64\times100=409{,}600$.
:::

**و) Convolution theorem** 🔴 ص 107
$$(f\star h)(x,y)\Leftrightarrow (F\cdot H)(u,v)\qquad (f\cdot h)(x,y)\Leftrightarrow\frac{1}{MN}(F\star H)(u,v)$$
ضرب في التردد = convolution في المكان. ده **أساس الفلترة في التردد**. لكن مع الـ DFT الـ convolution بيبقى **circular**، وده سبب الـ **padding**.

**ز) Separability:** نعمل 1-D DFT على الصفوف وبعدين على الأعمدة.

## 6) خطوات الفلترة في التردد 🔴🔴 ص 109–112 (Q2, Q7, Q9)

$$g(x,y)=\text{Real}\left\{\mathfrak{F}^{-1}[H(u,v)F(u,v)]\right\}$$

:::steps احفظهم بالترتيب
1. صورة $M\times N$ ← الـ padding: $P=2M$ و $Q=2N$
2. كوّن $f_p$ بحجم $P\times Q$ بـ **zero / mirror / replicate** padding
3. اضرب في $(-1)^{x+y}$ (توسيط)
4. احسب الـ **DFT**: $F(u,v)$
5. كوّن $H(u,v)$ **حقيقي ومتماثل** حجمه $P\times Q$ ومركزه $(P/2,Q/2)$
6. $G(u,v)=H(u,v)F(u,v)$ **elementwise**
7. $g_p=\text{real}\{\mathfrak{F}^{-1}[G]\}\,(-1)^{x+y}$
8. خد الـ $M\times N$ من **الربع اللي فوق على الشمال** ← $g(x,y)$
:::

| لو جه السؤال | الإجابة |
|---|---|
| ليه padding؟ | عشان الـ convolution في الـ DFT **circular**، فالـ periods بتتداخل |
| ليه $(-1)^{x+y}$ مرتين؟ | أول مرة نوسّط، وفي خطوة 7 نلغي التوسيط |
| ليه mirror بدل zero padding؟ | عشان نتجنب **الإطار الأسود** (caption Fig. 4.10 ص 115، وجه في Q11) |
| ليه بناخد الجزء الـ real؟ | عشان الصورة حقيقية، والجزء التخيلي بيبقى من أخطاء الحساب |

تأثير $H$ (ص 110–111): **lowpass** = blur. **highpass** = يبرز التفاصيل بس **يقلل الـ contrast** ويصفّر الـ dc. لو زودنا **ثابت صغير** (offset) بنمنع ضياع الـ dc ونحافظ على الـ tonality.

## 7) Lowpass filters 🔴🔴 ص 112–121 (Q6 و Q8)

$$D(u,v)=\left[(u-P/2)^2+(v-Q/2)^2\right]^{1/2}$$

| | **Ideal (ILPF)** | **Gaussian (GLPF)** | **Butterworth (BLPF)** |
|---|---|---|---|
| $H(u,v)$ | $1$ لو $D\le D_0$، وإلا $0$ | $e^{-D^2/2D_0^2}$ | $\dfrac{1}{1+[D/D_0]^{2n}}$ |
| عند $D=D_0$ | قطع مفاجئ | **0.607** من الأقصى | **0.5** |
| Ringing | **قوي** | **مفيش** | حسب $n$ |
| الانتقال | حاد جداً | ناعم جداً | بينهم، بيتحكم فيه الـ **order** |
| ملاحظة | **مستحيل** يتعمل بإلكترونيات، كمبيوتر بس | مضمون من غير ringing | حل وسط بين الاتنين |

@fig lpf

**الـ Butterworth والـ order** (ص 119–120): $n=1$ مفيش ringing ولا قيم سالبة. $n=2,3$ ringing **imperceptible** وهو الحل الوسط الكويس. $n=20$ شبه الـ ideal. $n$ كبير ← ideal، و$n$ صغير ← Gaussian.

**درجة الـ blur** بنفس $D_0$ (ص 119): ILPF أكتر، بعدين BLPF، بعدين GLPF.

### الـ Ringing: منين ييجي؟ 🔴 ص 115–117

الـ ILPF في المكان شكله **sinc**. الفلترة = convolution، يعني بنحط نسخة من الـ sinc عند كل pixel:
- الـ **center lobe** ← سبب الـ **blurring**.
- الـ **outer lobes** ← سبب الـ **ringing**.

الـ Gaussian الـ inverse transform بتاعه **Gaussian برضه**، من غير lobes، يبقى **مفيش ringing مضمون**. عشان كده مناسب للـ **medical imaging**.

@fig ring

**العلاقة العكسية:** كل ما $D_0$ كبر ← الـ kernel المكاني أضيق ← blur أقل. وكل ما صغر ← kernel أعرض ← blur أكتر.

:::trap أرقام Example 4.4 (ص 114–115)
الأنصاف أقطار: 10, 30, 60, 160, 460. الـ power **المشال**: 13.1%, 7.2%, 4.9%, 2.4%, 0.6%. يعني معظم التفاصيل الحادة كانت في الـ 13.1% دول. والـ ringing باين حتى لما اتشال 2.4% بس.
:::

**تطبيقات الـ LPF** 🟡 (ص 120–123): وصل الحروف المكسورة للـ OCR ($D_0=120$)، تنعيم البشرة في الصور (cosmetic)، وتقليل الـ scan lines في صور الأقمار.

## 8) Highpass filters 🔴 ص 124–130

$$H_{HP}(u,v)=1-H_{LP}(u,v)\qquad h_{HP}(x,y)=\delta(x,y)-h_{LP}(x,y)$$

| IHPF | GHPF | BHPF |
|---|---|---|
| $0$ لو $D\le D_0$، وإلا $1$ | $1-e^{-D^2/2D_0^2}$ | $\dfrac{1}{1+[D_0/D]^{2n}}$ |

@fig hpf

:::trap الـ Butterworth
الـ lowpass فيه $D/D_0$ والـ highpass فيه $D_0/D$. **مقلوبين**. أسهل تأكد: عوّض بـ $D=0$. الـ lowpass يطلع 1 والـ highpass يطلع 0.
:::

- الـ highpass بيصفّر الـ **dc** ← الصورة من غير tonality وفيها قيم سالبة.
- الـ IHPF فيه ringing وتشويه شديد (البقع جوه حرف a).
- **مثال البصمة** (Example 4.8 ص 129): BHPF بـ $n=4$ و$D_0=50$ (حوالي 5% من البعد الطويل)، وبعده **thresholding** (السالب أسود والباقي أبيض). نختار $D_0$ من **5% لـ 10%** كبداية عشان نضعف الترددات الواطية من غير ما نشيلها كلها.

## 9) Sharpening في التردد 🔴 ص 130–134

**Laplacian:** $H(u,v)=-4\pi^2D^2(u,v)$
$$\nabla^2f=\mathfrak{F}^{-1}[H F]\qquad g=f+c\nabla^2f,\; c=-1\qquad g=\mathfrak{F}^{-1}\{[1+4\pi^2D^2]F\}$$
- لازم **scaling**: $f$ لـ $[0,1]$ ونقسم الـ Laplacian على أقصى قيمة له، لأن الـ DFT بيكبر الأرقام.
- ليه أحسن من المكاني؟ الـ kernel المكاني بيشوف **جيران قليلين**، وصيغة التردد بتشمل **الصورة كلها** (ص 131).

**Unsharp / Highboost / High-frequency emphasis:**
$$g_{mask}=f-f_{LP}\qquad g=f+k\,g_{mask}$$
$$g=\mathfrak{F}^{-1}\{[1+k\,H_{HP}]F\}\qquad \text{الأعم: } g=\mathfrak{F}^{-1}\{[k_1+k_2H_{HP}]F\}$$

- $k_1\ge0$ **يحافظ على الـ dc**، و$k_2>0$ يتحكم في الترددات العالية.
- الفرق عن highpass عادي: الـ **1** (أو $k_1$) بتمنع إن متوسط الصورة يبقى صفر.

:::steps Example 4.10: أشعة الصدر (ص 133–134)
1. **GHPF** بـ $D_0=70$ (مفيش ringing، مهم في الطب) ← حواف الضلوع واضحة بس الصورة من غير ملامح
2. **High-frequency emphasis** بـ $k_1=0.5$ و$k_2=0.75$ ← الـ tonality رجعت
3. **Histogram equalization** لأن الـ levels في مدى ضيق ← العضم وضح

النتيجة من الاتنين مع بعض **أحسن** من أي واحد لوحده.
:::

## 10) Selective filtering 🔴 ص 134–141

| | بيشتغل على | العلاقة |
|---|---|---|
| **Band filter** | حزمة ترددات | $H_{BP}=1-H_{BR}$ |
| **Notch filter** | مناطق صغيرة محددة (**الأكثر فايدة**) | $H_{NP}=1-H_{NR}$ |

**شروط الـ bandreject** (ص 135): القيم في $[0,1]$، و**صفر عند $C_0$**، ونقدر نحدد العرض $W$.

@fig band

$$\text{Gaussian BR: } H=1-e^{-\left[\frac{D^2-C_0^2}{DW}\right]^2}\qquad \text{Butterworth BR: } H=\frac{1}{1+\left[\frac{DW}{D^2-C_0^2}\right]^{2n}}$$

**Notch reject** = حاصل ضرب highpass filters مراكزها اتنقلت لأماكن الـ notches:
$$H_{NR}(u,v)=\prod_{k=1}^{Q}H_k(u,v)H_{-k}(u,v)$$

- **ليه أزواج متماثلة؟** عشان الفلتر يبقى **zero-phase-shift** لازم يتماثل حوالين المركز: notch عند $(u_0,v_0)$ ومعاه $(-u_0,-v_0)$.
- **Moiré** (Example 4.11): BNRF بـ $D_0=9$ و$n=4$.
- **حلقات زحل** (Example 4.12): تداخل AC شبه sinusoidal ← notch **مستطيل رفيع على المحور الرأسي**. وعشان نطلع **شكل التداخل نفسه** نستخدم notch **pass**.

## تركات الشابتر في المذكرة

| ص | المكتوب | الصح |
|---|---|---|
| 105 | $F(u,v)=F(-u,-v)$ | التماثل للـ **magnitude**: $\lvert F(u,v)\rvert=\lvert F(-u,-v)\rvert$ |
| 106 | $\lvert F(0,0)\rvert=MN\lvert f\rvert$ | $MN\lvert\bar f\rvert$ (المتوسط) |
| 112 | خطوة 6 لحد $M-1$ و$N-1$ | الصورة padded، يعني لحد $P-1$ و$Q-1$ |
| 135 | "bandpass ... zero at $C_0$" | دي شروط الـ **bandreject** |

**مش في المذكرة، ماتضيعش وقتك:** Homomorphic filtering، وتفاصيل خوارزمية الـ FFT.

## اسأل نفسك

1. اكتب الـ 8 خطوات من غير ما تبص.
2. $H$ بتاع GLPF عند $D_0$؟ ← *$e^{-1/2}=0.607$.*
3. صورة 100×200، الـ padding؟ ← *$P=200$، $Q=400$، ومركز الفلتر (100, 200).*
4. ليه الـ ILPF مش عملي؟ ← *ringing، ومستحيل بإلكترونيات.*
5. الـ power spectrum = ؟ ← *$|F|^2=R^2+I^2$ من غير جذر.*
6. إيه الفرق بين highpass و high-frequency emphasis؟ ← *التاني بيحافظ على الـ dc.*
7. الـ notch pass بيفيد في إيه؟ ← *نعزل شكل الضوضاء نفسها.*
