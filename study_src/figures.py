"""Original diagrams for the study pack (matplotlib -> inline SVG)."""
import io, re, numpy as np, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, FancyBboxPatch
plt.rcParams.update({"font.size": 9, "axes.spines.top": False, "axes.spines.right": False, "svg.hashsalt": "dip",
                     "axes.titlesize": 9.5, "axes.titleweight": "bold", "legend.frameon": False, "lines.linewidth": 1.8})
B, R, G, O, K = "#2563eb", "#dc2626", "#059669", "#d97706", "#334155"
_n = 0
def svg(fig):
    global _n; _n += 1
    b = io.StringIO(); fig.savefig(b, format="svg", bbox_inches="tight", metadata={"Date": None}); plt.close(fig)
    s = b.getvalue(); s = s[s.index("<svg"):]
    ids = set(re.findall(r'id="([^"]+)"', s))
    s = re.sub(r'id="([^"]+)"', lambda m: f'id="f{_n}_{m[1]}"', s)
    s = re.sub(r'(href="#|url\(#)([^")]+)', lambda m: f'{m[1]}f{_n}_{m[2]}', s)
    return s
def trans():
    f, a = plt.subplots(figsize=(4.6, 3)); r = np.linspace(0, 1, 200)
    for y, c, l in [(1-r, K, "Negative"), (np.log1p(r*255)/np.log(256), G, "Log"), (r**.4, B, r"$\gamma=0.4$"), (r, "#94a3b8", "Identity"), (r**2.5, R, r"$\gamma=2.5$")]: a.plot(r, y, c=c, label=l)
    a.set(xlabel="Input r  (0 to L-1)", ylabel="Output s", xticks=[], yticks=[]); a.legend(loc="center left", bbox_to_anchor=(1, .5)); return svg(f)
def deriv():
    f = np.array([6,6,6,6,5,4,3,2,1,1,1,1,1,1,6,6,6,6,6]); x = np.arange(len(f)); d1 = f[1:]-f[:-1]; d2 = f[2:]+f[:-2]-2*f[1:-1]
    fig, a = plt.subplots(3, 1, figsize=(6.2, 3.9), sharex=True)
    for q, (xx, y, c, t) in zip(a, [(x, f, K, "Scan line: ramp then step"), (x[1:-1], d1[1:], B, "1st derivative: nonzero along the whole ramp"), (x[1:-1], d2, R, "2nd derivative: only at onset and end (double response at the step)")]):
        q.stem(xx, y, linefmt=c, markerfmt="o", basefmt="#94a3b8"); q.set_title(t, loc="left")
        for i, v in zip(xx, y): q.annotate(str(v), (i, v), textcoords="offset points", xytext=(0, 5 if v >= 0 else -12), ha="center", fontsize=7)
        q.margins(y=.35); q.set_yticks([])
    a[2].set_xticks([]); fig.tight_layout(); return svg(fig)
def unsharp():
    x = np.linspace(-6, 6, 400); e = np.clip((x+1.5)/3, 0, 1); k = np.exp(-np.linspace(-3, 3, 200)**2/1.2); k /= k.sum()
    b = np.convolve(np.pad(e, 200, "edge"), k, "same")[200:-200]; m = e-b
    fig, a = plt.subplots(1, 4, figsize=(7.4, 1.6))
    for q, y, c, t in zip(a, [e, b, m, e+1.6*m], [K, B, O, R], ["Original f", "Blurred", "Mask = f - blurred", "f + k·mask"]): q.plot(x, y, c=c); q.set_title(t); q.set(xticks=[], yticks=[])
    fig.tight_layout(); return svg(fig)
