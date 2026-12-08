# Predicted Essay Questions — Chapter 4: Filtering in the Frequency Domain

> **Source:** New professor's lecture notes, printed pages **93–141** (every page was checked as an image, including equations, figure captions and example notes).
> **Style evidence:** DIP Quiz 1 – Model 1 (Prof. Dr. Mohammed Elmogy). 10 of its 15 questions come from this chapter (Q1, Q2, Q4, Q6, Q7, Q8, Q9, Q11, Q13, Q15).
> **Old professor's data:** not used for any prediction in this file.

---

## 0. Read this first

### How importance is rated
- **Critical:** the topic was tested directly in Quiz 1, or it is the backbone that several quiz questions depend on. It's very likely to come back as an essay question.
- **High:** it's in the notes with a formula, a list of steps or a comparison, and it sits right next to quizzed material. Quiz 1 stopped at lowpass filters (p. 112–123), so the sections after that (highpass, emphasis, selective filters) are still untested and are natural material for the next exam.
- **Medium:** examples, applications and side derivations. The professor's habit of reading captions makes these worth knowing.

### What the notes contain (and what they don't)
- **4.1** Introduction (p. 93) · **4.2** Fourier history (p. 93–95) · **Preliminary concepts:** complex numbers, Fourier series, continuous FT (p. 95–99) · **4.3** 1-D DFT (p. 100–101) · **4.5** 2-D transforms (p. 101–102) · **4.6** DFT properties (p. 102–109) · **4.7** filtering basics and the steps (p. 109–112) · **4.8** lowpass ILPF/GLPF/BLPF plus applications (p. 112–123) · **4.9** highpass, Laplacian, unsharp masking, high-boost and high-frequency emphasis (p. 124–134) · **4.10** bandreject, bandpass and notch (p. 134–141).
- ⚠️ **Homomorphic filtering is not in the professor's notes.** Chapter 4 ends at notch filtering (p. 141). This file doesn't predict homomorphic questions because nothing in the primary source supports them. There's also no section on the FFT, separability or wraparound error in detail. Those only come up in passing: Table 4.1 (p. 109) and p. 138.

### Traps hidden in the notes (the professor's wording vs. the correct form)
| Page | What the notes say | What to write | Why it matters |
|---|---|---|---|
| 105 | "spectrum has even symmetry: $F(u,v)=F(-u,-v)$" | $\lvert F(u,v)\rvert=\lvert F(-u,-v)\rvert$ (and $F(u,v)=F^*(-u,-v)$) | Conjugate symmetry applies to $F$. Even symmetry applies to the **spectrum** $\lvert F\rvert$. |
| 106 | $\lvert F(0,0)\rvert = MN\lvert f\rvert$ | $\lvert F(0,0)\rvert = MN\lvert\bar f\rvert$ | It's the **average** $\bar f$, not $f$. |
| 112 | Step 6: $i=0..M-1,\ k=0..N-1$ | the array is padded, so $i=0..P-1,\ k=0..Q-1$ | P×Q after padding |
| 135 | "key requirements of a **bandpass** transfer function … must be zero at $C_0$" | these are the requirements of a **bandreject** function | A bandpass function equals 1 at $C_0$, not 0. |
| 100 / 102 | forward DFT has **no** $1/M$ (or $1/MN$). The $1/MN$ goes on the **inverse**. | keep it that way | This was a distractor in Quiz 1 Q15. |

---

## A. [Steps / Pipeline]

### A1. List and explain the steps of filtering in the frequency domain (with equations). — **Critical**
- **Page:** 112 (steps), 109–110 (basic equation)
- **Why it's predicted:** Quiz 1 Q7 (P = 2M, Q = 2N), Q9 (centering before the DFT and after the IDFT) and Q2 ($D(u,v)$ to the center P/2, Q/2) all come from this one list. It's the most heavily tested block in the chapter.
- **Model answer:**
  1. Given $f(x,y)$ of size $M\times N$, choose the padding sizes $P=2M$ and $Q=2N$.
  2. Form the padded image $f_p(x,y)$ of size $P\times Q$ using **zero, mirror or replicate** padding.
  3. Center the transform: multiply $f_p(x,y)$ by $(-1)^{x+y}$.
  4. Compute the DFT $F(u,v)$ of the image from step 3.
  5. Build a **real, symmetric** transfer function $H(u,v)$ of size $P\times Q$ centered at $(P/2,\,Q/2)$.
  6. Multiply element by element: $G(u,v)=H(u,v)\,F(u,v)$, that is, $G(i,k)=H(i,k)F(i,k)$.
  7. Get the padded filtered image:
     $$g_p(x,y)=\Big(\operatorname{real}\big[\mathfrak{F}^{-1}\{G(u,v)\}\big]\Big)(-1)^{x+y}$$
  8. Extract the $M\times N$ region from the **top-left quadrant** of $g_p(x,y)$ to get $g(x,y)$.
  - Basic equation (p. 110): $g(x,y)=\operatorname{Real}\{\mathfrak{F}^{-1}[H(u,v)F(u,v)]\}$.
  - Why $H$ must be symmetric about its center: specifying $H$ is much simpler that way, and it requires $F$ to be centered, which is the reason for step 3 (p. 110).
  - Why we take the real part: the input and $H$ are real and symmetric, so the IDFT should be real. Any imaginary part is a small computational error.

