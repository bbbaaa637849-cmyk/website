# Predicted Essay Questions — Chapter 5: Image Restoration and Reconstruction

> **Source:** New professor's lecture notes, printed pages **142–179** (every page was checked as an image, including all equations, the noise PDF plots in Fig. 5.2, every figure caption and the example notes).
> **Style evidence:** DIP Quiz 1 – Model 1 (Prof. Dr. Mohammed Elmogy). The quiz covered Ch3 sharpening and Ch4 up to lowpass filters, so **none of its 15 questions come from Chapter 5**. Every rating below is based on how he asks (definitions lifted from sentences, step lists, captions, formula recall with near-miss distractors, special cases), applied to Chapter 5 material that hasn't been tested yet.
> **Old professor's data:** not used for any prediction in this file.

---

## 0. Read this first

### How importance is rated
- **Critical:** the topic is the backbone of the chapter, and it matches a question pattern Quiz 1 used more than once: a formula with a near-miss variant (Q15: where the $1/MN$ goes; Q7: $P=2M$), a numbered list of steps (Q7/Q9 came from the 8-step list), or the same concept asked twice in two forms (Q4/Q13 polar form, Q5/Q12 Laplacian). It's very likely to show up as an essay.
- **High:** it's in the notes with a formula, a list or a comparison, and the professor's notes give it a full worked example.
- **Medium:** side material: test-pattern example, completeness formulas, cross-references. Captions are still worth reading because he lifts quiz wording from them.

### What the notes contain (and what they don't)
- **Intro** enhancement vs. restoration (p. 142) · **5.1** degradation/restoration model, Eqs. 5-1, 5-2, Fig. 5.1 (p. 142–143) · **5.2** noise models: sources of noise, Gaussian, Rayleigh, Erlang (Gamma), exponential, uniform, salt-and-pepper (impulse), Fig. 5.2, Example 5.1 (Figs. 5.3–5.4), periodic noise (Fig. 5.5) (p. 143–150) · **5.3** restoration with noise only, spatial filtering (p. 150–164):
  - **I. Mean filters:** arithmetic, geometric, harmonic, contraharmonic + Example 5.2 (Figs. 5.7–5.9)
  - **II. Order-statistic filters:** median, max, min, midpoint, alpha-trimmed mean + Example 5.3 (Figs. 5.10–5.12)
  - **Adaptive filters:** adaptive local noise-reduction filter + Example 5.4 (Fig. 5.13); adaptive median filter (levels A/B) + Example 5.5 (Fig. 5.14)
- **5.4** periodic noise reduction in the frequency domain: notch reject/pass, Eqs. 5-30 to 5-34, Example 5.6 (Figs. 5.15–5.19) (p. 165–169) · **5.5** estimating the degradation function: observation, experimentation, modeling (Hufnagel–Stanley), blind deconvolution (p. 170–172) · **5.6** inverse filtering + Example 5.7 (p. 173–174) · **5.7** Wiener (MMSE) filtering, SNR, MSE, the $K$ approximation + Examples 5.8 and 5.9 (p. 174–179).

⚠️ **Not in the professor's notes. Don't study these for this exam:**
- **Image reconstruction from projections** (CT, Radon transform, backprojection, Fourier-slice theorem). "Reconstruction" is in the chapter title only. The notes stop at Wiener filtering (p. 179) and Chapter 6 starts on p. 180.
- **Constrained least squares filtering**, **geometric mean filter (the restoration filter)**, **optimum notch filtering**. p. 165 promises "a more powerful optimum notch filtering method", but it never appears.
- **Deriving the motion-blur transfer function** ($H=\frac{T}{\pi(ua+vb)}\sin[\pi(ua+vb)]e^{-j\pi(ua+vb)}$). Motion blur only appears in the Fig. 5.24 caption.
- **Estimating noise parameters from a small flat patch** (histogram of a strip). It isn't in the notes. They only say $\sigma_\eta^2$ "can be estimated from sample noisy images" (p. 160).
- **Homomorphic filtering**. Still absent, as in Ch4.
- **Periodic-noise parameters from the spectrum, linear position-invariant degradation theory, and the Erlang/Gamma derivations** aren't developed beyond what's listed above.

### Traps hidden in the notes (the professor's wording vs. the correct form)
| Page | What the notes say | What to write | Why it matters |
|---|---|---|---|
| 142 | "the more we know about $H$ and **I**", and the noise term is called $n(x,y)$ | "about $H$ and $\eta$". The noise is $\eta(x,y)$ | Typo. Keep the symbol $\eta$ in every equation. |
| 144 | Erlang: "parameters are such that $a>b$" | $a>0$, $b$ a positive integer | Mean $b/a$ and variance $b/a^2$ don't need $a>b$. If he asks for the conditions, write $a>0$ (and mention the notes' wording). |
| 146–147 | intensity range $[0,\,2^{k-1}]$, $0<V<2^{k-1}$, salt value "$2^{k-1}$" | $[0,\,2^k-1]$, $0<V<2^k-1$, salt $=2^k-1$ | For $k=8$: $2^{k-1}=128$ but $2^k-1=255$. The notes themselves give [0, 255] in the same sentence. This is a perfect near-miss distractor. |
| 146 | S&P noise image is named $h(x,y)$ | it's a noise image, **not** the degradation function $h$ | Don't mix it up with $h$ in Eq. 5-1. |
| 147 | Eq. 5-18: last term $(2^k-1)^2P_s$ | $(2^k-1-\bar z)^2P_s$ | The variance subtracts the mean from every value, including salt. Eq. 5-17 writes $K$ for the value $V$. |
| 151 | arithmetic mean labeled Eq. **(5-20)**, which is also used for $G=F+N$ on p. 150 | treat them as two equations | Duplicate numbering. Quote the formula, not the number. |
| 151, 154 | "filters introduced in Section 3.5 … 3.6" | the smoothing (box) filter and median from Chapter 3 | These section numbers are from the textbook, not the notes. In the notes, 3.5 is sharpening. |
| 160 | "ratio is set to 1 if the condition $\sigma_\eta^2\le\sigma_{S_{xy}}^2$ occurs", "implementation of Eq. (5-28)" | ratio is set to 1 when $\sigma_\eta^2>\sigma_{S_{xy}}^2$ (the assumption is **violated**). The equation is 5-29 | The notes state the condition backwards. 5-28 is alpha-trimmed. |
| 163 | "noise probabilities $P_a$ and/or $P_b$" | $P_s$ and $P_p$ | Typo |
| 166 | Butterworth notch: exponent $n$ | keep $n$ as printed (Ch4 BLPF/BHPF use $2n$) | Same note as in Ch4 D9. |
| 172–173 | "Figure 5.20 shows examples (turbulence)"; "image in Fig. **5.22(b)** was inverse filtered" | turbulence images = **Fig. 5.21**; the input was **Fig. 5.21(b)** ($k=0.0025$) | Wrong figure numbers. Fig. 5.20 is the impulse. |
| 173 | the centered $H$ with $M/2,N/2$ is mentioned but **not printed** | $H(u,v)=e^{-k[(u-M/2)^2+(v-N/2)^2]^{5/6}}$ | You need it to explain "The M/2 and N/2 constants are offset values". |
| 173 | "cutting off values of the ratio $G(u,v)\ H(u,v)$" | $G(u,v)/H(u,v)$ | Missing slash |
| 174, 178 | captions say "Restoring Fig. 5.25(b) using Eq. (5-78)" | Fig. 5.21(b), Eq. 5-38 | Textbook leftovers |
| 177 | Eq. 5-44 (spatial SNR): denominator limits $M-1,\,M-1$ | $\sum_{x=0}^{M-1}\sum_{y=0}^{N-1}$ | Typo in the limits |
| 177, 178 | **two** equations labeled (5-44); Example 5.9 uses "Eq. (5-45)" | 5-45 = the Wiener approximation with constant $K$ | Duplicate numbering again |
| 177 | "By comparing Figs. 5.20(a) and 5.23(c)" | Fig. 5.21(a) (the original) | Wrong figure number |
| 178 | Example 5.9: "the blurred image of Fig. 5.21(b) … $H(u,v)$ from Example 5.7" | the Fig. 5.24 caption says **motion blur** + additive noise on a text image | The text and the caption contradict each other. Quote the caption (motion blur). |
| — | Fig. 5.6 doesn't exist; Figs. 5.20–5.23 captions say just "FIGURE" | — | Don't cite Fig. 5.6. |

