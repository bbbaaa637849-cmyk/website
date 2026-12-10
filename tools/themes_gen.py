"""Builds css/themes-plus.css and js/data-themes.js (the blended and animated themes).
Run from the project root: python tools/themes_gen.py
Each theme: two accents from different hues and a background that blends them. Every text colour is then pushed
lighter or darker until it reaches WCAG AA (4.5:1) on the worst spot it can sit on: any background stop, a card over
any stop, or an input. Never edit the two outputs by hand."""
import colorsys, json

# id, Arabic label, group, light?, background stops, card, accent 1, accent 2, text
T = [
    # calm: soft contrast, still two real colours
    ("sage-rose",     "مريمية ووردي",      "calm", 0, ["#16241f", "#22302b", "#33262d"], "#1d2b27", "#9fd3b4", "#f0a9b8", "#eaf2ec"),
    ("slate-peach",   "رمادي وخوخي",       "calm", 0, ["#1b2230", "#262c3d", "#3a2d33"], "#222a3a", "#ffc09a", "#9db8e8", "#eef1f7"),
    ("mocha-cream",   "موكا وكريمة",       "calm", 0, ["#241a16", "#33251e", "#233230"], "#2e221c", "#f1cfa4", "#8fcdbf", "#f7ede2"),
    ("forest-mist",   "ضباب الغابة",       "calm", 0, ["#0f2420", "#1b3a33", "#2c3a52"], "#16302a", "#9be0b8", "#a9c1f5", "#e8f5ef"),
    # gradient: the two colours are clearly visible in the page itself
    ("sunset",        "غروب",              "gradient", 0, ["#2a1245", "#6a2350", "#8a3d33"], "#2b1436", "#ffb27a", "#f593c8", "#fff1ea"),
    ("ocean",         "أعماق البحر",       "gradient", 0, ["#071a3a", "#0b3d66", "#0d5c63"], "#0a2342", "#6fe3e1", "#8fb8ff", "#e8f6ff"),
    ("sakura-night",  "ساكورا بالليل",     "gradient", 0, ["#2a1533", "#5a2550", "#3b3470"], "#2d1a3a", "#ffa9cf", "#b9b2ff", "#fff0f7"),
    ("desert-dusk",   "صحرا وقت المغرب",   "gradient", 0, ["#1b2149", "#54305a", "#7d4a2b"], "#241f3f", "#ffcb7d", "#c9a6ff", "#fff5e6"),
    ("emerald-gold",  "زمرد ودهب",         "gradient", 0, ["#062a26", "#0f4a3c", "#54481a"], "#0b302a", "#f2d16b", "#6fe0b4", "#f3fbf1"),
    ("berry-mint",    "توت ونعناع",        "gradient", 0, ["#331036", "#4b1f52", "#0f4f4c"], "#2c1532", "#8ff0cf", "#f7a0dc", "#f8effb"),
    # light
    ("cotton-candy",  "غزل البنات",        "light", 1, ["#ffe3ef", "#efe6ff", "#d9efff"], "#ffffff", "#b02a6f", "#2f5fc4", "#2b2440"),
    ("mint-lilac",    "نعناع وليلكي",      "light", 1, ["#dcf6ea", "#eef3f7", "#ebe0fb"], "#ffffff", "#0f766e", "#7a3fc0", "#1f2d33"),
    ("sand-sea",      "رملة وبحر",         "light", 1, ["#fbeed5", "#f3f1e4", "#d3ecef"], "#fffdf8", "#0b6b7d", "#b0481e", "#2e2a22"),
    ("sky-peach",     "سما وخوخ",          "light", 1, ["#dcecff", "#f5eff2", "#ffe4d1"], "#ffffff", "#1d5fc0", "#b8451f", "#1f2937"),
    ("lemon-lavender", "ليمون ولافندر",    "light", 1, ["#fdf6cf", "#f6f2ee", "#e4ddff"], "#fffefa", "#5b3fc0", "#8a5a00", "#2b2838"),
    # animated: same rules, and the blend drifts slowly
    ("aurora-live",   "شفق قطبي",          "animated", 0, ["#071b2c", "#0f5148", "#472a78", "#12365f"], "#0c2233", "#7df0c4", "#c7a8ff", "#ecfbf7"),
    ("sunset-live",   "غروب بيتحرك",       "animated", 0, ["#2a1245", "#7a2a50", "#7e4226", "#3c2370"], "#2b1539", "#ffbd8a", "#ff9ccf", "#fff2ec"),
    ("lagoon-live",   "بحيرة",             "animated", 0, ["#06223b", "#0b5560", "#1f4a86", "#14614f"], "#08293f", "#7fe9ee", "#b4f0a8", "#eafaff"),
    ("nebula-live",   "سديم",              "animated", 0, ["#120f33", "#572063", "#17457a", "#6a2446"], "#1a1538", "#ff9fe0", "#86d8ff", "#f5f0ff"),
    ("candy-live",    "حلوى (فاتح)",       "animated", 1, ["#ffdcea", "#e3e0ff", "#d2f1f3", "#fff0cf"], "#ffffff", "#a82a73", "#1f63b8", "#2a2340"),
    ("dawn-live",     "فجر (فاتح)",        "animated", 1, ["#ffe6cf", "#ffdfe4", "#dfe6ff", "#e0f4ea"], "#fffefc", "#b1431f", "#4b4fc4", "#2c2733"),
]

