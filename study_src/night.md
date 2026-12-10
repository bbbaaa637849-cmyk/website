# ورقة ليلة الامتحان
@meta اقراها بعد ما تخلص المذكرة، مش بدالها

## معادلات لازم تكتبها من دماغك

| الموضوع | المعادلة | انتبه لـ |
|---|---|---|
| التخزين | $b=MNk,\ L=2^k$ | $k$ مش $L$ |
| Negative / Log / Gamma | $L-1-r$ ، $c\log(1+r)$ ، $cr^\gamma$ | $\gamma<1$ يفتّح |
| Equalization | $s_k=(L-1)\sum_{j=0}^{k}p_r(r_j)$ | $L-1$ |
| Laplacian | $f_{\uparrow}+f_{\downarrow}+f_{\leftarrow}+f_{\rightarrow}-4f$ | $c=-1$ لو المركز سالب |
| Unsharp | $g=f+k(f-\bar f)$ | $k>1$ ← highboost |
| Gradient | $M=\sqrt{g_x^2+g_y^2}\approx|g_x|+|g_y|$ | $M$ nonlinear |
| Polar | $C=|C|e^{j\theta}$ | atan2 |
| 2-D DFT | $\sum\sum f\,e^{-j2\pi(ux/M+vy/N)}$ | $\frac1{MN}$ على الـ inverse |
| Centering | $f(x,y)(-1)^{x+y}$ | للمركز $(M/2,N/2)$ |
| Spectrum / Power | $\sqrt{R^2+I^2}$ / $R^2+I^2$ | الجذر |
| dc | $F(0,0)=MN\bar f$ | المتوسط |
| GLPF | $e^{-D^2/2D_0^2}$ | 0.607 عند $D_0$ |
| BLPF / BHPF | $\frac1{1+(D/D_0)^{2n}}$ / $\frac1{1+(D_0/D)^{2n}}$ | المقلوب |
| HF emphasis | $[k_1+k_2H_{HP}]F$ | $k_1$ بيحافظ على dc |
| Degradation | $G=HF+N$ | linear, position-invariant |
| Contraharmonic | $\frac{\sum g^{Q+1}}{\sum g^Q}$ | $Q>0$ pepper |
| Adaptive local | $g-\frac{\sigma_\eta^2}{\sigma_S^2}(g-\bar z_S)$ | النسبة بحد أقصى 1 |
| Inverse | $F+N/H$ | $H$ الصغيرة |
| Wiener | $\frac1H\cdot\frac{|H|^2}{|H|^2+K}\,G$ | $K=0$ ← inverse |
| Threshold | $T=\frac{m_1+m_2}2$ | لحد فرق أقل من $T_0$ |

## خطوات لازم تتكتب مرقمة

- **Frequency filtering (8):** pad ← كوّن $f_p$ ← $(-1)^{x+y}$ ← DFT ← $H$ ← $G=HF$ ← real IDFT و$(-1)^{x+y}$ ← الربع الشمال فوق.
- **Unsharp (3):** blur ← subtract ← add.
- **Canny (5):** smooth ← gradient ← non-max suppression ← double threshold ← hysteresis.
- **Adaptive median:** A: الـ median سليم؟ B: النقطة سليمة؟
- **Iterative threshold (5):** $T$ ← $G_1,G_2$ ← $m_1,m_2$ ← $T$ جديد ← كرر.
- **Region growing:** erode seeds ← $f_Q$ ← 8-connected ← components.
- **Split & merge:** كله ← قسّم FALSE ← ادمج TRUE ← كرر.
- **Watershed (6):** gray ← gradient ← foreground ← background markers ← transform ← display.

## مقارنات في سطر

- Enhancement **subjective** / Restoration **objective**.
- Sampling **coordinates** / Quantization **amplitude**.
- Correlation من غير لف / Convolution **لف 180°**.
- 1st derivative حواف **thick** / 2nd **double edge** وأحسن للتفاصيل.
- Ideal = **ringing** / Gaussian = **مفيش** / Butterworth = حسب $n$.
- Series لدالة **periodic** (sum) / Transform **مساحة محدودة** (integral).
- Boundary **global** / Edge **local**.
- Median لـ impulse / Mean لـ Gaussian.
- Band filter حزمة / Notch **مناطق محددة**.
- Growing bottom-up / Split top-down.

## قبل ما تسلم الورقة

1. إشارة الأس في الـ DFT.
2. مكان $\frac1{MN}$.
3. الجذر أو التربيع (spectrum ولا power).
4. $L$ ولا $L-1$.
5. $D/D_0$ ولا $D_0/D$.
6. اتجاه $Q$: موجب للـ pepper.
