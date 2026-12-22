"""Build p3/data.js: one illustration per concept and period for the illustrated dictionary.

For each concept and period it picks the work most cited by the concept's Wikipedia pages
(pictorial works first, then any work with an image). If the concept has nothing in a
period, it falls back to the most cited work of that period in the whole corpus, marked
as such. Manual choices in OVERRIDES win (e.g. Ai Weiwei for Art in the present).

Usage:  python3 p3/build_data.py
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

CONCEPTS = ["art", "bellesa", "estil", "geni", "gust", "novetat"]
ERAS = [  # same periods as products 1 and 2
    ("antiguitat", -800, 476), ("medieval", 476, 1400), ("renaixement", 1400, 1600),
    ("barroc", 1600, 1750), ("illustracio", 1750, 1800), ("romanticisme", 1800, 1860),
    ("modernitat", 1860, 1905), ("avantguardes", 1905, 1945), ("contemporani", 1945, 2010),
    ("present", 2010, 3000),
]
PICTORIAL = ("pintura", "fresc", "mosaic", "retaule", "tríptic", "dibuix", "gravat", "icona", "manuscrit")
# only visual art is used as an illustration (no books, films, flags, medals...)
VISUAL = PICTORIAL + ("escult", "estàtua", "instal·lació", "fotografia", "art trobat", "obra d'art",
                      "sèrie pictòrica", "mural", "collage", "relleu", "pintura")
# known date errors in data/artworks.csv
DATE_FIXES = {"Q212616": 1819}  # The Raft of the Medusa (Géricault), not year 1000

OVERRIDES = {
    # imatges de l'actualitat triades al document «Textos de la web» (desembre 2026)
    ("art", "present"): {
        "id": "Q51103299", "t": "L’artista és present (The Artist Is Present)", "a": "Marina Abramović", "y": "2010",
        "src": "img/abramovic-the-artist-is-present.jpg",
        "w": "https://en.wikipedia.org/wiki/The_Artist_Is_Present",
        "credit": "Imatge: El Mundo",
        "page": "https://phantom-elmundo.unidadeditorial.es/de38fc6537085b862a0ded732ab1b948/crop/0x0/1000x666/assets/multimedia/imagenes/2021/05/13/16209211995980.jpg",
    },
    ("bellesa", "present"): {
        "id": "", "t": "Sala de miralls infinits: les ànimes a milions d’anys llum", "a": "Yayoi Kusama", "y": "2013",
        "src": "img/kusama-infinity-mirrored-room.jpg",
        "w": "https://www.thebroad.org/art/yayoi-kusama/infinity-mirrored-room-souls-millions-light-years-away",
        "credit": "Imatge: © Yayoi Kusama · The Broad",
        "page": "https://www.thebroad.org/art/yayoi-kusama/infinity-mirrored-room-souls-millions-light-years-away",
    },
    ("estil", "present"): {
        "id": "Q25339777", "t": "Els visitants (The Visitors)", "a": "Ragnar Kjartansson", "y": "2012",
        "src": "img/kjartansson-the-visitors.jpg",
        "w": "https://en.wikipedia.org/wiki/The_Visitors_(installation)",
        "credit": "Imatge: Art in Words",
        "page": "https://artinwords.de/wp-content/uploads/ragnar-kjartansson/visitors6.jpg",
    },
    ("geni", "present"): {
        "id": "", "t": "Sense supervisió (Unsupervised)", "a": "Refik Anadol", "y": "2022",
        "src": "img/anadol-unsupervised.jpg",
        "w": "https://en.wikipedia.org/wiki/Refik_Anadol",
        "credit": "Imatge: ARTnews",
        "page": "https://www.artnews.com/wp-content/uploads/2023/09/IN2509_003_CCCR-Press-Site-2000x1600-1.jpeg",
    },
    ("gust", "present"): {
        "id": "Q77715187", "t": "Comediant (Comedian)", "a": "Maurizio Cattelan", "y": "2019",
        "src": "img/cattelan-comedian.jpg",
        "w": "https://en.wikipedia.org/wiki/Comedian_(artwork)",
        "credit": "Imatge: Wikipedia · ús legítim",
        "page": "https://en.wikipedia.org/wiki/File:COMEDIAN_banana_artwork.jpg",
    },
    # document «Textos de la web» (desembre 2026)
    ("art", "medieval"): {
        "id": "", "t": "Il·luminacions d’Hildegarda de Bingen", "a": "", "y": "",
        "src": "img/hildegarta-von-bingen.jpg",
        "w": "https://commons.wikimedia.org/wiki/File:Hildegard_von_Bingen.jpg",
        "credit": "Imatge: miniatura del Còdex de Rupertsberg (Liber Scivias) · domini públic · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:Hildegard_von_Bingen.jpg",
    },
    ("art", "illustracio"): {
        "id": "", "t": "El concert (Le Concert)", "a": "Antoine Jean Duclos", "y": "1774",
        "src": "img/duclos-le-concert.jpg",
        "w": "https://www.metmuseum.org/art/collection/search/828363",
        "credit": "Imatge: The Metropolitan Museum of Art · domini públic",
        "page": "https://www.metmuseum.org/art/collection/search/828363",
    },
    ("novetat", "contemporani"): {
        "id": "Q691491", "t": "Paris Las Vegas", "a": "", "y": "1999",
        "src": "img/paris-las-vegas.jpg",
        "w": "https://en.wikipedia.org/wiki/Paris_Las_Vegas",
        "credit": "Foto: Jürgen Matern · CC BY-SA 3.0 · Wikimedia Commons",
        "page": "https://commons.wikimedia.org/wiki/File:The_hotel_Paris_Las_Vegas_as_seen_from_the_hotel_The_Bellagio.jpg",
    },
    ("novetat", "present"): {
        "id": "", "t": "Controlador de l’univers (Controller of the Universe)", "a": "Damián Ortega", "y": "2007",
        "src": "img/damian-ortega-controller-of-the-universe.jpg",
        "w": "https://togetherwetap.art/project/controller-of-the-universe/",
        "credit": "Foto: @kulturescope · Together We TAP",
        "page": "https://togetherwetap.art/project/controller-of-the-universe/",
    },
}


def era_of(y):
    for e, a, b in ERAS:
        if a <= y < b:
            return e
    return None


def main():
    arts = json.load(open(os.path.join(ROOT, "data", "artworks.json"), encoding="utf-8"))
    cites = defaultdict(lambda: defaultdict(set))   # (concept, era) -> qid -> sources
    rows = {}
    with open(os.path.join(ROOT, "data", "artworks.csv"), encoding="utf-8-sig") as fh:
        for r in csv.DictReader(fh):
            a = arts.get(r["qid"])
            if not a or not a.get("wikidata_image") or not r["sort_year"]:
                continue
            if not any(k in r["types"] for k in VISUAL):
                continue
            e = era_of(DATE_FIXES.get(r["qid"], float(r["sort_year"])))
            if not e:
                continue
            cites[(r["concept"], e)][r["qid"]].add(r["source"])
            rows[r["qid"]] = r

    def pick(pool):
        def rank(q):
            pict = any(k in rows[q]["types"] for k in PICTORIAL)
            return (not pict, -len(pool[q]))
        return sorted(pool, key=rank)[0] if pool else None

    def record(q, fallback):
        a, r = arts[q], rows[q]
        wp = a.get("wikipedia") or {}
        credit = " · ".join(x for x in [r["artist"] and "Imatge: " + r["artist"], r["license"], "Wikimedia Commons"] if x)
        return {
            "id": q, "t": catala.title(q, a.get("label") or a.get("label_en")), "a": catala.names(", ".join(a.get("creators") or [])),
            "y": str(DATE_FIXES[q]) if q in DATE_FIXES else catala.date((a.get("date") or {}).get("label", "")), "f": a["wikidata_image"],
            "w": wp.get("ca") or wp.get("es") or wp.get("en") or a.get("wikidata_url", ""),
            "credit": catala.credit(credit), "page": r["image_page"], "fallback": fallback,
        }

    out = {}
    for c in CONCEPTS:
        out[c] = {}
        for e, _, _ in ERAS:
            if (c, e) in OVERRIDES:
                out[c][e] = OVERRIDES[(c, e)]
                continue
            q = pick(cites.get((c, e), {}))
            if q:
                out[c][e] = record(q, False)
                continue
            pool = defaultdict(set)
            for (cc, ee), qs in cites.items():
                if ee == e:
                    for k, v in qs.items():
                        pool[k] |= v
            q = pick(pool)
            out[c][e] = record(q, True) if q else None

    with open(os.path.join(HERE, "data.js"), "w", encoding="utf-8") as fh:
        fh.write("// Generat per build_data.py. No editar a mà (els canvis manuals van a OVERRIDES).\n")
        fh.write("window.IMAGES = ")
        json.dump(out, fh, ensure_ascii=False, indent=0)
        fh.write(";\n")
    for c in CONCEPTS:
        print(c.ljust(8), " ".join(("·" if out[c][e] is None else ("f" if out[c][e].get("fallback") else "x")) for e, _, _ in ERAS))
    print("x = obra del concepte, f = obra de l'època (reserva), · = cap")


if __name__ == "__main__":
    main()
