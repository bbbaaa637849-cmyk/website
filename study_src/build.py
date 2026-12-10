"""Build the study pack: study_src/*.md -> study_html/*.html (+ PDF with `--pdf`)."""
import re, sys, html, pathlib
from figures import FIGS, CAP
S = pathlib.Path(__file__).parent; ROOT = S.parent
BOX = dict(warn="⚠️", exam="✍️", trap="🪤", solve="🧮", steps="🪜", tip="💡")
def split_cells(l):
    out, cur, m = [], "", False
    for c in l.strip().strip("|") if not l.strip().endswith("$|") else l.strip()[1:-1]:
        if c == "$": m = not m
        if c == "|" and not m: out.append(cur); cur = ""
        else: cur += c
    return out + [cur]
A = "A-Za-z0-9À-ÿ\uE000-\uF8FF*"
def run_re(colon): # an English/number/math run, kept in reading order inside Arabic text
    mid = rf"[{A} ,/&+×°=%→−–'_()\[\]{{}}#<>≈-]|\.(?![\s*]|$)|(?<=Fig)\. " + (r"|: " if colon else "")
    return re.compile(rf"[{A}\[{{−](?:(?:{mid})*[{A}%°)\]}}])?")
def isolate(s):
    if not re.search(r"[A-Za-z0-9]", s): return s
    lead = trail = ""
    while True:
        odd = s.count("**") % 2 or s.replace("**", "").count("*") % 2
        if odd:
            m = re.search(r"\*+\s*$", s) or re.match(r"\s*\*+", s)
            if m and m.start(): trail = s[m.start():] + trail; s = s[:m.start()]; continue
            if m: lead += m[0]; s = s[m.end():]; continue
            m = re.search(r"\*+", s); return lead + isolate(s[:m.start()]) + m[0] + isolate(s[m.end():]) + trail
        st, bad = [], []
        for i, c in enumerate(s):
            if c in "([{": st.append(i)
            elif c in ")]}": st.pop() if st else bad.append(i)
        bad += st
        if not bad: break
        i = bad[-1] if bad[-1] == len(s)-1 else bad[0]
        return lead + isolate(s[:i]) + s[i] + isolate(s[i+1:]) + trail
    c = s.strip(" ,/&+=→–<>≈-") if s.strip() else s
    if not c: return lead + s + trail
    i = s.index(c); return f"{lead}{s[:i]}\x01{c}\x02{s[i+len(c):]}{trail}"
def inline(t, ltr=False, colon=False):
    keep = []
    def k(m): keep.append(m[0]); return chr(0xE000+len(keep)-1)
    t = re.sub(r"\$\$.+?\$\$|\$[^$]+\$|`[^`]+`", k, t, flags=re.S)
    if not ltr: t = run_re(colon).sub(lambda m: isolate(m[0]), t)
    t = html.escape(t, quote=False).replace("\x01", '<bdi dir="ltr">').replace("\x02", "</bdi>")
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t); t = re.sub(r"(?<!\*)\*([^*\s][^*]*)\*", r"<i>\1</i>", t); assert "*" not in t, t
    def back(m):
        s = html.escape(keep[ord(m[0])-0xE000], quote=False)
        return s if s.startswith("$$") else f'<code dir="ltr">{s[1:-1]}</code>' if s[0] == "`" else f'<span class="m" dir="ltr">{s}</span>'
    return re.sub("[\uE000-\uF8FF]", back, t)
def head(t):
    m = re.match(r"(\d+\)) (.*)", t); return f'<span class="num">{m[1][:-1]}</span> {inline(m[2], colon=True)}' if m else inline(t, colon=True)
def d(t): # base direction of a block: English-only text goes left to right
    return "rtl" if re.search("[\u0600-\u06ff]", re.sub(r"\$[^$]+\$", "", t)) else "ltr"
def masks(l):
    o = ""
    for p in l.split("~"):
        m, n = p.split("|"); rows = "".join("<tr>" + "".join(f"<td>{c.strip().replace('-', '−')}</td>" for c in r.split(",")) + "</tr>" for r in m.split(";")); o += f"<figure><table>{rows}</table><figcaption>{n.strip()}</figcaption></figure>"
    return f'<div class="masks" dir="ltr">{o}</div>'