---

## A. [Steps / Pipeline]

### A1. Write the adaptive median filter algorithm (Level A / Level B) and explain the purpose of each level. — **Critical**
- **Page:** 162–164 (algorithm p. 162, explanation p. 163, Example 5.5 p. 164)
- **Why it's predicted:** It's the only real algorithm in the chapter, and it has a fixed numbered structure. That's the same pattern as the 8-step filtering list that produced Quiz 1 Q7 and Q9. The conditions $z_{\min}<z_{\text{med}}<z_{\max}$ are perfect for near-miss distractors ($\le$ vs. $<$, $z_{xy}$ vs. $z_{\text{med}}$).
- **Model answer:**
  - Notation: $z_{\min}$, $z_{\max}$, $z_{\text{med}}$ = minimum, maximum, median intensity in $S_{xy}$. $z_{xy}$ = intensity at $(x,y)$. $S_{\max}$ = maximum allowed size of $S_{xy}$. $S_{xy}$ and $S_{\max}$ are odd integers $>1$.
  - **Level A:** if $z_{\min}<z_{\text{med}}<z_{\max}$, go to Level B. Otherwise increase the size of $S_{xy}$. If $S_{xy}\le S_{\max}$, repeat Level A. Otherwise output $z_{\text{med}}$.
  - **Level B:** if $z_{\min}<z_{xy}<z_{\max}$, output $z_{xy}$. Otherwise output $z_{\text{med}}$.
  - **Purpose of Level A:** decide whether the median is itself an impulse. $z_{\min}$ and $z_{\max}$ are treated statistically as "impulse-like" values, even if they aren't the extreme values of the image. If the median lies strictly between them, it can't be an impulse.
  - **Purpose of Level B:** decide whether the center pixel is an impulse. If it isn't, keep it unchanged. Leaving these "intermediate-level" points alone is what reduces distortion. If $z_{xy}=z_{\min}$ or $z_{xy}=z_{\max}$, replace it with $z_{\text{med}}$, which Level A showed isn't an impulse.
  - If Level A keeps failing, the window grows until $S_{\max}$. The output $z_{\text{med}}$ then has **no guarantee** of not being an impulse. Smaller $P_s,P_p$ or a larger $S_{\max}$ make this premature exit less likely.
  - After each output, the window moves to the next pixel and the algorithm is reinitialized.
  - **Three objectives:** (1) remove salt-and-pepper (impulse) noise, (2) smooth other noise that may not be impulsive, (3) reduce distortion such as excessive thinning or thickening of object boundaries.
  - Option: output $z_{xy}$ instead of $z_{\text{med}}$ at the end of Level A. The result is slightly less blurred, but it can miss salt (pepper) noise sitting in a constant background with the same value as the pepper (salt).

### A2. Explain the adaptive, local noise-reduction filter: the quantities it uses, the three required behaviors, and the final expression. — **Critical**
- **Page:** 159–162 (Eq. 5-29 on p. 160; Example 5.4 on p. 160–161; estimate too low/high on p. 162)
- **Why it's predicted:** The three behaviors are a numbered list stated in words, which is exactly the kind of sentence Quiz 1 lifted. The equation has a classic near-miss form: the ratio $\sigma_\eta^2/\sigma_L^2$ upside down, or $+$ instead of $-$.
- **Model answer:**
  - Quantities: $g(x,y)$ is the noisy value. $\sigma_\eta^2$ is the noise variance (the only quantity that must be known a priori). $\bar z_{S_{xy}}$ is the local mean. $\sigma_{S_{xy}}^2$ is the local variance.
  - Required behavior:
    1. If $\sigma_\eta^2=0$, return $g(x,y)$ (zero-noise case, $g=f$).
    2. If $\sigma_{S_{xy}}^2\gg\sigma_\eta^2$, return a value close to $g(x,y)$. High local variance usually means **edges**, which should be preserved.
    3. If $\sigma_{S_{xy}}^2=\sigma_\eta^2$, return the arithmetic mean $\bar z_{S_{xy}}$ (the local area has the same properties as the whole image, so average the noise away).
  - The expression:
    $$\hat f(x,y)=g(x,y)-\frac{\sigma_\eta^2}{\sigma_{S_{xy}}^2}\Big[g(x,y)-\bar z_{S_{xy}}\Big]$$
  - Check: ratio $=0$ gives $g$. Ratio $\approx0$ gives $\approx g$. Ratio $=1$ gives $\bar z_{S_{xy}}$.
  - Assumption: $\sigma_\eta^2\le\sigma_{S_{xy}}^2$, which is reasonable because the noise is additive and position-independent. In practice $\sigma_\eta^2$ is rarely known exactly, so **if $\sigma_\eta^2>\sigma_{S_{xy}}^2$ the ratio is clipped to 1**. That makes the filter nonlinear but prevents negative intensities. The alternative is to allow negatives and rescale, which costs dynamic range.
  - Wrong $\sigma_\eta^2$: **too low** means corrections are too small, so the output stays close to the (noisy) input. **Too high** means the ratio clips at 1 more often, so the mean is subtracted more often than it should be.
  - Example 5.4: Gaussian noise, zero mean, variance 1000. A $7\times7$ arithmetic or geometric mean smooths the noise but blurs heavily. The adaptive filter with $\sigma_\eta^2=1000$ gives similar noise reduction but a much sharper image (connector fingers, holes, the eight legs of the dark component). The price is complexity.

