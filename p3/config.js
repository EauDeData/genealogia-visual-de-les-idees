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
     Una cita buida ("") no es mostra: és pendent. Les cites en anglès del document són aquí traduïdes al català. */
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
  DEFS.art.modernitat.text = "La transformació que experimenta el concepte d’art durant finals del segle XIX i principis del XX te a veure, principalment, amb la industrialització, la urbanització i els canvis socials i culturals de l’època. Comença a qüestionar les convencions acadèmiques i les formes tradicionals de representació, buscant noves formes d'expressió artística. La figura de l’artista modern es relaciona amb l’experimentació i la recerca d’un llenguatge propi, convertint l’art en un espai d’innovació i de reflexió sobre la societat.";
  DEFS.art.modernitat.src = "Modernitat- Viquipèdia";
  DEFS.art.avantguardes.text = "Moviments com el cubisme, el futurisme, el dadaisme, el surrealisme i l’expressionisme qüestionen les normes acadèmiques, la representació mimètica i els criteris establerts per la producció artística de les èpoques anteriors. L’art deixa de tenir com a objectiu principal representar la realitat de manera fidel, i comença a explorar formes noves, materials, llenguatges i processos creatius. Els manifestos artístics es converteixen en instruments essencials per expressar aquestes noves idees i rebutjar les anteriors, transformant així l’art en una eina d’experimentació, provocació i crítica de la societats i les convencions.";
  DEFS.art.avantguardes.src = "Les primeres avantguardes- Marmoron.com";
  DEFS.art.contemporani.text = "Després de la Segona Guerra Mundial, el concepte d’art s’amplia i deixa de definir-se exclusivament a partir de criteris tècnics, formals o estètics. Especialment, als anys seixanta, es vincula més amb les idees de producció i recepció. L’obra ja no ha de ser necessàriament un objecte material, també pot ser una acció o una intervenció, entre altres processos considerats artístics. Alguns pensadors qüestionen els criteris tradicionals que permetien determinar què podia ser considerat art i es posa en dubte el paper dels museus, les galeries i es institucions en la definició i legitimització de les produccions artístiques.";
  DEFS.art.contemporani.src = "Art contemporani- Viquipèdia";
  DEFS.bellesa.antiguitat.text = "S’entenia com una qualitat relacionada amb l’ordre, la proporció i la perfecció. Plató considerava que la bellesa veritable no es trobava en els objectes materials, sinó en una realitat ideal i immutable, desenvolupan així la idea de Bellesa, considerant els objectes sensibles bells en la mesura que participaven d’aquesta idea. Aristòtil, en canvi, vinculava el concepte de bellesa a les característiques presents dels objectes materials, especialment l’ordre i la simteria.";
  DEFS.bellesa.antiguitat.src = "El cos perfecte, la bellesa a la Grècia clàssica- Absolutviatges.com";
  DEFS.bellesa.medieval.text = "La bellesa es considerava una manifestació de la perfecció divina, ja que Déu era entès com l’origen de tota bellesa existen. Tot i això es continuava relacionant la bellesa amb l’ordre, la unitat, la proporció i l’harmonia. No depenia tant d’una representació fidel de la realitat, sinó de la capacitat de transmetre una veritat espiritual per apropar a la divinitat i adoctrinar els fidels.";
  DEFS.bellesa.medieval.src = "Estètica medieval: Dimensions de la bellesa i la seva metàfisica- Studocu.com";
  DEFS.bellesa.renaixement.text = "Té un cànon de bellesa semblant al món clàssic, considerat la seva principal font d’inspiració. Tant és així que es basa sobretot en l’harmonia i la proporció de les formes. El ideal de bellesa de la figura femenina es basava en donades de pell blanca, de llarga cabellera rossa, ulls grans i un rostre, en general, juvenil (exemple de la Venus de Botticelli). De la mateixa manera, l’ideal masculí era una figura jove amb cabells llargs i lluents, les celles poblades i marcades, i una anatomia molt treballada.";
  DEFS.bellesa.renaixement.src = "Els cànons de bellesa en les diferents etapes de la història- Clàssics a la romana";
  DEFS.bellesa.barroc.text = "La bellesa continua vinculada a idees clàssiques però adquireix una expressió més complexa i dinàmica. Es busca impressionar l’espectador mitjançant el moviment, el contrast, la teatralitat, la llum i la riquesa ornamental. Per això la bellesa ja no es manifesta únicament a través del equilibri, sinó també a través de l’exuberància i la capacitat de provocar emocions. Al mateix temps, durant el segle XVII comença a ser rellevant la discussió sobre si la bellesa és una qualitat objectiva dels objectes en si o si depèn de la percepció i del plaer que produeix a qui els contempla.";
  DEFS.bellesa.barroc.src = "Belleza, places y objetividad- Portal de publicaciones periodísticas UNSTA";
  DEFS.bellesa.illustracio.text = "Es produeix un canvi fonamental en la manera d’entendre la bellesa. En lloc de considerar-la exclusivament una propietat objectiva de les coses, es comença a estudiar la relació entre l’objecte i el individu que el contempla. La bellesa passa a estar relacionada amb l’experiència estètica i el judici del gust. Paral·lelament, el Neoclassicisme recupera els ideals artístics de l’antiguitat grecoromana.";
  DEFS.bellesa.illustracio.src = "Il·lustració i neoclassicisme- Studocu.com";
  DEFS.bellesa.romanticisme.text = "Es dóna més importància a la subjectivitat, als sentiments, a la imaginació i a l’experiència individual de l’artista. La natura, els paisatges i les situacions quotidianes es converteixen en els motius artístics per excel·lència, allunyant-se dels ideals de perfecció i idealització de la realitat, els artistes busquen representar la vida quotidiana i les condicions socials tal com són, de manera que la bellesa també pot trobar-se en escenes ordinàries.";
  DEFS.bellesa.romanticisme.src = "Hacia una estética del realismo en España en la segunda mitad del siglo XIX- Biblioteca Virtual Miguel de Cervantes.";
  DEFS.bellesa.modernitat.text = "El concepte de bellesa es transforma com a conseqüència dels canvis socials, tecnològics i culturals. Els artistes comencen a qüestionar els ideals i les normes de bellesa tradicionals que havien determinat què es podia considerar bell, centrant-los ara a la percepció visual, la llum, el color i els efectes canviants de l’entorn amb moviments com l’impressionisme.";
  DEFS.bellesa.modernitat.src = "La bellesa a la Barcelona moderna (1874-1906)- RACO";
  DEFS.bellesa.avantguardes.text = "Els artistes rebutgen la idea que una obra d’art hagi de ser necessàriament bella segons els criteris clàssics d’harmonia, proporció o representació realista. Així doncs, busquen noves formes d’expressió que trenquin amb les convencions artístiques establertes, considerant bell la deformació, la fragmentació, l’atzar i l’absurd.";
  DEFS.bellesa.avantguardes.src = "Vista de apunts crítics sobre la bellesa com a finalitat de l’art- Institut d’estudis catalans";
  DEFS.bellesa.contemporani.text = "Després de la Segona Guerra Mundial, la bellesa deixa de ser un criteri imprescindible per valorar una obra d’art. La importància es troba, principalment, en el concepte, el missatge, la crítica social o la reflexió que proposta l’obra. A més es qüestiona l’existència d’un únic model universal de bellesa per les diferents cultures, identitats i contextos socials, que poden generar maneres diverses d’entendre-la.";
  DEFS.bellesa.contemporani.src = "Bellesa- Filosofia i ciutadania Càtedra Josep Lluís Blasco";
  DEFS.estil.antiguitat.text = "Relacionat amb les maneres de fer, les tècniques i les convencions pròpies de cada disciplina artística. Per exemple, en l’escultura i arquitectura es van desenvolupar sistemes i models que permetien reconèixer diferents maneres de construir i representar, com els ordres arquitectònics.";
  DEFS.estil.antiguitat.src = "El arte clásico- Junta de Andalucía";
  DEFS.estil.medieval.text = "L’estil medieval no és uniforme, evoluciona segons els canvis religiosos, socials, tècnics i culturals de cada moment i territori. Es desenvolupen diferents estils, entre els quals destaquen el romànic i el gòtic.l concepte d’estil a època medieval està estrictament relacionat amb la religió cristiana i amb les funcions simbòliques i didàctiques de l’art.";
  DEFS.estil.medieval.src = "Art medieval- Google arts& culture";
  DEFS.estil.renaixement.text = "Es consolida la idea de que cada artista pot tenir una manera particular de crear i treballar. D’aquesta manera, l’estil comença a entendre’s tant una característica pròpia de l’època com una manifestació de la personalitat artistica individual.";
  DEFS.estil.renaixement.src = "Art del renaixement- Viquipèdia";
  DEFS.estil.barroc.text = "Ja no es parla únicament de la manera personal de treballar d’un artista, sinó també de les característiques compartides per diferents artistes que pertanyen a una mateixa escola. Aquesta transformació permet distingir entre l’estil individual d’un mestre i l’estil col·lectiu d’un grup d’artistes.";
  DEFS.estil.barroc.src = "Estilo acá y allá: acepciones sobre el término dentro de la historia del arte- Repositorio institucional de la UNLP";
  DEFS.estil.illustracio.text = "El concepte d’estil es consolida definitivament dins dels vocabulari artístic. Deixa de ser una idea utilitzada únicament per descriure la manera de treballar d’un artista o d’una escola i es converteix en una categoria que permet classificar, comparar i estudiar les obres artístiques.";
  DEFS.estil.illustracio.src = "Winckelmann y estilo en el arte- Studocu.com";
  DEFS.estil.romanticisme.text = "Els artistes reivindiquen la seva llibertat creativa i la possibilitat de desenvolupar una personalitat artística pròpia, allunyada de les normes acadèmiques tradicionals. Es comença a relacionar el concepte d’estil amb l’originalitat, la creativitat i la capacitat expressiva de l’artista. D’altra banda, els estudis d’història de l’art utilitzen l’estil com a eina per identificar i classificar les característiques formals de les obres.";
  DEFS.estil.romanticisme.src = "Els orígens del pensament romàntic- Scielo";
  DEFS.estil.modernitat.text = "El concepte d’estil es consolida, finalment, com una de les principals eines metodològiques de la història de l’art. Deixa de ser entès únicament com una qualitat personal de l’artista i passa a considerar-se també com una forma d’expressar una cultura col·lectiva.";
  DEFS.estil.modernitat.src = "Estilo. Concepto Histórico y uso actual- EBUAH";
  DEFS.geni.antiguitat.text = "A les societats grecoromanes el concepte més semblant a geni és entendre la personalitat creadora de l’artista, la qual té molt a veure amb la il·luminació espiritual (les muses); es veu com algo “extern” (relació amb la bogeria dionisiaca, un estat de trance que et permet connectar-te amb un pla superior creatiu). Aquest concepte és precursor del que podem, eventualment, entendre com a geni, però no és un concepte lligat a la personalitat i singularitat de l’artista.";
  DEFS.geni.antiguitat.src = "El genio, Giampiero Moretti (2016)";
  DEFS.geni.renaixement.text = "El geni es vincula, per primera vegada en l’europa occidental, amb una propietat innata de l’artista. La el talent natural i la personalitat creadora eren per Ghilberti condicions própies de l’artista del renaixement. El geni és capaç de connectar coneixements tècnics aparentment distants i connectar-los gràcies a la imaginació (concepció renaixentista de l’ingenium medieval).";
  DEFS.geni.renaixement.src = "El genio, Giampiero Moretti (2016)";
  DEFS.novetat.contemporani.text = "La còpia, i per tant l’absència de novetat, és impossible. El propi acte de crear introdueix subjectivitat i un context diferent al “original”. La concepció de tota obra implica la participació i lectura subjectiva del creador i de l’espectador, per tant la creació és sinónim de novetat per la seva condició de producció humana.";
  DEFS.novetat.contemporani.src = "Duro, Paul. «Why Imitation, and Why Global?» Art History 37, núm. 4 (2014): 606-27. https://doi.org/10.1111/1467-8365.12106.";
  DEFS.novetat.present.text = "Entesa com a una constant recontextualització. No exigeix crear des del buit, sinó agafar estructures o models existents (imitació) i posar-los en un nou marc visual o conceptual (originalitat).";
  CITES.art.antiguitat.text = "Els traieu aquesta denominació i els negueu que siguin bells?” “Perquè”, direm, “tothom es riuria de nosaltres si diguéssim que menjar no és agradable sinó bell, i que una olor agradable no és agradable sinó bella; i pel que fa a l’acte de l’amor sexual, tots sostindríem, sens dubte, que és molt agradable, però que qui el practiqui ho ha de fer de manera que ningú més no ho vegi, perquè és molt repulsiu de veure.” Si diem això, Hípies, “Jo també entenc”, dirà potser, “que des del començament us fa vergonya dir que aquests plaers són bells, perquè a la gent no l’hi semblen; però no és això el que jo preguntava, què sembla bell a la majoria, sinó què ho és.” Nosaltres direm, doncs, m’imagino, tal com havíem suggerit: “Diem que és bella aquella part del que és agradable que ens arriba per la vista i l’oïda.” Creus que aquesta afirmació serveix d’alguna cosa, Hípies, o hem de dir alguna altra cosa?";
  CITES.art.antiguitat.src = "Plató, Hípies Major";
  CITES.art.medieval.text = "Així, tant per la forma i la qualitat dels instruments com pel significat de les paraules que els acompanyen, els qui escolten poden ser instruïts en les coses interiors. D’aquesta manera, aquests sants profetes van més enllà de la música d’aquest exili i evoquen aquella melodia divina de lloança que Adam, en companyia dels àngels, gaudia en Déu abans de la caiguda.";
  CITES.art.medieval.src = "Hildegarta von Bingen (1098 – 1179)";
  CITES.art.renaixement.text = "";
  CITES.art.renaixement.src = "";
  CITES.art.barroc.text = "";
  CITES.art.barroc.src = "";
  CITES.art.illustracio.text = "";
  CITES.art.illustracio.src = "";
  CITES.art.romanticisme.text = "";
  CITES.art.romanticisme.src = "";
  CITES.art.modernitat.text = "";
  CITES.art.modernitat.src = "";
  CITES.art.avantguardes.text = "";
  CITES.art.avantguardes.src = "";
  CITES.art.contemporani.text = "";
  CITES.art.contemporani.src = "";
  CITES.bellesa.antiguitat.text = "";
  CITES.bellesa.antiguitat.src = "";
  CITES.bellesa.medieval.text = "";
  CITES.bellesa.medieval.src = "";
  CITES.bellesa.renaixement.text = "";
  CITES.bellesa.renaixement.src = "";
  CITES.bellesa.barroc.text = "";
  CITES.bellesa.barroc.src = "";
  CITES.bellesa.illustracio.text = "";
  CITES.bellesa.illustracio.src = "";
  CITES.bellesa.romanticisme.text = "";
  CITES.bellesa.romanticisme.src = "";
  CITES.bellesa.modernitat.text = "";
  CITES.bellesa.modernitat.src = "";
  CITES.bellesa.avantguardes.text = "";
  CITES.bellesa.avantguardes.src = "";
  CITES.bellesa.contemporani.text = "El factor més important per a l’estètica quotidiana, però, no és tant un inventari d’objectes i activitats com l’actitud típica que hi adoptem. Tendim a experimentar aquests objectes i activitats sobretot amb consideracions pràctiques que n’eclipsen els potencials estètics (Bullough 1912–13; Stolnitz 1969; Ziff 1997).";
  CITES.bellesa.contemporani.src = "Saito, Yuriko. \"Aesthetics of the Everyday.\" Stanford Encyclopedia of Philosophy (2021).";
  CITES.estil.antiguitat.text = "";
  CITES.estil.antiguitat.src = "";
  CITES.estil.medieval.text = "";
  CITES.estil.medieval.src = "";
  CITES.estil.renaixement.text = "";
  CITES.estil.renaixement.src = "";
  CITES.estil.barroc.text = "";
  CITES.estil.barroc.src = "";
  CITES.estil.illustracio.text = "";
  CITES.estil.illustracio.src = "";
  CITES.estil.romanticisme.text = "";
  CITES.estil.romanticisme.src = "";
  CITES.estil.modernitat.text = "";
  CITES.estil.modernitat.src = "";
  CITES.geni.antiguitat.text = "Perquè no diuen aquestes coses per art, sinó per influència divina; ja que, si haguessin après plenament per art a parlar d’una mena de tema, sabrien parlar de tots. I per aquesta raó Déu pren l’enteniment a aquests homes i se’n serveix com a ministres seus, igual que fa amb els endevins i els vidents divins, perquè nosaltres, que els escoltem, sapiguem que no són ells els qui pronuncien aquestes paraules de tan gran valor, quan estan fora de si, sinó que és Déu mateix qui parla i se’ns adreça a través d’ells.";
  CITES.geni.antiguitat.src = "Plató, Ió (c. 394–390 aC)";
  CITES.novetat.contemporani.text = "Suposem que algú volgués copiar Las Meninas purament i simplement. Arribaria un moment, si fos jo qui hagués emprès aquesta tasca, en què em diria: “Què passaria si mogués aquella figura una mica cap a la dreta o cap a l’esquerra? Aleshores ja no serien Las Meninas tal com apareixen al quadre de Velázquez... serien les meves Meninas”";
  CITES.novetat.contemporani.src = "Pablo Picasso en conversa amb Jaime Sabartès, dins Bernard Ceysson, ‘La copie destructive’, La Revue de l’art, 21, 1973, 19–24 (20).";
  CITES.novetat.present.text = "Des de la nostra perspectiva, els científics s’assemblen molt als artistes. Seleccionen activament experiments a la recerca de lleis simples però noves que comprimeixin la història d’observacions resultant. En particular, la creativitat dels pintors, ballarins, músics, matemàtics purs i físics es pot veure com un simple subproducte del nostre marc de curiositat basat en l’impuls del progrés de compressió. Tots ells intenten crear dades noves però no aleatòries ni arbitràries, amb regularitats sorprenents i prèviament desconegudes. Per exemple, molts físics inventen experiments per crear dades governades per lleis prèviament desconegudes que permeten comprimir encara més les dades. D’altra banda, molts artistes combinen objectes coneguts d’una manera subjectivament nova, de manera que la descripció subjectiva del resultat per part de l’observador és més curta que la suma de les longituds de les descripcions de les parts, gràcies a alguna regularitat, prèviament inadvertida, que les parts comparteixen";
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
  const MEMBERS = ["Lorem Ipsum", "Dolor Sit", "Amet Consectetur", "Lucia Queija Aguilar", "Adrià Molina Rodríguez", "Integer Erat"];

  return { UI, ERAS, FRAMES, CONCEPTS, DEFS, CITES, LOREM, SOURCE, MEMBERS };
})();
