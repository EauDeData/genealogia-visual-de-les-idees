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

## PDF interactius

`python3 pdf/build_pdf.py` (o només `p1`, `p2` o `p3`) genera a `pdf/` un PDF per producte: una pàgina per a cada
vista del web, amb els clics convertits en enllaços (`pdf/links.js` repeteix el que fa cada clic a l'aplicació).
La primera pàgina és una guia amb el mapa de totes les vistes; la barra de dalt torna a la guia, porta als altres
productes i obre la mateixa vista al web («En línia»). Necessita `playwright` (amb el seu Chromium) i `pymupdf`.

## Editors (per als historiadors)

Cada producte té el seu editor: `p1/editor.html`, `p2/editor.html`, `p3/editor.html` (també enllaçats des de la portada).

- Mostren tots els textos com a camps (cercables) i una vista prèvia en directe; per defecte, clicar un text de la vista prèvia
  obre el seu camp (desactiveu «Clicar un text obre el seu camp» per navegar per la pàgina).
- Les imatges es canvien enganxant un enllaç (es comprova que és una imatge carregant-la; els enllaços de pàgina
  «File:» de Wikimedia Commons es converteixen sols). Al P1 també es poden afegir imatges noves a un concepte i una època.
- «Guardar» descarrega un fitxer `edicions-pN-nom-data.html` amb la llista de canvis (llegible) i les dades. Aquest és
  el fitxer que cal enviar. «Importar» el torna a carregar per continuar editant.

Per incorporar els canvis rebuts:

```
python3 editor/apply_edits.py edicions-p2-maria-2026-12-10.html [més fitxers...]
```

Els canvis es desen a `pN/edits.js` (una llista JSON revisable amb `git diff`), que cada pàgina aplica abans de
dibuixar-se (`editor/hook.js`). Els textos editables viuen a `pN/config.js`.
