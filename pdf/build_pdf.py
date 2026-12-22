#!/usr/bin/env python3
"""Interactive PDFs of the three products: one page per view of the web, and every click as a link.

Usage, from the project root:  python3 pdf/build_pdf.py [p1] [p2] [p3]   (all three by default)
Needs playwright (with its Chromium) and pymupdf. Writes pdf/<name>.pdf.

Each product starts from a few views and follows its links (pdf/links.js, which repeats what a click does in
the app) until every reachable view has its page. Page 1 is a guide with a map of all the views; a bar in the
header links back to it, to the other products and to the same view on the web («En línia»).
"""
import glob
import html
import os
import sys
from pathlib import Path
from urllib.parse import parse_qsl

import pymupdf
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://amolina.cat/genealogia-visual-de-les-idees/"
W, H = 1440, 900            # CSS px of the window the views are drawn in
PT = 0.75                   # PDF points per CSS px
GUIDE = "__guide__"
MAX_PAGES = int(os.environ.get("PDF_MAX", 400))   # PDF_MAX=5: a quick trial

PRODUCTS = {
    "p1": {"file": "Producte digital 1 - Línia del temps interactiva.pdf", "tab": "Línia del temps", "wait": 700},
    "p2": {"file": "Producte digital 2 - Genealogia digital.pdf", "tab": "Genealogia", "wait": 700},
    "p3": {"file": "Producte digital 3 - Diccionari crític il·lustrat.pdf", "tab": "Diccionari", "wait": 600},
}
FIRST = {"p1": "c=bellesa", "p2": "gust=0&estil=1", "p3": ""}  # what each product shows when it opens

BAR_CSS = """
.masthead { position: relative; }
.pdfbar { position: absolute; right: 190px; bottom: 16px; display: flex; gap: 12px; font-family: Jost, sans-serif; }
.pdfbar .grp { display: flex; }
.pdfbar span { display: flex; align-items: center; height: 40px; padding: 0 18px; border: 1px solid #2D3A47; background: #FFF7E6;
  color: #2D3A47; font: 400 13px/1 Jost, sans-serif; letter-spacing: .14em; text-transform: uppercase; white-space: nowrap; }
.pdfbar .grp span + span { border-left: none; }
.pdfbar span.on { background: #2D3A47; color: #FFF7E6; }
.pdfbar span.web { border-color: #B46A72; color: #B46A72; }
/* P2: the side panel scrolls on screen; on paper it is shown whole */
.panel { max-height: none !important; overflow: visible !important; }
"""


def bar(product, key, guide=False):
    def span(label, cls="", go=None, url=None):
        a = f' data-pdf-go="{html.escape(go)}"' if go is not None else f' data-pdf-url="{html.escape(url)}"'
        return f'<span class="{cls}"{a}>{label}</span>'
    tabs = "".join(
        span(PRODUCTS[p]["tab"], "on" if p == product and not guide else "",
             go=FIRST[p] if p == product else None, url=None if p == product else SITE + p + "/")
        for p in PRODUCTS)
    online = SITE + product + "/" + ("#" + key if key else "")
    return (span("Índex", "on" if guide else "", go=GUIDE) + f'<div class="grp">{tabs}</div>'
            + span("En línia ›", "web", url=online))


def chromium(p):
    shells = sorted(glob.glob(os.path.expanduser(
        "~/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")))
    args = ["--allow-file-access-from-files"]
    try:
        return p.chromium.launch(args=args)
    except Exception:
        return p.chromium.launch(executable_path=shells[-1], args=args)


def print_page(page):
    """The current page as a one-page PDF (bytes) and its height in px."""
    h = page.evaluate("Math.ceil(Math.max(document.documentElement.scrollHeight, innerHeight))")
    data = page.pdf(width=f"{W}px", height=f"{h + 1}px", print_background=True,
                    margin={"top": "0", "bottom": "0", "left": "0", "right": "0"})
    return data, h


def settle(page, ms):
    page.evaluate("document.querySelectorAll('img[loading=lazy]').forEach((i) => { i.loading = 'eager'; })")
    page.wait_for_load_state("networkidle")
    page.wait_for_function("[...document.images].every((i) => i.complete)", timeout=20000)
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(ms)