rgb = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
hx = lambda c: "#%02x%02x%02x" % tuple(max(0, min(255, round(v))) for v in c)
mix = lambda a, b, t: tuple(x + (y - x) * t for x, y in zip(a, b))
tri = lambda c: ", ".join(str(round(v)) for v in c)
def lum(c):
    f = lambda v: v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = (f(v / 255) for v in c); return 0.2126 * r + 0.7152 * g + 0.0722 * b
def cr(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True); return (x + 0.05) / (y + 0.05)
def fix(c, spots, light, need):
    """Move c towards black (light theme) or white (dark theme) until it reads on every spot."""
    end = (0, 0, 0) if light else (255, 255, 255)
    for i in range(101):
        k = mix(c, end, i / 100)
        if min(cr(k, s) for s in spots) >= need: return k
    raise SystemExit("cannot reach contrast")

css, data, seen = [], [], set()
for tid, label, group, light, stops, card, a1, a2, text in T:
    assert tid not in seen; seen.add(tid)
    S = [rgb(s) for s in stops]; C, A, B, X = rgb(card), rgb(a1), rgb(a2), rgb(text)
    alpha = 0.9 if light else 0.84
    cards = [mix(s, C, alpha) for s in S]
    inp = mix(C, (255, 255, 255), 0.5) if light else mix(C, (0, 0, 0), 0.28)
    between = [mix(S[i], S[i + 1], .5) for i in range(len(S) - 1)]
    spots = S + between + cards + [C, inp]
    tinted = [mix(s, A, 0.18) for s in cards]          # badges and active chips put a thin accent layer on a card
    assert min(cr(X, s) for s in spots) >= 6.2, (tid, "text", min(cr(X, s) for s in spots))
    sec = fix(mix(X, C, 0.16), spots, light, 5.4)
    mut = fix(mix(X, C, 0.36), spots, light, 4.6)
    ok, warn, bad = (fix(rgb(c), spots + tinted, light, 4.5) for c in (("#047857", "#92500a", "#c02626") if light else ("#6ee7b0", "#fcd46a", "#ff9c9c")))
    link = fix(A, spots + tinted, light, 4.6)
    on = max(((255, 255, 255), (16, 14, 26)), key=lambda c: min(cr(c, A), cr(c, B)))
    worst = min(cr(on, mix(A, B, t / 10)) for t in range(11)); assert worst >= 4.5, (tid, "button", worst)
    css.append(f"""/* {tid} — {label} */
body[data-theme="{tid}"] {{
  --bg-primary: {hx(S[0])}; --bg-secondary: {hx(C)};
  --bg-card: rgba({tri(C)}, {alpha}); --bg-card-hover: rgba({tri(C)}, 0.95); --bg-input: {hx(inp)};
  --border-glass: rgba({tri(mix(X, A, .4))}, {0.22 if light else 0.18}); --border-glow: rgba({tri(A)}, 0.5);
  --text-primary: {hx(X)}; --text-secondary: {hx(sec)}; --text-muted: {hx(mut)};
  --accent-indigo: {hx(A)}; --accent-purple: {hx(B)};
  --accent-emerald: {hx(ok)}; --accent-amber: {hx(warn)}; --accent-danger: {hx(bad)};
  --accent-rgb: {tri(A)}; --accent2-rgb: {tri(B)}; --bg-rgb: {tri(mix(C, S[0], .5))}; --bg2-rgb: {tri(C)};
  --accent-text: {hx(link)}; --ok-text: {hx(ok)}; --warn-text: {hx(warn)}; --bad-text: {hx(bad)};
  --on-accent: {hx(on)}; --chip-on: {hx(X)};
  --shadow-lg: {"0 15px 35px -12px rgba(40, 30, 70, 0.16)" if light else "0 20px 45px -15px rgba(0, 0, 0, 0.5)"};
  --blend: {", ".join(stops + ([stops[0]] if group == "animated" else []))};
}}""")
    data.append(dict(id=tid, label=label, group=group, light=bool(light), bg=stops[0], card=card, accent=a1, accent2=a2, text=text, stops=stops))

