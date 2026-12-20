"""Build p2/data.js: artwork metadata (for the galleries) + node layout.

Exports every artwork in ../data/artworks.json that has a Commons image, so that the
galleries in config.js can be edited by listing Wikidata ids (Q...) without rebuilding.
The layout comes from layout.json (see layout.py).

Usage:  python3 p2/layout.py && python3 p2/build_data.py
"""
import csv
import json
import os
import sys
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(ROOT, "data"))
import catala  # noqa: E402


def main():
    arts = json.load(open(os.path.join(ROOT, "data", "artworks.json"), encoding="utf-8"))
    works = {}
    for qid, a in arts.items():
        if not a.get("wikidata_image"):
            continue
        wp = a.get("wikipedia") or {}
        d = a.get("date") or {}
        works[qid] = {
            "t": catala.title(qid, a.get("label") or a.get("label_en") or qid),
            "y": catala.date(d.get("label") or (str(d["year"]) if d.get("year") is not None else "")),
            "a": catala.names(", ".join(a.get("creators") or [])),
            "f": a["wikidata_image"],
            "w": wp.get("ca") or wp.get("es") or wp.get("en") or a.get("wikidata_url", ""),
        }
    # obres pictòriques més citades per concepte (per a les miniatures que orbiten; vegeu orbit.js)
    cites = defaultdict(lambda: defaultdict(set))
    with open(os.path.join(ROOT, "data", "artworks.csv"), encoding="utf-8-sig") as fh:
        for r in csv.DictReader(fh):
            if "pintura" in r["types"] or "fresc" in r["types"]:
                if os.path.exists(os.path.join(ROOT, "data", "thumbs", r["qid"] + ".jpg")):
                    cites[r["concept"]][r["qid"]].add(r["source"])
    concept_works = {
        c: [q for q, _ in sorted(qs.items(), key=lambda kv: -len(kv[1]))[:8]]
        for c, qs in cites.items() if c in ("art", "bellesa", "estil", "geni", "gust", "novetat")
    }
    layout = json.load(open(os.path.join(HERE, "layout.json")))
    out = os.path.join(HERE, "data.js")
    with open(out, "w", encoding="utf-8") as fh:
        fh.write("// Generat per build_data.py. No editar a mà.\n")
        fh.write("window.WORKS = ")
        json.dump(works, fh, ensure_ascii=False, separators=(",", ":"))
        fh.write(";\nwindow.LAYOUT = ")
        json.dump(layout, fh)
        fh.write(";\nwindow.CONCEPT_WORKS = ")
        json.dump(concept_works, fh)
        fh.write(";\n")
    print(f"{len(works)} obres -> {out}")


if __name__ == "__main__":
    main()