### A2. Explain how the spectrum is centered, and why it needs to be. — **Critical**
- **Page:** 103–104 (periodicity, Fig. 4.5), 107 (Example 4.3), 110
- **Why it's predicted:** Quiz 1 Q9. The professor also likes the Fig. 4.5 captions.
- **Model answer:**
  - The DFT is infinitely periodic: $F(u,v)=F(u+k_1M,\,v)=F(u,\,v+k_2N)=F(u+k_1M,\,v+k_2N)$.
  - In 1-D, the interval $[0,M-1]$ holds **two half periods that meet at $M/2$**, with the low frequencies at the ends. In 2-D it holds **four quarter periods meeting at $(M/2,N/2)$**. That's why an uncentered spectrum shows bright areas in the **four corners** (Fig. 4.6(b)).
  - Translation property: $f(x,y)e^{j2\pi(u_0x/M+v_0y/N)}\Leftrightarrow F(u-u_0,\,v-v_0)$.
  - Let $(u_0,v_0)=(M/2,N/2)$. The exponential becomes $e^{j\pi(x+y)}=(-1)^{x+y}$ because $x,y$ are integers:
    $$f(x,y)(-1)^{x+y}\Leftrightarrow F(u-M/2,\;v-N/2)$$
  - This moves $F(0,0)$ to the center of the frequency rectangle, so one complete, contiguous period is shown.
  - After the IDFT, multiply the real part by $(-1)^{x+y}$ again to undo the sign alternation (step 7).
  - For display, use a log transform $\log(1+\lvert F(u,v)\rvert)$ with $c=1$ because the dc term dominates the dynamic range (p. 107).

### A3. Steps of unsharp masking / high-boost filtering in the frequency domain. — **High**
- **Page:** 132–133
- **Why it's predicted:** It mirrors the Chapter 3 unsharp masking topic, and Quiz 1 already mixed Ch3 sharpening with Ch4. It has a clean derivation.
- **Model answer:**
  1. Smooth the image: $f_{LP}(x,y)=\mathfrak{F}^{-1}[H_{LP}(u,v)F(u,v)]$.
  2. Form the mask: $g_{mask}(x,y)=f(x,y)-f_{LP}(x,y)$.
  3. Add the weighted mask: $g(x,y)=f(x,y)+k\,g_{mask}(x,y)$, where **$k=1$ gives unsharp masking** and **$k>1$ gives high-boost filtering**.
  4. Everything in the frequency domain:
     $$g(x,y)=\mathfrak{F}^{-1}\Big\{\big(1+k[1-H_{LP}(u,v)]\big)F(u,v)\Big\}=\mathfrak{F}^{-1}\Big\{\big[1+k\,H_{HP}(u,v)\big]F(u,v)\Big\}$$
  5. The bracket $[1+kH_{HP}]$ is the **high-frequency-emphasis** transfer function. The general form is
     $$g(x,y)=\mathfrak{F}^{-1}\big\{[k_1+k_2H_{HP}(u,v)]F(u,v)\big\},\quad k_1\ge 0,\ k_2>0$$
     $k_1$ offsets the function so the dc term isn't zeroed out, and $k_2$ controls how much the high frequencies contribute.

### A4. The pipeline in Example 4.10 (chest X-ray): GHPF, then high-frequency emphasis, then histogram equalization. — **High**
- **Page:** 133–134 (Fig. 4.26)
- **Why it's predicted:** It's a multi-step example with exact parameters, the kind of note the professor reads (Q11 came from a caption).
- **Model answer:**
  - Input: a 503×720 chest X-ray with a narrow intensity range, biased toward dark. X-rays can't be focused like optical lenses, so the image is slightly blurred.
  - **Why a Gaussian HPF:** ringing is unacceptable in medical imaging, and the spatial form of a GHPF is also Gaussian, so there's no ringing.
  - $D_0=70$, about **10% of the long image dimension**: enough to sharpen boundaries without over-sharpening noise.
  - GHPF alone (Fig. 4.26(b)): rather featureless, but the edges of the ribs are clear.
  - High-frequency emphasis with $k_1=0.5,\ k_2=0.75$ (Fig. 4.26(c)): gray-level tonality is restored and features are sharper, though the image is still dark.
  - Histogram equalization (Fig. 4.26(d)): the narrow intensity range makes the image an ideal candidate. Bone structure becomes clear. It's a little noisy, which is typical when an X-ray's gray scale is expanded.
  - **Conclusion:** the combination does better than either method alone. Spatial processing complements frequency-domain filtering.