### A3. Give the steps for removing periodic (sinusoidal) noise with notch filtering, including how to extract the noise pattern. — **High**
- **Page:** 150 (Fig. 5.5), 165–169 (Example 5.6, Figs. 5.16–5.19)
- **Why it's predicted:** It reuses Ch4 notch material that Quiz 1 hadn't reached yet, and the example comes with long captions (Fig. 5.16 radius = 2 pixels, Fig. 5.18 scan lines).
- **Model answer:**
  1. Compute and display the centered spectrum of the noisy image. A sinusoid shows up as **a pair of conjugate impulses** (bursts of energy) at the frequencies of the sine.
  2. Locate the bursts. They're symmetric pairs about the center $(M/2,N/2)$.
  3. Build a **notch reject** transfer function with notches centered on the bursts:
     $$H_{NR}(u,v)=\prod_{k=1}^{Q}H_k(u,v)\,H_{-k}(u,v)$$
     ($H_k,H_{-k}$ are highpass functions moved to $(u_k,v_k)$ and $(-u_k,-v_k)$.) Fig. 5.16(c) uses an ideal notch reject function: 1s with two small circles of 0s, radius 2 pixels.
  4. Multiply and take the inverse DFT. The interference disappears and hidden detail (fiducial marks, rock texture) becomes visible (Fig. 5.16(d)).
  5. To see the noise itself: $H_{NP}=1-H_{NR}$, then filter the input with it (Fig. 5.17: the extracted sinusoidal pattern).
  - **Scan-line case (Fig. 5.18):** nearly horizontal lines mean energy along the **vertical axis** of the DFT, but not as clear bursts. Use a **narrow rectangular notch along the vertical axis that skips the origin**, so the dc term and low frequencies (the intensity differences between smooth areas) survive. The notch pass version gives the noise pattern (Fig. 5.19).
  - Compared with lowpass filtering this reduces scan lines **without blurring**, so unless blurring is wanted, notch filtering is much better.

### A4. Name and explain the three ways to estimate the degradation function. What is blind deconvolution? — **High**
- **Page:** 170–172
- **Why it's predicted:** It's a three-item list with a formula for each item, and the term "blind deconvolution" is a ready-made one-line definition, which is his usual pattern.
- **Model answer:**
  - **(1) Observation:** no knowledge of $H$. Assume a linear, position-invariant process. Pick a small subimage $g_s(x,y)$ with strong signal (high contrast) so noise is negligible. Process it to get the best unblurred estimate $\hat f_s(x,y)$, then
    $$H_s(u,v)=\frac{G_s(u,v)}{\hat F_s(u,v)}$$
    From its shape (for example, a Gaussian radial profile) build $H(u,v)$ at full size using position invariance. It's laborious and only used in special cases (an old historical photograph).
  - **(2) Experimentation:** if equipment like the original is available, adjust it until it degrades a similar image the same way. Then image a bright dot of light (an impulse) with the same settings. The FT of an impulse is a constant $A$, so
    $$H(u,v)=\frac{G(u,v)}{A}$$
    The dot is as bright as possible so noise is negligible (Fig. 5.20: impulse and imaged impulse).
  - **(3) Mathematical modeling:** for example Hufnagel–Stanley atmospheric turbulence:
    $$H(u,v)=e^{-k(u^2+v^2)^{5/6}}$$
    $k=0.0025$ is severe, $k=0.001$ mild and $k=0.00025$ low turbulence (images $480\times480$).
  - **Blind deconvolution:** restoring an image with a degradation function **estimated** by any of these methods. The name stresses that the true $H$ is seldom known completely.

### A5. Describe Example 5.3: how the order-statistic filters were applied, step by step, and what each step showed. — **Medium**
- **Page:** 156–159 (Figs. 5.10–5.12)
- **Why it's predicted:** It's a long caption sequence (Fig. 5.10 a–d, Fig. 5.12 a–f), and Quiz 1 took wording from captions.
- **Model answer:**
  - S&P noise $P_s=P_p=0.1$, then a $3\times3$ median filter. Pass 1 is a big improvement but some points remain. Pass 2 removes most of them. Pass 3 removes the last few. **Repeated passes blur**, so keep the number of passes low.
  - Max filter on the pepper image (Fig. 5.8(a)) removes pepper but also brightens some dark pixels on the borders of dark objects. Min filter on the salt image (Fig. 5.8(b)) does better, but light objects shrink and dark ones grow (connector fingers).
  - Uniform noise (variance 800, zero mean) plus S&P $P_s=P_p=0.1$, filtered with $5\times5$ filters: arithmetic and geometric mean do poorly (especially geometric) because of the impulses. Median and alpha-trimmed ($d=6$) do much better, with alpha-trimmed slightly better: it approaches the median for large $d$ but keeps some smoothing.

---

## B. [Compare & Trade-offs]

### B1. Compare image enhancement with image restoration. — **Critical**
- **Page:** 142 (opening paragraph)
- **Why it's predicted:** It's the first paragraph of the chapter and a pure definition comparison. Quiz 1 copied opening definitions almost word for word. It's also the comparison you explicitly asked about.
- **Model answer:**

| | Enhancement | Restoration |
|---|---|---|
| Goal | improve the image in some predefined sense | improve the image in some predefined sense (same) |
| Nature | **largely subjective** (what looks better to a viewer) | **for the most part objective** |
| Knowledge used | no model of how the image was degraded | **a priori knowledge of the degradation phenomenon** |
| Method | heuristic manipulation (contrast, sharpening…) | **model the degradation and apply the inverse process** to recover the original |
| Typical tools | histogram processing, sharpening, emphasis filters | noise models, mean/order-statistic/adaptive filters, notch, inverse and Wiener filters |
  - The two overlap: the same filter (for example the arithmetic mean = box filter) can serve both purposes.