sel = lambda g, s="": ", ".join(f'body[data-theme="{t[0]}"]{s}' for t in T if g is None or t[2] == g)
css.append(f"""/* The blend sits on one fixed layer behind the page */
{sel(None)} {{ background-image: none; }}
{sel(None, "::before")} {{
  content: ""; position: fixed; inset: 0; z-index: -1; pointer-events: none;
  background: linear-gradient(135deg, var(--blend));
}}
/* Animated: only this layer moves, by transform, so the page is never repainted. The blur behind cards is off to keep phones cool. */
{sel("animated", "::before")} {{
  inset: -60vmax; background: linear-gradient(135deg, var(--blend)); background-size: 100% 100%;
  animation: dip-drift 28s ease-in-out infinite alternate; will-change: transform;
}}
{sel("animated", " .glass-card")}, {sel("animated", " .top-navbar")}, {sel("animated", " .mobile-bottom-nav")} {{ backdrop-filter: none; -webkit-backdrop-filter: none; }}
@keyframes dip-drift {{
  from {{ transform: translate3d(-34vmax, -22vmax, 0) rotate(0deg); }}
  50% {{ transform: translate3d(10vmax, 24vmax, 0) rotate(24deg); }}
  to {{ transform: translate3d(34vmax, -10vmax, 0) rotate(-16deg); }}
}}
@media (prefers-reduced-motion: reduce) {{ {sel("animated", "::before")} {{ animation: none; }} }}
body.save-data::before, body.agent-focus::before {{ animation-play-state: paused !important; }}
@media print {{ {sel(None, "::before")} {{ display: none; }} }}

/* Text that used fixed colours: follow the theme so it stays readable (all themes) */
.ch-num-badge {{ color: var(--ok-text) !important; }}
.badge[style*="color"] {{ color: var(--accent-text) !important; }}
.badge-muted, .mastery-circle-box span {{ color: var(--text-secondary); }}

/* Theme picker: live blends */
.ap-swatch.is-blend {{ background-image: linear-gradient(120deg, var(--sw)); }}
.ap-swatch.is-live {{ background-size: 260% 100%; animation: dip-swatch 9s ease-in-out infinite alternate; }}
@keyframes dip-swatch {{ to {{ background-position: 100% 0; }} }}
@media (prefers-reduced-motion: reduce) {{ .ap-swatch.is-live {{ animation: none; }} }}
body:not(.appearance-open) .ap-swatch.is-live {{ animation-play-state: paused; }}""")
head = "Generated by tools/themes_gen.py. Do not edit by hand."
open("css/themes-plus.css", "w", encoding="utf8", newline="\n").write(f"/* Blended and animated themes. {head} */\n" + "\n".join(css) + "\n")
open("js/data-themes.js", "w", encoding="utf8", newline="\n").write(f"/* Blended and animated themes for the picker. {head} */\nwindow.DIP_THEMES_PLUS = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
print(len(T), "themes")