### A5. Steps for removing periodic interference with notch filters (Saturn rings and moiré). — **Medium**
- **Page:** 137–141 (Figs. 4.29–4.31)
- **Model answer:**
  1. Compute the spectrum and find the energy bursts. A pure sine transforms to a **pair of conjugate-symmetric impulses**.
  2. Build a notch reject filter whose notch centers sit on the bursts. For zero phase shift, every notch at $(u_k,v_k)$ needs a partner at $(-u_k,-v_k)$.
  3. Multiply and take the IDFT (using the Section 4.7 procedure). Notch work is often done **interactively, without padding**, because working with the actual DFT outweighs the small wraparound error.
  4. To see the interference itself, use the notch pass filter $H_{NP}=1-H_{NR}$ and take the IDFT (Fig. 4.31).
  - Moiré example: Butterworth notch reject with **$D_0=9$ and $n=4$** for all notch pairs. The radius was chosen by eye to cover the bursts, and $n$ was chosen for sharp transitions.
  - Saturn example (Cassini): the interference was an **AC signal superimposed on the camera video signal just before digitizing**. The fix was a narrow vertical **notch rectangle** starting at the lowest-frequency burst and running along the rest of the vertical axis.

---

## B. [Compare & Trade-offs]

### B1. Compare the ideal, Gaussian and Butterworth lowpass filters (equations, behavior, ringing). — **Critical**
- **Page:** 113–121 (Table 4.2 on p. 121)
- **Why it's predicted:** Quiz 1 Q8 (GLPF = 0.607 at $D_0$) and Q11 (padding in these same examples). It's the main comparison in the chapter.
- **Model answer:**

| | ILPF | GLPF | BLPF (order $n$) |
|---|---|---|---|
| $H(u,v)$ | $1$ if $D\le D_0$, $0$ if $D>D_0$ | $e^{-D^2(u,v)/2D_0^2}$ | $\dfrac{1}{1+[D(u,v)/D_0]^{2n}}$ |
| Value at $D=D_0$ | sharp jump from 1 to 0 | $e^{-1/2}\approx 0.607$ | $0.5$ |
| Transition | very sharp | very smooth | controlled by $n$, sits between the two |
| Ringing | severe (sinc-like kernel) | **none** (the IDFT of a Gaussian is a Gaussian) | none for $n=1$, imperceptible for $n=2$–3, significant at high $n$. At $n=20$ it looks like the ILPF. |
| Smoothing at the same $D_0$ | most blurring | least | in between |
| Practical? | No, but useful for understanding. It can't be built with electronic components, only simulated. | Yes, where no artifact is acceptable (medical) | Yes. **$n=2$–3 is the best compromise.** |

  - $D(u,v)=\big[(u-P/2)^2+(v-Q/2)^2\big]^{1/2}$.
  - BLPF: a large $n$ approaches the ILPF, and a small $n$ approaches the GLPF (p. 112, 119).
  - The price of the BLPF's extra control over the transition is a possibility of ringing (p. 118).
  - Example 4.6 used $n=2.25$.

### B2. Compare the ideal, Gaussian and Butterworth highpass filters. — **High**
- **Page:** 124–128 (Table 4.3 on p. 127, Figs. 4.20–4.23)
- **Model answer:**
  - $H_{HP}(u,v)=1-H_{LP}(u,v)$.
  - IHPF: $0$ if $D\le D_0$, $1$ if $D>D_0$. GHPF: $1-e^{-D^2/2D_0^2}$. BHPF: $\dfrac{1}{1+[D_0/D(u,v)]^{2n}}$. Note the ratio flips to $D_0/D$.
  - Spatial kernel: $h_{HP}(x,y)=\delta(x,y)-h_{LP}(x,y)$, since the IDFT of 1 is a unit impulse. In the center of the ideal kernel's profile there's a bright dot, the impulse.
  - IHPF: the same ringing as the ILPF. In Example 4.7 the blotches inside the strokes of the letter "a" are ringing artifacts.
  - The GHPF has a broader "skirt" than the BHPF, so **Butterworth spatial kernels are broader than Gaussian ones** (p. 126). This is a caption-level detail.
  - Example 4.7, $D_0=60$, $n=2$: the filters removed about **95% of the image energy**. Everything visible sits in the upper 5%.
  - $D_0=160$: the remaining energy is about **2.5%**, half of the first row, yet boundaries are much cleaner, especially with the Gaussian and Butterworth filters. This is the acceptable result when edge detection matters.
  - All HPFs set the dc term to 0, so the image has no tonality and has negative values. Unscaled, those are clipped to black.

### B3. Compare zero padding with mirror (and replicate) padding. Why is padding needed at all? — **Critical**
- **Page:** 112 (step 2), captions of Figs. 4.10, 4.13 and 4.15 (p. 115, 118, 120), 138
- **Why it's predicted:** Quiz 1 Q11 came straight from these captions. Q7 tests the padding size.
- **Model answer:**
  - **Why pad:** the DFT implies periodicity, so multiplying transforms gives a **circular (periodic) convolution** (p. 108). Without padding, neighboring periods interfere, which is wraparound error. Pad to $P=2M,\ Q=2N$.
  - **Zero padding:** adds black (0) borders. A lowpass filter blurs that border into the image and leaves a **dark band at the edges**.
  - **Mirror padding:** reflects the image across its border, so there's no artificial jump in intensity and no dark border. The captions say: "*We used mirror padding to avoid the black borders characteristic of zero padding.*"
  - **Replicate padding:** repeats the border pixels. It's another option listed in step 2.
  - Exception (p. 138): notch filtering is often done interactively **without padding**. The convenience outweighs the small wraparound error, and a padded final result can be produced afterwards by adjusting the parameters.