def load(page, product, key):
    page.goto("about:blank")
    page.goto(f"file://{ROOT}/{product}/index.html" + ("#" + key if key else ""))
    page.add_style_tag(content=BAR_CSS)
    page.add_script_tag(path=str(ROOT / "pdf" / "links.js"))
    settle(page, PRODUCTS[product]["wait"])
    actual = page.evaluate("location.hash.slice(1)")
    page.evaluate("""(h) => { const n = document.createElement('nav'); n.className = 'pdfbar'; n.innerHTML = h;
                     document.querySelector('header.masthead').appendChild(n); }""", bar(product, actual))
    return actual


def start_keys(page, product):
    if product == "p1":
        cs, es = page.evaluate("[P1.CONCEPTS.map((c) => c.id), P1.ERAS.map((e) => e.id)]")
        return [k for c in cs for k in [f"c={c}"] + [f"c={c}&e={e}{r}" for e in es for r in ("", "&r=1")]]
    if product == "p3":
        cs, es = page.evaluate("[P3.CONCEPTS.map((c) => c.id), P3.ERAS.map((e) => e.id)]")
        return ["", "p=index"] + [f"c={c}&e={e}" for c in cs for e in es]
    return [FIRST["p2"]]


def to_site(url):
    base = f"file://{ROOT}/"
    return SITE + url[len(base):].replace("index.html", "") if url.startswith(base) else url


# ---------------------------------------------------------------- guide page
GUIDE_CSS = """
@import url('https://fonts.googleapis.com/css2?family=Jost:wght@200;300;400&display=swap');
* { box-sizing: border-box; margin: 0; padding: 0; }
html { background: #FFF7E6; }
body { width: 1440px; color: #2D3A47; font: 300 14px/1.55 Jost, sans-serif; }
.masthead { display: flex; justify-content: space-between; align-items: flex-end; padding: 20px 30px 14px; border-bottom: 1px solid #2D3A47; }
.kicker { font-size: 9.5px; letter-spacing: .18em; text-transform: uppercase; color: #5B6673; font-weight: 400; }
.masthead h1 { font-weight: 200; font-size: 23px; line-height: 1.2; margin-top: 3px; }
.meta { text-align: right; font-size: 9.5px; letter-spacing: .08em; text-transform: uppercase; color: #5B6673; line-height: 1.5; }
main { display: grid; grid-template-columns: 400px 1fr; gap: 56px; padding: 40px 30px 48px; }
h2 { font-weight: 200; font-size: 30px; line-height: 1.15; margin: 6px 0 14px; }
h3 { font-size: 10.5px; letter-spacing: .16em; text-transform: uppercase; font-weight: 400; margin: 26px 0 10px; padding-bottom: 6px; border-bottom: 1px solid #2D3A47; }
.lede { color: #5B6673; margin-bottom: 8px; }
ul.how { list-style: none; }
ul.how li { padding: 9px 0 9px 12px; border-left: 2px solid #F7C8D3; margin-bottom: 8px; }
ul.how b { font-weight: 400; display: block; font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; margin-bottom: 2px; }
table { border-collapse: collapse; width: 100%; table-layout: fixed; }
th, td { border: 1px solid #C9C2B4; padding: 6px 6px; vertical-align: top; text-align: left; }
th { font-weight: 400; font-size: 10.5px; line-height: 1.3; }
th small, .cell small { display: block; color: #5B6673; font-size: 9.5px; font-weight: 300; }
th.row { width: 112px; }
.go { display: block; border: 1px solid #2D3A47; padding: 3px 6px; margin: 2px 0; font-size: 10.5px; letter-spacing: .06em; background: #FFF7E6; }
.go.alt { border-color: #B46A72; color: #B46A72; }
.go.big { font-size: 12px; letter-spacing: .12em; text-transform: uppercase; padding: 7px 10px; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 0 40px; }
.list .go { display: inline-block; margin: 0 6px 6px 0; }
.rel { margin-bottom: 12px; }
.dots { display: flex; gap: 4px; margin-top: 4px; flex-wrap: wrap; }
.dot { border: 1px solid #2D3A47; font-size: 9.5px; padding: 2px 5px; }
.lv0 { background: #FFF7E6; } .lv1 { background: #F7C8D3; } .lv2 { background: #D69AA2; } .lv3 { background: #B46A72; color: #FFF7E6; }
.note { color: #5B6673; font-size: 11.5px; margin-top: 10px; }
"""