### B2. Noise types: for each noise model, state where it arises and which filter from the notes suits it best. — **Critical**
- **Page:** 147–148 (sources), 152–158 (filter results), 162 (adaptive median rule of thumb)
- **Why it's predicted:** "Which filter is best for which noise" combines several sentences that each look like a quiz stem ("works well for salt but fails for pepper", "Q>0 eliminates pepper"). This is the comparison you asked about.
- **Model answer:**

| Noise | Where it arises (p. 147–148) | Best filter in the notes | Page |
|---|---|---|---|
| Gaussian | electronic circuit noise, sensor noise from poor illumination and/or high temperature | arithmetic / **geometric** mean (geometric loses less detail); midpoint; **adaptive local** filter (sharpest) | 152–153, 156, 160–161 |
| Rayleigh | range imaging | random-noise filters (mean family). The notes give no specific example. | 147 |
| Erlang (Gamma), exponential | laser imaging | random-noise filters. No specific example. | 147 |
| Uniform | least descriptive of practice; basis of random number generators in simulations | arithmetic/geometric mean, **midpoint** | 148, 153, 156 |
| Salt-and-pepper (impulse) | quick transients such as faulty switching | **median** (low density, $P_s,P_p<0.2$); **adaptive median** (higher density, 0.25) | 155–157, 162–164 |
| Pepper only | — | **max** filter; contraharmonic $Q>0$ | 152, 155 |
| Salt only | — | **min** filter; contraharmonic $Q<0$; harmonic mean | 152, 156 |
| Mixed (S&P + Gaussian/uniform) | — | **alpha-trimmed mean** | 156, 158 |
| Periodic | electrical/electromechanical interference during acquisition (the only spatially dependent noise in the chapter) | **notch** filtering in the frequency domain | 150, 165 |

  - Warning: the harmonic mean **fails for pepper**. The contraharmonic **can't** do salt and pepper at the same time, and choosing the wrong sign for $Q$ is disastrous (Fig. 5.9).

### B3. Compare the four mean filters (arithmetic, geometric, harmonic, contraharmonic): equations, behavior and limitations. — **Critical**
- **Page:** 151–154
- **Why it's predicted:** Four close formulas side by side is the ideal setup for near-miss distractors (Quiz 1 Q15 style). The two special cases of the contraharmonic ($Q=0$ and $Q=-1$) are the kind of "reduces to" fact he likes to ask.
- **Model answer:**
  $$\text{Arithmetic: }\hat f(x,y)=\frac{1}{mn}\sum_{(r,c)\in S_{xy}}g(r,c)$$
  $$\text{Geometric: }\hat f(x,y)=\Bigg[\prod_{(r,c)\in S_{xy}}g(r,c)\Bigg]^{\frac{1}{mn}}$$
  $$\text{Harmonic: }\hat f(x,y)=\frac{mn}{\displaystyle\sum_{(r,c)\in S_{xy}}\frac{1}{g(r,c)}}$$
  $$\text{Contraharmonic: }\hat f(x,y)=\frac{\displaystyle\sum_{(r,c)\in S_{xy}}g(r,c)^{Q+1}}{\displaystyle\sum_{(r,c)\in S_{xy}}g(r,c)^{Q}}$$

| Filter | Behavior | Limitation |
|---|---|---|
| Arithmetic | = box filter of Ch3, kernel coefficients $1/mn$; smooths local variations, noise reduced **by blurring** | blurs detail |
| Geometric | smoothing comparable to arithmetic but **loses less detail** (sharper connector fingers, Fig. 5.7(d)) | bad with impulse/pepper noise (a 0 in the product) |
| Harmonic | works well for **salt** and for Gaussian-like noise | **fails for pepper** |
| Contraharmonic (order $Q$) | $Q>0$ eliminates **pepper**; $Q<0$ eliminates **salt** | can't do both at once; you must know whether the noise is dark or light, and a wrong sign is disastrous (Fig. 5.9) |

  - Special cases: $Q=0$ gives the **arithmetic** mean. $Q=-1$ gives the **harmonic** mean.
  - Example 5.2: Gaussian noise with zero mean and variance 400, $3\times3$ filters: the geometric result is sharper than the arithmetic one. Pepper/salt with probability 0.1: $Q=1.5$ cleans pepper (better background, but slightly thins and blurs the dark areas); $Q=-1.5$ cleans salt (the opposite trade-off).
  - General rule (p. 153): arithmetic and geometric (especially geometric) suit random noise like Gaussian or uniform. The contraharmonic suits impulse noise.

### B4. Compare the order-statistic filters (median, max, min, midpoint, alpha-trimmed) with the mean filters. — **Critical**
- **Page:** 154–158
- **Why it's predicted:** It's the same comparison structure as B3. It also contains percentile facts (median = 50th, max = 100th, min = 0th), which are ideal single-fact quiz stems.
- **Model answer:**
  - Order-statistic filters are **nonlinear**. Their response depends on ranking the pixels in $S_{xy}$, not on a weighted sum.
  $$\hat f=\operatorname*{median}_{(r,c)\in S_{xy}}\{g(r,c)\},\quad \hat f=\max_{(r,c)\in S_{xy}}\{g(r,c)\},\quad \hat f=\min_{(r,c)\in S_{xy}}\{g(r,c)\}$$
  $$\text{Midpoint: }\hat f(x,y)=\frac{1}{2}\Big[\max_{(r,c)\in S_{xy}}\{g(r,c)\}+\min_{(r,c)\in S_{xy}}\{g(r,c)\}\Big]$$
  $$\text{Alpha-trimmed: }\hat f(x,y)=\frac{1}{mn-d}\sum_{(r,c)\in S_{xy}}g_R(r,c)$$

| Filter | Percentile / idea | Best for | Side effect |
|---|---|---|---|
| Median | 50th percentile; center pixel included | bipolar **and** unipolar impulse noise; much less blurring than linear smoothing of similar size | repeated passes blur |
| Max | 100th percentile | **pepper** (finds brightest points, erodes dark regions next to bright areas) | removes dark pixels from the borders of dark objects |
| Min | 0th percentile | **salt** (finds darkest points, erodes light regions next to dark areas) | light objects shrink, dark objects grow |
| Midpoint | order statistics **+** averaging | randomly distributed noise: **Gaussian or uniform** | — |
| Alpha-trimmed | delete the $d/2$ lowest and $d/2$ highest, average the remaining $mn-d$ | **mixed noise** (S&P + Gaussian) | — |

  - Alpha-trimmed limits: $d\in[0,\,mn-1]$. $d=0$ gives the **arithmetic mean**. $d=mn-1$ gives the **median**.
  - Versus the mean filters: mean filters reduce noise by averaging, so impulses pull the average and spread out. Ranking discards extreme values, which is why the median beats the mean filters on impulse noise (Fig. 5.12).