### B4. Ringing: what it is, where it comes from, and which filters produce it. — **Critical**
- **Page:** 114–116 (Figs. 4.10, 4.11), 117, 119–121 (Fig. 4.16), 126, 128
- **Why it's predicted:** It's the conceptual heart of Quiz 1 Q8. Q11 is in the same examples.
- **Model answer:**
  - Ringing shows up as rippling rings around edges. In Fig. 4.10 it **gets finer in texture as less high-frequency content is removed**, and it's still visible when only 2% of the power is removed.
  - Explanation through the convolution theorem: the IDFT of an ILPF is a **sinc-like** kernel. Filtering means convolving this kernel with every pixel, which acts as an impulse.
    - The **center lobe** causes the blurring.
    - The **outer, smaller lobes** cause the ringing.
  - The spread of the kernel is **inversely proportional** to $D_0$. A large $D_0$ makes the kernel approach an impulse, so there's no blurring.
  - Gaussian: no ringing at all. Butterworth: none at $n=1$, mild at $n=2$ (small negative values), significant at higher $n$. The ideal filter has ringing whether it's lowpass or highpass.

### B5. Lowpass vs. highpass vs. offset highpass vs. high-frequency emphasis. — **High**
- **Page:** 110–111 (Figs. 4.7, 4.8), 132–133
- **Model answer:**
  - Low frequencies correspond to slowly varying intensities (the walls of a room, a cloudless sky). High frequencies correspond to sharp transitions (edges and noise).
  - LPF: blurs the image. HPF: enhances sharp detail but reduces contrast.
  - The HPF and the "zero only the dc term" filter (Fig. 4.7) give a very dark image with an average of zero. Negative values get clipped.
  - **Offset HPF** (Fig. 4.8(c), offset $a=0.85$, height of $H$ = 1): adding a small constant doesn't change the sharpening much, **but it keeps the dc term and preserves tonality**.
  - High-frequency emphasis $[k_1+k_2H_{HP}]$ is the general form of the same idea.

### B6. Compare the Laplacian in the spatial domain with the Laplacian in the frequency domain. — **High**
- **Page:** 130–131 (Fig. 4.25)
- **Why it's predicted:** Quiz 1 asked twice about the spatial Laplacian (Q5, Q12). This is its frequency-domain counterpart.
- **Model answer:**
  - $H(u,v)=-4\pi^2(u^2+v^2)$. With respect to the center: $H(u,v)=-4\pi^2\big[(u-P/2)^2+(v-Q/2)^2\big]=-4\pi^2D^2(u,v)$.
  - $\nabla^2f(x,y)=\mathfrak{F}^{-1}[H(u,v)F(u,v)]$, then $g=f+c\nabla^2f$ with **$c=-1$ because $H$ is negative**.
  - Scaling problem: DFT scaling factors can make $\nabla^2f$ several orders of magnitude larger than $f$. Normalize $f$ to $[0,1]$ before the DFT, and divide $\nabla^2f$ by its maximum to bring it into roughly $[-1,1]$.
  - Single expression: $g(x,y)=\mathfrak{F}^{-1}\{[1+4\pi^2D^2(u,v)]F(u,v)\}$. It's elegant, but it has the same scaling issue, made worse because the normalizing factor is harder to compute.
  - **Why the frequency domain gives a sharper result** (moon image): the spatial kernel (with −8 at the center) covers a very small neighborhood, while the frequency formulation covers **the entire image**.

### B7. Bandreject vs. bandpass vs. notch filters (selective filtering). — **Medium**
- **Page:** 134–138
- **Model answer:**
  - Band filters act on a band of frequencies: **bandreject** (removes it) and **bandpass** (passes it). Notch filters act on small regions: **notch reject** and **notch pass**.
  - $H_{BP}=1-H_{BR}$ and $H_{NP}=1-H_{NR}$.
  - Notch filters are "the most useful of the selective filters" (p. 137).
  - Building a bandreject from LP + HP: easy for the ideal case (ILPF + IHPF with different cutoffs). For the Gaussian, the sum gives no direct control over $W$, the minimum isn't 0 at $C_0$, and the intersection point can't be found analytically, so it takes trial and error or numerical methods.

---

## C. [Why / Conceptual & Captions]

