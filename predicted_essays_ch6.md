# Predicted Essay Questions — Chapter 6: Image Segmentation

> **Source:** New professor's lecture notes, printed pages **180–201** (every page was checked as an image, including all masks/kernels, equations, algorithm steps and figure captions). p. 202 is the reference list.
> **Style evidence:** DIP Quiz 1 – Model 1 (Prof. Dr. Mohammed Elmogy). The quiz covered Ch3 sharpening and Ch4 up to lowpass filters, so **none of its 15 questions come from Chapter 6**. Ratings are based on how he asks (definitions lifted from sentences, numbered step lists, captions, masks/formulas with near-miss distractors, the same concept asked twice), applied to Chapter 6. One direct link does exist: the Laplacian, which Quiz 1 asked about twice (Q5, Q12), is exactly the point-detection mask here.
> **Old professor's data:** not used for any prediction in this file.

---

## 0. Read this first

### How importance is rated
- **Critical:** a definition, a mask set or a numbered algorithm that the chapter is built around, matching a Quiz 1 pattern: a step list (Q7/Q9 came from the 8-step filtering list), a formula/mask with a near-miss variant (Q15), or a concept asked twice (Q5/Q12 Laplacian, Q4/Q13 polar form).
- **High:** it's in the notes with a list, a comparison or a figure sequence, but it's shorter or less central.
- **Medium:** applications, side remarks and captions that are still worth one reading.

### How the chapter is put together (important)
The chapter is really **two texts joined together**:
1. **p. 180–181 "6.1 Fundamentals"** (textbook style): the five formal conditions of segmentation, the predicate $Q$, discontinuity vs. similarity, and the example of Fig. "10.1" (a)–(f). **The figure itself is missing.** p. 182 is a blank page.
2. **p. 183–201 "Chapter 6" again, starting from "6.1 Introduction"** (survey style): definitions, classification (Fig. 6.1), point/line/edge detection, Roberts/Prewitt/Sobel/Canny, thresholding, region growing, split-and-merge, watershed. Section numbers drift between 6.x and 7.x (7.4, 7.4.1, 6.4.2, 6.5, 7.6). Treat them as one chapter.

### What the notes contain (and what they don't)
| Topic | In the notes? | Page |
|---|---|---|
| Formal definition: 5 conditions (a)–(e), predicate $Q$ | ✅ | 180–181 |
| Definitions, applications, three processing levels | ✅ | 183 |
| Classification: discontinuity / thresholding / region-based (Fig. 6.1) | ✅ | 184 |
| Point detection (Laplacian masks 4 and 8, then threshold; max−min alternative) | ✅ | 184–185 |
| Line detection (4 masks, $R=\max\lvert R_i\rvert$, Figs. 6.4–6.7) | ✅ | 186–188 |
| Edge definition, 4 edge types (step, ramp, line, roof) | ✅ | 188–189 |
| Gradient: $\nabla f$, magnitude, direction | ✅ | 189–190 |
| **Roberts, Prewitt, Sobel** masks + pros/cons (Fig. 6.12) | ✅ | 190–192 |
| **Canny**: 3 criteria + 5 steps (Fig. 6.13) | ✅ | 192–195 |
| Global thresholding, $T=(P_1+P_2)/2$, **basic iterative (global) algorithm** | ✅ | 195–197 |
| Variable thresholding: local vs. adaptive (definitions only) | ✅ | 197 |
| **Region growing** (3 conditions + 4-step algorithm) | ✅ | 198–199 |
| **Region splitting and merging (quadtree)** | ✅ | 199–200 |
| **Watershed** (flooding/dams concept + 6 steps, Fig. 6.17) | ✅ concept only | 200–201 |
| **Otsu**, optimal thresholding, maximum correlation, clustering, multispectral, multithresholding | ⚠️ **named only in one sentence** (p. 197). No formula, no steps. | 197 |
| **LoG / Marr–Hildreth**, zero crossings, DoG | ❌ not in Chapter 6 | — |
| Laplacian as an **edge** detector, first vs. second derivative **in this chapter** | ❌ (the Laplacian only appears for **points**, Fig. 6.2). The derivative comparison is in **Ch3, p. 76–77**. | 76–77, 185 |
| Hough transform, edge linking, Kirsch/compass masks, diagonal Prewitt/Sobel | ❌ | — |
| Moving-average thresholding, multiple thresholds, Otsu's $\sigma_B^2$ | ❌ | — |
| Watershed mathematics (dam construction by dilation), marker-controlled watershed theory | ❌ (only the 6 MATLAB-style steps) | — |
| k-means, superpixels, active contours | ❌ | — |

So of the topics you listed: **Canny ✅, Region Growing ✅, Split & Merge ✅, Watershed ✅ (concept + steps), Basic Global Thresholding ✅, Otsu ❌ (name only), LoG/Marr–Hildreth ❌**.

