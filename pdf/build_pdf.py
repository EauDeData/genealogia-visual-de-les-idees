#!/usr/bin/env python3
"""Interactive PDFs of the three products: one page per view of the web, and every click as a link.

Usage, from the project root:  python3 pdf/build_pdf.py [p1] [p2] [p3]   (all three by default)
Needs playwright (with its Chromium) and pymupdf. Writes pdf/<name>.pdf.

Each product starts from a few views and follows its links (pdf/links.js, which repeats what a click does in
the app) until every reachable view has its page. Page 1 is the view the product opens with; a bar in the
header links to the other products and to the same view on the web («En línia»). Bookmarks list every view.
"""
import glob
import html
import os
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import pymupdf
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://amolina.cat/genealogia-visual-de-les-idees/"
W, H = 1440, 900            # CSS px of the window the views are drawn in
PT = 0.75                   # PDF points per CSS px
WORKERS = int(os.environ.get("PDF_WORKERS", 3))     # browsers printing at the same time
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


def bar(product, key):
    def span(label, cls="", go=None, url=None):
        a = f' data-pdf-go="{html.escape(go)}"' if go is not None else f' data-pdf-url="{html.escape(url)}"'
        return f'<span class="{cls}"{a}>{label}</span>'
    tabs = "".join(
        span(PRODUCTS[p]["tab"], "on" if p == product else "",
             go=FIRST[p] if p == product else None, url=None if p == product else SITE + p + "/")
        for p in PRODUCTS)
    online = SITE + product + "/" + ("#" + key if key else "")
    return f'<div class="grp">{tabs}</div>' + span("En línia ›", "web", url=online)


def chromium(p):
    shells = sorted(glob.glob(os.path.expanduser(
        "~/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")))
    args = ["--allow-file-access-from-files"]
    try:
        return p.chromium.launch(args=args)
    except Exception:
        return p.chromium.launch(executable_path=shells[-1], args=args)


def print_page(page):
    """The current page as a one-page PDF (bytes)."""
    # on paper 100vh is the whole page: pin the P2 graph to its screen height, or its nodes slide off their arrows
    page.evaluate("document.querySelectorAll('.canvas').forEach((c) => { c.style.height = c.offsetHeight + 'px'; })")
    h = page.evaluate("Math.ceil(Math.max(document.documentElement.scrollHeight, innerHeight))")
    data = page.pdf(width=f"{W}px", height=f"{h + 1}px", print_background=True,
                    margin={"top": "0", "bottom": "0", "left": "0", "right": "0"})
    return data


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


def open_page(p):
    browser = chromium(p)
    page = browser.new_page(viewport={"width": W, "height": H}, reduced_motion="reduce")  # still frames, no transitions
    page.on("pageerror", lambda err: print("  page error:", err, file=sys.stderr))
    return browser, page


def print_views(product, keys):
    """Print some views in a browser of their own -> [(asked key, actual key, links, info, pdf bytes)]."""
    out = []
    with sync_playwright() as p:
        browser, page = open_page(p)
        for key in keys:
            actual = load(page, product, key)
            links = page.evaluate(f"__pdf.links('{product}')")
            info = page.evaluate("([p, k]) => __pdf.info(p, k)", [product, actual])
            out.append((key, actual, links, info, print_page(page)))
            print(f"{product} {actual or '(coberta)'}", flush=True)
        browser.close()
    return out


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
    views = {}       # key -> {"i": page in tmp, "links": [...], "info": {...}}
    alias = {}       # asked key -> key the app settled on
    with sync_playwright() as p:
        browser, page = open_page(p)
        load(page, product, FIRST[product])
        kicker = page.evaluate("document.querySelector('.masthead .kicker').textContent")
        wave = start_keys(page, product)
        browser.close()
    seen = set(wave)
    # wave by wave: print the known views, then the ones their links discover
    while wave and len(views) < MAX_PAGES:
        wave = wave[:MAX_PAGES - len(views)]
        n = min(WORKERS, len(wave))
        with ThreadPoolExecutor(n) as pool:
            parts = list(pool.map(lambda i: print_views(product, wave[i::n]), range(n)))
        wave = []
        for key, actual, links, info, data in (r for part in parts for r in part):
            alias[key] = actual
            if actual in views:
                continue
            tmp.insert_pdf(pymupdf.open("pdf", data), from_page=0, to_page=0)
            views[actual] = {"i": len(tmp) - 1, "links": links, "info": info}
            for k in (l["go"] for l in links if "go" in l):
                if k not in seen:
                    seen.add(k)
                    wave.append(k)
    if wave:
        print("  too many views, stopping", file=sys.stderr)

    # the view the product opens with comes first, then the rest in order
    start = alias[FIRST[product]]
    order = [start] + sorted((k for k in views if k != start), key=lambda k: views[k]["info"]["order"])
    pages = {k: n for n, k in enumerate(order)}
    pages.update({a: pages[b] for a, b in alias.items() if b in pages and a not in pages})

    doc = pymupdf.open()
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

    for n, k in enumerate(order):
        add_links(doc[n], views[k]["links"])

    toc, done = [], set()
    for n, k in enumerate(order):
        path = views[k]["info"]["path"]
        for lv in range(1, len(path) + 1):
            if tuple(path[:lv]) not in done:
                done.add(tuple(path[:lv]))
                toc.append([lv, path[lv - 1], n + 1])
    doc.set_toc(toc)
    doc.set_metadata({"title": kicker + " · Genealogia visual de les idees artístiques",
                      "subject": "Teoria de l’Art · UAB · 2026–2027 · versió PDF interactiva", "creator": "pdf/build_pdf.py"})
    shrink(doc)
    doc.save(out, garbage=4, deflate=True, deflate_images=True, deflate_fonts=True)
    print(f"{product}: {out.name} · {len(doc)} pages · {out.stat().st_size / 1e6:.1f} MB · links to views not printed: {missing}")


if __name__ == "__main__":
    for prod in sys.argv[1:] or list(PRODUCTS):
        build(prod)