### B5. Compare inverse filtering with Wiener (minimum mean square error) filtering. — **Critical**
- **Page:** 173–179 (Examples 5.7, 5.8, 5.9)
- **Why it's predicted:** These are the two headline methods at the end of the chapter, with a dedicated example literally titled "Comparison of deblurring by inverse and Wiener filtering". Two related formulas, one of which reduces to the other, are the same pattern as Quiz 1's paired questions. This is the comparison you asked about.
- **Model answer:**

| | Inverse filter | Wiener filter |
|---|---|---|
| Formula | $\hat F=\dfrac{G}{H}$ | $\hat F=\left[\dfrac{1}{H}\dfrac{\lvert H\rvert^2}{\lvert H\rvert^2+S_\eta/S_f}\right]G$ |
| Uses noise? | **no** explicit provision for noise | uses $H$ **and** the statistics of the noise (power spectra) |
| Basis | divide out the degradation | images and noise as random variables; minimize $e^2=E\{(f-\hat f)^2\}$ |
| Zeros / small $H$ | $N/H$ blows up and dominates $F$ | no problem unless the **whole denominator** is zero |
| Practical fix | limit the frequencies to a radius near the origin (Butterworth LPF of order 10, best radius ≈ 70) | replace $S_\eta/S_f$ with a constant $K$ chosen interactively |
| Relationship | — | if the noise is zero, $S_\eta=0$ and Wiener **reduces to the inverse filter** |
| Results | full inverse is useless (Fig. 5.22(a)), radially limited is acceptable | very close to the original (Fig. 5.23(c)); with heavy noise it's imperfect but readable (Fig. 5.24) |

  - Example 5.9: reducing the noise variance by one order of magnitude had **little effect on the inverse filter**, but the Wiener result improved considerably. Even with the noise reduced by five orders, the inverse result still shows the text through a "curtain" of noise, while Wiener is excellent.

### B6. Spatial filtering vs. frequency-domain filtering for noise: when do we use each? — **High**
- **Page:** 150–151, 165
- **Why it's predicted:** It's a short conceptual comparison taken straight from the transition sentences between 5.3 and 5.4.
- **Model answer:**
  - Noise only: $g=f+\eta$ and $G=F+N$. The noise is generally unknown, so subtracting it isn't an option.
  - **Random additive noise:** spatial filtering is the method of choice (mean, order-statistic, adaptive filters), using the same mechanics as Chapter 3.
  - **Periodic noise:** it shows up as concentrated bursts of energy in the FT at the interference frequencies, so it's filtered in the frequency domain with selective filters. The tool of choice is the **notch filter**. Sometimes $N(u,v)$ can be estimated from the spectrum and subtracted, but that's the exception.
  - Caution (p. 150): an **impulse in the frequency domain** (a spike in the spectrum) is not the same thing as **impulse noise** (salt and pepper) in the spatial domain.

### B7. Compare the two adaptive filters with their non-adaptive counterparts. — **High**
- **Page:** 158, 160–164
- **Model answer:**
  - Non-adaptive filters are applied the same way everywhere, **regardless of how image characteristics vary**. Adaptive filters change their behavior according to the statistics inside $S_{xy}$. They perform better at the cost of **more complexity**.
  - Adaptive local filter vs. arithmetic/geometric mean (Example 5.4, $7\times7$): same noise reduction, much sharper, because it hardly touches high-variance (edge) areas.
  - Adaptive median vs. standard median (Example 5.5, $P_s=P_p=0.25$, which is 2.5× the noise in Fig. 5.10(a)): a $7\times7$ median (the smallest that removes most impulses) breaks the connector fingers. The adaptive median with $S_{\max}=7$ removes noise just as well but keeps the white feed-through holes and the eight-legged component. The standard median replaces **every** pixel, while the adaptive one changes only the impulses.
  - The standard median works well when $P_s,P_p<0.2$. The adaptive median handles larger probabilities. Choose $S_{\max}$ by first experimenting with standard median sizes to get a visual baseline.

---

## C. [Why / Conceptual & Captions]

### C1. Explain the degradation/restoration model (Fig. 5.1) in both domains. — **Critical**
- **Page:** 142–143
- **Why it's predicted:** These are "the foundation for most of the restoration material in this chapter" (the notes' words). It's a block diagram with a caption, and the convolution theorem is the same theorem Quiz 1 drew on in Ch4.
- **Model answer:**
  - Degradation: an operator $H$ acts on $f(x,y)$ and additive noise $\eta(x,y)$ is added, giving $g(x,y)$. Restoration: filter(s) produce the estimate $\hat f(x,y)$, which should be as close as possible to $f$. The more we know about $H$ and $\eta$, the closer it gets.
  - If $H$ is linear and position-invariant:
    $$g(x,y)=(h\star f)(x,y)+\eta(x,y)$$
    $$G(u,v)=H(u,v)F(u,v)+N(u,v)$$
    where $h(x,y)$ is the spatial representation of the degradation function and $\star$ is convolution. The frequency form follows from the **convolution theorem**. Capital letters are Fourier transforms.
  - Plan of the chapter: 5.2–5.4 deal with **noise only** ($H$ = identity). From 5.5 on, both $h$ and $\eta$ are present.

### C2. Why is the Gaussian model used so often? What do the 0.68 and 0.95 figures mean? — **High**
- **Page:** 143–144
- **Why it's predicted:** It's a single sentence with numbers, the kind of fact Quiz 1 turned into an MCQ.
- **Model answer:**
  - Because of its **mathematical tractability** in both the spatial and frequency domains. It's so convenient that it's used even where it's only marginally applicable.
  - $$p(z)=\frac{1}{\sqrt{2\pi}\,\sigma}\,e^{-\frac{(z-\bar z)^2}{2\sigma^2}},\qquad -\infty<z<\infty$$
  - About **68%** of values lie in $[\bar z-\sigma,\ \bar z+\sigma]$ and about **95%** in $[\bar z-2\sigma,\ \bar z+2\sigma]$. The peak is $\frac{1}{\sqrt{2\pi}\sigma}$ and it drops to $\frac{0.607}{\sqrt{2\pi}\sigma}$ at $\bar z\pm\sigma$ (Fig. 5.2(a)).