### C1. Why is $F(0,0)$ called the dc component, and why does it dominate the spectrum? — **Critical**
- **Page:** 105–106, 109 (Table 4.1 item 7), 110
- **Why it's predicted:** It's tied to Quiz 1 Q6 (spectra) and recurs in every HPF discussion.
- **Model answer:**
  $$F(0,0)=\sum_{x=0}^{M-1}\sum_{y=0}^{N-1}f(x,y)=MN\,\bar f,\qquad \bar f=\frac{1}{MN}\sum\sum f(x,y)=\frac{1}{MN}F(0,0)$$
  - It's proportional to the **average intensity**. Since $MN$ is large, it's usually the largest term by several orders of magnitude.
  - At the origin $u=v=0$, the frequency is zero, which is "direct current" in electrical-engineering terms.
  - Setting it to 0 sets the image average to 0: the image gets darker and has negative values (Fig. 4.7). That's why HPF images lose their tonality.

### C2. Why is the ideal lowpass filter impractical? What does Example 4.4 tell us about the power that gets removed? — **High**
- **Page:** 113–115 (Fig. 4.10 caption)
- **Model answer:**
  - It can't be built with electronic components, and it causes ringing.
  - Fig. 4.10: a 688×688 image, radii **10, 30, 60, 160, 460**, power removed **13.1, 7.2, 4.9, 2.4, 0.6%**.
  - At radius 10 the result is useless (only "blobs" remain), so most of the sharp detail sits in the 13% of power that was removed.
  - At $\alpha=99.4\%$ the image is close to the original, so the top 0.6% of the power holds very little edge information.
  - Power enclosed by a circle of radius $D_0$:
    $$P_T=\sum_{u=0}^{P-1}\sum_{v=0}^{Q-1}P(u,v),\qquad \alpha=100\Big[\sum_u\sum_v P(u,v)/P_T\Big]$$
    The sum runs over points inside the circle and on its boundary.

### C3. Why does the GLPF have no ringing? Explain the inverse relationship between frequency width and spatial width. — **Critical**
- **Page:** 116–117, 99
- **Model answer:**
  - The inverse Fourier transform of a Gaussian is a Gaussian. It has no side lobes, so there's no ringing.
  - A narrow transfer function in frequency means a broad spatial kernel, and the reverse (true for both the ILPF and GLPF).
  - The same reciprocal behavior appears in Example 4.1: the zeros of the box function's transform are at multiples of $1/W$, so they're **inversely proportional to the width $W$**.
  - When $D(u,v)=D_0$ the GLPF is at $0.607$ of its maximum (Quiz 1 Q8).

### C4. Explain Fig. 4.6: the spectrum of a rectangle. — **High**
- **Page:** 106–107
- **Why it's predicted:** It's a figure caption full of concepts, the same source type as Quiz Q11.
- **Model answer:**
  - (b) Uncentered spectrum: bright areas appear in **the four corners** because of periodicity.
  - (c) Centered by multiplying by $(-1)^{x+y}$ before the DFT.
  - (d) After a log transform ($c=1$), detail becomes visible because the dc term was compressing the dynamic range.
  - **Caption trick:** "*The zero crossings of the spectrum are closer in the vertical direction because the rectangle in (a) is longer in that direction*." This is the inverse width relationship again.
  - The right-handed coordinate convention puts the origin of both domains at **the top left**.

### C5. Why do we need the four-quadrant arctangent (atan2) when computing the phase? — **High**
- **Page:** 96, 105
- **Why it's predicted:** Quiz Q4 and Q13 both came from this page about complex numbers.
- **Model answer:**
  - $\theta=\arctan(I/R)$ only returns angles in $[-\pi/2,\pi/2]$.
  - $R$ and $I$ can be positive or negative independently, so we need the full range $[-\pi,\pi]$, which means keeping track of both signs.
  - MATLAB provides `atan2(Imag, Real)` for this. The same applies to the phase spectrum $\phi(u,v)$.

### C6. Why choose $D_0$ around 5–10% of the long dimension in Example 4.8 (fingerprint)? Why threshold afterwards? — **High**
- **Page:** 129–130 (Fig. 4.24)
- **Model answer:**
  - Image: a smudged 962×1026 thumbprint. Ridge boundaries are high frequency, so the HPF keeps them. Smudges and background are low frequency, so they're attenuated.
  - A **BHPF of order 4 with $D_0=50$**: a sharp but smooth transition, with characteristics between ideal and Gaussian.
  - $D_0$ is about **5% of the long dimension**, close to the origin, so low frequencies are attenuated but **not completely eliminated**, apart from the dc term, which is set to 0. That keeps some of the tonality difference between ridges and background. 5–10% is a good starting point. A large $D_0$ would over-emphasize fine detail and damage the definition of the ridges.
  - Then threshold: negative values go to 0 (black) and the rest to 1 (white). The ridges become clear, and an automated algorithm can follow them more easily.