HOW = {
    "p1": [
        ("Conceptes", "Els sis botons de dalt canvien de concepte. L’època oberta (i el desplegable de relacions) es manté, "
                      "de manera que es poden comparar els conceptes en un mateix període."),
        ("Èpoques", "Cliqueu una columna de la línia del temps per obrir-ne el text. Tornar a clicar la columna oberta, "
                    "o «Tancar», la tanca."),
        ("Relacions", "La franja vertical «Explora la seva relació amb altres conceptes» mostra les obres que el concepte comparteix "
                      "amb els altres. En aquest PDF, cada títol («Art + Bellesa») porta a la mateixa època de l’altre concepte."),
        ("Obres", "Les miniatures de les relacions i l’enllaç «Font» obren la pàgina de l’obra."),
    ],
    "p2": [
        ("Conceptes", "Cliqueu una caixa per obrir-ne la fitxa: conceptes secundaris, cites i bibliografia. «Gust» es desdobla "
                      "en clicar-lo, i «Reunir» torna a ajuntar els dos «Estil»."),
        ("Relacions", "Cliqueu l’etiqueta d’una fletxa per obrir-ne la fitxa."),
        ("Relacions temporals", "Cada bola de la fletxa és una època: obre la finestra amb la rellevància i les cites. "
                                "També s’hi arriba des de la llista «Rellevància per època» de la fitxa."),
        ("Galeria d’estils", "A la fitxa d’«Estil (artista)», les pestanyes canvien la parella d’artistes; les imatges obren "
                             "la pàgina de l’obra."),
    ],
    "p3": [
        ("Post-its", "Els post-its de la vora del llibre porten a la coberta, a l’índex i a cada concepte."),
        ("Èpoques", "A cada entrada, la graella d’èpoques canvia la definició, la cita i el marc de la imatge."),
        ("Seguir una època", "En aquest PDF, passar a un altre concepte (post-its, «Vegeu també», fletxes ‹ ›) manté l’època, "
                             "per seguir un mateix període al llarg del diccionari."),
        ("Fonts", "Els enllaços de les referències obren la font original."),
    ],
}
COMMON_HOW = [
    ("Barra superior", "«Índex» torna a aquesta pàgina; «En línia ›» obre la mateixa vista al web; les altres pestanyes "
                       "obren els altres productes al web."),
    ("Marcadors", "El panell de marcadors del lector de PDF mostra totes les vistes en ordre."),
]


def go(label, key, pages, cls="go"):
    if key not in pages:
        return ""
    return f'<span class="{cls}" data-pdf-go="{html.escape(key)}">{label}</span>'


