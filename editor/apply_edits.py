"""Apply edit files exported by the editors ("Guardar") to the site.

Usage:  python3 editor/apply_edits.py edicions-p2-maria-2026-12-10.html [more files...]

Each file says which product it belongs to (p1, p2 or p3). Its changes are merged into
<product>/edits.js, which every page loads before drawing itself (see editor/hook.js).
Files are applied in the order given: if two files change the same text, the later one wins.
Nothing else is modified, so the change is easy to review with `git diff`.
"""
import html.parser
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEADER = "// Canvis acceptats dels editors (editor/apply_edits.py). Es poden revisar i esborrar a mà.\n"


class Grab(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.inside, self.data = False, []

    def handle_starttag(self, tag, attrs):
        if tag == "script" and dict(attrs).get("id") == "edicions":
            self.inside = True

    def handle_endtag(self, tag):
        if tag == "script":
            self.inside = False

    def handle_data(self, d):
        if self.inside:
            self.data.append(d)


def read_export(path):
    text = open(path, encoding="utf-8").read()
    if path.endswith(".json"):
        return json.loads(text)
    g = Grab()
    g.feed(text)
    if not g.data:
        sys.exit(f"{path}: no és un fitxer d'edicions (no hi ha <script id=\"edicions\">).")
    return json.loads("".join(g.data))


def read_edits_js(path):
    if not os.path.exists(path):
        return []
    s = open(path, encoding="utf-8").read()
    i, j = s.find("["), s.rfind("]")
    return json.loads(s[i:j + 1]) if i >= 0 else []


def key(e):
    return ("add", e["p"], e["v"].get("id")) if e.get("op") == "add" else ("set", e["p"])


def main(files):
    if not files:
        sys.exit(__doc__)
    by_product = {}
    for f in files:
        d = read_export(f)
        p = d.get("product")
        if p not in ("p1", "p2", "p3"):
            sys.exit(f"{f}: producte desconegut ({p!r}).")
        by_product.setdefault(p, []).append((f, d))
    for product, exports in by_product.items():
        out = os.path.join(ROOT, product, "edits.js")
        current = read_edits_js(out)
        merged = {key(e): e for e in current}
        for f, d in exports:
            new = changed = 0
            for e in d["edits"]:
                k = key(e)
                if k in merged and merged[k] != e:
                    changed += 1
                elif k not in merged:
                    new += 1
                entry = dict(e)
                entry["by"] = d.get("author", "")
                entry["at"] = d.get("date", "")[:10]
                merged[k] = entry
            print(f"{f}: {len(d['edits'])} canvis de {d.get('author') or '?'} ({new} nous, {changed} substitueixen canvis anteriors) -> {product}/edits.js")
        with open(out, "w", encoding="utf-8") as fh:
            fh.write(HEADER + "window.EDITS = ")
            json.dump(list(merged.values()), fh, ensure_ascii=False, indent=1)
            fh.write(";\n")
        print(f"{product}/edits.js: {len(merged)} canvis en total.")


if __name__ == "__main__":
    main(sys.argv[1:])