### C7. Why do we use lowpass filtering in the three applications (text, faces, satellite)? — **Medium**
- **Page:** 120–123 (Figs. 4.17–4.19)
- **Model answer:**
  - **Low-resolution text** (fax, historical records): characters are broken. A GLPF with **$D_0=120$** blurs them and bridges the gaps, which helps machine recognition. It's usually followed by thresholding and thinning.
  - **Faces** (cosmetic processing before printing): GLPF with **$D_0=150$** and **$130$** on a 785×732 image to reduce fine skin lines and blemishes.
  - **VHRR satellite image** (808×754, Gulf of Mexico and Florida): horizontal sensor scan lines. A GLPF with **$D_0=50$** reduces them ("crude but simple"). A GLPF with **$D_0=20$** blurs out detail so only large features remain, like Lake Okeechobee, as preprocessing for searching an image bank.
  - Note: the images are padded to double size, so the $D_0$ values reflect the doubled filter size. GLPFs were used for consistency, and BLPFs would give similar results.

### C8. Why must notch filters be symmetric in pairs? — **Medium**
- **Page:** 137
- **Model answer:** Zero-phase-shift filters have to be symmetric about the center of the frequency rectangle. A notch at $(u_0,v_0)$ needs a matching notch at $(-u_0,-v_0)$. This also matches the fact that the FT of a sine is a pair of conjugate-symmetric impulses.

### C9. Distinguish the Fourier series from the Fourier transform. Why are they important? — **Critical**
- **Page:** 93–95 (Fig. 4.2)
- **Why it's predicted:** It's Quiz 1 Q1 word for word, and an easy essay question to expand.
- **Model answer:**
  - **Series:** any **periodic** function can be written as a sum of sines and/or cosines of different frequencies, each multiplied by a different coefficient.
  - **Transform:** **non-periodic** functions with finite area under the curve can be written as an **integral** of sines and/or cosines multiplied by a weighting function.
  - Both can be fully recovered by an inverse process **with no loss of information**, so we can work in the frequency domain and come back.
  - History: Fourier was born in 1768 in Auxerre. His memoir was in 1807, his book *La Théorie Analitique de la Chaleur* in 1822. The first application was heat diffusion. The FFT appeared in the early 1960s.
  - Fig. 4.2 caption: the bottom function is the sum of the four functions above it, and the idea was met with skepticism.

---

## D. [Formula & Derivation]

### D1. Write the 1-D and 2-D DFT/IDFT pairs and state the conventions. — **Critical**
- **Page:** 100, 102, 109 (Table 4.1)
- **Why it's predicted:** Quiz 1 Q15 tested exactly where the $1/MN$ goes and the sign of the exponent.
- **Model answer:**
  $$F(u)=\sum_{x=0}^{M-1}f(x)\,e^{-j2\pi ux/M},\quad u=0,\dots,M-1 \qquad f(x)=\frac{1}{M}\sum_{u=0}^{M-1}F(u)\,e^{j2\pi ux/M}$$
  $$F(u,v)=\sum_{x=0}^{M-1}\sum_{y=0}^{N-1}f(x,y)\,e^{-j2\pi(ux/M+vy/N)}$$
  $$f(x,y)=\frac{1}{MN}\sum_{u=0}^{M-1}\sum_{v=0}^{N-1}F(u,v)\,e^{j2\pi(ux/M+vy/N)}$$
  - Conventions: the forward transform has a **negative** exponent and **no** scaling factor. The inverse has a **positive** exponent and the $1/MN$ factor. $x,y$ are spatial and $u,v$ are frequency, all integers. Some books put the 1/M in front of the inverse (p. 100).

### D2. Spectrum, phase, polar form and power spectrum, plus symmetry. — **Critical**
- **Page:** 104–105, 109
- **Why it's predicted:** Quiz 1 Q6 (power vs. magnitude).
- **Model answer:**
  $$F(u,v)=R(u,v)+jI(u,v)=\lvert F(u,v)\rvert e^{j\phi(u,v)}$$
  $$\lvert F(u,v)\rvert=\big[R^2(u,v)+I^2(u,v)\big]^{1/2},\qquad \phi(u,v)=\arctan\!\left[\frac{I(u,v)}{R(u,v)}\right]$$
  $$P(u,v)=\lvert F(u,v)\rvert^2=R^2(u,v)+I^2(u,v)$$
  - All three are arrays of size $M\times N$.
  - The FT of a real function is conjugate symmetric: $F(u,v)=F^*(-u,-v)$. So the spectrum is **even**, $\lvert F(u,v)\rvert=\lvert F(-u,-v)\rvert$, and the phase is **odd**, $\phi(u,v)=-\phi(-u,-v)$.

### D3. Complex numbers: Cartesian, polar and Euler forms, with an example. — **Critical**
- **Page:** 95–96
- **Why it's predicted:** It was tested twice (Q4, Q13). That's the strongest repetition signal in the quiz.
- **Model answer:**
  - $C=R+jI$, $j=\sqrt{-1}$. Conjugate: $C^*=R-jI$. On the complex plane it's the point $(R,I)$, with the real axis horizontal and the imaginary axis vertical.
  - $C=\lvert C\rvert(\cos\theta+j\sin\theta)$, where $\lvert C\rvert=\sqrt{R^2+I^2}$ is **the length of the vector from the origin to $(R,I)$** and $\theta$ is **the angle between the vector and the real axis**.
  - Euler: $e^{j\theta}=\cos\theta+j\sin\theta$, so $C=\lvert C\rvert e^{j\theta}$.
  - Example: $1+j2=\sqrt5\,e^{j\theta}$ with $\theta=63.4^\circ\approx1.1$ rad.
  - For a complex function: $F(u)=R(u)+jI(u)$, $F^*(u)=R(u)-jI(u)$, $\lvert F(u)\rvert=[R(u)^2+I(u)^2]^{1/2}$, $\theta(u)=\arctan[I(u)/R(u)]$.

