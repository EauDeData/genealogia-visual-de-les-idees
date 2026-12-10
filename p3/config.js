/* =====================================================================
   Producte digital 3 · Diccionari crític il·lustrat — CONFIGURACIÓ EDITABLE
   - `actual`: definició actual, copiada literalment de la documentació (passa a DEFS[..].present).
   - Les altres èpoques i les cites són Lorem ipsum provisional (DEFS, CITES).
   - `veg`: «Vegeu també». `rel` són altres entrades del diccionari (enllaçades);
     `autors` i `sub` són text.
   ===================================================================== */
window.P3 = (function () {
  "use strict";

  const ERAS = [
    { id: "antiguitat", name: "Antiguitat Clàssica", short: "Antiguitat", yr: "s. VIII aC – 476" },
    { id: "medieval", name: "Època Medieval", short: "Medieval", yr: "476 – 1400" },
    { id: "renaixement", name: "Renaixement", short: "Renaixement", yr: "1400 – 1600" },
    { id: "barroc", name: "Revolució Científica i Barroc", short: "Barroc", yr: "1600 – 1720" },
    { id: "illustracio", name: "Il·lustració i Neoclassicisme", short: "Il·lustració", yr: "1720 – 1800" },
    { id: "romanticisme", name: "Romanticisme i Realisme", short: "Romanticisme", yr: "1800 – 1860" },
    { id: "modernitat", name: "Modernitat", short: "Modernitat", yr: "1860 – 1905" },
    { id: "avantguardes", name: "Avantguardes", short: "Avantguardes", yr: "1905 – 1945" },
    { id: "contemporani", name: "Art Contemporani", short: "Contemporani", yr: "1945 – 2010" },
    { id: "present", name: "Actualitat", short: "Actualitat", yr: "2010 – actualitat" },
  ];

  /* Marcs provisionals (frames.py). slice = píxels del PNG; width = gruix a la pàgina (em) */
  const FRAMES = {
    antiguitat: { slice: "70", width: "1.9em" },
    medieval: { slice: "80", width: "2.1em" },
    renaixement: { slice: "75", width: "2em" },
    barroc: { slice: "95", width: "2.5em" },
    illustracio: { slice: "60", width: "1.6em" },
    romanticisme: { slice: "70", width: "1.9em" },
    modernitat: { slice: "40", width: "1.1em" },
    avantguardes: { slice: "18", width: "0.5em" },
    contemporani: { slice: "22", width: "0.6em" },
    present: { slice: "96 14 170 14", width: "2.6em 0.4em 4.6em 0.4em" },
  };

  const CONCEPTS = [
    {
      id: "art", name: "Art",
      actual: "L’art és una activitat creativa capaç de produir obres que generen una expèriencia. No es limita a uns materials, tècniques o cànons de bellesa determinants (sobre tot en la actualitat), sinó que engloba múltiples formes d’expressió.",
      veg: { rel: ["bellesa", "novetat", "estil"], autors: ["Luigi Pareyson", "Benedetto Croce", "Ernst Gombrich"], sub: ["Artesania", "Tècnica", "Intenció", "Significat"] },
    },
    {
      id: "bellesa", name: "Bellesa",
      actual: "Bellessa plural i descentralitzada (per tant, subjectiva), amb un interés per la cotideanitat (valoració de lo bell sense ser sublime).",
      veg: { rel: ["gust", "art", "estil"], autors: ["Plató", "Leon Battista Alberti", "David Hume", "Immanuel Kant"], sub: ["Bellesa ideal", "Concinnitas", "Sublimació", "Lleig i grotesc"] },
    },
    {
      id: "estil", name: "Estil",
      actual: "L'estil és el conjunt de característiques formals, tècniques, visuals, culturals i expressives que permeten identificar una obra d'art, un artista, una escola o una època determinada. Actualment s'entén com un concepte flexible i plural que no solament serveix per classificar i perioditzar la història de l'art, sinó també per interpretar les intencions simbòliques i el context de les obres",
      veg: { rel: ["geni", "gust", "art"], autors: ["Giorgio Vasari", "Heinrich Wölfflin", "Meyer Schapiro", "Ernst Gombrich", "Nelson Goodman"], sub: ["Estil d’època", "Estil d’artista", "Maniera", "Formalisme", "Rol social"] },
    },
    {
      id: "geni", name: "Geni",
      actual: "Actualment, el geni s'entén com un individu amb una capacitat creativa excepcional i capaç d’aportar nous coneixements o fomentar la reflexió sobre conceptes artístics, a més d’inventar coses noves i admirables",
      veg: { rel: ["novetat", "estil", "art"], autors: ["Albert Durer", "Marcel Duchamp", "Piero Manzoni"], sub: ["Ingenium", "Imaginació", "Inspiració", "Originalitat", "Autoria"] },
    },
    {
      id: "gust", name: "Gust",
      actual: "El gust és la capacitat de percebre de forma estètica quelcom. Es tracta d’una capacitat subjectiva que depèn del context, experiències personals, sensibilitat i context.",
      veg: { rel: ["bellesa", "estil", "art"], autors: ["Francis Hutcheson", "David Hume", "Immanuel Kant", "Pierre Bourdieu", "Jerrold Levinson"], sub: ["Gust de masses", "Gust particular", "Distinció social", "Capital cultural"] },
    },
    {
      id: "novetat", name: "Novetat",
      actual: "Entesa com a recontextualització. No exigeix crear des del buit, sinó agafar estructures o models existents (imitació) i posar-los en un nou marc visual o conceptual (originalitat).",
      veg: { rel: ["geni", "art"], autors: ["Pablo Picasso", "Ai Weiwei"], sub: ["Originalitat", "Imitació (mimesi)", "Creació", "Recontextualització"] },
    },
  ];

  const LOREM = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla.",
    "Cras mattis consectetur purus sit amet fermentum. Aenean lacinia bibendum nulla sed consectetur. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo.",
    "Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Etiam porta sem malesuada magna mollis euismod. Curabitur blandit tempus porttitor, sed posuere consectetur est at lobortis.",
    "Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.",
    "Nulla vitae elit libero, a pharetra augue. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Aenean eu leo quam, pellentesque ornare sem lacinia quam venenatis vestibulum.",
  ];

  const SOURCE = "Lipsum (2026)";

  /* DEFS[concepte][època] = definició que es mostra en triar l'època; CITES[concepte][època] = cita sota el selector.
     L'actualitat és la definició de la documentació; la resta és provisional (Lorem ipsum). */
  const DEFS = {}, CITES = {};
  CONCEPTS.forEach((c, ci) => {
    DEFS[c.id] = {}; CITES[c.id] = {};
    ERAS.forEach((e, ei) => {
      DEFS[c.id][e.id] = e.id === "present"
        ? { text: c.actual, src: "Taula i justificació · " + c.name + " · Significat actual" }
        : { text: LOREM[(ei + ci) % LOREM.length], src: SOURCE };
      CITES[c.id][e.id] = { text: LOREM[(ei * 2 + ci + 3) % LOREM.length], src: SOURCE };
    });
    delete c.actual;
  });
  Object.keys(FRAMES).forEach((e) => { FRAMES[e].img = "frames/" + e + ".png"; });

  /* Textos de la interfície (també editables amb editor.html) */
  const UI = {
    kicker: "Producte digital 3 · Diccionari crític il·lustrat",
    title: "Genealogia visual de les idees artístiques",
    meta1: "Teoria de l’Art",
    meta2: "UAB · 2026–2027",
    endpaper: "Teoria de l’Art · UAB · 2026–2027",
    coverKicker: "Genealogia visual de les idees artístiques",
    coverTitle: "Diccionari crític il·lustrat",
    coverSub: "Sis conceptes i la seva genealogia",
    members: "Integrants del grup",
    runhead: "Diccionari crític il·lustrat",
    index: "Índex",
    indexIntro: LOREM[0],
    page: "pàg.",
    questionKicker: "Pregunta de recerca",
    question: "Els gran conceptes amb què pensem l’art han significat sempre el mateix?",
    howKicker: "Com llegir el diccionari",
    how1: LOREM[1],
    how2: LOREM[2],
    defNow: "Definició actual",
    def: "Definició",
    source: "Font",
    hint: "Trieu una època per canviar la definició i el marc de la imatge.",
    illustration: "Il·lustració",
    noImage: "Sense imatge per a aquesta època.",
    fallbackNote: "Obra de l’època · el corpus no en té cap per a aquest concepte",
    seeAlso: "Vegeu també",
    rowConcepts: "Conceptes",
    rowSub: "Subconceptes",
    rowAuthors: "Autors",
    tabStart: "Inici",
    tabIndex: "Índex",
  };
  const MEMBERS = ["Lorem Ipsum", "Dolor Sit", "Amet Consectetur", "Adipiscing Elit", "Sed Posuere", "Integer Erat"];

  return { UI, ERAS, FRAMES, CONCEPTS, DEFS, CITES, LOREM, SOURCE, MEMBERS };
})();
