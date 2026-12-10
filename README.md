# Genealogia visual de les idees artístiques

Teoria de l'Art · UAB · 2026–2027

- `index.html` — portada amb l'accés als productes digitals.
- `p1/` — Producte digital 1: línia del temps interactiva.
- `p2/` — Producte digital 2: genealogia digital (graf de coneixement).
- `p3/` — Producte digital 3: diccionari crític il·lustrat (llibre amb post-its, època seleccionable).
- `data/` — corpus d'obres (Wikipedia / Wikidata / Wikimedia Commons) i miniatures.

Tot és HTML + CSS + JS sense dependències; es pot obrir directament des del disc.

## Regenerar dades

- Producte 1: `python3 p1/build_data.py`
- Producte 2: `python3 p2/layout.py && python3 p2/build_data.py`
  (`layout.py` necessita `networkx`; els textos, les galeries i la rellevància de cada època
  es poden editar directament a `p2/config.js`).
- Producte 3: `python3 p3/frames.py && python3 p3/build_data.py` (`frames.py` necessita `opencv-python`;
  textos a `p3/config.js`, imatges triades a mà a `OVERRIDES` de `build_data.py`).