### D4. Fourier series and the continuous Fourier transform pair (1-D and 2-D). — **High**
- **Page:** 96–98, 101–102
- **Model answer:**
  $$f(t)=\sum_{n=-\infty}^{\infty}c_n\,e^{j\frac{2\pi n}{T}t},\qquad c_n=\frac{1}{T}\int_{-T/2}^{T/2}f(t)\,e^{-j\frac{2\pi n}{T}t}\,dt,\quad n=0,\pm1,\pm2,\dots$$
  $$F(\mu)=\int_{-\infty}^{\infty}f(t)\,e^{-j2\pi\mu t}\,dt,\qquad f(t)=\int_{-\infty}^{\infty}F(\mu)\,e^{j2\pi\mu t}\,d\mu$$
  $$F(\mu)=\int_{-\infty}^{\infty}f(t)\big[\cos(2\pi\mu t)-j\sin(2\pi\mu t)\big]dt$$
  $$F(\mu,\nu)=\iint f(t,z)\,e^{-j2\pi(\mu t+\nu z)}\,dt\,dz,\qquad f(t,z)=\iint F(\mu,\nu)\,e^{j2\pi(\mu t+\nu z)}\,d\mu\,d\nu$$
  - Even if $f(t)$ is real, its transform is generally complex.
  - The frequency unit is cycles per unit of the independent variable: Hz if $t$ is in seconds, cycles/meter if $t$ is in meters.

### D5. Derive the Fourier transform of a box function (Example 4.1) and state the properties of the result. — **High**
- **Page:** 98–99 (Fig. 4.3)
- **Model answer:**
  $$F(\mu)=\int_{-W/2}^{W/2}A\,e^{-j2\pi\mu t}dt=\frac{-A}{j2\pi\mu}\Big[e^{-j\pi\mu W}-e^{j\pi\mu W}\Big]=\frac{A}{j2\pi\mu}\Big[e^{j\pi\mu W}-e^{-j\pi\mu W}\Big]=AW\frac{\sin(\pi\mu W)}{\pi\mu W}$$
  - Uses $\sin\theta=(e^{j\theta}-e^{-j\theta})/2j$. The result is real: $\operatorname{sinc}(m)=\sin(\pi m)/(\pi m)$, with $\operatorname{sinc}(0)=1$ and $\operatorname{sinc}(m)=0$ at the other integers.
  - Spectrum: $\lvert F(\mu)\rvert=AW\left\lvert\dfrac{\sin(\pi\mu W)}{\pi\mu W}\right\rvert$.
  - Properties: (1) the zeros are inversely proportional to $W$ (at $\pm1/W, \pm2/W, \dots$), (2) the lobes shrink with distance from the origin, (3) the function extends to $\pm\infty$.

### D6. Compute the DFT of 4 samples (Example 4.2). — **Medium** (a short numerical problem can sit inside an essay question)
- **Page:** 100–101 (Fig. 4.4)
- **Model answer:** $f(x)=\{1,2,4,4\}$, $M=4$.
  $$F(0)=1+2+4+4=11$$
  $$F(1)=\sum_{x=0}^{3}f(x)e^{-j2\pi x/4}=1e^{0}+2e^{-j\pi/2}+4e^{-j\pi}+4e^{-j3\pi/2}=1-2j-4+4j=-3+2j$$
  - Similarly $F(2)=1-2+4-4=-1$ and $F(3)=-3-2j$.
  - Inverse check: $f(0)=\frac14\sum_u F(u)=\frac14[11-3+2j-1-3-2j]=\frac14[4]=1$ ✓.

### D7. Translation, periodicity and the convolution theorem. — **High**
- **Page:** 102–103, 107–109
- **Model answer:**
  $$f(x,y)e^{j2\pi(u_0x/M+v_0y/N)}\Leftrightarrow F(u-u_0,\,v-v_0),\qquad f(x-x_0,\,y-y_0)\Leftrightarrow F(u,v)e^{-j2\pi(x_0u/M+y_0v/N)}$$
  - Periodicity: $F(u,v)=F(u+k_1M,v)=F(u,v+k_2N)=F(u+k_1M,v+k_2N)$, and the same holds for $f(x,y)$.
  - 2-D circular convolution: $(f\star h)(x,y)=\sum_{m=0}^{M-1}\sum_{n=0}^{N-1}f(m,n)h(x-m,y-n)$.
  - **Convolution theorem:** $(f\star h)(x,y)\Leftrightarrow(F\cdot H)(u,v)$ and $(f\cdot h)(x,y)\Leftrightarrow\frac{1}{MN}(F\star H)(u,v)$.
  - This is the foundation of all frequency-domain filtering and the link that makes spatial and frequency filtering equivalent. Since the DFT implies periodicity, the result is a **circular** convolution, which is why we pad.
  - Other Table 4.1 items: separability (1-D DFTs along the rows, then along the columns), and computing the IDFT with a forward DFT algorithm: $MNf^*(x,y)=\sum\sum F^*(u,v)e^{-j2\pi(ux/M+vy/N)}$, then take the conjugate and divide by $MN$.