### C3. Explain Example 5.1 / Figs. 5.3–5.4: why that test pattern, and what the histograms show. — **High**
- **Page:** 148–149
- **Why it's predicted:** It's caption-heavy, and the conclusion ("only salt-and-pepper is visually identifiable") is a quotable sentence.
- **Model answer:**
  - The test pattern is made of simple constant areas spanning black to near-white in **only three increments**, which makes it easy to analyze the noise visually.
  - Each of the six noise types was added with parameters chosen so the three histogram peaks **start to merge**. The noise is visible but the structure isn't hidden.
  - The histograms closely match the PDFs in Fig. 5.2.
  - Apart from slightly different overall intensity, the first five noisy images look almost the same even though their histograms differ a lot. **Only salt-and-pepper (Fig. 5.4(i)) is visually indicative of its noise type.**
  - The S&P histogram has **no peak for $V$**, because $V$ only means "leave the pixel unchanged" during noise creation. The 0 and $2^k-1$ peaks are drawn slightly displaced so they don't blend with the page background.

### C4. Why does the inverse filter fail even when $H$ is known exactly? Explain Example 5.7 and the role of the cutoff radius. — **Critical**
- **Page:** 173–174 (Fig. 5.22)
- **Why it's predicted:** It's the central "why" of the deblurring half of the chapter, it has a full caption sequence, and the numbers (40/70/85, order 10) are quiz-ready.
- **Model answer:**
  $$\hat F(u,v)=\frac{G(u,v)}{H(u,v)}=F(u,v)+\frac{N(u,v)}{H(u,v)}$$
  - Even with the exact $H$, $F$ can't be recovered because **$N(u,v)$ is unknown**.
  - Where $H$ is zero or very small, $N/H$ **dominates** $F$.
  - Example 5.7: $H$ = turbulence model with $k=0.0025$, centered with the $M/2,N/2$ offsets ($M=N=480$, no padding):
    $$H(u,v)=e^{-k\left[(u-M/2)^2+(v-N/2)^2\right]^{5/6}}$$
    A Gaussian-shaped function has **no zeros**, yet its values far from the center get so small that full inverse filtering is useless (Fig. 5.22(a)).
  - Fix: apply the ratio only near the origin, cutting it off with a **Butterworth lowpass of order 10** (sharp but smooth transition). Radius 40 is blurred, **≈70 is best**, 85 shows the image behind a "curtain" of noise, and larger radii look more and more like (a).

### C5. Why is the contraharmonic sign so important? Explain Fig. 5.9. — **High**
- **Page:** 152–154
- **Model answer:**
  - With $Q>0$, large values are emphasized by $g^{Q+1}/g^{Q}$, so dark (pepper) pixels are suppressed. With $Q<0$, small values dominate, so bright (salt) pixels are suppressed.
  - Fig. 5.9(a): the pepper image filtered with $Q=-1.5$ makes the pepper worse. Fig. 5.9(b): the salt image filtered with $Q=1.5$ makes the salt worse. "The results of choosing the wrong sign for $Q$ can be disastrous."
  - So you must know **in advance** whether the noise is dark or light. The order-statistic and adaptive filters that follow remove this shortcoming.

### C6. Why does the Wiener filter avoid the zero problem? What do the seven terms mean? — **High**
- **Page:** 175–176
- **Model answer:**
  - In the first form the denominator is $S_f\lvert H\rvert^2+S_\eta$. It is zero only if **the whole denominator** is zero at the same $(u,v)$, not just $H$.
  - Terms: (1) $\hat F$ = FT of the estimate of the undegraded image; (2) $G$ = FT of the degraded image; (3) $H$ = degradation transfer function (FT of the spatial degradation); (4) $H^*$ = complex conjugate of $H$; (5) $\lvert H\rvert^2=H^*H$; (6) $S_\eta=\lvert N\rvert^2$ = power spectrum of the noise; (7) $S_f=\lvert F\rvert^2$ = power spectrum of the undegraded image.
  - The filter is the bracketed term. Other names: **minimum mean square error filter** or **least square error filter** (N. Wiener, 1942). The spatial result is the inverse FT of $\hat F$.

### C7. What is periodic noise, and why does it appear as a pair of impulses in the spectrum? — **Medium**
- **Page:** 150 (Fig. 5.5), 165
- **Model answer:**
  - It arises from electrical or electromechanical interference during acquisition. It's the **only spatially dependent** noise in the chapter.
  - The FT of a pure sinusoid is **a pair of conjugate impulses** at the sine's conjugate frequencies. A strong enough sine wave produces one pair per sine (Fig. 5.5(b)), and removing those impulses removes the noise.

### C8. Why is $\sigma_\eta^2$ the only a priori quantity in the adaptive local filter, and what happens if the estimate is wrong? — **Medium**
- **Page:** 160, 162
- **Model answer:** see A2. Local mean and variance come from $S_{xy}$; $\sigma_\eta^2$ is a constant estimated from sample noisy images. Too low gives too little correction, so the output looks like the noisy input. Too high clips the ratio at 1 too often, subtracting the mean more often than it should. If negatives are allowed and rescaled, dynamic range is lost.

---

## D. [Formula & Derivation]