def md(src, pre="", en=False):
    L, o, i = src.split("\n"), [], 0; lst = None
    def end():
        nonlocal lst
        if lst: o.append(f"</{lst}>"); lst = None
    while i < len(L):
        l = L[i]
        m = re.match(r"(\d+)\. (.*)|- (.*)", l)
        if not m and l.strip() and lst: end()
        if l.startswith(":::"):
            k, _, t = l[3:].partition(" "); j = i+1
            while L[j].strip() != ":::": j += 1
            o.append(f'<div class="box {k}"><div class="bt">{BOX[k]} {inline(t, colon=True)}</div>{md(chr(10).join(L[i+1:j]), en=k == "exam")}</div>'); i = j
        elif l.startswith("#"):
            n = len(l)-len(l.lstrip("#")); t = l[n:].strip(); ident = f"{pre}-{i}" if pre else ""
            pm = re.search(r"\s(ص [\d–]+(?: و ?[\d–]+)*)", t); t = head(t[:pm.start()] + t[pm.end():]) + f' <small class="pg">{inline(pm[1])}</small>' if pm else head(t)
            o.append(f'<h{n}{f" id={ident}" if ident else ""}>{t}</h{n}>')
        elif l.startswith("@meta "): o.append(f'<p class="meta">{inline(l[6:]).replace(" | ", " &nbsp;•&nbsp; ")}</p>')
        elif l.startswith("@fig "): n = l[5:].strip(); o.append(f'<figure class="fig"><div dir="ltr">{FIGS[n]()}</div><figcaption>{CAP[n]}</figcaption></figure>')
        elif l.startswith("@masks "): o.append(masks(l[7:]))
        elif l.startswith("$$"): o.append(f'<div class="eq" dir="ltr">{inline(l)}</div>')
        elif l.startswith("|"):
            j = i
            while j < len(L) and L[j].startswith("|"): j += 1
            rows = [split_cells(x) for x in L[i:j] if not re.fullmatch(r"[|\-: ]+", x)]; assert len({len(r) for r in rows}) == 1, (l, [len(r) for r in rows])
            o.append('<table class="t"><thead><tr>' + "".join(f'<th>{inline(c.strip())}</th>' for c in rows[0]) + "</tr></thead><tbody>" + "".join("<tr>" + "".join(f'<td>{inline(c.strip())}</td>' for c in r) + "</tr>" for r in rows[1:]) + "</tbody></table>"); i = j-1
        elif m:
            t = "ol" if m[1] else "ul"
            if lst != t: end(); o.append(f"<{t}>"); lst = t
            x = m[2] or m[3]; o.append(f'<li>{inline(x)}</li>')
        elif l.startswith("> "): o.append(f"<blockquote>{inline(l[2:])}</blockquote>")
        elif l.strip(): o.append(f'<p dir="ltr">{inline(l, True)}</p>' if en and d(l) == "ltr" else f'<p>{inline(l)}</p>')
        i += 1
    end(); return "\n".join(o)
