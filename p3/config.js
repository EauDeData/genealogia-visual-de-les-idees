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

  /* Textos de la documentació (document «Textos de la web», desembre 2026).
     Una cita buida ("") no es mostra: és pendent. */
  DEFS.art.antiguitat.text = "El terme grec technē i el llatí ars feien referència a un saber pràctic que requeria coneixements, habilitats i procediments específics, incloent tant les activitats que avui considerem artístiques (pintura, escultura, arquitectura…), com altres oficis i disciplines. Una de les idees fonamentals per entendre la creació artística era el concepte de mímesis, que consistía en la imitació o representació de la realitat.";
  DEFS.art.antiguitat.src = "Antiguitat clàssica- Viquipèdia";
  DEFS.art.medieval.text = "La concepció artística estava estrictament condicionada pel cristianisme i per una visió teocèntrica del món, en què la creació humana s’entenia com una activitat subordinada a l’ordre diví. Les produccions artístiques tenien principalment una funció didàctica i litúrgica, transmeten així els ensenyaments cristians. El concepte art estava dividit en dos grans blocs: les arts liberals, relacionades amb el coneixement intel·lectual i les arts mecàniques, vinculades a les activitats manuals i productives.";
  DEFS.art.medieval.src = "L’art medieval- Enciclopedia.cat";
  DEFS.art.renaixement.text = "Es produeix una transformació fonamental en la concepció de l’art i en la consideració social de l’artista. Recuperant els models de l’Antiguitat clàssica i sota la influència del pensament humanista, l’art comença a adquirir una dimensió intel·lectual que el diferencia progressivament dels oficis manuals. La pintura, l’escultura i l’arquitectura, principalment, passen a ser valorada com a disciplines que requereixen coneixements de matemàtiques, geometria, perspectiva i anatomia. L’artista deixa de ser considerat únicament com artesà i comença a ser reconegut com un productor amb coneixements teòrics i una capacitat creadora.";
  DEFS.art.renaixement.src = "L’art del Renaixement- Eciclopedia.cat";
  DEFS.art.barroc.text = "Es consolida com una activitat especialitzada, vinculada principalment a l’expressivitat i la capacitat de provocar emocions en l’espectador. En aquest període, les produccions artístiques es caracteritzen per la teatralitat, els contrastos de llum i ombra i les composicions dinàmiques. També es converteix en un instrument de persuasió religiosa i política, especialment en el context de la Contrareforma i les monarquies absolutistes. Paral·lelament les acadèmies artístiques afavoreixen el creixement professionals dels creadors i l’establiment de normes de formació i valoració.";
  DEFS.art.barroc.src = "Revolució científica- Viquipèdia. El Barroc- Enciclopedia.cat";
  DEFS.art.illustracio.text = "Durant la Il·lustració es produeix una transformació decisiva en el concepte d’art amb l’aparició i consolidació de la categoria de belles arts. Aquesta classificació reuneix disciplines com la pintura, l’escultura, l’arquitectura la música i la poesia, diferenciant-les definitivament de les activitats amb una finalitat utilitària. L’art comença a ser valorat llavors, per les seves qualitats estètiques i per la capacitat de proporcionar una experiència de plaer i reflexió. Paral·lelament, el Neoclassicisme recupera els ideals de l’Antiguitat grecoromana, especialment l’ordre, la proporció i l’harmonia. Les acadèmies, els salons i les institucions culturals contribueixen a establir criteris artístics.";
  DEFS.art.illustracio.src = "Il·lustració- Viquipèdia · Neoclassicisme- Viquipèdia";
  DEFS.art.romanticisme.text = "La concepció de l’art experimenta una transformació relacionada als canvis socials, polítics i culturals del segle XIX. El Romanticisme entén l’art com una forma d’expressió relacionada amb la imaginació de l’artista i les emocions. L’artista adquireix una posició destacada com a creador original i lliure. Paral·lelament, el Realisme introdueix una concepció de l’art vinculada a l’observació i la representació de la realitat social de l’època. L’art es converteix així en un mitjà d’expressió individual i, alhora, com una eina d’observació i crítica social.";
  DEFS.art.romanticisme.src = "Romanticisme i Realisme- Slidershare";
  DEFS.novetat.contemporani.text = "La còpia, i per tant l’absència de novetat, és impossible. El propi acte de crear introdueix subjectivitat i un context diferent al “original”. La concepció de tota obra implica la participació i lectura subjectiva del creador i de l’espectador, per tant la creació és sinónim de novetat per la seva condició de producció humana.";
  DEFS.novetat.contemporani.src = "Duro, Paul. «Why Imitation, and Why Global?» Art History 37, núm. 4 (2014): 606-27. https://doi.org/10.1111/1467-8365.12106.";
  DEFS.novetat.present.text = "Entesa com a una constant recontextualització. No exigeix crear des del buit, sinó agafar estructures o models existents (imitació) i posar-los en un nou marc visual o conceptual (originalitat).";
  CITES.art.antiguitat.text = "";
  CITES.art.antiguitat.src = "";
  CITES.art.medieval.text = "";
  CITES.art.medieval.src = "";
  CITES.art.renaixement.text = "";
  CITES.art.renaixement.src = "";
  CITES.art.barroc.text = "";
  CITES.art.barroc.src = "";
  CITES.art.illustracio.text = "";
  CITES.art.illustracio.src = "";
  CITES.art.romanticisme.text = "";
  CITES.art.romanticisme.src = "";
  CITES.bellesa.contemporani.text = "The most important factor for the purpose of everyday aesthetics, however, is not so much an inventory of objects and activities but rather the typical attitude we take toward them. We tend to experience these objects and activities mostly with practical considerations that eclipse their aesthetic potentials (Bullough 1912–13; Stolnitz 1969; Ziff 1997).";
  CITES.bellesa.contemporani.src = "Saito, Yuriko. \"Aesthetics of the Everyday.\" Stanford Encyclopedia of Philosophy (2021).";
  CITES.novetat.contemporani.text = "Let’s suppose that one wanted to copy The Ladies in Waiting purely and simply. There would come a moment, if it were me who had undertaken this task, when I would say to myself, ‘What would happen if I moved that figure there a little to the right or the left? Then it would no longer be the Ladies in Waiting as they appear in Velasquez’s painting... they would be my Ladies in Waiting’";
  CITES.novetat.contemporani.src = "Pablo Picasso in conversation with Jaime Sabartès, in Bernard Ceysson, ‘La copie destructive’, La Revue de l’art, 21, 1973, 19–24 (20).";
  CITES.novetat.present.text = "From our perspective, scientists are very much like artists. They actively select experiments in search for simple but new laws compressing the resulting observation history. In particular, the creativity of painters, dancers, musicians, pure mathematicians, physicists, can be viewed as a mere by-product of our curiosity framework based on the compression progress drive. All of them try to create new but non-random, non-arbitrary data with surprising, previously unknown regularities. For example, many physicists invent experiments to create data governed by previously unknown laws allowing to further compress the data. On the other hand, many artists combine well-known objects in a subjectively novel way such that the observer’s subjective description of the result is shorter than the sum of the lengths of the descriptions of the parts, due to some previously unnoticed regularity shared by the parts";
  CITES.novetat.present.src = "Schmidhuber, Jürgen. «Driven by Compression Progress: A Simple Principle Explains Essential Aspects of Subjective Beauty, Novelty, Surprise, Interestingness, Attention, Curiosity, Creativity, Art, Science, Music, Jokes».";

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
  const MEMBERS = ["Lorem Ipsum", "Dolor Sit", "Amet Consectetur", "Adipiscing Elit", "Adrià Molina Rodríguez", "Integer Erat"];

  return { UI, ERAS, FRAMES, CONCEPTS, DEFS, CITES, LOREM, SOURCE, MEMBERS };
})();