### D8. Derive the Gaussian bandreject transfer function, and state the requirements a bandreject function must meet. — **Medium**
- **Page:** 135–136 (Fig. 4.27, Table 4.3 on p. 136)
- **Model answer:**
  - Requirements: (1) values in $[0,1]$, (2) **zero at distance $C_0$** from the center, (3) $W$ can be specified.
  - First attempt (move the zero from $D=0$ to $D=C_0$):
    $$H(u,v)=1-e^{-\left[\frac{(D(u,v)-C_0)^2}{W^2}\right]}$$
    It's 0 at $C_0$, behaves like a lowpass below $C_0$ and a highpass above it, and $W$ is proportional to the standard deviation. **The problem:** it isn't always 1 at the origin.
  - Fix (GBRF):
    $$H(u,v)=1-e^{-\left[\frac{D^2(u,v)-C_0^2}{D(u,v)\,W}\right]^2}$$
    At $D=0$ the exponent is infinite, so the exponential goes to 0 and $H=1$.
  - IBRF: $H=0$ if $C_0-\frac W2\le D(u,v)\le C_0+\frac W2$, otherwise 1.
  - BBRF:
    $$H(u,v)=\frac{1}{1+\left[\dfrac{D(u,v)W}{D^2(u,v)-C_0^2}\right]^{2n}}$$
  - Fig. 4.28: 512×512, $C_0=128$, $W=60$, Butterworth of order 1. The Butterworth behavior lies between ideal and Gaussian.

### D9. Notch reject filter: general form, distances, and a Butterworth example with 3 notch pairs. — **Medium**
- **Page:** 137–138
- **Model answer:**
  $$H_{NR}(u,v)=\prod_{k=1}^{Q}H_k(u,v)\,H_{-k}(u,v)$$
  $$D_k(u,v)=\big[(u-M/2-u_k)^2+(v-N/2-v_k)^2\big]^{1/2},\qquad D_{-k}(u,v)=\big[(u-M/2+u_k)^2+(v-N/2+v_k)^2\big]^{1/2}$$
  $$H_{NR}(u,v)=\prod_{k=1}^{3}\left[\frac{1}{1+[D_{0k}/D_k(u,v)]^{n}}\right]\left[\frac{1}{1+[D_{0k}/D_{-k}(u,v)]^{n}}\right],\qquad H_{NP}=1-H_{NR}$$
  - $H_k$ and $H_{-k}$ are **highpass** functions whose centers have been moved to the notches. $D_{0k}$ is the same within a pair but can differ between pairs.
  - Note: in the notes this example's exponent is written as $n$, not $2n$. Keep it the way it's printed in the notes.

---

## E. Priority summary (for review)

| # | Question | Level | Page |
|---|---|---|---|
| A1 | Steps of frequency-domain filtering | Critical | 112 |
| B1 | ILPF vs. GLPF vs. BLPF | Critical | 113–121 |
| B3 | Zero vs. mirror padding and why we pad | Critical | 112, 115, 118, 120 |
| B4 | Ringing and its cause | Critical | 114–121 |
| A2 | Centering with $(-1)^{x+y}$ | Critical | 103–104 |
| D1 | DFT/IDFT and the conventions | Critical | 100, 102 |
| D2 | Spectrum, phase, power | Critical | 104–105 |
| D3 | Complex numbers | Critical | 95–96 |
| C1 | dc term $F(0,0)$ | Critical | 105–106 |
| C3 | No ringing in the GLPF, inverse width relationship | Critical | 116–117 |
| C9 | Fourier series vs. transform | Critical | 93–95 |
| B2 | IHPF vs. GHPF vs. BHPF | High | 124–128 |
| A3 | Unsharp masking / high-boost / emphasis | High | 132–133 |
| B6 | Laplacian in the frequency domain | High | 130–131 |
| A4 | Chest X-ray example | High | 133–134 |
| B5 | LP vs. HP vs. offset HP | High | 110–111 |
| C2 | Impracticality of the ILPF and Example 4.4 | High | 113–115 |
| C4 | Fig. 4.6 caption | High | 106–107 |
| C5 | atan2 | High | 96, 105 |
| C6 | Fingerprint and the choice of $D_0$ | High | 129–130 |
| D4 | Fourier series and continuous FT | High | 96–98 |
| D5 | Box → sinc | High | 98–99 |
| D7 | Translation, periodicity, convolution theorem | High | 102–109 |
| A5, B7, C7, C8, D6, D8, D9 | Selective filters, LPF applications, numerical DFT | Medium | 100–141 |