def box():
    fig, a = plt.subplots(1, 3, figsize=(7.4, 1.9)); t = np.linspace(-1.5, 1.5, 600); m = np.linspace(-4, 4, 800)
    a[0].plot(t, (abs(t) < .5)*1., c=K); a[0].set_title("f(t): box, width W"); a[0].set(xticks=[-.5, .5], xticklabels=["-W/2", "W/2"], yticks=[1], yticklabels=["A"])
    for q, y, l in [(a[1], np.sinc(m), r"$F(\mu)$: sinc"), (a[2], abs(np.sinc(m)), r"$|F(\mu)|$: spectrum")]: q.plot(m, y, c=B); q.axhline(0, c="#94a3b8", lw=.7); q.set_title(l); q.set(xticks=[-1, 1], xticklabels=["-1/W", "1/W"], yticks=[1], yticklabels=["AW"])
    fig.tight_layout(); return svg(fig)
def _pf(hp):
    D = np.linspace(0.001, 3, 600); fig, a = plt.subplots(figsize=(5.2, 2.6)); s = (lambda y: 1-y) if hp else (lambda y: y)
    a.plot(D, s((D <= 1)*1.), c=K, label="Ideal"); a.plot(D, s(np.exp(-D**2/2)), c=G, label="Gaussian")
    for n, c in [(1, O), (2, B), (10, R)]: a.plot(D, s(1/(1+D**(2*n))), c=c, label=f"Butterworth n={n}", ls="-" if n < 10 else "--")
    a.axvline(1, c="#94a3b8", lw=.8, ls=":"); a.set(xticks=[1], xticklabels=[r"$D_0$"], yticks=[0, .5, .607 if not hp else .393, 1], xlabel="D(u,v)", ylabel="H"); a.legend(loc="center left", bbox_to_anchor=(1, .5)); return svg(fig)
lpf = lambda: _pf(False)
hpf = lambda: _pf(True)
def ring():
    x = np.linspace(-6, 6, 800); fig, a = plt.subplots(1, 2, figsize=(6.6, 1.9))
    a[0].plot(x, np.sinc(x), c=R); a[0].set_title("ILPF kernel in space: sinc-like"); a[0].annotate("center lobe\n= blurring", (0.45, .7), (1.6, .72), arrowprops=dict(arrowstyle="->")); a[0].annotate("side lobes = ringing", (-2.4, .13), (-6, .5), arrowprops=dict(arrowstyle="->"))
    a[1].plot(x, np.exp(-x**2/2), c=G); a[1].set_title("GLPF kernel in space: no lobes")
    for q in a: q.axhline(0, c="#94a3b8", lw=.7); q.set(xticks=[], yticks=[], ylim=(-.35, 1.1))
    fig.tight_layout(); return svg(fig)
def band():
    D = np.linspace(.01, 3, 700); C, W = 1.5, .6; fig, a = plt.subplots(figsize=(5, 2.2))
    a.plot(D, ((D < C-W/2) | (D > C+W/2))*1., c=K, label="Ideal"); a.plot(D, 1-np.exp(-((D**2-C**2)/(D*W))**2), c=G, label="Gaussian"); a.plot(D, 1/(1+(D*W/(D**2-C**2+1e-9))**2), c=B, label="Butterworth n=1")
    a.annotate("", (C-W/2, .5), (C+W/2, .5), arrowprops=dict(arrowstyle="<->")); a.text(C, .56, "W", ha="center"); a.set(xticks=[C], xticklabels=[r"$C_0$"], yticks=[0, 1], xlabel="D(u,v)", ylabel="H (bandreject)"); a.legend(loc="center left", bbox_to_anchor=(1, .5)); return svg(fig)
