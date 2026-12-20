"""Catalan titles, dates, names and image credits, shared by the three build scripts.

The corpus (data/artworks.csv) comes from Wikidata, where some titles only exist in
other languages: data/titols_ca.tsv (id <tab> title) holds their Catalan translation.
"""
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(HERE, "titols_ca.tsv"), encoding="utf-8") as _fh:
    TITLES = dict(line.rstrip("\n").split("\t", 1) for line in _fh if "\t" in line)

NAMES = {
    "Alberto Durero": "Albrecht Dürer", "Bartholomäus, the younger Strobel": "Bartholomäus Strobel el Jove",
    "Cultura del Nazca": "Cultura nazca", "Dŏng Yuán": "Dong Yuan", "Eadfrith of Lindisfarne": "Eadfrith de Lindisfarne",
    "Francisco de Goya y Lucientes": "Francisco de Goya", "Giuseppe Mazzuoli (beeldhouwer)": "Giuseppe Mazzuoli",
    "Jean Cousin le Jeune": "Jean Cousin el Jove", "John Willliam Polidori": "John William Polidori",
    "Joseph Karl (composite) Stieler": "Joseph Karl Stieler", "Maestro de Calamarca": "Mestre de Calamarca",
    "Maestro de Maderuelo": "Mestre de Maderuelo", "Mestre Mateo": "Mestre Mateu",
    "Michelangelo Buonarroti": "Miquel Àngel", "Mikhail Kozlovsky": "Mikhaïl Kozlovski",
    "Mikhail Larionov": "Mikhaïl Larionov", "Nikolay Kuznetsov": "Nikolai Kuznetsov", "Raffaello Sanzio": "Rafael",
    "workshop of Pieter van Aelst": "Taller de Pieter van Aelst", "Q155626": "John Singer Sargent",
    "Q182046": "Leon Battista Alberti", "Q2308422": "Zhou Fang", "Q365891": "Adolphe Yvon",
    "anònim": "Anònim", "diversos autors": "Diversos autors", "tradicional": "Tradicional",
    "germans de Limburg": "Germans de Limburg",
}
CREDIT = [
    (r"Unknown author Unknown author|Unknown author|\banonymous\b", "autor desconegut"), (r"\bPublic domain\b", "domini públic"),
    (r"Attributed to ", "atribuït a "), (r"Possibly ", "possiblement "), (r"\bw:", ""), (r" from London, UK", ""),
    (r"Katsushika, Hokusai, 1760-1849, artist", "Katsushika Hokusai"),
    (r"Chen Mei \(.*?Qianlong Emperor \.?", "Chen Mei, Sun Hu, Jin Kun, Dai Hong i Cheng Zhidao"),
    (r"\. The original uploader was Pixel23 at English Wikipedia \.", "Pixel23"),
    (r"University of Arizona.*?mcorazao", "University of Arizona"),
]


def roman(n):
    out = ""
    for v, s in ((10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")):
        while n >= v:
            out, n = out + s, n - v
    return out


def title(qid, label):
    t = TITLES.get(qid, label)
    return t[:1].upper() + t[1:]


def names(creators):
    """'A; B' or 'A, B' -> the same list with the Catalan names."""
    for k, v in NAMES.items():
        creators = re.sub(r"(?<![^\s;,])" + re.escape(k) + r"(?![^;,\s])", v, creators) if k in creators else creators
    return creators


def date(label):
    """'c. 16th century BCE' -> 'c. segle XVI aC', '1520s' -> 'dècada de 1520'."""
    m = re.fullmatch(r"(c\. )?(\d+)(st|nd|rd|th) (century|millennium)( BCE)?", label)
    if m:
        n = int(m[2])
        num = roman(n) if n < 40 else str(n)
        return f"{m[1] or ''}{'segle' if m[4] == 'century' else 'mil·lenni'} {num}{' aC' if m[5] else ''}"
    m = re.fullmatch(r"(c\. )?(\d+)s( BCE)?", label)
    if m:
        bc = " aC" if m[3] else ""
        return f"c. {m[2]}{bc}" if m[1] else f"dècada de {m[2]}{bc}"
    return label.replace(" BCE", " aC")


def credit(text):
    for a, b in CREDIT:
        text = re.sub(a, b, text)
    return text