### D1. Write the PDF, mean and variance of each noise model (Gaussian, Rayleigh, Erlang, exponential, uniform, salt-and-pepper). — **Critical**
- **Page:** 143–147 (Eqs. 5-3 to 5-18; plots in Fig. 5.2)
- **Why it's predicted:** These are six formulas that look alike, the best possible material for near-miss distractors (Quiz 1 Q15 style). The "exponential = Erlang with $b=1$" special case is also a natural question.
- **Model answer:**
  - **Gaussian:**
    $$p(z)=\frac{1}{\sqrt{2\pi}\,\sigma}\,e^{-\frac{(z-\bar z)^2}{2\sigma^2}},\quad -\infty<z<\infty$$
  - **Rayleigh:**
    $$p(z)=\begin{cases}\dfrac{2}{b}(z-a)\,e^{-(z-a)^2/b} & z\ge a\\[4pt] 0 & z<a\end{cases}\qquad \bar z=a+\sqrt{\pi b/4},\qquad \sigma^2=\frac{b(4-\pi)}{4}$$
    Displaced from the origin and **skewed to the right**, useful for modeling skewed histograms. The peak is $0.607\sqrt{2/b}$ at $z=a+\sqrt{b/2}$.
  - **Erlang (Gamma):**
    $$p(z)=\begin{cases}\dfrac{a^b z^{b-1}}{(b-1)!}\,e^{-az} & z\ge0\\[4pt] 0 & z<0\end{cases}\qquad \bar z=\frac{b}{a},\qquad \sigma^2=\frac{b}{a^2}$$
    $b$ is a positive integer ($a>0$, see the trap table). The peak is $K=\dfrac{a(b-1)^{b-1}}{(b-1)!}e^{-(b-1)}$ at $z=(b-1)/a$.
  - **Exponential:**
    $$p(z)=\begin{cases}a\,e^{-az} & z\ge0\\ 0 & z<0\end{cases}\qquad \bar z=\frac{1}{a},\qquad \sigma^2=\frac{1}{a^2},\qquad a>0$$
    It's the Erlang PDF with $b=1$.
  - **Uniform:**
    $$p(z)=\begin{cases}\dfrac{1}{b-a} & a\le z\le b\\[4pt] 0 & \text{otherwise}\end{cases}\qquad \bar z=\frac{a+b}{2},\qquad \sigma^2=\frac{(b-a)^2}{12}$$
  - **Salt-and-pepper** ($k$ bits, range $[0,\,2^k-1]$):
    $$p(z)=\begin{cases}P_s & z=2^k-1\\ P_p & z=0\\ 1-(P_s+P_p) & z=V\end{cases}\qquad 0<V<2^k-1$$
    $$\bar z=(0)P_p+V(1-P_s-P_p)+(2^k-1)P_s$$
    $$\sigma^2=(0-\bar z)^2P_p+(V-\bar z)^2(1-P_s-P_p)+(2^k-1-\bar z)^2P_s$$
    (The notes write $K$ for $V$ and drop $-\bar z$ from the last term; see the trap table.)