def guide_html(product, meta, pages, n_views):
    e = html.escape
    how = "".join(f"<li><b>{e(t)}</b>{e(x)}</li>" for t, x in HOW[product] + COMMON_HOW)
    if product == "p1":
        head = "".join(f"<th>{e(x['name'])}<small>{e(x['yr'])}</small></th>" for x in meta["ERAS"])
        rows = ""
        for c in meta["CONCEPTS"]:
            cells = "".join(
                "<td>" + go("Text", f"c={c['id']}&e={x['id']}", pages) + go("Relacions", f"c={c['id']}&e={x['id']}&r=1", pages, "go alt") + "</td>"
                for x in meta["ERAS"])
            rows += f'<tr><th class="row">{go(e(c["name"]), "c=" + c["id"], pages, "go big")}</th>{cells}</tr>'
        body = f"<h3>Mapa de vistes</h3><table><tr><th class='row'></th>{head}</tr>{rows}</table>"
    elif product == "p3":
        head = "".join(f"<th>{e(x['short'])}<small>{e(x['yr'])}</small></th>" for x in meta["ERAS"])
        rows = "".join(
            f'<tr><th class="row">{e(c["name"])}</th>' + "".join(
                "<td>" + go("Obrir ›", f"c={c['id']}&e={x['id']}", pages) + "</td>" for x in meta["ERAS"]) + "</tr>"
            for c in meta["CONCEPTS"])
        body = (f"<h3>El llibre</h3><div class='list'>{go('Coberta', '', pages, 'go big')}{go('Índex', 'p=index', pages, 'go big')}</div>"
                f"<h3>Entrades per concepte i època</h3><table><tr><th class='row'></th>{head}</tr>{rows}</table>")
    else:
        lays = [("Disposició inicial", "gust=0&estil=1"), ("Gust desdoblat", "gust=1&estil=1"),
                ("Estil unit", "gust=0&estil=0"), ("Estil unit i Gust desdoblat", "gust=1&estil=0")]
        first = {}
        for k in pages:                      # pages is in PDF order: keep the first page of each selection
            q = dict(parse_qsl(k, keep_blank_values=True))
            if "sel" in q and "pair" not in q:
                first.setdefault((q["sel"], q.get("era")), k)
        nodes = "".join(go(e(n["label"]), first.get((f"node:{i}", None)), pages) for i, n in meta["NODES"].items())
        rels = ""
        for x in meta["EDGES"]:
            k = first.get((f"edge:{x['id']}", None))
            if not k:
                continue
            dots = ""
            if x["kind"] == "temporal":
                dots = '<div class="dots">' + "".join(
                    go(e(era["name"]), first.get((f"edge:{x['id']}", era["id"])), pages,
                       f"dot lv{(x['eras'].get(era['id']) or {}).get('level', 0)}") for era in meta["ERAS"]) + "</div>"
            rels += f'<div class="rel">{go(e(x["label"]) + " ›", k, pages)}{dots}</div>'
        levels = " · ".join(f'<span class="dot lv{i}">{e(l)}</span>' for i, l in enumerate(meta["LEVELS"]))
        body = (f"<h3>Disposicions del graf</h3><div class='list'>{''.join(go(e(l), k, pages, 'go big') for l, k in lays)}</div>"
                f"<p class='note'>«Gust» i «Estil» es poden desdoblar o unir; cada disposició té les seves pàgines.</p>"
                f"<div class='cols'><div><h3>Conceptes</h3><div class='list'>{nodes}</div></div>"
                f"<div><h3>Relacions</h3>{rels}<p class='note'>Rellevància per època: {levels}</p></div></div>")
    return f"""<!doctype html><html lang="ca"><head><meta charset="utf-8"><style>{GUIDE_CSS}{BAR_CSS}</style></head><body>
<header class="masthead"><div><p class="kicker">{e(meta['kicker'])}</p><h1>Genealogia visual de les idees artístiques</h1></div>
<nav class="pdfbar">{bar(product, '', guide=True)}</nav>
<p class="meta">Teoria de l’Art<br>UAB · 2026–2027</p></header>
<main><div><p class="kicker">Versió PDF interactiva · {n_views} vistes</p><h2>Com navegar aquest PDF</h2>
<p class="lede">Cada pàgina és una vista del web. Els botons, les èpoques i les etiquetes es cliquen com al web, i cada clic
porta a la pàgina que en mostra el resultat.</p><ul class="how">{how}</ul></div><div>{body}</div></main></body></html>"""


META_JS = {
    "p1": "({CONCEPTS: P1.CONCEPTS.map(({id, name}) => ({id, name})), ERAS: P1.ERAS.map(({id, name, yr}) => ({id, name, yr}))})",
    "p2": "({NODES: Object.fromEntries(Object.entries(P2.NODES).map(([k, n]) => [k, {label: n.label}])), ERAS: P2.ERAS, LEVELS: P2.LEVELS,"
          " EDGES: P2.EDGES.map(({id, label, kind, eras}) => ({id, label, kind, eras: Object.fromEntries(Object.entries(eras || {}).map(([k, v]) => [k, {level: v.level}]))}))})",
    "p3": "({CONCEPTS: P3.CONCEPTS.map(({id, name}) => ({id, name})), ERAS: P3.ERAS.map(({id, name, short, yr}) => ({id, name, short, yr}))})",
}


# ---------------------------------------------------------------- build
def shrink(doc, max_px=600, quality=75):
    """Large photos are embedded at full size: bring them to max_px (about twice their size on screen)."""
    done = set()
    for page in doc:
        for x in page.get_images(full=True):
            xref, w, h = x[0], x[2], x[3]
            if xref in done or max(w, h) <= max_px or x[1]:
                continue
            done.add(xref)
            pix = pymupdf.Pixmap(doc, xref)
            if pix.n - pix.alpha != 3:
                continue
            f = max_px / max(w, h)
            small = pymupdf.Pixmap(pix, int(w * f), int(h * f), None)
            page.replace_image(xref, stream=small.tobytes("jpg", jpg_quality=quality))