### Traps hidden in the notes (the professor's wording vs. the correct form)
| Page | What the notes say | What to write | Why it matters |
|---|---|---|---|
| 180 | conditions (b) and (d): "for $i=0,1,2,\dots,n$" | $i=1,2,\dots,n$ | The regions are $R_1\dots R_n$. There's no $R_0$. |
| 180 | "The symbols ′ and ¨ represent set union and intersection" | $\cup$ and $\cap$ | Scanning garbage in the text. |
| 180 | "regions are said to disjoint" | "said to be disjoint" (not adjacent) | Typo, but the definition of **adjacent** (union is a connected set) matters. |
| 181 | refers to "Figure 10.1 (a)–(f)" | the figure is **not in the notes** (p. 182 is blank) | Learn the example from the text (constant vs. textured region, $8\times8$ blocks, standard deviation predicate). |
| 185 | caption reads "Figure 6.4 Fig. 6.3. Point detection" | it's **Fig. 6.3** | Fig. 6.4 is the line masks. |
| 186 vs. 188 | Fig. 6.4: (b) = **135°**, (d) = **45°**. Fig. 6.7 lists the masks in the order horizontal, 45°, vertical, 135° | the mask with 2s on the **top-left → bottom-right** diagonal is 135° in the notes; the **top-right → bottom-left** one is 45° | The masks are listed in a different order in the two figures. (Gonzalez's book calls the first one "+45°" because of his axis convention, so **follow the notes**.) |
| 189–191 | the gradient vector is "denoted by $\Delta f$", "$mag(\Delta f)$", "$\Delta\lvert f\rvert$" | $\nabla f$, $\lvert\nabla f\rvert$ | $\Delta$ is the usual symbol for the **Laplacian**. Mixing them up is a classic near-miss distractor. |
| 190, 193 | $\theta=\tan^{-1}\!\big(\lvert G_y\rvert/\lvert G_x\rvert\big)$ | write it as printed, but note that the absolute values limit $\theta$ to $[0^\circ,90^\circ]$. The full direction needs the four-quadrant $\operatorname{atan2}(G_y,G_x)$ | Same atan2 point as Ch4 C5. |
| 190 | Roberts: "the disadvantage … is its noise sensitivity which is **limited** due to the small kernel" | its disadvantage is **high** noise sensitivity, **caused by** the small kernel | The sentence is garbled. Roberts is the **most** noise-sensitive. |
| 191 | Sobel: "'2' and '−2' … in the center of the first and third **columns** of the horizontal mask and first and third **rows** of the vertical mask" | in Fig. 6.11 the $G_x$ (horizontal-edge) mask has $\mp2$ in the middle of the first and third **rows**; $G_y$ has them in the middle of the first and third **columns** | The text swaps rows and columns. **Draw the masks from the figure.** |
| 192 | "The Prewitt technique overcomes the problem faced in the Sobel technique due to the absence of the smoothing modules. The operator adds a vector value in order to provide smoothing." | Sobel is the one with **more smoothing** (weight 2 at the center). Prewitt is cheaper/faster but **worse with noise** (p. 191) | The sentence contradicts the notes' own comparison. Don't quote it as a Prewitt advantage. |
| 193–194 | Canny refers to "Fig. 6.16a/b", "Fig. 6.13c" and "Figure **7.13e**" | all steps are in **Fig. 6.13 (a)–(f)** | Wrong figure numbers |
| 196 | "calculation of T as in **Eq. 7.9**" | Eq. (6.9) | Leftover numbering |
| 195–196 | "it is assumed that objects have **greater** intensity levels than the background" | that's an assumption of this text's equation (6.8), not a rule | Objects can be darker. Then the 1/0 labels swap. |
| 199 | split & merge is introduced as fixing "the **main** drawback of region growing", which is **high computational cost** | p. 199 also lists **two other** "basic problems" of region growing: seed selection and choice of similarity criterion | Be ready for "drawbacks of region growing" = all three. |
| 200 | "all dark areas are analogous to **watershed** and bright areas are analogous to watershed lines" | dark areas (low elevation) = **catchment basins**; bright areas (high elevation) = **watershed lines** | Wording slip. The same paragraph says "dark areas … (catchment basin)". |
| 200 | references "Figure 6.16" (catchment basins and watershed lines) | **Fig. 6.16 is not in the notes** | Describe it in words. |
| 197 | local thresholding: $T$ depends on the **neighborhood**; adaptive: $T$ is a **function of pixel coordinates** | keep exactly this pairing | Easy to swap in an MCQ. |

---

## A. [Steps / Pipeline]

### A1. State the Canny criteria, then list and explain the five steps of the Canny edge detector. — **Critical**
- **Page:** 192–195 (Fig. 6.13)
- **Why it's predicted:** It's the longest numbered algorithm in the chapter, with a 3-item criteria list and a 5-item step list, plus a six-panel caption (Fig. 6.13). That's the same structure as the 8-step frequency-filtering list that produced Quiz 1 Q7 and Q9.
- **Model answer:**
  - Proposed by **John F. Canny (1986)**. It's optimal for three criteria:
    1. **Detection:** maximize the probability of detecting real edge points and minimize false detection of non-edge points (maximize the SNR of the gradient).
    2. **Localization:** detected edges should be very close to the real edges.
    3. **Number of responses:** one real edge should not give more than one detected edge.
  - **Five steps:**
    1. **Smoothing:** blur the input with a **Gaussian filter** to remove noise (Fig. 6.13(b)).
    2. **Finding gradients:** compute $G_x,G_y$ with the **Sobel** masks, then the edge strength and direction:
       $$\lvert G\rvert=\sqrt{G_x^2+G_y^2}\ \ \text{(Euclidean)},\qquad \lvert G\rvert=\lvert G_x\rvert+\lvert G_y\rvert\ \ \text{(Manhattan, cheaper)}$$
       $$\theta=\tan^{-1}\!\left(\frac{\lvert G_y\rvert}{\lvert G_x\rvert}\right)$$
       (Fig. 6.13(c): gradient image.)
    3. **Non-maximum suppression:** turn the blurred (thick) gradient edges into sharp ones by keeping only **local maxima** and discarding everything else (Fig. 6.13(d)).
    4. **Double thresholding:** choose a low threshold $L$ and a high threshold $H$. Strength $<L$: not an edge (discarded). Strength $>H$: **strong** edge. $L\le$ strength $\le H$: **weak** edge (Fig. 6.13(e): bright = strong, light gray = weak).
    5. **Edge tracking by hysteresis:** all strong edges are final. A weak edge is kept **only if it's connected to a strong edge**, since weak edges caused by true edges are much more likely to touch strong ones. It's implemented by **BLOB analysis** (Binary Large OBject): group edge pixels into 8-connected BLOBs, keep BLOBs that contain at least one strong pixel, suppress the rest (Fig. 6.13(f)).
  - Pros and cons: accurate in noisy images (Gaussian first), **one-pixel-wide** ridges (non-maxima suppression), better accuracy from double thresholding + hysteresis, and much better than Roberts/Prewitt/Sobel (Fig. 6.12(e)). But it's **time-consuming** and hard to run at **real-time** speeds.

### A2. Write the basic iterative global thresholding algorithm. When is $T=(P_1+P_2)/2$ not enough? — **Critical**
- **Page:** 196–197 (Fig. 6.14)
- **Why it's predicted:** It's a short numbered algorithm with formulas in every step. $>$ vs. $\le$, and "$m_1+m_2$ over 2", are ready near-miss distractors.
- **Model answer:**
  - Global thresholding: one $T$ for the whole image:
    $$g(x,y)=\begin{cases}1 & \text{if } f(x,y)>T\\ 0 & \text{if } f(x,y)\le T\end{cases}$$
  - Simple choice from a **bimodal histogram** (Fig. 6.14(b)): with the two peak gray values $P_1,P_2$ (object and background),
    $$T=\frac{P_1+P_2}{2}$$
  - That isn't appropriate when pixel variability is high (most real images). Then use the **iterative algorithm**:
    1. Select an initial estimate for $T$ (for example, the average image intensity).
    2. Segment with $T$: $G_1$ = pixels with values $>T$, $G_2$ = pixels with values $\le T$.
    3. Compute the average gray levels $m_1$ and $m_2$ of $G_1$ and $G_2$.
    4. New threshold: $$T=\frac{m_1+m_2}{2}$$
    5. Repeat steps 2–4 until the change in $T$ between successive iterations is smaller than a predefined parameter $T_0$.
  - Other global methods named in the notes (no details): Otsu, optimal thresholding, maximum correlation, clustering, multispectral thresholding, multithresholding.

### A3. Explain region growing: the three conditions for adding a pixel, the 4-step algorithm, and its problems. — **Critical**
- **Page:** 198–199
- **Why it's predicted:** It's two numbered lists back to back, plus a "two basic problems" list. Every one of them can be lifted word for word.
- **Model answer:**
  - **Bottom-up** approach: start from initial pixels (**seeds**), chosen manually (prior knowledge) or automatically (depending on the application), and grow them using similarity measures (gray level, color, texture).
  - A pixel is added to a region if (1) it hasn't been assigned to any other region, (2) it's a neighbor of that region, and (3) the new region is still **uniform**.
  - Formal algorithm ($f$ = input, $S$ = binary seed image, $Q$ = predicate, 8-connectivity):
    1. Find all connected components in $S$ and erode them until each is one pixel wide:
       $$S(x,y)=\begin{cases}1 & \text{if a seed is located at }(x,y)\\ 0 & \text{otherwise}\end{cases}$$
    2. Form the binary image $f_Q$:
       $$f_Q(x,y)=\begin{cases}1 & \text{if } Q(x,y)\text{ is TRUE}\\ 0 & \text{otherwise}\end{cases}$$
    3. Form $g$: $g(x,y)=1$ if $f_Q(x,y)=1$ **and** $(x,y)$ is 8-connected to a seed in $S$.
    4. Each connected component of $g$ is a segmented region.
  - Problems: (1) accuracy depends on **good seeds**, which are hard to find; (2) the right **similarity criterion** varies (color in some images, gray level in others); (3) **high computational cost**, because it starts from very small seeds (p. 199).

### A4. Explain region splitting and merging (quadtree method) with its algorithm and Fig. 6.15. — **Critical**
- **Page:** 199–200
- **Why it's predicted:** A 4-step algorithm written in terms of the predicate $Q$, which ties straight back to the formal conditions (d) and (e) on p. 180. The quadtree figure is easy to ask about.
- **Model answer:**
  - Motivation: reduce the computational cost of region growing. Start with the **whole image as one region**, split repeatedly until no more splits are possible, then merge adjacent regions that are similar (gray level, color, mean, variance, texture…) until no more merging is possible.
  - Algorithm:
    1. $R_1=f$.
    2. Subdivide into **quadrants** every region $R_i$ for which $Q(R_i)=\text{FALSE}$.
    3. If $Q(R_i)=\text{TRUE}$ for every region, merge adjacent regions $R_i,R_j$ such that $Q(R_i\cup R_j)=\text{TRUE}$; otherwise repeat step 2.
    4. Repeat step 3 until no further merging is possible.
  - Fig. 6.15: $R$ splits into $R_1,R_2,R_3,R_4$. Only $R_4$ fails the predicate, so it splits again into $R_{41},R_{42},R_{43},R_{44}$. The tree shows each node with four children: a **quadtree**.

### A5. Explain the point-detection process and the line-detection process (how the four masks are combined). — **Critical**
- **Page:** 184–188 (Figs. 6.2–6.7)
- **Why it's predicted:** Point detection uses the Laplacian masks, which Quiz 1 asked about twice (Q5, Q12). Line detection has a formula (6.1) and a full process diagram (Fig. 6.7).
- **Model answer:**
  - **Point:** an isolated point has an intensity very different from its neighbors and sits in a homogeneous (or nearly homogeneous) area.
    1. Apply a Laplacian mask (Fig. 6.2(a) or (b)). It measures weighted differences between the center and its neighbors.
    2. Threshold: a point is detected if the response at the mask center is greater than a non-negative threshold $T$.
    - Choose $T$ carefully so the required points with different intensities are all detected (Fig. 6.3: image, mask response, thresholded result).
    - Alternative: mark points whose $m\times n$ neighborhood has $\max-\min$ above a threshold.
  - **Line:** apply all four line masks (horizontal, 45°, vertical, 135°) to the image, then combine the responses pixel by pixel (Fig. 6.7):
    $$R(x,y)=\max\big(\lvert R_1(x,y)\rvert,\ \lvert R_2(x,y)\rvert,\ \lvert R_3(x,y)\rvert,\ \lvert R_4(x,y)\rvert\big)$$
    If $R(x,y)>T$, the pixel is a discontinuity (line point).
    - Fig. 6.5: each mask highlights the lines of its own direction.

### A6. Explain watershed segmentation: the topographic/flooding idea and the steps of the process. — **High**
- **Page:** 200–201 (Fig. 6.17)
- **Why it's predicted:** It's a concept paragraph plus a 6-step list plus an 11-panel caption. You asked about it specifically. Only the concept and steps are in the notes, so the answer stays descriptive.
- **Model answer:**
  - Treat the image as a **topographic surface**. Bright areas are high elevation (**watershed lines**). Dark areas are low elevation (**catchment basins**). Watershed lines are the lines dividing two or more catchment basins.
  - **Flooding:** pierce every local minimum and let water rise through the holes at constant speed. When water from two different minima is about to merge, build a **dam** at the merging points. At the end, only the dams (watershed lines) are visible from above, and they separate the catchment basins. **The goal of watershed segmentation is to identify the watershed lines.**
  - Works better when foreground objects and background locations can be identified (markers). Steps:
    1. Convert the input image to grayscale.
    2. Obtain the gradient magnitude of the image.
    3. Identify the foreground objects.
    4. Compute the background markers.
    5. Compute the watershed transform of the segmentation function.
    6. Display the result.
  - Fig. 6.17: (a) input, (b) gradient, (c) watershed of (b) directly, (d) opening-closing by reconstruction, (e) regional maxima of (d), (f) maxima superimposed, (g) thresholded (d), (h) watershed ridge lines, (i) markers and object boundaries on (a), (j) colored label matrix, (k) watershed superimposed transparently on (a).

---

## B. [Compare & Trade-offs]

### B1. Compare discontinuity-based and similarity-based segmentation (edge-based vs. region-based). — **Critical**
- **Page:** 180–181, 184, 198, 199
- **Why it's predicted:** It's the top-level split of the whole chapter, stated in both halves of the notes, which means he asked it in two forms (the Quiz 1 Q4/Q13 pattern). You asked about it too.
- **Model answer:**

| | Discontinuity-based (edge-based) | Similarity-based (region-based, thresholding) |
|---|---|---|
| Idea | boundaries differ enough from each other and from the background to be found from **abrupt local changes** in intensity | partition the image into regions that are **similar** according to predefined criteria |
| Techniques (Fig. 6.1) | point, line, edge/boundary detection | thresholding; region growing; region splitting and merging (+ watershed) |
| Information used | only pixels near the boundary | all pixels inside the region, so more information |
| Texture | not applicable (texture creates many spurious edges, as in Fig. "10.1(e)") | a region can be defined by texture (standard deviation predicate, Fig. "10.1(f)") |
| Noise | edges are hard to detect in noisy images | **robust**; region growing suits noisy images where edges are hard to find |
| Typical output | edge map that still needs filling/labeling | labeled regions directly |
  - Thresholding sits in its own box in Fig. 6.1 but is a similarity (intensity) method.

### B2. Compare point, line and edge detection. — **Critical**
- **Page:** 184–189
- **Why it's predicted:** Three discontinuity types with three different masks/operators. Asking which mask detects what is a natural MCQ and essay. You named this comparison.
- **Model answer:**

| | Point | Line | Edge |
|---|---|---|---|
| Definition | isolated point very different from its neighbors in a (nearly) homogeneous area | thin (single-pixel-wide) line in a given direction | sudden change in intensity (low→high or high→low); boundary between two dissimilar regions |
| Operator | Laplacian mask (center 4 or 8) | four directional masks (2s along the line, −1 elsewhere) | gradient operators (Roberts, Prewitt, Sobel) or Canny |
| Derivative order | **second** (Laplacian) | second-derivative-type (weights sum to 0, positive along the line) | **first** (gradient) |
| Decision | $\lvert R\rvert>T$ at the center | $\max_i\lvert R_i\rvert>T$ | threshold on $\lvert\nabla f\rvert$ (Canny: double threshold + hysteresis) |
| Figure | 6.2, 6.3 | 6.4–6.7 | 6.8–6.13 |
  - All the masks' coefficients **sum to zero**, so the response is zero in areas of constant intensity.

### B3. Compare the Roberts, Prewitt, Sobel and Canny edge detectors. — **Critical**
- **Page:** 190–195 (Figs. 6.9–6.12)
- **Why it's predicted:** It's four operators with masks that differ by one value (Prewitt vs. Sobel: 1 vs. 2), which is the most natural near-miss distractor in the chapter. Fig. 6.12 is a ready-made comparison caption.
- **Model answer:**

| | Roberts | Prewitt | Sobel | Canny |
|---|---|---|---|---|
| Mask | $2\times2$ pair | $3\times3$ pair | $3\times3$ pair, **2/−2** in the middle | algorithm (Gaussian + Sobel + NMS + double threshold + hysteresis) |
| Edges preferred | **diagonal** ($G_x$: 45°, $G_y$: 135°) | horizontal ($G_x$) and vertical ($G_y$) | horizontal and vertical | all, one pixel wide |
| Speed | **very quick**: 4 pixels, only additions/subtractions | cheap, quick | slower than Roberts | **time-consuming**, hard to make real-time |
| Noise | most sensitive (small kernel); poor if edges aren't sharp | doesn't work well with noisy and low-contrast images | larger masks smooth more, so **less sensitive** to noise; higher output for similar edges than Roberts | good accuracy in noisy images (Gaussian smoothing first) |
| Drawback | noise | noise, low contrast | smoothing thickens some edges, so thinning may be needed | complexity |
| Result (Fig. 6.12) | (b) | (c) | (d) | (e), much better |
  - The extra weight 2 in Sobel gives more weight to pixels near the edge, which increases edge intensity (p. 191).

### B4. First-order vs. second-order derivatives for detecting discontinuities. — **High**
- **Page:** Ch3 p. 76–77 (properties), Ch6 p. 185 (Laplacian for points), 189–190 (gradient for edges)
- **Why it's predicted:** You asked for it. Chapter 6 itself doesn't discuss it, but the properties are in Ch3 (which Quiz 1 tested heavily: Q5, Q12), and Chapter 6 uses one of each.
- **Model answer:**
  - Definitions (Ch3):
    $$\frac{\partial f}{\partial x}=f(x+1)-f(x),\qquad \frac{\partial^2 f}{\partial x^2}=f(x+1)+f(x-1)-2f(x)$$
  - Required properties:

| | First derivative | Second derivative |
|---|---|---|
| Constant area | zero | zero |
| Onset of step/ramp | nonzero at the onset | nonzero at the onset **and end** |
| Along a ramp | **nonzero** | **zero** |
| Edge appearance | **thick** edges on ramp-like edges | **double edge** one pixel thick, separated by zeros; sign changes (zero crossing midway in a step) |
| Fine detail | weaker | **enhances fine detail much better** |
| Cost | more operations | fewer operations |
| In Chapter 6 | gradient: Roberts, Prewitt, Sobel, Canny (edges) | Laplacian: point detection (Fig. 6.2) |

### B5. Global vs. variable (local / adaptive) thresholding. — **High**
- **Page:** 195–197
- **Why it's predicted:** It's a short definitional contrast where swapping "neighborhood" with "pixel coordinates" makes a perfect distractor. You asked about it.
- **Model answer:**

| | Global | Variable: local | Variable: adaptive |
|---|---|---|---|
| $T$ | one value for the whole image | depends on the **neighborhood** of the pixel | a **function of pixel coordinates** |
| When | object and background intensity distributions are sufficiently distinct (bimodal histogram) | intensity varies across the image | intensity varies across the image |
| Cost | simple, low computation | higher | **high**, not suitable for real-time |
  - Thresholding in general: simple, quick and efficient (for example for images with text), but performs poorly when there's a lot of variation in pixel intensities.

### B6. Region growing vs. region splitting and merging. — **High**
- **Page:** 198–200
- **Model answer:**

| | Region growing | Split and merge |
|---|---|---|
| Direction | **bottom-up** from seeds | **top-down** (whole image), then merge |
| Start | seed pixels (manual or automatic) | $R_1=f$ |
| Main operation | add neighboring pixels that keep the region uniform | split into quadrants while $Q=\text{FALSE}$, merge adjacent regions while $Q(R_i\cup R_j)=\text{TRUE}$ |
| Structure | connected components (8-connectivity) | quadtree (Fig. 6.15) |
| Weakness | seed choice, similarity criterion, high cost | blocky boundaries are possible (as with the $8\times8$ blocks of Fig. "10.1(f)") |

### B7. Compare the four edge types. — **Medium**
- **Page:** 189 (Fig. 6.8)
- **Model answer:** **Step**: intensity changes abruptly from one value to another. **Ramp**: a step that's been smoothed. **Line**: a thin bar that differs from both sides. **Roof**: a line that's been smoothed. "Due to smoothing, step edges become ramp edges and line edges become roof edges."

---

## C. [Why / Conceptual & Captions]

### C1. Define image segmentation formally and explain each of the five conditions. — **Critical**
- **Page:** 180 (conditions), 183 (definitions)
- **Why it's predicted:** It's the very first block of the chapter, a numbered list of conditions with set notation. That's exactly the kind of text Quiz 1 copied.
- **Model answer:**
  - Segmentation partitions the entire spatial region $R$ of an image into $n$ subregions $R_1,\dots,R_n$ such that:
    $$\text{(a)}\ \bigcup_{i=1}^{n}R_i=R\qquad \text{(b)}\ R_i\text{ is a connected set},\ i=1,\dots,n\qquad \text{(c)}\ R_i\cap R_j=\varnothing\ \ \forall\, i\ne j$$
    $$\text{(d)}\ Q(R_i)=\text{TRUE},\ i=1,\dots,n\qquad \text{(e)}\ Q(R_i\cup R_j)=\text{FALSE for any adjacent } R_i,R_j$$
  - (a) **complete**: every pixel belongs to a region. (b) points in a region are **connected** in some predefined sense (for example 8-connected). (c) regions are **disjoint**. (d) every region satisfies the predicate (for example, all pixels have the same intensity). (e) two adjacent regions must be **different** in the sense of $Q$.
  - $Q(R_k)$ is a logical predicate over the points of $R_k$. Two regions are **adjacent** if their union is a connected set.
  - Informal definitions (p. 183): dividing an image into regions, each homogeneous according to well-defined features; grouping pixels with similar attributes; partitioning into non-intersecting regions such that each region is homogeneous and the union of no two adjacent regions is homogeneous.

### C2. Explain the example on p. 181 (Fig. "10.1"): why edge-based works for (a) but not for the textured image (d), and what predicate solves it. — **High**
- **Page:** 181
- **Why it's predicted:** It's a worked illustration of the five conditions and of edge vs. region methods, with specific numbers ($8\times8$) and a specific predicate. The figure is missing, so expect it in words.
- **Model answer:**
  - (a) constant bright region on a constant darker background. (b) boundary from intensity discontinuities; inside and outside are black (zero) because there are no discontinuities there. (c) fill: white on or inside the boundary, black outside. Conditions (a)–(c) hold. Predicate (d): "on or inside the boundary means white, otherwise black". Condition (e) also holds.
  - (d) the inner region is **textured**. (e) computing discontinuities gives many spurious changes connected to the boundary, so there's no unique boundary and **edge-based segmentation isn't suitable**.
  - Solution: a predicate that separates textured from constant regions: the **standard deviation**, which is nonzero in the textured area and zero elsewhere. (f) divide into $8\times8$ subregions and label a block white if its standard deviation is positive. The result is **"blocky"** at the boundary (smaller squares would give a smoother boundary). All five conditions are satisfied.

### C3. Why does the line-detection mask respond to a horizontal line but not a vertical one? Explain Fig. 6.6 numerically. — **High**
- **Page:** 187
- **Why it's predicted:** It's a numeric illustration (6 vs. 0) that's easy to turn into a short calculation.
- **Model answer:**
  - Horizontal mask $\begin{bmatrix}-1&-1&-1\\2&2&2\\-1&-1&-1\end{bmatrix}$ on a horizontal line of 1s in the middle row:
    $$R=(-1)(0+0+0)+2(1+1+1)+(-1)(0+0+0)=6$$
  - On a vertical line of 1s (one 1 per row, same column):
    $$R=(-1)(1)+(2)(1)+(-1)(1)=0$$
  - The coefficients sum to zero, so constant areas and lines in other directions give little or no response. Only a line aligned with the row of 2s gives a strong response. That's why four masks and $\max\lvert R_i\rvert$ are needed.

### C4. Why does Canny need Gaussian smoothing, non-maximum suppression and hysteresis? (Captions of Fig. 6.13.) — **High**
- **Page:** 193–195
- **Model answer:**
  - **Gaussian:** gradients amplify noise; smoothing first is what lets Canny work with good accuracy in noisy images.
  - **NMS:** the gradient is wide around an edge (thick, blurred edges in (c)). Keeping only local maxima gives one-pixel-wide ridges (d), which satisfies the "single response" criterion.
  - **Double threshold + hysteresis:** some NMS edges come from noise or color variations. Strong edges are certain. Weak ones are kept only when connected (8-connected BLOB) to a strong one, which removes isolated noise while keeping continuous contours (e)→(f).

### C5. Why is segmentation considered essential and difficult? Give applications and its place among processing levels. — **Medium**
- **Page:** 183–184
- **Model answer:**
  - It's an essential and critical step of image analysis, and the accuracy of the final analysis depends on the accuracy of segmentation. It's one of the most important and difficult tasks, with **no single standard technique**, and very hard for non-trivial images.
  - Applications: automated inspection of electronic assemblies, dividing satellite terrain into forest and water, identifying organs and bones in MRI/X-ray images.
  - Processing levels: low-, mid- and high-level. Segmentation is an important part of the **last two** (mid and high).

### C6. Why does the gradient magnitude define edges, and what do magnitude and direction tell us? — **Medium**
- **Page:** 189–190
- **Model answer:** The gradient points in the direction of the **greatest rate of change** of $f$ at $(x,y)$. Its magnitude is that rate of change, which is large across an edge. $G_x$, $G_y$, $\theta(x,y)$ and the magnitude are all images the same size as $f$. The magnitude image is called the **gradient image**. The edge itself is perpendicular to the gradient direction.

---

## D. [Formula & Derivation]

### D1. Write the point-detection and line-detection masks, and the combination rule. — **Critical**
- **Page:** 185–186 (Figs. 6.2, 6.4; Eq. 6.1)
- **Why it's predicted:** Masks that differ by one coefficient or one position are the most natural near-miss distractors. The Laplacian is the concept Quiz 1 asked about twice (Q5, Q12).
- **Model answer:**
  - Point (Laplacian) masks, Fig. 6.2:
    $$\text{(a)}\ \begin{bmatrix}0&-1&0\\-1&4&-1\\0&-1&0\end{bmatrix}\qquad \text{(b)}\ \begin{bmatrix}-1&-1&-1\\-1&8&-1\\-1&-1&-1\end{bmatrix}$$
    Detected if $\lvert R(x,y)\rvert>T$ (Fig. 6.3 uses mask (b)).
  - Line masks, Fig. 6.4 (as labeled in the notes):
    $$\underbrace{\begin{bmatrix}-1&-1&-1\\2&2&2\\-1&-1&-1\end{bmatrix}}_{\text{(a) horizontal}}\quad \underbrace{\begin{bmatrix}2&-1&-1\\-1&2&-1\\-1&-1&2\end{bmatrix}}_{\text{(b) }135^\circ}\quad \underbrace{\begin{bmatrix}-1&2&-1\\-1&2&-1\\-1&2&-1\end{bmatrix}}_{\text{(c) vertical}}\quad \underbrace{\begin{bmatrix}-1&-1&2\\-1&2&-1\\2&-1&-1\end{bmatrix}}_{\text{(d) }45^\circ}$$
  - Combination (Eq. 6.1):
    $$R(x,y)=\max\big(\lvert R_1\rvert,\lvert R_2\rvert,\lvert R_3\rvert,\lvert R_4\rvert\big),\qquad R(x,y)>T\Rightarrow\text{discontinuity}$$

### D2. Write the gradient vector, its magnitude and its direction. — **Critical**
- **Page:** 189–190 (Eqs. 6.2–6.4), 193 (Eqs. 6.5–6.7)
- **Why it's predicted:** These are the core edge formulas and they appear twice (gradient section and Canny step 2), which is Quiz 1's "ask it twice" pattern. The Euclidean vs. Manhattan pair is a ready distractor.
- **Model answer:**
  $$\nabla f=\operatorname{grad}(f)=\begin{bmatrix}G_x\\ G_y\end{bmatrix}=\begin{bmatrix}\dfrac{\partial f}{\partial x}\\[6pt] \dfrac{\partial f}{\partial y}\end{bmatrix}$$
  $$\lvert\nabla f\rvert=\operatorname{mag}(\nabla f)=\sqrt{G_x^2+G_y^2}\qquad\text{or}\qquad \lvert\nabla f\rvert\approx\lvert G_x\rvert+\lvert G_y\rvert$$
  $$\theta(x,y)=\tan^{-1}\!\left(\frac{\lvert G_y\rvert}{\lvert G_x\rvert}\right)$$
  - $\nabla$ (nabla) is the gradient. Don't write $\Delta$ (see the trap table). The absolute-value form gives angles in $[0^\circ,90^\circ]$; for the full direction use $\operatorname{atan2}(G_y,G_x)$.

### D3. Write the Roberts, Prewitt and Sobel masks. — **Critical**
- **Page:** 190–191 (Figs. 6.9–6.11)
- **Why it's predicted:** It's the classic "draw the masks" question, and Prewitt and Sobel differ by a single weight.
- **Model answer:**
  - Roberts (Fig. 6.9):
    $$G_x=\begin{bmatrix}-1&0\\0&1\end{bmatrix}\qquad G_y=\begin{bmatrix}0&-1\\1&0\end{bmatrix}$$
  - Prewitt (Fig. 6.10):
    $$G_x=\begin{bmatrix}-1&-1&-1\\0&0&0\\1&1&1\end{bmatrix}\qquad G_y=\begin{bmatrix}-1&0&1\\-1&0&1\\-1&0&1\end{bmatrix}$$
  - Sobel (Fig. 6.11):
    $$G_x=\begin{bmatrix}-1&-2&-1\\0&0&0\\1&2&1\end{bmatrix}\qquad G_y=\begin{bmatrix}-1&0&1\\-2&0&2\\-1&0&1\end{bmatrix}$$
  - In the notes' convention, $G_x$ (differences between rows) detects **horizontal** edges and $G_y$ detects **vertical** edges. Every mask sums to 0.
  - Worked check: on a $3\times3$ patch $\begin{bmatrix}10&10&10\\10&10&10\\50&50&50\end{bmatrix}$ (horizontal edge), Sobel $G_x=(-10-20-10)+(50+100+50)=160$, $G_y=0$, so $\lvert\nabla f\rvert=160$ and $\theta=\tan^{-1}(0/160)=0^\circ$ (gradient along $x$, the edge is horizontal). Prewitt gives $G_x=(-30)+150=120$.

### D4. Global thresholding equations and the iterative update. — **High**
- **Page:** 196–197 (Eqs. 6.8, 6.9)
- **Model answer:**
  $$g(x,y)=\begin{cases}1 & f(x,y)>T\\ 0 & f(x,y)\le T\end{cases}\qquad T=\frac{P_1+P_2}{2}\qquad T_{\text{new}}=\frac{m_1+m_2}{2}$$
  with the stopping rule $\lvert T_{\text{new}}-T_{\text{old}}\rvert<T_0$.
  - Small example: pixels $\{20,22,24,200,202,204\}$, $T_0=1$. Start with the mean $T=112$. $G_1=\{200,202,204\}$, $m_1=202$. $G_2=\{20,22,24\}$, $m_2=22$. $T=(202+22)/2=112$. The change is $0<T_0$, so stop at $T=112$.

### D5. Region growing and split-and-merge in predicate notation. — **High**
- **Page:** 198–199
- **Model answer:**
  $$S(x,y)=\begin{cases}1 & \text{seed at }(x,y)\\ 0 & \text{otherwise}\end{cases}\qquad f_Q(x,y)=\begin{cases}1 & Q(x,y)\text{ TRUE}\\ 0 & \text{otherwise}\end{cases}$$
  $$g(x,y)=1\iff f_Q(x,y)=1\ \text{and}\ (x,y)\ \text{is 8-connected to a seed in } S$$
  - Split: subdivide $R_i$ into quadrants if $Q(R_i)=\text{FALSE}$. Merge adjacent $R_i,R_j$ if $Q(R_i\cup R_j)=\text{TRUE}$. These are conditions (d) and (e) of p. 180 used as an algorithm.

### D6. Canny gradient formulas and the double-threshold rule. — **Medium**
- **Page:** 193–194 (Eqs. 6.5–6.7)
- **Model answer:**
  $$\lvert G\rvert=\sqrt{G_x^2+G_y^2},\qquad \lvert G\rvert=\lvert G_x\rvert+\lvert G_y\rvert,\qquad \theta=\tan^{-1}\!\left(\frac{\lvert G_y\rvert}{\lvert G_x\rvert}\right)$$
  $$\text{pixel}=\begin{cases}\text{not an edge} & \lvert G\rvert<L\\ \text{weak edge} & L\le\lvert G\rvert\le H\\ \text{strong edge} & \lvert G\rvert>H\end{cases}$$

---

## E. Priority summary (for review)

| # | Question | Level | Page |
|---|---|---|---|
| C1 | Formal definition, 5 conditions, predicate $Q$ | Critical | 180, 183 |
| B1 | Discontinuity vs. similarity (edge vs. region) | Critical | 180–184, 199 |
| B2 | Point vs. line vs. edge detection | Critical | 184–189 |
| A5 | Point and line detection processes | Critical | 184–188 |
| D1 | Laplacian point masks + 4 line masks + $\max\lvert R_i\rvert$ | Critical | 185–186 |
| D2 | Gradient vector, magnitude, direction | Critical | 189–190, 193 |
| D3 | Roberts / Prewitt / Sobel masks | Critical | 190–191 |
| B3 | Roberts vs. Prewitt vs. Sobel vs. Canny | Critical | 190–195 |
| A1 | Canny: 3 criteria + 5 steps | Critical | 192–195 |
| A2 | Basic iterative global thresholding | Critical | 196–197 |
| A3 | Region growing (conditions, algorithm, problems) | Critical | 198–199 |
| A4 | Split and merge (quadtree) | Critical | 199–200 |
| A6 | Watershed concept + 6 steps | High | 200–201 |
| B4 | First vs. second derivative | High | Ch3 76–77, 185, 189 |
| B5 | Global vs. local vs. adaptive thresholding | High | 196–197 |
| B6 | Region growing vs. split and merge | High | 198–200 |
| C2 | Constant vs. textured example (8×8, std. dev.) | High | 181 |
| C3 | Fig. 6.6 numeric line response (6 vs. 0) | High | 187 |
| C4 | Why Gaussian, NMS, hysteresis in Canny | High | 193–195 |
| D4 | Thresholding equations + worked iteration | High | 196–197 |
| D5 | Region predicates ($S$, $f_Q$, $g$) | High | 198–199 |
| B7, C5, C6, D6 | Edge types, applications/levels, gradient meaning, Canny thresholds | Medium | 183–194 |