def model():
    fig, a = plt.subplots(figsize=(7.2, 1.9)); a.axis("off"); a.set(xlim=(0, 14.4), ylim=(0, 3.8))
    def bx(x, w, t, c): a.add_patch(FancyBboxPatch((x, 1.5), w, 1.4, boxstyle="round,pad=.08", fc=c, ec=K)); a.text(x+w/2, 2.2, t, ha="center", va="center")
    ar = lambda p, q: a.annotate("", q, p, arrowprops=dict(arrowstyle="->", color=K, lw=1.4))
    a.text(.4, 2.2, "f(x,y)", va="center"); ar((1.7, 2.2), (2.5, 2.2)); bx(2.6, 2.6, "Degradation\nfunction H", "#dbeafe"); ar((5.3, 2.2), (6.2, 2.2))
    a.text(6.6, 2.2, "+", ha="center", va="center", fontsize=14, bbox=dict(boxstyle="circle,pad=.15", fc="#fef3c7", ec=K)); ar((6.6, .7), (6.6, 1.65)); a.text(6.6, .3, r"Noise $\eta(x,y)$", ha="center"); ar((7.1, 2.2), (9.1, 2.2)); a.text(8.1, 2.5, "g(x,y)", ha="center")
    bx(9.2, 2.6, "Restoration\nfilter(s)", "#dcfce7"); ar((11.9, 2.2), (12.8, 2.2)); a.text(12.9, 2.2, r"$\hat{f}(x,y)$", va="center"); a.text(4.6, 3.4, "DEGRADATION", ha="center", fontsize=8, color=B); a.text(10.5, 3.4, "RESTORATION", ha="center", fontsize=8, color=G); return svg(fig)
def noise():
    from math import factorial as F
    fig, ax = plt.subplots(2, 3, figsize=(7.2, 3)); z = np.linspace(0, 10, 500); a = ax.ravel()
    ys = [np.exp(-(z-5)**2/4.5), np.where(z > 1, (z-1)*np.exp(-(z-1)**2/8), 0), z**2*np.exp(-1.0*z), np.exp(-.6*z), ((z > 3) & (z < 7))*1.]
    for q, y, t in zip(a, ys, ["Gaussian", "Rayleigh (skewed right)", "Erlang (Gamma)", "Exponential", "Uniform"]): q.plot(z, y, c=B); q.fill_between(z, y, alpha=.12, color=B); q.set_title(t)
    a[5].bar([0, 4, 10], [.2, .6, .25], width=.35, color=[K, "#94a3b8", O]); a[5].set_title("Salt & pepper"); a[5].set_xticks([0, 4, 10], ["0\npepper", "V\nunchanged", "$2^k-1$\nsalt"], fontsize=7)
    for i, q in enumerate(a):
        q.set_yticks([]); q.set_ylim(bottom=0)
        if i < 5: q.set_xticks([])
    fig.tight_layout(); return svg(fig)
def edges():
    fig, a = plt.subplots(1, 4, figsize=(7.2, 1.3)); x = np.linspace(-3, 3, 600)
    for q, y, t in zip(a, [(x > 0)*1., np.clip((x+1.2)/2.4, 0, 1), (abs(x) < .15)*1., np.clip(1-abs(x)/1.3, 0, 1)], ["(a) Step", "(b) Ramp", "(c) Line", "(d) Roof"]): q.plot(x, y, c=B); q.set_title(t); q.set(xticks=[], yticks=[], ylim=(-.1, 1.2))
    fig.tight_layout(); return svg(fig)
def quad():
    fig, (a, b) = plt.subplots(1, 2, figsize=(6.6, 2.4), gridspec_kw=dict(width_ratios=[1, 2])); a.axis("off"); b.axis("off"); a.set(xlim=(0, 4), ylim=(0, 4), aspect="equal")
    for x, y, w, t in [(0, 2, 2, "R1"), (2, 2, 2, "R2"), (0, 0, 2, "R3"), (2, 1, 1, "R41"), (3, 1, 1, "R42"), (2, 0, 1, "R43"), (3, 0, 1, "R44")]: a.add_patch(Rectangle((x, y), w, w, fc="#eff6ff" if w == 2 else "#fef3c7", ec=K)); a.text(x+w/2, y+w/2, t, ha="center", va="center", fontsize=9 if w == 2 else 7)
    b.set(xlim=(0, 10), ylim=(0, 4)); nd = lambda x, y, t, c="#eff6ff": b.text(x, y, t, ha="center", va="center", bbox=dict(boxstyle="round,pad=.3", fc=c, ec=K))
    for i, x in enumerate([1.5, 3.8, 6.1, 8]): b.plot([4.8, x], [3.5, 2.1], c=K, lw=1); nd(x, 2, f"R{i+1}", "#fef3c7" if i == 3 else "#eff6ff")
    for i, x in enumerate([5.6, 7.1, 8.6, 9.8]): b.plot([8, x], [1.8, .6], c=K, lw=1); nd(x, .5, f"R4{i+1}", "#fef3c7")
    nd(4.8, 3.6, "R"); return svg(fig)