def build(product):
    out = ROOT / "pdf" / PRODUCTS[product]["file"]
    tmp = pymupdf.open()
    views = {}       # key -> {"i": page in tmp, "links": [...], "info": {...}, "h": px}
    alias = {}       # asked key -> key the app settled on
    with sync_playwright() as p:
        browser = chromium(p)
        page = browser.new_page(viewport={"width": W, "height": H}, reduced_motion="reduce")  # still frames, no transitions
        page.on("pageerror", lambda err: print("  page error:", err, file=sys.stderr))
        load(page, product, FIRST[product])
        meta = page.evaluate(META_JS[product])
        meta["kicker"] = page.evaluate("document.querySelector('.masthead .kicker').textContent")
        queue = start_keys(page, product)
        seen = set(queue)
        while queue:
            key = queue.pop(0)
            actual = load(page, product, key)
            alias[key] = actual
            if actual in views:
                continue
            links = page.evaluate(f"__pdf.links('{product}')")
            info = page.evaluate("([p, k]) => __pdf.info(p, k)", [product, actual])
            data, h = print_page(page)
            src = pymupdf.open("pdf", data)
            tmp.insert_pdf(src, from_page=0, to_page=0)
            views[actual] = {"i": len(tmp) - 1, "links": links, "info": info, "h": h}
            print(f"{product} {len(views):3d} {actual or '(coberta)'}", flush=True)
            for l in links:
                k = l.get("go")
                if k is not None and k != GUIDE and k not in seen:
                    seen.add(k)
                    queue.append(k)
            if len(views) >= MAX_PAGES:
                print("  too many views, stopping", file=sys.stderr)
                break

        order = sorted(views, key=lambda k: views[k]["info"]["order"])
        pages = {k: n + 1 for n, k in enumerate(order)}
        pages.update({a: pages[b] for a, b in alias.items() if b in pages and a not in pages})
        pages[GUIDE] = 0

        page.set_content(guide_html(product, meta, pages, len(order)))
        settle(page, 600)
        guide_links = page.evaluate("""[...document.querySelectorAll('[data-pdf-go],[data-pdf-url]')].map((el) => {
            const r = el.getBoundingClientRect();
            return Object.assign({x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height},
              el.dataset.pdfGo !== undefined ? {go: el.dataset.pdfGo} : {url: el.dataset.pdfUrl}); })""")
        gdata, gh = print_page(page)
        browser.close()

    doc = pymupdf.open()
    doc.insert_pdf(pymupdf.open("pdf", gdata), from_page=0, to_page=0)
    for k in order:
        doc.insert_pdf(tmp, from_page=views[k]["i"], to_page=views[k]["i"])

    missing = 0
    def add_links(pg, links):
        nonlocal missing
        R = pg.rect
        for l in links:
            r = pymupdf.Rect(l["x"] * PT, l["y"] * PT, (l["x"] + l["w"]) * PT, (l["y"] + l["h"]) * PT) & R
            if r.is_empty:
                continue
            if "go" in l:
                k = l["go"]
                if k in pages:
                    pg.insert_link({"kind": pymupdf.LINK_GOTO, "page": pages[k], "from": r, "to": pymupdf.Point(0, 0)})
                    continue
                missing += 1
                pg.insert_link({"kind": pymupdf.LINK_URI, "uri": SITE + product + "/#" + k, "from": r})
            else:
                pg.insert_link({"kind": pymupdf.LINK_URI, "uri": to_site(l["url"]), "from": r})

    add_links(doc[0], guide_links)
    for n, k in enumerate(order):
        add_links(doc[n + 1], views[k]["links"])

    toc, done = [[1, "Índex del PDF", 1]], set()
    for n, k in enumerate(order):
        path = views[k]["info"]["path"]
        for lv in range(1, len(path) + 1):
            if tuple(path[:lv]) not in done:
                done.add(tuple(path[:lv]))
                toc.append([lv, path[lv - 1], n + 2])
    doc.set_toc(toc)
    doc.set_metadata({"title": meta["kicker"] + " · Genealogia visual de les idees artístiques",
                      "subject": "Teoria de l’Art · UAB · 2026–2027 · versió PDF interactiva", "creator": "pdf/build_pdf.py"})
    shrink(doc)
    doc.save(out, garbage=4, deflate=True, deflate_images=True, deflate_fonts=True)
    print(f"{product}: {out.name} · {len(doc)} pages · {out.stat().st_size / 1e6:.1f} MB · links to views not printed: {missing}")


if __name__ == "__main__":
    for prod in sys.argv[1:] or list(PRODUCTS):
        build(prod)