CSS = (S/"pack.css").read_text(encoding="utf8")
def page(title, body, cover=""):
    return f'''<!DOCTYPE html><html lang="ar" dir="rtl" translate="no"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{title}</title>
<link rel="stylesheet" href="../vendor/katex/katex.min.css"><style>{CSS}</style></head><body><main>{cover}{body}</main>
<script src="../vendor/katex/katex.min.js"></script><script src="../vendor/katex/contrib/auto-render.min.js"></script>
<script>renderMathInElement(document.body,{{delimiters:[{{left:"$$",right:"$$",display:true}},{{left:"$",right:"$",display:false}}],throwOnError:false}});document.body.dataset.ready=1;</script></body></html>'''
def pack_js(src):
    """js/data-course-pack.js: the same verified text, one entry per section, for the AI professor's search."""
    import json
    out = []
    for n in range(7):
        ch, cur = n, None
        for l in src[f"ch{n}"].split("\n"):
            if l.startswith("# "): continue
            if l.startswith("## "):
                t = l[3:].strip(); pm = re.search(r"ص ([\d–]+(?: و ?[\d–]+)*)", t)
                stars = 3 if "🔴" in t else 2 if "🟠" in t else 1
                cur = dict(ch=ch, title=re.sub(r"\s+", " ", re.sub(r"^\d+\)\s*|[🔴🟠🟡]|\s*ص [\d–]+(?: و ?[\d–]+)*", "", t)).strip(), pages=pm[1].replace("–", "-") if pm else "", w=stars, text=""); out.append(cur); continue
            if not cur or l.startswith("@fig") or l.strip() == ":::": continue
            if l.startswith("@meta"): continue
            if l.startswith(":::"): k, _, t = l[3:].partition(" "); l = f"[{dict(warn='تنبيه', exam='صيغة الإجابة', trap='فخ', solve='مسألة محلولة', steps='خطوات', tip='حفظة')[k]}] {t}"
            elif l.startswith("@masks"): l = "Masks: " + l[7:]
            elif re.fullmatch(r"[|\-: ]+", l) and l.strip(): continue
            cur["text"] += re.sub(r"[🔴🟠🟡]\s*", "", l) + "\n"
    for c in out: c["text"] = re.sub(r"\n{2,}", "\n", c["text"]).strip()
    body = ",\n".join(json.dumps(c, ensure_ascii=False) for c in out if c["text"])
    (ROOT/"js"/"data-course-pack.js").write_text("// GENERATED by study_src/build.py from study_src/ch*.md. Do not edit by hand.\n// Condensed, page-referenced explanation of the notes (formulas checked against the page images). ch 0 = how the professor asks.\nwindow.DIP_COURSE_PACK = [\n" + body + "\n];\n", encoding="utf8", newline="\n")
    print("course pack:", len(out), "sections,", len(body)//1024, "K chars")
def main():
    files = [f"ch{i}" for i in range(7)] + ["night"]; src = {f: (S/f"{f}.md").read_text(encoding="utf8") for f in files}
    pack_js(src)
    toc = ""
    for f in files:
        ls = src[f].split("\n"); t = ls[0][2:]
        subs = [(i, x[3:]) for i, x in enumerate(ls) if re.match(r"## \d+\)", x)]
        toc += f'<li><a href="#{f}-0"><b>{inline(t, colon=True)}</b></a>' + ("<div>" + " · ".join(f'<a href="#{f}-{i}">{head(re.sub(r"[🔴🟠🟡]|ص [\d–و ]+.*", "", x).strip())}</a>' for i, x in subs) + "</div>" if subs else "") + "</li>"
    cover = f'''<section class="cover"><div class="tag">DIP • FCI Mansoura 2026/27</div><h1>المذكرة الشاملة</h1><p class="en" dir="ltr">Digital Image Processing: the whole course, 6 chapters</p>
<p>شرح بالعربي + معادلات + مسائل محلولة + تركات، على أسلوب <b>د. محمد الموجي</b> ومن مذكرته بأرقام الصفحات.</p><p class="note">مذكرة مذاكرة من DIP Master Hub، مش ملف رسمي من الدكتور.</p></section><nav><h2>المحتويات</h2><ul class="toc">{toc}</ul></nav>'''
    secs = "".join(f'<section class="ch">{md(src[f], f)}</section>' for f in files)
    out = {"DIP_Full_Course": page("المذكرة الشاملة — DIP", secs, cover), "DIP_Night_Before": page("ورقة ليلة الامتحان — DIP", f'<section class="ch one">{md(src["night"], "night")}</section>')}
    for n, h in out.items(): (ROOT/"study_html"/f"{n}.html").write_text(h, encoding="utf8", newline="\n"); print(n, len(h)//1024, "KB")
    if "--pdf" in sys.argv:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            b = p.chromium.launch(channel="chrome"); pg = b.new_page()
            for n in out:
                pg.goto((ROOT/"study_html"/f"{n}.html").as_uri()); pg.wait_for_selector("body[data-ready]"); pg.evaluate("document.fonts.ready")
                print("katex errors:", pg.locator(".katex-error").count())
                pg.pdf(path=str(ROOT/"study_pdfs"/f"{n}.pdf"), format="A4", print_background=True, outline=True, tagged=True, display_header_footer=True, header_template="<span></span>",
                       footer_template='<div style="width:100%;font-size:8px;color:#64748b;text-align:center">DIP Master Hub &nbsp;•&nbsp; <span class="pageNumber"></span> / <span class="totalPages"></span></div>', margin=dict(top="13mm", bottom="15mm", left="13mm", right="13mm"))
            b.close()
main()
