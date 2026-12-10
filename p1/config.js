/* =====================================================================
   Producte digital 1 · Línia del temps interactiva — TEXTOS EDITABLES
   (també es poden editar amb editor.html). Text provisional: Lorem ipsum.
   ===================================================================== */
window.P1 = (function () {
  "use strict";
  const NOW = new Date().getFullYear();

  const UI = {
    kicker: "Producte digital 1 · Línia del temps interactiva",
    title: "Genealogia visual de les idees artístiques",
    meta1: "Teoria de l’Art",
    meta2: "UAB · 2026–2027",
    instrKicker: "Instruccions",
    instr: "Seleccioneu una època de la línia del temps per consultar com s’ha concebut el concepte en aquell període.",
    drawer: "Explora la seva relació amb altres conceptes",
    note: "Cada quadre representa una obra pictòrica citada a les pàgines de Wikipedia vinculades al concepte «{concepte}» ({n} obres). L’amplada de cada època és constant; dins de cada època la posició és proporcional a la data.",
    close: "Tancar ×",
    source: "Font: Wikipedia",
    noWork: "Sense obra pictòrica d’aquest període al corpus",
    noWorkCaption: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    relKicker: "Relacions",
    relTitle: "{concepte} en relació amb altres conceptes",
    noShared: "Cap obra compartida en aquest període.",
    work: "obra",
    works: "obres",
  };

  const CONCEPTS = [
    { id: "art", name: "Art" },
    { id: "bellesa", name: "Bellesa" },
    { id: "estil", name: "Estil" },
    { id: "geni", name: "Geni" },
    { id: "gust", name: "Gust" },
    { id: "novetat", name: "Novetat" },
  ];

  const ERAS = [
    { id: "antiguitat", name: "Antiguitat Clàssica", from: -800, to: 476, yr: "s. VIII aC – 476" },
    { id: "medieval", name: "Època Medieval", from: 476, to: 1400, yr: "476 – 1400" },
    { id: "renaixement", name: "Renaixement", from: 1400, to: 1600, yr: "1400 – 1600" },
    { id: "barroc", name: "Revolució Científica i Barroc", from: 1600, to: 1720, yr: "1600 – 1720" },
    { id: "illustracio", name: "Il·lustració i Neoclassicisme", from: 1720, to: 1800, yr: "1720 – 1800" },
    { id: "romanticisme", name: "Romanticisme i Realisme", from: 1800, to: 1860, yr: "1800 – 1860" },
    { id: "modernitat", name: "Modernitat", from: 1860, to: 1905, yr: "1860 – 1905" },
    { id: "avantguardes", name: "Avantguardes", from: 1905, to: 1945, yr: "1905 – 1945" },
    { id: "contemporani", name: "Art Contemporani", from: 1945, to: 2010, yr: "1945 – 2010" },
    { id: "present", name: "Present", from: 2010, to: NOW + 1, yr: "2010 – actualitat" },
  ];

  /* Títols dels tres apartats de cada finestra d'època */
  const SECTIONS = ["Concepció en el període", "Transformacions", "Tensions teòriques"];

  /* TEXTS[concepte][època] = els tres paràgrafs de la finestra (provisional: Lorem ipsum) */
  const LOREM = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper, et sollicitudin lacus convallis.",
    "Cras mattis consectetur purus sit amet fermentum. Aenean lacinia bibendum nulla sed consectetur. Maecenas faucibus mollis interdum. Nullam quis risus eget urna mollis ornare vel eu leo, cum sociis natoque penatibus et magnis dis parturient montes.",
    "Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Etiam porta sem malesuada magna mollis euismod. Curabitur blandit tempus porttitor. Sed posuere consectetur est at lobortis, donec sed odio dui, nulla vitae elit libero.",
    "Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus. Duis mollis, est non commodo luctus, nisi erat porttitor ligula.",
    "Nulla vitae elit libero, a pharetra augue. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Aenean eu leo quam, pellentesque ornare sem lacinia quam venenatis vestibulum. Etiam porta sem malesuada magna mollis.",
  ];
  const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); };
  const TEXTS = {};
  CONCEPTS.forEach((c) => {
    TEXTS[c.id] = {};
    ERAS.forEach((e) => { TEXTS[c.id][e.id] = SECTIONS.map((_, i) => LOREM[(hash(c.id + e.id) + i * 2) % LOREM.length]); });
  });

  return { UI, CONCEPTS, ERAS, SECTIONS, TEXTS };
})();