def adj():
    g = [[0, 1, 1], [0, 1, 0], [0, 0, 1]]; fig, a = plt.subplots(1, 3, figsize=(6.4, 2)); P = {(r, c) for r in range(3) for c in range(3) if g[r][c]}
    for q, t, L in zip(a, ["Pixels, V={1}", "8-adjacency: 2 paths", "m-adjacency: 1 path"], [[], [((0, 1), (0, 2)), ((0, 1), (1, 1)), ((0, 2), (1, 1)), ((1, 1), (2, 2))], [((0, 1), (0, 2)), ((0, 1), (1, 1)), ((1, 1), (2, 2))]]):
        for p, s in L: bad = (p, s) == ((0, 2), (1, 1)); q.plot([p[1], s[1]], [-p[0], -s[0]], c=R if bad else G, ls="--" if bad else "-", lw=2, zorder=1)
        for r in range(3):
            for c in range(3): q.text(c, -r, str(g[r][c]), ha="center", va="center", weight="bold" if g[r][c] else "normal", color=K if g[r][c] else "#94a3b8", bbox=dict(boxstyle="circle,pad=.2", fc="white", ec=B if g[r][c] else "#e2e8f0"), zorder=2)
        q.set_title(t); q.set(xlim=(-.5, 2.5), ylim=(-2.5, .5), aspect="equal"); q.axis("off")
    fig.tight_layout(); return svg(fig)
FIGS = {k: globals()[k] for k in "trans deriv unsharp box lpf hpf ring band model noise edges quad adj".split()}
CAP = dict(trans="شكل منحنيات التحويل. اللي فوق الخط المستقيم بيفتّح، واللي تحته بيغمّق. (مرسوم على فكرة Fig. 3.3 و3.6)",
 deriv="نفس الأرقام اللي في Fig. 3.24 ص 78: اتفرج على الـ ramp والـ step.", unsharp="خطوات الـ unsharp masking على حافة واحدة (فكرة Fig. 3.28 ص 84).",
 box="الـ box والـ sinc (فكرة Fig. 4.3 ص 99): كل ما W كبر، الأصفار قربت من المركز.", lpf="مقطع الـ lowpass filters. عند D₀ الـ Gaussian = 0.607 والـ Butterworth = 0.5 لأي n.",
 hpf="مقطع الـ highpass filters: كل واحد = 1 − الـ lowpass بتاعه.", ring="ليه الـ ideal بيعمل ringing والـ Gaussian لأ.", band="الـ bandreject: صفر عند C₀ وعرض الحزمة W (فكرة Fig. 4.27 ص 135).",
 model="نموذج التلف والاستعادة (Fig. 5.1 ص 143). احفظ ترتيب الرسمة.", noise="أشكال الـ PDF للضوضاء (فكرة Fig. 5.2 ص 146).", edges="أنواع الحواف الأربعة (Fig. 6.8 ص 189).",
 quad="التقسيم بالـ quadtree (Fig. 6.15 ص 200): R4 بس اللي اتقسم لأنه Q = FALSE.", adj="نفس ترتيب Fig. 2.16 ص 43: الخط الأحمر هو الغموض اللي الـ m-adjacency بيشيله.")