### D2. Salt-and-pepper noise: define the noise density, explain how an image is corrupted, and work the numerical example. — **High**
- **Page:** 146–147
- **Why it's predicted:** A numerical example ($P_s=0.02$, $P_p=0.01$) inside the notes is easy to turn into a short calculation.
- **Model answer:**
  - Noise density: $P=P_s+P_p$. For $P_s=0.02$ and $P_p=0.01$, $P=0.03$: about 2% of pixels are salt, 1% are pepper and 3% are corrupted in total.
  - Corrupting $f$ with a noise image $h$ of the same size: put 0 wherever $h=0$, put $2^k-1$ wherever $h=2^k-1$, and leave $f$ unchanged wherever $h=V$.
  - If neither $P_s$ nor $P_p$ is zero (especially if they're equal), the corrupted pixels look like white and black granules, hence the name.
  - Other names: **bipolar impulse** noise (**unipolar** if $P_s$ or $P_p$ is 0), data-drop-out noise, spike noise. Impulse and salt-and-pepper are used interchangeably.
  - S&P noise is specified by the probabilities, not by mean and variance. The mean and variance are given only for completeness.

### D3. Wiener filter: state the error criterion and assumptions, write the three equivalent forms, and give the constant-$K$ approximation. — **Critical**
- **Page:** 174–177 (Eqs. 5-40, 5-41, second 5-44)
- **Why it's predicted:** It's the final and most formula-heavy result of the chapter. Three equivalent forms of one equation are exactly the "same concept, two forms" pattern of Quiz 1 Q4/Q13.
- **Model answer:**
  - Criterion: $$e^2=E\left\{(f-\hat f)^2\right\}$$
  - Assumptions: noise and image are **uncorrelated**, one or the other has **zero mean**, and the estimate's intensities are a **linear function** of the degraded image's intensities.
  - Minimum in the frequency domain:
    $$\hat F(u,v)=\left[\frac{H^*(u,v)\,S_f(u,v)}{S_f(u,v)\lvert H(u,v)\rvert^2+S_\eta(u,v)}\right]G(u,v)$$
    $$=\left[\frac{H^*(u,v)}{\lvert H(u,v)\rvert^2+S_\eta(u,v)/S_f(u,v)}\right]G(u,v)$$
    $$=\left[\frac{1}{H(u,v)}\,\frac{\lvert H(u,v)\rvert^2}{\lvert H(u,v)\rvert^2+S_\eta(u,v)/S_f(u,v)}\right]G(u,v)$$
    The steps use $H^*H=\lvert H\rvert^2$ (a complex number times its conjugate is its magnitude squared).
  - If $S_\eta=0$: $\hat F=G/H$, the **inverse filter**.
  - White noise has a constant spectrum, but $S_f$ is seldom known, so approximate:
    $$\hat F(u,v)=\left[\frac{1}{H(u,v)}\,\frac{\lvert H(u,v)\rvert^2}{\lvert H(u,v)\rvert^2+K}\right]G(u,v)$$
    $K$ is a specified constant added to all terms of $\lvert H\rvert^2$, chosen interactively for the best visual result (Examples 5.8, 5.9).

### D4. Define SNR (frequency and spatial domain) and MSE. What do RMSE and RMS-SNR mean? — **High**
- **Page:** 176–177 (Eqs. 5-42, 5-43, first 5-44)
- **Why it's predicted:** These are three formulas that look alike (sums over $u,v$ vs. $x,y$, with or without $1/MN$), which suits near-miss distractors.
- **Model answer:**
  $$\text{SNR}=\frac{\displaystyle\sum_{u=0}^{M-1}\sum_{v=0}^{N-1}\lvert F(u,v)\rvert^2}{\displaystyle\sum_{u=0}^{M-1}\sum_{v=0}^{N-1}\lvert N(u,v)\rvert^2}$$
  - The ratio of the information-bearing signal power (the original image) to the noise power. Low noise means high SNR. It's an important measure for characterizing restoration algorithms.
  $$\text{MSE}=\frac{1}{MN}\sum_{x=0}^{M-1}\sum_{y=0}^{N-1}\big[f(x,y)-\hat f(x,y)\big]^2$$
  - Spatial SNR: treat the restored image as the "signal" and the difference from the original as the "noise":
  $$\text{SNR}=\frac{\displaystyle\sum_{x=0}^{M-1}\sum_{y=0}^{N-1}\hat f(x,y)^2}{\displaystyle\sum_{x=0}^{M-1}\sum_{y=0}^{N-1}\big[f(x,y)-\hat f(x,y)\big]^2}$$
  - The closer $f$ and $\hat f$ are, the larger this ratio. Square roots of the two measures give the **root-mean-square error** and the **root-mean-square SNR**.
  - Quantitative measures don't necessarily match perceived image quality.

### D5. Derive the inverse-filter error term and the experimentation/observation estimates of $H$. — **High**
- **Page:** 170–173
- **Model answer:**
  - From $G=HF+N$, dividing element by element by $H$:
    $$\hat F=\frac{G}{H}=\frac{HF+N}{H}=F+\frac{N}{H}$$
  - Observation (noise negligible in a strong-signal area): $G_s\approx H_sF_s$, so $H_s=G_s/\hat F_s$.
  - Experimentation: the input is an impulse $A\,\delta(x,y)$, and its FT is the constant $A$. So $G=H\cdot A$, which gives $H=G/A$.

### D6. Adaptive local noise-reduction filter: write it and show that it satisfies the three conditions. — **High**
- **Page:** 160
- **Model answer:** see A2. The proof is the substitution: $\sigma_\eta^2=0$ gives $\hat f=g$. $\sigma_{S_{xy}}^2\gg\sigma_\eta^2$ makes the ratio approach 0, so $\hat f\approx g$. $\sigma_{S_{xy}}^2=\sigma_\eta^2$ makes the ratio 1, so $\hat f=g-(g-\bar z_{S_{xy}})=\bar z_{S_{xy}}$.

### D7. Show that the contraharmonic filter reduces to the arithmetic and harmonic means, and that alpha-trimmed reduces to the arithmetic mean and the median. — **High**
- **Page:** 152, 156
- **Model answer:**
  - $Q=0$: $$\hat f=\frac{\sum g^{1}}{\sum g^{0}}=\frac{\sum g}{mn}\quad\text{(arithmetic)}$$
  - $Q=-1$: $$\hat f=\frac{\sum g^{0}}{\sum g^{-1}}=\frac{mn}{\sum 1/g}\quad\text{(harmonic)}$$
  - Alpha-trimmed, $d=0$: nothing is removed, so the sum of all $mn$ pixels divided by $mn$ is the arithmetic mean.
  - Alpha-trimmed, $d=mn-1$: $(mn-1)/2$ values are removed from each end, so only the middle value remains and is divided by 1. That's the median.

### D8. Notch reject/pass filters: general form, distances, Butterworth example. — **Medium**
- **Page:** 165–166 (Eqs. 5-30 to 5-34; Fig. 5.15)
- **Model answer:**
  $$H_{NR}(u,v)=\prod_{k=1}^{Q}H_k(u,v)\,H_{-k}(u,v)$$
  $$D_k(u,v)=\big[(u-M/2-u_k)^2+(v-N/2-v_k)^2\big]^{1/2},\qquad D_{-k}(u,v)=\big[(u-M/2+u_k)^2+(v-N/2+v_k)^2\big]^{1/2}$$
  $$H_{NR}(u,v)=\prod_{k=1}^{3}\left[\frac{1}{1+[D_{0k}/D_k(u,v)]^{n}}\right]\left[\frac{1}{1+[D_{0k}/D_{-k}(u,v)]^{n}}\right],\qquad H_{NP}(u,v)=1-H_{NR}(u,v)$$
  - Centers are measured from the center of the frequency rectangle $[\lfloor M/2\rfloor,\lfloor N/2\rfloor]$. $D_{0k}$ is the same within a pair and may differ between pairs. Notch filters of any shape are allowed if they're **zero-phase-shift** functions.
  - Fig. 5.15: ideal, Gaussian and Butterworth notch reject functions with one notch pair. The Butterworth shape is a transition between the sharp ideal and the broad, smooth Gaussian.

### D9. Hufnagel–Stanley turbulence model: write it and relate it to the Gaussian lowpass filter. — **Medium**
- **Page:** 171–172
- **Model answer:**
  $$H(u,v)=e^{-k(u^2+v^2)^{5/6}}$$
  - $k$ depends on the nature of the turbulence: $0.0025$ is severe, $0.001$ mild and $0.00025$ low.
  - Apart from the $5/6$ power, it has the same form as the GLPF. In fact the GLPF is sometimes used to model mild, uniform blurring. The model is based on the physical characteristics of atmospheric turbulence.

---

## E. Priority summary (for review)

| # | Question | Level | Page |
|---|---|---|---|
| B1 | Enhancement vs. restoration | Critical | 142 |
| C1 | Degradation/restoration model (Fig. 5.1, Eqs. 5-1, 5-2) | Critical | 142–143 |
| D1 | Six noise PDFs with mean and variance | Critical | 143–147 |
| B2 | Each noise type: source and best filter | Critical | 147–164 |
| B3 | Four mean filters (+ contraharmonic $Q$) | Critical | 151–154 |
| B4 | Order-statistic filters vs. mean filters | Critical | 154–158 |
| A1 | Adaptive median algorithm (Level A/B) | Critical | 162–164 |
| A2 | Adaptive local noise-reduction filter | Critical | 159–162 |
| B5 | Inverse vs. Wiener | Critical | 173–179 |
| C4 | Why inverse filtering fails; cutoff radius 40/70/85 | Critical | 173–174 |
| D3 | Wiener: criterion, 3 forms, constant $K$ | Critical | 174–177 |
| A3 | Periodic noise removal with notch filters | High | 150, 165–169 |
| A4 | Three ways to estimate $H$ + blind deconvolution | High | 170–172 |
| B6 | Spatial vs. frequency filtering for noise | High | 150–151, 165 |
| B7 | Adaptive vs. non-adaptive filters | High | 158–164 |
| C2 | Gaussian tractability, 68% / 95% | High | 143–144 |
| C3 | Example 5.1 test pattern and histograms | High | 148–149 |
| C5 | Contraharmonic wrong sign (Fig. 5.9) | High | 152–154 |
| C6 | Wiener: zero problem and the 7 terms | High | 175–176 |
| D2 | S&P noise density + corruption procedure | High | 146–147 |
| D4 | SNR (freq./spatial), MSE, RMS | High | 176–177 |
| D5 | Inverse error term, $H=G/A$, $H_s=G_s/\hat F_s$ | High | 170–173 |
| D6 | Proving the three adaptive conditions | High | 160 |
| D7 | Contraharmonic and alpha-trimmed special cases | High | 152, 156 |
| A5, C7, C8, D8, D9 | Example 5.3 sequence, periodic noise, $\sigma_\eta^2$ estimate, notch equations, turbulence model | Medium | 150–172 |
