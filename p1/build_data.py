"""Build p1/data.js from ../data/artworks.csv.

Keeps only pictorial works (painting, fresco, mosaic, drawing, print, ...)
belonging to the six concepts of the project, merges duplicated rows
(one row per source citation) into a single record per artwork and
writes a plain JS file so the page also works when opened from file://.

Works chosen by hand in ../data/extra_artworks.json (any kind of art) are then
added; the ones already in the corpus gain the concepts listed there and take the title and date given there.

Usage:  python3 p1/build_data.py
"""
import csv
import json
import os
import sys
from collections import defaultdict
from urllib.parse import unquote

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, "data", "artworks.csv")
THUMBS = os.path.join(ROOT, "data", "thumbs")
sys.path.insert(0, os.path.join(ROOT, "data"))
import catala  # noqa: E402

EXTRA = os.path.join(ROOT, "data", "extra_artworks.json")
OUT = os.path.join(HERE, "data.js")

CONCEPTS = ["art", "bellesa", "estil", "geni", "gust", "novetat"]

PICTORIAL = (
    "pintura", "fresc", "mosaic", "manuscrit il·luminat", "icona", "políptic",
    "retaule", "tríptic", "díptic", "sèrie pictòrica", "dibuix", "gravat",
    "sostre pintat", "grup de pintures", "sèrie de pintures", "vitrall",
)
MIN_YEAR = -800  # earlier works fall outside the first era (Antiguitat Clàssica)
# known date errors in data/artworks.csv
DATE_FIXES = {"Q212616": 1819}  # The Raft of the Medusa (Géricault), not year 1000


def is_pictorial(types):
    parts = [t.strip() for t in types.split(";")]
    return any(p.startswith(k) or k in p for p in parts for k in PICTORIAL)


def main():
    works = {}
    cites = defaultdict(set)
    with open(SRC, encoding="utf-8-sig") as fh:
        for r in csv.DictReader(fh):
            if r["concept"] not in CONCEPTS or not r["sort_year"]:
                continue
            if not is_pictorial(r["types"]):
                continue
            year = float(DATE_FIXES.get(r["qid"], r["sort_year"]))
            if year < MIN_YEAR:
                continue
            qid = r["qid"]
            if not os.path.exists(os.path.join(THUMBS, qid + ".jpg")):
                continue
            w = works.setdefault(qid, {
                "id": qid,
                "t": catala.title(qid, r["label"] or r["label_en"]),
                "y": round(year),
                "d": catala.date(r["date_label"]),
                "a": catala.names(r["creators"]),
                "w": r["wikipedia"] or r["wikidata"],
                # Commons file name: the page loads a larger version from there
                "f": unquote(r["image_page"].split("/File:", 1)[1]) if "/File:" in r["image_page"] else "",
                "c": [],
            })
            if r["concept"] not in w["c"]:
                w["c"].append(r["concept"])
            cites[(qid, r["concept"])].add(r["source"])

    # chosen by hand: n stays 0 for their concepts, so they never displace the most cited work of a period
    for x in json.load(open(EXTRA, encoding="utf-8")):
        if not x["c"]:  # no concept assigned yet: kept in the json, not shown
            print("sense concepte:", x["t"])
            continue
        w = works.setdefault(x["id"], {**x, "c": []})
        w["y"], w["d"], w["t"] = max(x["y"], MIN_YEAR), x["d"], x["t"]  # older works sit at the start of the first period; "d" keeps the real date
        w["a"] = w["a"] or x["a"]
        if x.get("url"):  # no file on Commons: the image is kept in p1/img
            w["url"] = x["url"]
        w["c"] += [c for c in x["c"] if c not in w["c"]]

    out = []
    for w in sorted(works.values(), key=lambda w: w["y"]):
        # number of distinct Wikipedia pages citing the work, per concept
        w["n"] = {c: len(cites[(w["id"], c)]) for c in w["c"]}
        out.append(w)

    with open(OUT, "w", encoding="utf-8") as fh:
        fh.write("// Generat per build_data.py a partir de data/artworks.csv. No editar a mà.\n")
        fh.write("window.ARTWORKS = ")
        json.dump(out, fh, ensure_ascii=False, separators=(",", ":"))
        fh.write(";\n")

    per = {c: sum(c in w["c"] for w in out) for c in CONCEPTS}
    print(f"{len(out)} obres pictòriques -> {OUT}")
    print(per)


if __name__ == "__main__":
    main()
