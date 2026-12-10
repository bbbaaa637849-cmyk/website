// Predicted essay questions for Chapters 1, 2 and 3 — from Prof. Elmogy's notes (pp. 6–92).
// 🔮 Predictions made by the platform in the style of Quiz 1 (definitions, numbered lists, comparisons, formulas).
// Ch3 §3.5 sharpening was tested in Quiz 1 (Q3, Q5, Q10, Q12, Q14), so it gets the top priority here.
(function () {
  const E = [
    // ---------------- Chapter 1 ----------------
    { id: "ess_ch1_01", code: "1-A1", chapter: 1, category: "Steps", priority: "High", pages: "15–18",
      question: "List and briefly explain the fundamental steps in digital image processing.",
      whyPredicted: "A numbered list in the notes (Fig. 1.x, p. 15–18). The professor likes 'steps of…' lists (Quiz 1 Q7/Q9 came from the 8-step filtering list).",
      modelAnswer: `1. **Image acquisition:** the first process; it generally involves preprocessing such as scaling.
2. **Image enhancement:** manipulating an image so the result is more suitable for a specific application. It is **subjective** and problem-oriented.
3. **Image restoration:** also improves appearance, but it is **objective**, based on mathematical or probabilistic models of degradation.
4. **Color image processing**, **wavelets / multiresolution**, **compression** (named in the overview only).
5. **Morphological processing:** tools for extracting image components useful for representing shape. It **begins the transition** from processes that output images to processes that output image **attributes**.
6. **Segmentation:** partitions an image into its constituent parts or objects. **Autonomous segmentation is one of the most difficult tasks** in DIP.
7. **Feature extraction:** feature **detection** (finding features) + feature **description** (quantifying them). Descriptors should be insensitive to scale, translation, rotation, illumination and viewpoint.
8. **Image pattern classification:** assigning a label to an object based on its feature descriptors.
- A **knowledge base** guides all modules.` },
    { id: "ess_ch1_02", code: "1-B1", chapter: 1, category: "Compare", priority: "High", pages: "6–8",
      question: "Define a digital image and compare low-, mid- and high-level image processes.",
      whyPredicted: "Opening definitions of the notes; Quiz 1 lifted definitions almost word for word.",
      modelAnswer: `- An image is a 2-D function $f(x,y)$; $x,y$ are spatial coordinates and the amplitude of $f$ at $(x,y)$ is the **intensity (gray level)**. When $x$, $y$ and the intensity values are all **finite, discrete** quantities, it is a **digital image**. Its elements are pixels (pels, picture elements).

| Level | Input → Output | Examples |
|---|---|---|
| Low-level | image → image | noise reduction, contrast enhancement, sharpening |
| Mid-level | image → attributes | segmentation, description, classification of objects |
| High-level | recognized objects → "making sense" | cognitive functions associated with vision |` },
    { id: "ess_ch1_03", code: "1-C1", chapter: 1, category: "Why", priority: "Medium", pages: "8–12",
      question: "Explain the electromagnetic spectrum as an imaging source and describe how PET imaging works.",
      whyPredicted: "Ch1 imaging modalities have a clear ordered list (energy bands) and one detailed mechanism (PET).",
      modelAnswer: `- The principal energy source for images is the **electromagnetic spectrum**. Each massless particle carries a bundle of energy called a **photon**.
- From highest to lowest energy: **Gamma rays → X-rays → Ultraviolet → Visible → Infrared → Microwaves → Radio waves**.
- **PET (Positron Emission Tomography):** the patient is given a radioactive isotope that emits **positrons**; when a positron meets an electron both are **annihilated** and **two gamma rays** are given off. These are detected and a tomographic image is built.
- Other bands: X-rays (medical, industrial), UV (fluorescence microscopy), visible + IR (remote sensing, industry), radio (MRI).` },
    { id: "ess_ch1_04", code: "1-B2", chapter: 1, category: "Compare", priority: "Medium", pages: "18–21",
      question: "Describe the components of a general-purpose image processing system, including the three categories of mass storage.",
      whyPredicted: "A component list with short numbered sub-lists (two subsystems for acquisition; three storage types).",
      modelAnswer: `- **Image sensors:** two subsystems are needed to acquire digital images: (1) a **physical sensor** that responds to the energy radiated by the object, and (2) a **digitizer** that converts the sensor output to digital form.
- **Specialized image processing hardware:** the digitizer + an **ALU** performing arithmetic/logic operations in parallel on entire images (a **front-end subsystem**, distinguished by **speed**, e.g. averaging at 30 frames/s).
- **Computer**, **software**, **mass storage**, **image displays**, **hardcopy** (film gives the highest possible resolution), **networking** (key consideration: **bandwidth**).
- **Mass storage:** (1) **short-term** storage during processing, (2) **on-line** storage for relatively fast recall, (3) **archival** storage, characterized by infrequent access.
- Example: an uncompressed $1024\\times1024$ 8-bit image needs **1 MB**.` },
    // ---------------- Chapter 2 ----------------
    { id: "ess_ch2_01", code: "2-B1", chapter: 2, category: "Compare", priority: "Critical", pages: "26–32",
      question: "Define sampling and quantization. How is a digital image represented, and how many bits are needed to store it?",
      whyPredicted: "Core definition pair of Ch2 with a formula ($b=M\\times N\\times k$) — the professor's definition + formula pattern.",
      modelAnswer: `- **Sampling:** digitizing the **coordinate** values. **Quantization:** digitizing the **amplitude** (intensity) values.
- The result is an $M\\times N$ matrix; the **origin is at the top-left** $(0,0)$, $x$ runs **down** (rows), $y$ runs **right** (columns).
- Intensity levels: $L=2^k$, values in $[0,\\,L-1]$.
- Number of bits: $$b=M\\times N\\times k$$ (for $M=N$: $b=N^2k$).
- Center of an $M\\times N$ image: $(\\lfloor M/2\\rfloor,\\lfloor N/2\\rfloor)$, e.g. $1023\\times1024 \\Rightarrow (511,512)$.
- **Contrast** = difference between highest and lowest intensity; **contrast ratio** = their ratio.` },
    { id: "ess_ch2_02", code: "2-B2", chapter: 2, category: "Compare", priority: "High", pages: "32–36",
      question: "Compare spatial and intensity resolution. What is false contouring?",
      whyPredicted: "Two-sided definition with a named artifact; easy to ask as a comparison.",
      modelAnswer: `| | Spatial resolution | Intensity resolution |
|---|---|---|
| Meaning | smallest discernible detail | smallest discernible change in intensity |
| Unit | must be stated w.r.t. spatial units: line pairs/unit distance, **dots per inch (dpi)** (≥ 300 dpi for book publishing) | number of bits $k$ (levels $L=2^k$) |
| Too low | checkerboard/blocky look | **false contouring** |
- **False contouring:** ridge-like structures in smooth areas caused by an insufficient number of intensity levels; objectionable at **16 or fewer** levels.` },
    { id: "ess_ch2_03", code: "2-B3", chapter: 2, category: "Compare", priority: "High", pages: "38–41",
      question: "Compare nearest-neighbor, bilinear and bicubic interpolation.",
      whyPredicted: "A three-way comparison with a formula for bilinear; near-miss distractors on the number of neighbors.",
      modelAnswer: `| | Nearest neighbor | Bilinear | Bicubic |
|---|---|---|---|
| Neighbors used | 1 | **4** | **16** |
| Formula | value of closest pixel | $v(x,y)=ax+by+cxy+d$ | $v(x,y)=\\sum_{i=0}^{3}\\sum_{j=0}^{3}a_{ij}x^iy^j$ |
| Quality | distorts straight edges (blocky) | better | best detail; **standard in commercial editors (Photoshop)** |
| Cost | lowest | medium | highest |
- Interpolation = using known data to estimate values at unknown locations (zooming, shrinking, rotating, geometric correction).` },
    { id: "ess_ch2_04", code: "2-A1", chapter: 2, category: "Steps", priority: "Critical", pages: "41–44",
      question: "Define $N_4(p)$, $N_D(p)$, $N_8(p)$ and the 4-, 8- and m-adjacency. Why is m-adjacency introduced?",
      whyPredicted: "Set-notation definitions are perfect for lifted wording; m-adjacency has a precise two-part condition.",
      modelAnswer: `- $N_4(p)$: the 4 horizontal and vertical neighbors $(x\\pm1,y),(x,y\\pm1)$.
- $N_D(p)$: the 4 diagonal neighbors $(x\\pm1,y\\pm1)$. $N_8(p)=N_4(p)\\cup N_D(p)$.
- Let $V$ be the set of intensity values used to define adjacency.
  - **4-adjacency:** $p,q$ with values in $V$ and $q\\in N_4(p)$.
  - **8-adjacency:** $q\\in N_8(p)$.
  - **m-adjacency:** $q\\in N_4(p)$, **or** $q\\in N_D(p)$ **and** $N_4(p)\\cap N_4(q)$ has no pixels whose values are from $V$.
- **Why m-adjacency:** to eliminate the **ambiguities (multiple paths)** that 8-adjacency can create.
- A region $R$ is a **connected set**. Its **boundary (inner border)** = pixels of $R$ adjacent to pixels in the complement; a boundary is a **global** concept forming a closed path, while an **edge** is **local** (derivative above a threshold).` },
    { id: "ess_ch2_05", code: "2-C1", chapter: 2, category: "Why", priority: "Medium", pages: "22–26",
      question: "Describe the three principal sensor arrangements used to acquire images.",
      whyPredicted: "A three-item list with distinctive details (drum scanner, CAT rings, CCD).",
      modelAnswer: `1. **Single sensing element** (e.g. silicon photodiode): needs relative mechanical displacement in **both x and y** (rotating drum + lead screw). Slow but inexpensive and precise.
2. **Sensor strips:** a linear strip gives one direction; motion perpendicular gives the other (airborne imaging). **Ring** strips are used in medical/industrial **CAT** imaging for 3-D cross-sections.
3. **Sensor arrays (2-D, e.g. CCD):** **no motion** needed; the response is proportional to the **integral of light energy**, used for noise reduction (astronomy).
- Simple image-formation model: $f(x,y)=i(x,y)\\,r(x,y)$ with $0\\le f<\\infty$, $0<i<\\infty$, $0<r<1$.` },
    // ---------------- Chapter 3 ----------------
    { id: "ess_ch3_01", code: "3-B1", chapter: 3, category: "Compare", priority: "Critical", pages: "75–77",
      question: "Compare first- and second-order derivatives for image sharpening (definitions, properties and behavior on ramps and steps).",
      whyPredicted: "Quiz 1 Q14 came from p. 76 ('defined in terms of differences'); this is the backbone of §3.5.",
      modelAnswer: `$$\\frac{\\partial f}{\\partial x}=f(x+1)-f(x),\\qquad \\frac{\\partial^2 f}{\\partial x^2}=f(x+1)+f(x-1)-2f(x)$$
| | First derivative | Second derivative |
|---|---|---|
| Flat area | zero | zero |
| Onset of step/ramp | nonzero | nonzero (at onset **and** end) |
| Along a ramp | **nonzero** → thick edges | **zero** |
| Step edge | single response | **double edge** one pixel thick, separated by zeros (zero crossing) |
| Fine detail | weaker | **much better** — preferred for sharpening |
- Sharpening highlights transitions in intensity; derivatives are defined in terms of **differences** (Quiz 1 Q14).` },
    { id: "ess_ch3_02", code: "3-D1", chapter: 3, category: "Formula", priority: "Critical", pages: "78–81",
      question: "Derive the discrete Laplacian, give its kernels, and explain how it is used to sharpen an image.",
      whyPredicted: "Quiz 1 asked about Laplacian kernels twice (Q5, Q12): the strongest repetition signal.",
      modelAnswer: `$$\\nabla^2 f=\\frac{\\partial^2 f}{\\partial x^2}+\\frac{\\partial^2 f}{\\partial y^2}=f(x+1,y)+f(x-1,y)+f(x,y+1)+f(x,y-1)-4f(x,y)$$
- The **simplest isotropic** derivative operator (rotation invariant).
- Kernels: center $-4$ (4-neighbors), center $-8$ (adding diagonals), and their negatives ($+4$, $+8$). **Coefficients sum to zero.**
- Sharpening: $$g(x,y)=f(x,y)+c\\,[\\nabla^2 f(x,y)]$$ with $c=-1$ when the center is negative and $c=+1$ when positive.
- The Laplacian alone has a dark, featureless background (it de-emphasizes slowly varying regions); adding it back to $f$ restores the background while sharpening.` },
    { id: "ess_ch3_03", code: "3-A1", chapter: 3, category: "Steps", priority: "Critical", pages: "82–84",
      question: "Explain unsharp masking and high-boost filtering (steps and equations).",
      whyPredicted: "Numbered steps + a parameter special case ($k=1$ vs $k>1$); mirrored in Ch4 frequency domain.",
      modelAnswer: `1. Blur the original image: $\\bar f(x,y)$.
2. Subtract the blurred image from the original to form the **mask**: $$g_{mask}(x,y)=f(x,y)-\\bar f(x,y)$$
3. Add the (weighted) mask to the original: $$g(x,y)=f(x,y)+k\\,g_{mask}(x,y)$$
- $k=1$: **unsharp masking**. $k>1$: **high-boost filtering**. $k<1$ de-emphasizes the mask.
- Watch for negative values / dark halos around edges when $k$ is large.` },
    { id: "ess_ch3_04", code: "3-D2", chapter: 3, category: "Formula", priority: "Critical", pages: "85–88",
      question: "Define the gradient and its magnitude, and give the Roberts and Sobel kernels.",
      whyPredicted: "Quiz 1 Q10 came from p. 85 ('magnitude of the gradient').",
      modelAnswer: `$$\\nabla f=\\begin{bmatrix}g_x\\\\g_y\\end{bmatrix}=\\begin{bmatrix}\\partial f/\\partial x\\\\ \\partial f/\\partial y\\end{bmatrix},\\qquad M(x,y)=\\sqrt{g_x^2+g_y^2}\\approx|g_x|+|g_y|$$
- The gradient points in the direction of greatest rate of change; $M(x,y)$ is the **gradient image** (same size as $f$). $M$ is **nonlinear**; the components are linear.
- **Roberts (2×2 cross differences):** $g_x=z_9-z_5$, $g_y=z_8-z_6$.
- **Sobel (3×3):** $g_x=(z_7+2z_8+z_9)-(z_1+2z_2+z_3)$, $g_y=(z_3+2z_6+z_9)-(z_1+2z_4+z_7)$. The weight **2** in the center gives smoothing (more importance to the center).
- All kernel coefficients sum to **0** → zero response in constant areas.` },
    { id: "ess_ch3_05", code: "3-B2", chapter: 3, category: "Compare", priority: "High", pages: "63–68",
      question: "Compare correlation and convolution in spatial filtering. What happens when each is applied to a unit impulse?",
      whyPredicted: "Classic definitional contrast with a precise 'rotated by 180°' fact.",
      modelAnswer: `| | Correlation | Convolution |
|---|---|---|
| Operation | slide $w$ over $f$, sum of products | rotate $w$ by **180°** first, then slide |
| With a unit impulse | gives $w$ **rotated by 180°** | gives an **exact copy** of $w$ |
| Equation | (w ☆ f): $\\sum_s\\sum_t w(s,t)f(x+s,y+t)$ | $(w\\star f)(x,y)=\\sum_s\\sum_t w(s,t)f(x-s,y-t)$ |
- Zero padding for an $m\\times n$ kernel: $(m-1)/2$ rows and $(n-1)/2$ columns (full convolution uses $m-1$, $n-1$).
- For symmetric kernels both give the same result.` },
    { id: "ess_ch3_06", code: "3-A2", chapter: 3, category: "Steps", priority: "High", pages: "58–63",
      question: "Explain histogram equalization and apply it to the 3-bit example (Example 3.4).",
      whyPredicted: "A worked numerical example with a table; a short computation can sit inside an essay.",
      modelAnswer: `- Normalized histogram $p_r(r_k)=n_k/MN$. Equalization: $$s_k=T(r_k)=(L-1)\\sum_{j=0}^{k}p_r(r_j)$$
- Example 3.4: $64\\times64$ image, $L=8$, $MN=4096$: $s_0=1.33\\to1$, $s_1=3.08\\to3$, $s_2=4.55\\to5$, $s_3=5.67\\to6$, $s_4=6.23\\to6$, $s_5=6.65\\to7$, $s_6=6.86\\to7$, $s_7=7.00\\to7$.
- Only **5 distinct levels** {1, 3, 5, 6, 7}: discrete equalization does not give a perfectly flat histogram, but it spreads intensities and increases contrast automatically.` },
    { id: "ess_ch3_07", code: "3-B3", chapter: 3, category: "Compare", priority: "High", pages: "46–56",
      question: "Compare the basic intensity transformation functions: negative, log and power-law (gamma).",
      whyPredicted: "Three formulas side by side with near-miss forms ($L-1-r$ vs $L-r$).",
      modelAnswer: `| | Formula | Use |
|---|---|---|
| Negative | $s=L-1-r$ | enhance white/gray detail in dark regions (mammograms) |
| Log | $s=c\\log(1+r)$ | expand dark values, compress high values (display of the Fourier spectrum) |
| Power-law | $s=c\\,r^{\\gamma}$ | $\\gamma<1$ brightens, $\\gamma>1$ darkens; **gamma correction** for CRTs ($\\gamma\\approx1.8$–2.5, corrected with $s=r^{1/\\gamma}$) |
- Piecewise-linear: contrast stretching ($r_1=r_2$ gives thresholding), intensity-level slicing, bit-plane slicing.` },
    { id: "ess_ch3_08", code: "3-C1", chapter: 3, category: "Why", priority: "Medium", pages: "70–74",
      question: "Why are Gaussian kernels preferred for smoothing? How is the kernel size chosen?",
      whyPredicted: "A single 'only' statement (the only circularly symmetric separable kernels) — a typical quiz stem.",
      modelAnswer: `$$w(s,t)=K\\,e^{-\\frac{s^2+t^2}{2\\sigma^2}}$$
- Gaussian kernels are the **only** kernels that are both **circularly symmetric (isotropic)** and **separable**.
- Box filters are separable but **directional** (not isotropic) and give blocky artifacts.
- Size: the smallest odd integer $\\ge 6\\sigma\\times6\\sigma$ (values beyond $3\\sigma$ are negligible).` }
  ];
  window.DIP_ESSAYS_CH123 = E;
  window.DIP_ESSAYS = E.concat(window.DIP_ESSAYS || []);
})();
