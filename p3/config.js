/* =====================================================================
   Producte digital 3 · Diccionari crític il·lustrat — CONFIGURACIÓ EDITABLE
   - `actual`: definició actual, copiada literalment de la documentació (passa a DEFS[..].present).
   - Definicions i cites de la documentació (DEFS, CITES); les fonts, en estil Chicago.
   - `veg`: «Vegeu també». `rel` són altres entrades del diccionari (enllaçades);
     `autors` i `sub` són text.
   ===================================================================== */
window.P3 = (function () {
  "use strict";

  const ERAS = [
    { id: "antiguitat", name: "Antiguitat Clàssica", short: "Antiguitat", yr: "s. VIII aC – 476" },
    { id: "medieval", name: "Època Medieval", short: "Medieval", yr: "476 – 1400" },
    { id: "renaixement", name: "Renaixement", short: "Renaixement", yr: "1400 – 1600" },
    { id: "barroc", name: "Revolució Científica i Barroc", short: "Barroc", yr: "1600 – 1750" },
    { id: "illustracio", name: "Il·lustració i Neoclassicisme", short: "Il·lustració", yr: "1750 – 1800" },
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
     Una cita buida ("") no es mostra: és pendent. Les cites en altres llengües del document són aquí traduïdes al català.
     Les fonts segueixen l’estil Chicago: *…* és cursiva i un salt de línia (\n) separa dues referències. */
  DEFS.art.antiguitat.text = "El terme grec technē i el llatí ars feien referència a un saber pràctic que requeria coneixements, habilitats i procediments específics, incloent tant les activitats que avui considerem artístiques (pintura, escultura, arquitectura…), com altres oficis i disciplines. Una de les idees fonamentals per entendre la creació artística era el concepte de mímesis, que consistía en la imitació o representació de la realitat.";
  DEFS.art.antiguitat.src = "*Viquipèdia*, s.v. “Antiguitat clàssica.” Consultat el 20 de desembre de 2026. https://ca.wikipedia.org/wiki/Antiguitat_cl%C3%A0ssica";
  DEFS.art.medieval.text = "La concepció artística estava estrictament condicionada pel cristianisme i per una visió teocèntrica del món, en què la creació humana s’entenia com una activitat subordinada a l’ordre diví. Les produccions artístiques tenien principalment una funció didàctica i litúrgica, transmeten així els ensenyaments cristians. El concepte art estava dividit en dos grans blocs: les arts liberals, relacionades amb el coneixement intel·lectual i les arts mecàniques, vinculades a les activitats manuals i productives.";
  DEFS.art.medieval.src = "“L’art medieval.” *Enciclopèdia temàtica Proa*. Consultat el 20 de desembre de 2026. https://www.enciclopedia.cat/enciclopedia-tematica-proa/lart-medieval";
  DEFS.art.renaixement.text = "Es produeix una transformació fonamental en la concepció de l’art i en la consideració social de l’artista. Recuperant els models de l’Antiguitat clàssica i sota la influència del pensament humanista, l’art comença a adquirir una dimensió intel·lectual que el diferencia progressivament dels oficis manuals. La pintura, l’escultura i l’arquitectura, principalment, passen a ser valorada com a disciplines que requereixen coneixements de matemàtiques, geometria, perspectiva i anatomia. L’artista deixa de ser considerat únicament com artesà i comença a ser reconegut com un productor amb coneixements teòrics i una capacitat creadora.";
  DEFS.art.renaixement.src = "“L’art del Renaixement.” *Enciclopèdia temàtica Proa*. Consultat el 20 de desembre de 2026. https://www.enciclopedia.cat/enciclopedia-tematica-proa/lart-del-renaixement";
  DEFS.art.barroc.text = "Es consolida com una activitat especialitzada, vinculada principalment a l’expressivitat i la capacitat de provocar emocions en l’espectador. En aquest període, les produccions artístiques es caracteritzen per la teatralitat, els contrastos de llum i ombra i les composicions dinàmiques. També es converteix en un instrument de persuasió religiosa i política, especialment en el context de la Contrareforma i les monarquies absolutistes. Paral·lelament les acadèmies artístiques afavoreixen el creixement professionals dels creadors i l’establiment de normes de formació i valoració.";
  DEFS.art.barroc.src = "*Viquipèdia*, s.v. “Revolució científica.” Consultat el 20 de desembre de 2026. https://ca.wikipedia.org/wiki/Revoluci%C3%B3_cient%C3%ADfica\n*Gran enciclopèdia catalana*, s.v. “el Barroc.” Consultat el 20 de desembre de 2026. https://www.enciclopedia.cat/gran-enciclopedia-catalana/el-barroc";
  DEFS.art.illustracio.text = "Durant la Il·lustració es produeix una transformació decisiva en el concepte d’art amb l’aparició i consolidació de la categoria de belles arts. Aquesta classificació reuneix disciplines com la pintura, l’escultura, l’arquitectura la música i la poesia, diferenciant-les definitivament de les activitats amb una finalitat utilitària. L’art comença a ser valorat llavors, per les seves qualitats estètiques i per la capacitat de proporcionar una experiència de plaer i reflexió. Paral·lelament, el Neoclassicisme recupera els ideals de l’Antiguitat grecoromana, especialment l’ordre, la proporció i l’harmonia. Les acadèmies, els salons i les institucions culturals contribueixen a establir criteris artístics.";
  DEFS.art.illustracio.src = "*Viquipèdia*, s.v. “Il·lustració.” Consultat el 20 de desembre de 2026. https://ca.wikipedia.org/wiki/Il%C2%B7lustraci%C3%B3\n*Viquipèdia*, s.v. “Neoclassicisme.” Consultat el 20 de desembre de 2026. https://ca.wikipedia.org/wiki/Neoclassicisme";
  DEFS.art.romanticisme.text = "La concepció de l’art experimenta una transformació relacionada als canvis socials, polítics i culturals del segle XIX. El Romanticisme entén l’art com una forma d’expressió relacionada amb la imaginació de l’artista i les emocions. L’artista adquireix una posició destacada com a creador original i lliure. Paral·lelament, el Realisme introdueix una concepció de l’art vinculada a l’observació i la representació de la realitat social de l’època. L’art es converteix així en un mitjà d’expressió individual i, alhora, com una eina d’observació i crítica social.";
  DEFS.art.romanticisme.src = "“Romanticisme i Realisme.” SlideShare. S. d.";
  DEFS.art.modernitat.text = "La transformació que experimenta el concepte d’art durant finals del segle XIX i principis del XX te a veure, principalment, amb la industrialització, la urbanització i els canvis socials i culturals de l’època. Comença a qüestionar les convencions acadèmiques i les formes tradicionals de representació, buscant noves formes d'expressió artística. La figura de l’artista modern es relaciona amb l’experimentació i la recerca d’un llenguatge propi, convertint l’art en un espai d’innovació i de reflexió sobre la societat.";
  DEFS.art.modernitat.src = "*Viquipèdia*, s.v. “Modernitat.” Consultat el 20 de desembre de 2026. https://ca.wikipedia.org/wiki/Modernitat";
  DEFS.art.avantguardes.text = "Moviments com el cubisme, el futurisme, el dadaisme, el surrealisme i l’expressionisme qüestionen les normes acadèmiques, la representació mimètica i els criteris establerts per la producció artística de les èpoques anteriors. L’art deixa de tenir com a objectiu principal representar la realitat de manera fidel, i comença a explorar formes noves, materials, llenguatges i processos creatius. Els manifestos artístics es converteixen en instruments essencials per expressar aquestes noves idees i rebutjar les anteriors, transformant així l’art en una eina d’experimentació, provocació i crítica de la societats i les convencions.";
  DEFS.art.avantguardes.src = "“Les primeres avantguardes.” *Marmoron*. S. d. Consultat el 20 de desembre de 2026. https://marmoron.com";
  DEFS.art.contemporani.text = "Després de la Segona Guerra Mundial, el concepte d’art s’amplia i deixa de definir-se exclusivament a partir de criteris tècnics, formals o estètics. Especialment, als anys seixanta, es vincula més amb les idees de producció i recepció. L’obra ja no ha de ser necessàriament un objecte material, també pot ser una acció o una intervenció, entre altres processos considerats artístics. Alguns pensadors qüestionen els criteris tradicionals que permetien determinar què podia ser considerat art i es posa en dubte el paper dels museus, les galeries i es institucions en la definició i legitimització de les produccions artístiques.";
  DEFS.art.contemporani.src = "*Viquipèdia*, s.v. “Art contemporani.” Consultat el 20 de desembre de 2026. https://ca.wikipedia.org/wiki/Art_contemporani";
  DEFS.art.present.src = "“Taula i justificació: Art, significat actual.” Document inèdit del projecte, Teoria de l’Art, Universitat Autònoma de Barcelona, 2026.";
  DEFS.bellesa.antiguitat.text = "S’entenia com una qualitat relacionada amb l’ordre, la proporció i la perfecció. Plató considerava que la bellesa veritable no es trobava en els objectes materials, sinó en una realitat ideal i immutable, desenvolupan així la idea de Bellesa, considerant els objectes sensibles bells en la mesura que participaven d’aquesta idea. Aristòtil, en canvi, vinculava el concepte de bellesa a les característiques presents dels objectes materials, especialment l’ordre i la simteria.";
  DEFS.bellesa.antiguitat.src = "“El cuerpo perfecto, la belleza en la Grecia clásica.” *Absolut Viajes*, 15 d’abril de 2021. Consultat el 20 de desembre de 2026. https://www.absolutviajes.com/grecia/el-cuerpo-perfecto-la-belleza-en-la-grecia-clasica/";
  DEFS.bellesa.medieval.text = "La bellesa es considerava una manifestació de la perfecció divina, ja que Déu era entès com l’origen de tota bellesa existen. Tot i això es continuava relacionant la bellesa amb l’ordre, la unitat, la proporció i l’harmonia. No depenia tant d’una representació fidel de la realitat, sinó de la capacitat de transmetre una veritat espiritual per apropar a la divinitat i adoctrinar els fidels.";
  DEFS.bellesa.medieval.src = "“Estètica medieval: dimensions de la bellesa i la seva metafísica.” Studocu. S. d.";
  DEFS.bellesa.renaixement.text = "Té un cànon de bellesa semblant al món clàssic, considerat la seva principal font d’inspiració. Tant és així que es basa sobretot en l’harmonia i la proporció de les formes. El ideal de bellesa de la figura femenina es basava en donades de pell blanca, de llarga cabellera rossa, ulls grans i un rostre, en general, juvenil (exemple de la Venus de Botticelli). De la mateixa manera, l’ideal masculí era una figura jove amb cabells llargs i lluents, les celles poblades i marcades, i una anatomia molt treballada.";
  DEFS.bellesa.renaixement.src = "“Els cànons de bellesa en les diferents etapes de la història.” *Clàssics a la Romana* (blog). S. d. Consultat el 20 de desembre de 2026. https://classicsalaromana.blogspot.com";
  DEFS.bellesa.barroc.text = "La bellesa continua vinculada a idees clàssiques però adquireix una expressió més complexa i dinàmica. Es busca impressionar l’espectador mitjançant el moviment, el contrast, la teatralitat, la llum i la riquesa ornamental. Per això la bellesa ja no es manifesta únicament a través del equilibri, sinó també a través de l’exuberància i la capacitat de provocar emocions. Al mateix temps, durant el segle XVII comença a ser rellevant la discussió sobre si la bellesa és una qualitat objectiva dels objectes en si o si depèn de la percepció i del plaer que produeix a qui els contempla.";
  DEFS.bellesa.barroc.src = "Costarelli Brandi, Hugo. “Belleza, placer y objetividad.” *Studium. Filosofía y Teología* 13, núm. 25 (2010): 35–46. Consultat el 20 de desembre de 2026. https://doi.org/10.53439/stdfyt25.13.2010.35-46";
  DEFS.bellesa.illustracio.text = "Es produeix un canvi fonamental en la manera d’entendre la bellesa. En lloc de considerar-la exclusivament una propietat objectiva de les coses, es comença a estudiar la relació entre l’objecte i el individu que el contempla. La bellesa passa a estar relacionada amb l’experiència estètica i el judici del gust. Paral·lelament, el Neoclassicisme recupera els ideals artístics de l’antiguitat grecoromana.";
  DEFS.bellesa.illustracio.src = "“Il·lustració i neoclassicisme.” Studocu. S. d.";
  DEFS.bellesa.romanticisme.text = "Al romanticisme, es dóna més importància a la subjectivitat, als sentiments, a la imaginació i a l’experiència individual de l’artista. A la mateixa època, però, sorgeix el realisme: els artistes busquen representar la vida quotidiana i les condicions socials tal com són, de manera que la bellesa també pot trobar-se en escenes ordinàries. En general, al segle XIX la natura, els paisatges i les situacions quotidianes es converteixen en els motius artístics per excel·lència, allunyant-se dels ideals de perfecció i idealització de la realitat,";
  DEFS.bellesa.romanticisme.src = "Lissorgues, Yvan. *Hacia una estética del realismo en España en la segunda mitad del siglo XIX*. Biblioteca Virtual Miguel de Cervantes, 2016. https://www.cervantesvirtual.com/obra/hacia-una-estetica-del-realismo-en-espana-en-la-segunda-mitad-del-siglo-xix/";
  DEFS.bellesa.modernitat.text = "El concepte de bellesa es transforma com a conseqüència dels canvis socials, tecnològics i culturals. Els artistes comencen a qüestionar els ideals i les normes de bellesa tradicionals que havien determinat què es podia considerar bell, centrant-los ara a la percepció visual, la llum, el color i els efectes canviants de l’entorn amb moviments com l’impressionisme.";
  DEFS.bellesa.modernitat.src = "Moretó Navarro, Isabel. “La bellesa de la Barcelona moderna (1874–1906).” *Barcelona Quaderns d’Història*, núm. 16 (2010). Consultat el 20 de desembre de 2026. https://www.raco.cat/index.php/BCNQuadernsHistoria/article/view/226099";
  DEFS.bellesa.avantguardes.text = "Els artistes rebutgen la idea que una obra d’art hagi de ser necessàriament bella segons els criteris clàssics d’harmonia, proporció o representació realista. Així doncs, busquen noves formes d’expressió que trenquin amb les convencions artístiques establertes, considerant bell la deformació, la fragmentació, l’atzar i l’absurd.";
  DEFS.bellesa.avantguardes.src = "Pepiol Martí, Marc. “Apunts crítics sobre la bellesa com a finalitat de l’art.” *Col·loquis de Vic* 14 (2009): 198–204. Consultat el 20 de desembre de 2026. https://revistes.iec.cat/index.php/CV/article/view/63163.003";
  DEFS.bellesa.contemporani.text = "Després de la Segona Guerra Mundial, la bellesa deixa de ser un criteri imprescindible per valorar una obra d’art. La importància es troba, principalment, en el concepte, el missatge, la crítica social o la reflexió que proposta l’obra. A més es qüestiona l’existència d’un únic model universal de bellesa per les diferents cultures, identitats i contextos socials, que poden generar maneres diverses d’entendre-la.";
  DEFS.bellesa.contemporani.src = "“Bellesa.” *Filosofia i Ciutadania*, Càtedra Josep Lluís Blasco. S. d. Consultat el 20 de desembre de 2026. https://catedrablasco.cat/bellesa/";
  DEFS.bellesa.present.src = "“Taula i justificació: Bellesa, significat actual.” Document inèdit del projecte, Teoria de l’Art, Universitat Autònoma de Barcelona, 2026.";
  DEFS.estil.antiguitat.text = "Relacionat amb les maneres de fer, les tècniques i les convencions pròpies de cada disciplina artística. Per exemple, en l’escultura i arquitectura es van desenvolupar sistemes i models que permetien reconèixer diferents maneres de construir i representar, com els ordres arquitectònics.";
  DEFS.estil.antiguitat.src = "Hoz, Joaquín de la. “El arte clásico.” Junta de Andalucía, Conselleria d’Educació. S. d. Consultat el 20 de desembre de 2026. https://edea.juntadeandalucia.es";
  DEFS.estil.medieval.text = "L’estil medieval no és uniforme, evoluciona segons els canvis religiosos, socials, tècnics i culturals de cada moment i territori. Es desenvolupen diferents estils, entre els quals destaquen el romànic i el gòtic.l concepte d’estil a època medieval està estrictament relacionat amb la religió cristiana i amb les funcions simbòliques i didàctiques de l’art.";
  DEFS.estil.medieval.src = "“Art medieval.” *Google Arts & Culture*. S. d. Consultat el 20 de desembre de 2026. https://artsandculture.google.com";
  DEFS.estil.renaixement.text = "Es consolida la idea de que cada artista pot tenir una manera particular de crear i treballar. D’aquesta manera, l’estil comença a entendre’s tant una característica pròpia de l’època com una manifestació de la personalitat artistica individual.";
  DEFS.estil.renaixement.src = "*Viquipèdia*, s.v. “Art del Renaixement.” Consultat el 20 de desembre de 2026. https://ca.wikipedia.org/wiki/Art_del_Renaixement";
  DEFS.estil.barroc.text = "Ja no es parla únicament de la manera personal de treballar d’un artista, sinó també de les característiques compartides per diferents artistes que pertanyen a una mateixa escola. Aquesta transformació permet distingir entre l’estil individual d’un mestre i l’estil col·lectiu d’un grup d’artistes.";
  DEFS.estil.barroc.src = "Berenguer, Carola. “Estilo acá y allá: acepciones sobre el término dentro de la historia del arte.” *Armiliar*, núm. 6 (2022): e042. Consultat el 20 de desembre de 2026. https://doi.org/10.24215/25457888e042";
  DEFS.estil.illustracio.text = "El concepte d’estil es consolida definitivament dins dels vocabulari artístic. Deixa de ser una idea utilitzada únicament per descriure la manera de treballar d’un artista o d’una escola i es converteix en una categoria que permet classificar, comparar i estudiar les obres artístiques.";
  DEFS.estil.illustracio.src = "“Notas de clase sobre Winckelmann y estilo en el arte.” Universidad de Córdoba. Studocu. S. d. Consultat el 20 de desembre de 2026. https://www.studocu.com/es/document/universidad-de-cordoba-espana/historiografia-del-arte/tema-3-lecture-notes-3/1088190";
  DEFS.estil.romanticisme.text = "Els artistes reivindiquen la seva llibertat creativa i la possibilitat de desenvolupar una personalitat artística pròpia, allunyada de les normes acadèmiques tradicionals. Es comença a relacionar el concepte d’estil amb l’originalitat, la creativitat i la capacitat expressiva de l’artista. D’altra banda, els estudis d’història de l’art utilitzen l’estil com a eina per identificar i classificar les característiques formals de les obres.";
  DEFS.estil.romanticisme.src = "“Els orígens del pensament romàntic.” SciELO. S. d.";
  DEFS.estil.modernitat.text = "El concepte d’estil es consolida, finalment, com una de les principals eines metodològiques de la història de l’art. Deixa de ser entès únicament com una qualitat personal de l’artista i passa a considerar-se també com una forma d’expressar una cultura col·lectiva.";
  DEFS.estil.modernitat.src = "López Torrijos, Rosa. “Estilo: concepto histórico y uso actual.” Dins *Tradición, estilo o escuela en la pintura iberoamericana, siglos XVI-XVIII*, 199–206. UNAM, Instituto de Investigaciones Estéticas, 2004. Consultat el 20 de desembre de 2026. https://ebuah.uah.es/dspace/handle/10017/7362";
  DEFS.estil.avantguardes.text = "Es posa en qüestió a causa de la ruptura de les normes artístiques tradicionals. Els artistes rebutgen la idea que l’art hagi de seguir un model formal establert i reivindiquen la llibertat d’experimentació, adquirint així, una doble dimensió. D’una banda, continua identificant les característiques individuals d’un artista. D’altre, permet reconèixer els trets compartits pels membres d’un moviment artístic. Tanmateix molts artistes avantguardistes rebutgen el concepte D’estil quan s’entén com una norma que limita la creativitat.";
  DEFS.estil.avantguardes.src = "Berenguer, Carola. “Estilo acá y allá: acepciones sobre el término dentro de la historia del arte.” *Armiliar*, núm. 6 (2022): e042. Consultat el 20 de desembre de 2026. https://doi.org/10.24215/25457888e042";
  DEFS.estil.contemporani.text = "Es desenvolupa cap a una concepció més àmplia, que integra tant la dimensió individual com la col·lectiva i la cultural. L’estil no només permet reconèixer la personalitat d’un artista, sinó també identificar les maneres de pensar i sentir d’una comunitat.";
  DEFS.estil.contemporani.src = "Berenguer, Carola. “Estilo acá y allá: acepciones sobre el término dentro de la historia del arte.” *Armiliar*, núm. 6 (2022): e042. Consultat el 20 de desembre de 2026. https://doi.org/10.24215/25457888e042";
  DEFS.estil.present.src = "“Taula i justificació: Estil, significat actual.” Document inèdit del projecte, Teoria de l’Art, Universitat Autònoma de Barcelona, 2026.";
  DEFS.geni.antiguitat.text = "A les societats grecoromanes el concepte més semblant a geni és entendre la personalitat creadora de l’artista, la qual té molt a veure amb la il·luminació espiritual (les muses); es veu com algo “extern” (relació amb la bogeria dionisiaca, un estat de trance que et permet connectar-te amb un pla superior creatiu). Aquest concepte és precursor del que podem, eventualment, entendre com a geni, però no és un concepte lligat a la personalitat i singularitat de l’artista.";
  DEFS.geni.antiguitat.src = "Moretti, Giampiero. *El genio*. Traduït per Juan Antonio Méndez. Antonio Machado Libros, 2016.";
  DEFS.geni.medieval.text = "La figura de l’artista no es considerava la d’un geni creador individual, sinó la d’un artesà que posava les seves habilitats al servei de la religió i de la societat.";
  DEFS.geni.medieval.src = "Graus Ferrer, Andrea. “Ficino i els dimonis del geni.” 2011. Consultat el 20 de desembre de 2026. http://hdl.handle.net/2072/169997";
  DEFS.geni.renaixement.text = "El geni es vincula, per primera vegada en l’europa occidental, amb una propietat innata de l’artista. La el talent natural i la personalitat creadora eren per Ghilberti condicions própies de l’artista del renaixement. El geni és capaç de connectar coneixements tècnics aparentment distants i connectar-los gràcies a la imaginació (concepció renaixentista de l’ingenium medieval).";
  DEFS.geni.renaixement.src = "Moretti, Giampiero. *El genio*. Traduït per Juan Antonio Méndez. Antonio Machado Libros, 2016.";
  DEFS.geni.barroc.text = "El concepte de geni es defineix per l’enginy (ingenium), la capacitat de sorprendre i el virtuosisme tècnic per damunt de l’obediència estricta de les normes clàssiques";
  DEFS.geni.barroc.src = "*Viquipèdia*, s.v. “Barroc.” Consultat el 20 de desembre de 2026. https://ca.wikipedia.org/wiki/Barroc";
  DEFS.geni.illustracio.text = "Deixa de ser vist com un ésser posseït per una inspiració divina i passa a definir-se com una intel·ligència superior capaç d’unir raó, tècnica i natura per crear obres útils i exemplars.";
  DEFS.geni.illustracio.src = "“El Neoclassicisme, el Romanticisme i el Realisme.” XTEC, Xarxa Telemàtica Educativa de Catalunya. S. d.";
  DEFS.geni.romanticisme.text = "El concepte de geni s’entén com una persona excepcional gairebé profètic guiat per la intuïció, la passió i la llibertat absoluta. Al Realisme es rebaixa aquesta aura mística i el geni passa a ser un observador lúcid i compromès amb el seu temps.";
  DEFS.geni.romanticisme.src = "“El Neoclassicisme, el Romanticisme i el Realisme.” XTEC, Xarxa Telemàtica Educativa de Catalunya. S. d.";
  DEFS.geni.modernitat.text = "Deixa de ser un cumple artesà que imita la natura o segueix regles heretades per convertir-se en un creador autònom, portador d’una originalitat radical i d’una visió gairebé profètica del món.";
  DEFS.geni.modernitat.src = "“Concepte de geni a la modernitat.” Cerca a Google. S. d.";
  DEFS.geni.avantguardes.text = "El concepte tradicional de geni va entrar en crisi i es va transformar radicalment. Els artistes van deixar de banda la idea de creador solitari, diví o dotat de virtuosisme tècnica innat per qüestionar què significa realment fer art.";
  DEFS.geni.avantguardes.src = "“L’art de les avantguardes.” *Enciclopèdia temàtica Proa*. Consultat el 20 de desembre de 2026. https://www.enciclopedia.cat/enciclopedia-tematica-proa/lart-de-les-avantguardes";
  DEFS.geni.contemporani.text = "El concepte tradicional de geni s’ha desmuntat i qüestionat profundament. L’art actual entén la creació com un procés col·lectiu, conceptual i lligat al context en el que es desenvolupa.";
  DEFS.geni.contemporani.src = "Museu d’Art Contemporani de Barcelona. “Geni sense talent: Robert Filliou.” Exposició, 11 d’abril – 29 de juny de 2003. Consultat el 20 de desembre de 2026. https://www.macba.cat";
  DEFS.geni.present.src = "“Taula i justificació: Geni, significat actual.” Document inèdit del projecte, Teoria de l’Art, Universitat Autònoma de Barcelona, 2026.";
  DEFS.gust.antiguitat.text = "En el pensament grec, la valoració de les obres estava vinculada a idees com l’harmonia, la proporció i l’ordre. El gust encara no era una categoria estètica tal com l'entenem avui.";
  DEFS.gust.antiguitat.src = "*Viquipèdia*, s.v. “Art clàssic.” Consultat el 20 de desembre de 2026. https://ca.wikipedia.org/wiki/Art_cl%C3%A0ssic";
  DEFS.gust.medieval.text = "La valoració de les obres no depenia únicament de les preferències individuals, sinó,sobretot, de la seva capacitat per transmetre missatges religiosos, representar allò considerat sagrat i la seva funció didàctica. En aquest context, el gust personal tenia menys protagonisme que els criteris religiosos.";
  DEFS.gust.medieval.src = "“La estética en la Edad Media.” *Un solo uso*. S. d.";
  DEFS.gust.renaixement.text = "Va començar a adquirir una dimensió molt més vinculada a la valoració de les qualitats artístiques i a la capacitat individual de reconèixer la bellesa de les coses. El gust estava relacionat amb el pensament humanista i amb el coneixement de les normes artístiques establertes.";
  DEFS.gust.renaixement.src = "*Viquipèdia*, s.v. “Art del Renaixement.” Consultat el 20 de desembre de 2026. https://ca.wikipedia.org/wiki/Art_del_Renaixement";
  DEFS.gust.barroc.text = "Durant la Revolució científica, el concepte de gust va viure una transformació radical, passant de basar-se en els ideals tradicionals a centrar-se en la percepció subjectiva. Amb el Barroc, es relaciona amb la cerca d’emocions intenses per part de l’espectador i la teatralitat. En ambdós períodes però, es va començar a entendre de manera més clara com una capacitat de judici que permetia valorar les qualitats de les obres i distingir allò excel·lent d’allò mediocre.";
  DEFS.gust.barroc.src = "*Viquipèdia*, s.v. “Gust estètic.” Consultat el 20 de desembre de 2026. https://ca.wikipedia.org/wiki/Gust_est%C3%A8tic";
  DEFS.gust.illustracio.text = "Es va convertir en un dels conceptes centrals de la reflexió estètica i va començar a estudiar-se com una facultat humana relacionada amb la sensibilitat i el judici, plantejant un debat respecte si el gust era una capacitat natural, compartida per tots els éssers humans o si depenia de l’educació, l’experiència i la cultura.";
  DEFS.gust.illustracio.src = "“El Neoclassicisme i la Il·lustració.” XTEC, Xarxa Telemàtica Educativa de Catalunya. S. d.";
  DEFS.gust.romanticisme.text = "Se li dona real importància a la subjectivitat, les emocions i l’experiència individual. El gust va deixar d’estar vinculat a unes regles artístiques considerades universals i va començar a estendre's com una qüestió més personal i variable, condicionada per la sensibilitat de cada individu i el context cultural.";
  DEFS.gust.romanticisme.src = "“Tema 6: El Romanticismo (primera mitad del siglo XIX).” IES Alfonso X el Sabio. 2018. Consultat el 20 de desembre de 2026. https://iesalfonsox.es/wp-content/uploads/2018/02/Tema-6.-El-Romanticismo.pdf";
  DEFS.gust.modernitat.text = "Els canvis socials, culturals i artístics van afavorir l’aparició de noves formes de sensibilitat i valoració de les obres. Els artistes van començar a qüestionar els criteris acadèmics tradicionals i a defensar la llibertat d’expressió, l’experimentació i l’originalitat. El gust es va convertir en un camp de debat i conflicte entres les convencions establertes i les noves propers tes artístiques. La valoració de l’art ja no depenia d’un únic criteri, sinó que es va anar diversificant.";
  DEFS.gust.modernitat.src = "Venturi, Lionello. “El concepto de gusto.” Dins *Historia de la crítica del arte*, traduït per Rossend Arqués. Debolsillo, 2016.";
  DEFS.gust.avantguardes.text = "Els moviments artístics van rebutjar les normes acadèmiques i els criteris convencionals que determinaven què es podia considerar bell o artísticament valuós. Els artistes van experimentar amb nous llenguatges, materials i formes d'expressió, sovint provocant el rebuig del públic o les institucions acadèmiques. Així doncs, el gust va deixar de funcionar com un criteri universal i es va convertir en una qüestió oberta a la discussió.";
  DEFS.gust.avantguardes.src = "Venturi, Lionello. “El concepto de gusto.” Dins *Historia de la crítica del arte*, traduït per Rossend Arqués. Debolsillo, 2016.";
  DEFS.gust.contemporani.text = "El gust no només permet valorar les obres, sinó que també serveix per establir diferències entre grups socials. Allò que una persona considera artísticament valuós està relacionat amb les experiències i els coneixements que ha adquirit al llarg de la seva vida.";
  DEFS.gust.contemporani.src = "“Art contemporani com a desafiament de l’estètica.” Academia.edu. S. d.";
  DEFS.gust.present.src = "“Taula i justificació: Gust, significat actual.” Document inèdit del projecte, Teoria de l’Art, Universitat Autònoma de Barcelona, 2026.";
  DEFS.novetat.antiguitat.text = "El concepte de novetat tenia una connotació majoritàriament negativa i era vist amb desconfiança. La creació artística estava molt vinculada a la imitació de la natura, als models heretats i a les convencions culturals.";
  DEFS.novetat.antiguitat.src = "“Antiguitat clàssica.” Cerca a Google. S. d.";
  DEFS.novetat.medieval.text = "A l’època medieval ¡, el concepte de novetat tenia una càrrega profundament negativa, associada al perill, el desordre i l’error.";
  DEFS.novetat.medieval.src = "“Concepte de novetat a l’època medieval.” Cerca a Google. S. d.";
  DEFS.novetat.renaixement.text = "La novetat no es concebia com una ruptura total amb el passat per crear alguna cosa nova, sinó un “renaixament” o recuperació de l’antiguitat clàssica per super el que consideraven la foscor de l’Edat Mitjana.";
  DEFS.novetat.renaixement.src = "*Gran enciclopèdia catalana*, s.v. “el Renaixement.” Consultat el 20 de desembre de 2026. https://www.enciclopedia.cat/gran-enciclopedia-catalana/el-renaixement";
  DEFS.novetat.barroc.text = "Al segle XVII, el concepte de novetat passa de ser vist com una amenaça a l’ordre o la tradició, a convertir-se en un motor cultural, estètic i intel·lectual.";
  DEFS.novetat.barroc.src = "“La Revolució Científica i l’art barroc.” Xuletas. S. d.";
  DEFS.novetat.illustracio.text = "El concepte de novetat s'entén com una renovació racional, útil i recuperadora enfront de l’Antic Règim i els excessos del Barroc.";
  DEFS.novetat.romanticisme.text = "A la primera meitat del segle XIX, novetat significava alliberar-se de les regles estrictes de la tradició clàssica i posar el “jo” al centre de la creació.";
  DEFS.novetat.romanticisme.src = "“El Neoclassicisme, el Romanticisme i el Realisme.” XTEC, Xarxa Telemàtica Educativa de Catalunya. S. d.\n“Comparació del Romanticisme amb el Realisme.” Blogger. S. d.";
  DEFS.novetat.modernitat.text = "Deixa de ser una simple anomalia o un excepció i es converteix en el motor i el reitero del valor, identificant allò nou amb el progrés i la superació del passat.";
  DEFS.novetat.modernitat.src = "“Què és nou?” Escola Europea d’Humanitats. S. d. Consultat el 20 de desembre de 2026. https://escolaeuropeadhumanitats.com";
  DEFS.novetat.avantguardes.text = "La novetat no és una simple moda passatgera, sinó una ideologia estètica que justifica l’existència mateixa de l’art: trencar amb la tradició acadèmica i la figuració clàssica per vincular la creació amb la modernitat industrial i la crisi de la raó.";
  DEFS.novetat.avantguardes.src = "“L’art de les avantguardes.” *Enciclopèdia temàtica Proa*. Consultat el 20 de desembre de 2026. https://www.enciclopedia.cat/enciclopedia-tematica-proa/lart-de-les-avantguardes";
  DEFS.novetat.contemporani.text = "La còpia, i per tant l’absència de novetat, és impossible. El propi acte de crear introdueix subjectivitat i un context diferent al “original”. La concepció de tota obra implica la participació i lectura subjectiva del creador i de l’espectador, per tant la creació és sinónim de novetat per la seva condició de producció humana. «L’essència de l’art és la novetat. Així mateix, les opinions sobre l’art haurien de ser noves. L’únic sistema que beneficia l’art és la revolució permanent»";
  DEFS.novetat.contemporani.src = "Duro, Paul. “Why Imitation, and Why Global?” *Art History* 37, núm. 4 (2014): 606–27. Consultat el 20 de desembre de 2026. https://doi.org/10.1111/1467-8365.12106\nDubuffet, Jean (1901–1985). Obra no identificada.";
  DEFS.novetat.present.text = "Entesa com a una constant recontextualització. No exigeix crear des del buit, sinó agafar estructures o models existents (imitació) i posar-los en un nou marc visual o conceptual (originalitat).";
  DEFS.novetat.present.src = "“Taula i justificació: Novetat, significat actual.” Document inèdit del projecte, Teoria de l’Art, Universitat Autònoma de Barcelona, 2026.";
  CITES.art.antiguitat.text = "Els traieu aquesta denominació i els negueu que siguin bells?” “Perquè”, direm, “tothom es riuria de nosaltres si diguéssim que menjar no és agradable sinó bell, i que una olor agradable no és agradable sinó bella; i pel que fa a l’acte de l’amor sexual, tots sostindríem, sens dubte, que és molt agradable, però que qui el practiqui ho ha de fer de manera que ningú més no ho vegi, perquè és molt repulsiu de veure.” Si diem això, Hípies, “Jo també entenc”, dirà potser, “que des del començament us fa vergonya dir que aquests plaers són bells, perquè a la gent no l’hi semblen; però no és això el que jo preguntava, què sembla bell a la majoria, sinó què ho és.” Nosaltres direm, doncs, m’imagino, tal com havíem suggerit: “Diem que és bella aquella part del que és agradable que ens arriba per la vista i l’oïda.” Creus que aquesta afirmació serveix d’alguna cosa, Hípies, o hem de dir alguna altra cosa?";
  CITES.art.antiguitat.src = "Plató. *Hípies Major*, 299a–b.";
  CITES.art.medieval.text = "Així, tant per la forma i la qualitat dels instruments com pel significat de les paraules que els acompanyen, els qui escolten poden ser instruïts en les coses interiors. D’aquesta manera, aquests sants profetes van més enllà de la música d’aquest exili i evoquen aquella melodia divina de lloança que Adam, en companyia dels àngels, gaudia en Déu abans de la caiguda.";
  CITES.art.medieval.src = "Hildegarda de Bingen. Carta als prelats de Magúncia, 1178–1179. Dins *The Letters of Hildegard of Bingen*, vol. 1, traduït a l’anglès per Joseph L. Baird i Radd K. Ehrman. Oxford University Press, 1994.";
  CITES.art.renaixement.text = "Si tu dius que les ciències no mecàniques són les mentals, jo et diré que la pintura és mental; i que, així com la música i la geometria consideren les proporcions de les quantitats contínues […], aquesta considera totes les quantitats contínues i les qualitats de les proporcions d'ombres, llums i distàncies en la seva perspectiva.";
  CITES.art.renaixement.src = "Leonardo da Vinci. *Trattato della pittura*. Edició de 1890. Part 1, § 27. https://it.wikisource.org/wiki/Trattato_della_pittura_(Leonardo_da_Vinci)/Trattato/Parte_prima";
  CITES.art.barroc.text = "La música no és més que el reflex de l'ordre geomètric amb què el Creador va organitzar l'univers. Com que l'ànima humana està constituïda segons les mateixes proporcions harmòniques, quan els sons penetren per l'oïda, sacsegen els humors corporals de manera matemàtica, obligant l'esperit a conformar-se exactament amb l'afecte que el compositor ha inscrit a la partitura.";
  CITES.art.barroc.src = "Kircher, Athanasius. *Musurgia universalis*. Roma, 1650.";
  CITES.art.illustracio.text = "El gust actual s'ha allunyat molt d'aquella severitat i d'aquella ciència contrapuntística que dominaven la primera meitat del segle; avui es busca més aviat una elegància fàcil, una melodia fluida i una expressió variada i delicada que pugui ser compresa sense fatiga";
  CITES.art.illustracio.src = "Burney, Charles. *The Present State of Music in Germany, the Netherlands, and United Provinces*. Londres, 1773.";
  CITES.art.romanticisme.text = "En la mesura que dono un sentit elevat a allò ordinari, dignitat de desconegut a allò conegut i aparença infinita a allò finit, amb tot això romantitzo (Ich romantisiere).";
  CITES.art.romanticisme.src = "Novalis. *Schriften: Die Werke Friedrich von Hardenbergs*. Editat per Paul Kluckhohn i Richard Samuel. Kohlhammer, 1960–.";
  CITES.art.modernitat.text = "Els pintors, sobretot Édouard Manet, que és un pintor analista, no tenen aquesta preocupació pel tema que turmenta la multitud per damunt de tot; per a ells el tema és un pretext per pintar, mentre que per a la multitud només existeix el tema. Així, sens dubte, la dona nua del Dinar campestre només hi és per donar a l'artista l'ocasió de pintar una mica de carn.";
  CITES.art.modernitat.src = "Zola, Émile. *Édouard Manet: étude biographique et critique*. París, 1867. Cap. 2. https://fr.wikisource.org/wiki/%C3%89douard_Manet/Les_%C5%93uvres";
  CITES.art.avantguardes.text = "El que diferencia el cubisme de l'antiga pintura és que no és un art d'imitació, sinó un art de concepció que tendeix a elevar-se fins a la creació.";
  CITES.art.avantguardes.src = "Apollinaire, Guillaume. *Les Peintres cubistes: méditations esthétiques*. Figuière, 1913. https://www.gutenberg.org/ebooks/55638";
  CITES.art.contemporani.text = "O bé una disposició de condicions pensada per poder oferir una experiència amb un marcat caràcter estètic, o bé (incidentalment) una disposició que pertany a una classe o tipus de disposicions pensades habitualment per tenir aquesta capacitat.";
  CITES.art.contemporani.src = "Beardsley, Monroe C. *The Aesthetic Point of View: Selected Essays*. Cornell University Press, 1982, 299.";
  CITES.art.present.text = "Fer algun gir ens incomoda de debò, perquè aquesta seguretat [d’entendre l’obra] desapareix. Ens situa en una nova àrea de coneixement, d'incertesa i de perill.";
  CITES.art.present.src = "Ai Weiwei. Entrevista de Brendan McGetrick. *Flash Art*, 2010. https://flash---art.com/article/ai-weiwei/";
  CITES.bellesa.antiguitat.text = "Per ser bells, un ésser viu i tot conjunt fet de parts han de […] presentar un cert ordre en la disposició de les parts.";
  CITES.bellesa.antiguitat.src = "Aristòtil. *Poètica*, 1450b34. Citat a Sartwell, Crispin. “Beauty.” Dins *The Stanford Encyclopedia of Philosophy*, editat per Edward N. Zalta. Edició de la tardor de 2018. https://plato.stanford.edu/archives/fall2018/entries/beauty/";
  CITES.bellesa.medieval.text = "[…] és apropiat que una verge porti una vestidura blanca, el símbol lluminós de les seves esposalles amb Crist […].";
  CITES.bellesa.medieval.src = "Hildegarda de Bingen. Carta 52r, a Tengswich d’Andernach. Dins *The Letters of Hildegard of Bingen*, vol. 1, traduït a l’anglès per Joseph L. Baird i Radd K. Ehrman. Oxford University Press, 1994.";
  CITES.bellesa.renaixement.text = "Della famiglia contrasta amb aquesta doctrina en el sentit que no considera les imatges belles com un requisit. En aquest cas, la bellesa que resulta de la unió entre una conducta virtuosa i la proporcionalitat física es transmet de manera més directa, i la “promesa de bellesa”, reconstruïda per Winfried Menninghaus en el context de la selecció sexual, troba així essencialment el seu punt de partida en Alberti. / El Renaixement va revifar l’interès pel focus clàssic en la forma i la proporció humanes en la bellesa, emfasitzant l’harmonia i l’equilibri, però amb una apreciació més gran del món natural i de l’experiència individual.";
  CITES.bellesa.renaixement.src = "Saviello, Julia. “Leon Battista Alberti: Genealogy of Beauty (1433–1434).” Dins *Beauty: The Body as Artefact*, editat per Romana Sammern i Julia Saviello. Routledge, 2026. Consultat el 20 de desembre de 2026. https://doi.org/10.4324/9781003464846-13\nMeyl, Vadim. “Artificial Intelligence and the Metamorphosis of Beauty: A Philosophical Inquiry.” *Open Journal of Philosophy* 14 (2024): 180–200. Consultat el 20 de desembre de 2026. https://doi.org/10.4236/ojpp.2024.141015";
  CITES.bellesa.barroc.text = "¿No podrien l’harmonia i la discòrdia dels colors sorgir de les proporcions de les vibracions propagades per les fibres dels nervis òptics fins al cervell, igual que l’harmonia i la discòrdia dels sons sorgeixen de les proporcions de les vibracions de l’aire? Perquè alguns colors, si es miren junts, s’avenen entre si, com ara l’or i l’indi, i d’altres no.";
  CITES.bellesa.barroc.src = "Newton, Isaac. *Opticks: or, A Treatise of the Reflections, Refractions, Inflections and Colours of Light*. 4a ed. Londres, 1730. Llibre 3, qüestió 14. https://www.gutenberg.org/ebooks/33504";
  CITES.bellesa.illustracio.text = "Allò bell és el que, sense conceptes, es representa com a objecte d’una satisfacció universal.";
  CITES.bellesa.illustracio.src = "Kant, Immanuel. *Kritik der Urteilskraft*. Berlín i Libau, 1790. § 6. http://www.zeno.org/Philosophie/M/Kant,+Immanuel/Kritik+der+Urteilskraft";
  CITES.bellesa.romanticisme.text = "Ha de contemplar-se, i la bellesa té a veure amb allò extern. La bellesa carnal ha de contemplar-se per si mateixa i no s’hi ha de buscar l’ànima.";
  CITES.bellesa.romanticisme.src = "Schopenhauer, Arthur. Citat a Władysław Tatarkiewicz, *Historia de seis ideas*. Tecnos, 1987.";
  CITES.bellesa.modernitat.text = "L’art és tot allò que ha sorgit a partir d’una necessitat de donar forma a alguna cosa.";
  CITES.bellesa.modernitat.src = "Zamoyski, August. *Zwrotnica*, núm. 3 (1922).";
  CITES.bellesa.avantguardes.text = "La bellesa serà CONVULSIVA o no serà.";
  CITES.bellesa.avantguardes.src = "Breton, André. *Nadja*. Gallimard, 1928, 215. https://fr.wikiquote.org/wiki/Andr%C3%A9_Breton";
  CITES.bellesa.contemporani.text = "El factor més important per a l’estètica quotidiana, però, no és tant un inventari d’objectes i activitats com l’actitud típica que hi adoptem. Tendim a experimentar aquests objectes i activitats sobretot amb consideracions pràctiques que n’eclipsen els potencials estètics (Bullough 1912–13; Stolnitz 1969; Ziff 1997).";
  CITES.bellesa.contemporani.src = "Saito, Yuriko. “Aesthetics of the Everyday.” Dins *The Stanford Encyclopedia of Philosophy*, editat per Edward N. Zalta. 2021. Consultat el 20 de desembre de 2026. https://plato.stanford.edu/entries/aesthetics-of-everyday/";
  CITES.bellesa.present.text = "L’estètica quotidiana també vol alliberar la investigació estètica de l’atenció gairebé exclusiva a la bellesa (i, fins a cert punt, a la sublimitat) característica de l’estètica occidental moderna. Inclou en el seu àmbit aquelles qualitats que impregnen l’experiència quotidiana, com ara bonic, mono, desendreçat, cridaner, de bon gust, brut, animat, monòton, repugnant, fastigós i moltes altres.";
  CITES.bellesa.present.src = "Saito, Yuriko. “Aesthetics of the Everyday.” Dins *The Stanford Encyclopedia of Philosophy*, editat per Edward N. Zalta. 2015; revisat el 2025. Consultat el 20 de desembre de 2026. https://plato.stanford.edu/entries/aesthetics-of-everyday/";
  CITES.estil.antiguitat.text = "Així, la columna dòrica va començar a mostrar en els edificis la proporció, la fermesa i la bellesa del cos viril. […] La tercera, que s'anomena coríntia, imita la gracilitat d'una donzella.";
  CITES.estil.antiguitat.src = "Vitruvi. *De architectura*, 4.1.6–8. https://la.wikisource.org/wiki/De_architectura/Liber_IV";
  CITES.estil.medieval.text = "Hi trobaràs tot el que Grècia posseeix en varietats i barreges de colors; […] tot el que Aràbia distingeix en obra dúctil, fosa o calada; […] tot el que França estima en la preciosa varietat de les finestres.";
  CITES.estil.medieval.src = "Teòfil. *De diversis artibus*. Segle XII. Llibre I, pròleg. Editat i traduït per Robert Hendrie. Londres, 1847. https://archive.org/details/theophiliquietru00theouoft";
  CITES.estil.renaixement.text = "Després t'esdevindrà que, si la natura t'ha concedit una mica de fantasia, arribaràs a adquirir una manera pròpia teva, i no podrà ser altra cosa que bona; perquè la teva mà i el teu enteniment, acostumats sempre a collir flors, malament sabrien agafar una espina.";
  CITES.estil.renaixement.src = "Cennini, Cennino. *Il libro dell’arte*. C. 1400. Cap. 27. https://it.wikisource.org/wiki/Il_libro_dell%27arte/Capitolo_XXVII";
  CITES.estil.barroc.text = "La comunitat d'estil d'aquests artistes es basa en allò que, per a les persones del segle XVII, és precisament el que es dona per descomptat.";
  CITES.estil.barroc.src = "Wölfflin, Heinrich. *Kunstgeschichtliche Grundbegriffe*. 2a ed. Bruckmann, 1917. Introducció. https://archive.org/details/kunstgeschichtli00wluoft";
  CITES.estil.illustracio.text = "Aquestes coses són fora de l'home; l'estil és l'home mateix.";
  CITES.estil.illustracio.src = "Buffon, Georges-Louis Leclerc, comte de. *Discours sur le style*. 1753. https://fr.wikisource.org/wiki/Discours_sur_le_style";
  CITES.estil.romanticisme.text = "És per això que no hi ha temes bells ni lletjos, i que gairebé es podria establir com a axioma, des del punt de vista de l'Art pur, que no n'hi ha cap, ja que l'estil és per si sol una manera absoluta de veure les coses.";
  CITES.estil.romanticisme.src = "Flaubert, Gustave. Carta a Louise Colet, 16 de gener de 1852. Dins *Correspondance*, vol. 2, carta 303. Consultat el 20 de desembre de 2026. https://fr.wikisource.org/wiki/Correspondance_de_Gustave_Flaubert/Tome_2/0303";
  CITES.estil.modernitat.text = "L’estil és expressió del seu temps; canvia quan canvien els sentiments dels homes.";
  CITES.estil.modernitat.src = "Wölfflin, Heinrich. *Renaissance und Barock*. 1888. 3a ed. https://archive.org/details/renaissanceundb00wlgoog";
  CITES.estil.avantguardes.text = "Així va néixer Dadà, d'una necessitat d'independència, d'una desconfiança envers la unitat. Els qui són amb nosaltres conserven la seva llibertat. No reconeixem cap teoria. Ja en tenim prou, d'acadèmies cubistes i futuristes: laboratoris d'idees formals.";
  CITES.estil.avantguardes.src = "Tzara, Tristan. “Manifeste Dada 1918.” *Dada*, núm. 3 (1918). Consultat el 20 de desembre de 2026. https://391.org/manifestos/1918-dada-manifesto-tristan-tzara/";
  CITES.estil.contemporani.text = "Però l'estil és, per damunt de tot, un sistema de formes amb una qualitat i una expressió significativa a través del qual es fan visibles la personalitat de l'artista i la visió general d'un grup. És també un vehicle d'expressió dins del grup, que comunica i fixa certs valors de la vida religiosa, social i moral mitjançant la suggestió emocional de les formes.";
  CITES.estil.contemporani.src = "Schapiro, Meyer. “Style.” Dins *Anthropology Today: An Encyclopedic Inventory*, editat per A. L. Kroeber, 287. University of Chicago Press, 1953. Consultat el 20 de desembre de 2026. https://monoskop.org/images/8/8f/Schapiro_Meyer_1953_Style.pdf";
  CITES.estil.present.text = "Podríem dir que el «gust» és el coneixement abstracte i moralitzat, mentre que l'«estil» n'és l'expressió visual.";
  CITES.estil.present.src = "Chayka, Kyle. “Style Is an Algorithm.” *Racked*, 17 d’abril de 2018. Consultat el 20 de desembre de 2026. https://www.vox.com/2018/4/17/17219166/fashion-style-algorithm-amazon-echo-look";
  CITES.geni.antiguitat.text = "Perquè no diuen aquestes coses per art, sinó per influència divina; ja que, si haguessin après plenament per art a parlar d’una mena de tema, sabrien parlar de tots. I per aquesta raó Déu pren l’enteniment a aquests homes i se’n serveix com a ministres seus, igual que fa amb els endevins i els vidents divins, perquè nosaltres, que els escoltem, sapiguem que no són ells els qui pronuncien aquestes paraules de tan gran valor, quan estan fora de si, sinó que és Déu mateix qui parla i se’ns adreça a través d’ells.";
  CITES.geni.antiguitat.src = "Plató. *Ió*, 534c–d.";
  CITES.geni.medieval.text = "Crear no pot ser una acció pròpia sinó de Déu sol.";
  CITES.geni.medieval.src = "Tomàs d’Aquino. *Summa theologiae*. 1265–1274. I, q. 45, a. 5. https://www.corpusthomisticum.org/sth1044.html";
  CITES.geni.renaixement.text = "Només Filippo va dir que es podia voltar sense tanta fusta, sense pilars ni terra, amb molta menys despesa que tots aquells arcs, i amb gran facilitat sense armadura. [...] Per la qual cosa, després d'haver-lo fet fora diverses vegades, i com que al final no se'n volia anar, els uixers el van treure en pes de la sala d'audiència, tenint-lo del tot per boig. [...] Els cònsols es van quedar a la sala confosos, tant pels procediments complicats dels primers mestres com per l'últim, el de Filippo, que els semblava una ximpleria. Els semblava que complicava l'obra amb dues coses: la primera, fer-la doble, cosa que hauria suposat un pes enorme i desmesurat; la segona, fer-la sense armadura. Filippo, per la seva banda, que havia dedicat tants anys a l'estudi per aconseguir aquesta obra, no sabia què fer, i diverses vegades va estar temptat d'anar-se'n de Florència.";
  CITES.geni.renaixement.src = "Vasari, Giorgio. “Filippo Brunelleschi.” Dins *Le vite de’ più eccellenti pittori, scultori, et architettori*. Florència, 1568.";
  CITES.geni.barroc.text = "No es pot dir qui va ser més fútil, si Apel·les o Albrecht Dürer: l'un volia compondre una figura a partir de proporcions geomètriques; l'altre, prenent les millors parts de rostres diversos per fer-ne un d'excel·lent. […] No és que no cregui que un pintor pugui fer un rostre més bell que cap que hagi existit mai; però ho ha de fer per una mena de gràcia inspirada (com el músic que compon una melodia excel·lent), i no pas seguint una regla.";
  CITES.geni.barroc.src = "Bacon, Francis. “Of Beauty.” Dins *The Essays or Counsels, Civil and Moral*. 1625. Consultat el 20 de desembre de 2026. https://www.gutenberg.org/ebooks/575";
  CITES.geni.illustracio.text = "El geni és el talent que dóna la regla a l'art. Atès que el talent, com a facultat productiva innata de l'artista, pertany ell mateix a la naturalesa, hom podria expressar-ho també dient: el geni és la capacitat mental innata mitjançant la qual la naturalesa dóna la regla a l'art.";
  CITES.geni.illustracio.src = "Kant, Immanuel. *Crítica de la facultat de jutjar*. 1790. § 46.";
  CITES.geni.romanticisme.text = "Què és la poesia? És una pregunta tan propera a què és un poeta?, que la resposta a l’una està implicada en la solució de l’altra. Perquè és una distinció que resulta del mateix geni poètic, que sosté i modifica les imatges, els pensaments i les emocions de la ment del poeta.";
  CITES.geni.romanticisme.src = "Coleridge, Samuel Taylor. *Biographia Literaria*. Londres, 1817. Cap. 14.";
  CITES.geni.modernitat.text = "L'originalitat precoç és una de les característiques del geni; però precisament perquè el geni és una neurosi, una circumstància accidental el pot provocar fins i tot a una edat relativament tardana.";
  CITES.geni.modernitat.src = "Lombroso, Cesare. *The Man of Genius*. Londres, 1891. https://www.gutenberg.org/ebooks/50539";
  CITES.geni.avantguardes.text = "Però nosaltres, que no hem fet cap esforç per filtrar, que en les nostres obres ens hem convertit en simples receptacles de tants ecos, en modestos aparells enregistradors. Nosaltres no tenim cap talent.";
  CITES.geni.avantguardes.src = "Breton, André. *Manifeste du surréalisme*. Sagittaire, 1924. https://www.ubu.com/papers/breton_surrealism_manifesto.html";
  CITES.geni.contemporani.text = "La resposta a per què no hi ha hagut grans dones artistes no rau en la naturalesa del geni individual o en la seva absència, sinó en la naturalesa d'unes institucions socials determinades i en allò que prohibeixen o fomenten.";
  CITES.geni.contemporani.src = "Nochlin, Linda. “Why Have There Been No Great Women Artists?” *ARTnews*, gener de 1971. Consultat el 20 de desembre de 2026. https://www.artnews.com/art-news/retrospective/why-have-there-been-no-great-women-artists-4201/";
  CITES.geni.present.text = "Un geni és una persona amb poders mentals extraordinaris les obres o idees originals de la qual canvien la societat d’alguna manera significativa, per bé o per mal, a través de les cultures i del temps.";
  CITES.geni.present.src = "Wright, Craig. “What Can We Learn from the Secret Habits of Genius?” *Aeon*, 26 de gener de 2021. Consultat el 20 de desembre de 2026. https://aeon.co/essays/what-can-we-learn-from-the-secret-habits-of-genius";
  CITES.gust.antiguitat.text = "Uns diuen que un exèrcit de cavallers, altres que un de soldats a peu, altres que una flota de naus, és la cosa més bella sobre la terra negra; jo dic que és allò que cadascú estima.";
  CITES.gust.antiguitat.src = "Safo. Fragment 16. Segles VII-VI aC. https://en.wikipedia.org/wiki/Sappho_16";
  CITES.gust.medieval.text = "Allò que l'escriptura ofereix als qui saben llegir, la pintura ho ofereix als ignorants que la contemplen.";
  CITES.gust.medieval.src = "Gregori el Gran. *Registrum epistolarum*, 11.13. https://www.newadvent.org/fathers/360211013.htm";
  CITES.gust.renaixement.text = "Que aquesta t’agradi més que les altres, ho pot haver causat alguna cosa […]; però el judici que faràs, que una cosa sigui bella, no naixerà de l’opinió, sinó d’un discurs i d’una raó que tindràs a dins, nascuda juntament amb l’ànima.";
  CITES.gust.renaixement.src = "Alberti, Leon Battista. *De re aedificatoria*. c. 1450. Llibre IX, cap. V. Versió italiana: *Della architettura, della pittura e della statua*. https://it.wikisource.org/wiki/Della_architettura_della_pittura_e_della_statua/Della_architettura/Libro_nono_–_Cap._V";
  CITES.gust.barroc.text = "Penso que aquests sabors, olors, colors, etc., per part del subjecte en què ens sembla que resideixen, no són res més que purs noms, sinó que tenen la seva residència només en el cos sensitiu, de manera que, si s’elimina l’animal, totes aquestes qualitats queden suprimides i anihilades.";
  CITES.gust.barroc.src = "Galilei, Galileo. *Il Saggiatore*. Roma, 1623. § 48. https://it.wikisource.org/wiki/Il_Saggiatore/48";
  CITES.gust.illustracio.text = "No sembla que hi hagi cap connexió necessària entre les nostres idees plaents de bellesa i la uniformitat o regularitat dels objectes, per la naturalesa de les coses, anterior a alguna constitució de l’Autor de la nostra naturalesa, que ha fet que aquestes formes ens siguin plaents.";
  CITES.gust.illustracio.src = "Hutcheson, Francis. *An Inquiry into the Original of Our Ideas of Beauty and Virtue*. Londres, 1725, 46.";
  CITES.gust.romanticisme.text = "";
  CITES.gust.romanticisme.src = "";
  CITES.gust.modernitat.text = "Els senyals d'un preu elevat acaben sent acceptats com a trets bells dels articles cars.";
  CITES.gust.modernitat.src = "Veblen, Thorstein. *The Theory of the Leisure Class*. Nova York, 1899. https://www.gutenberg.org/ebooks/833";
  CITES.gust.avantguardes.text = "I si de moment també en les nostres línies han quedat les marques brutes del vostre «sentit comú» i del vostre «bon gust», hi tremolen ja, per primera vegada, els llampecs de la Nova Bellesa Futura.";
  CITES.gust.avantguardes.src = "Burliuk, David, Aleksei Krutxónikh, Vladímir Maiakovski i Velimir Khlébnikov. “Bufetada al gust del públic.” 1912. Consultat el 20 de desembre de 2026. https://www.marxists.org/subject/art/literature/mayakovsky/1917/slap-in-face-public-taste.htm";
  CITES.gust.contemporani.text = "El descobriment del bon gust del mal gust pot ser molt alliberador. Qui insisteix en els plaers elevats i seriosos es priva de plaer.";
  CITES.gust.contemporani.src = "Sontag, Susan. “Notes on ‘Camp.’” *Partisan Review* 31, núm. 4 (1964): 515–30. Nota 54. Consultat el 20 de desembre de 2026. https://monoskop.org/images/5/59/Sontag_Susan_1964_Notes_on_Camp.pdf";
  CITES.gust.present.text = "Volem que qui aprecia arribi als seus judicis estètics mitjançant el seu propi esforç cognitiu, i no pas deferint als experts.";
  CITES.gust.present.src = "Nguyen, C. Thi. “Autonomy and Aesthetic Engagement.” *Mind* 129, núm. 516 (2020): 1127–56. Consultat el 20 de desembre de 2026. https://doi.org/10.1093/mind/fzz054";
  CITES.novetat.antiguitat.text = "Tota innovació musical és plena de perills per a l'Estat sencer i s'hauria de prohibir.";
  CITES.novetat.antiguitat.src = "Plató. *La república*, 424c. Traduït a l’anglès per Benjamin Jowett. https://www.gutenberg.org/ebooks/1497";
  CITES.novetat.medieval.text = "La novetat presumptuosa és mare de la temeritat, germana de la superstició, filla de la lleugeresa.";
  CITES.novetat.medieval.src = "Bernat de Claravall. Carta 174, als canonges de Lió, c. 1140. Dins *Patrologia Latina*, editada per Jacques-Paul Migne, vol. 182, col. 332–36.\nBernat de Claravall. *Some Letters of Saint Bernard*, 307. https://archive.org/details/SomeLettersOfStBernard";
  CITES.novetat.renaixement.text = "El pintor farà quadres de poc mèrit si pren com a model els quadres dels altres. Però si estudia a partir de les coses naturals, donarà bon fruit.";
  CITES.novetat.renaixement.src = "Leonardo da Vinci. *The Notebooks of Leonardo da Vinci*. Editat per Jean Paul Richter. 1888. § 660. https://www.gutenberg.org/ebooks/5000";
  CITES.novetat.barroc.text = "La novetat d'aquestes coses [que jo, Galileu, vaig descobrir] va aixecar contra mi un nombre no petit de professors, com si jo hagués col·locat aquestes coses al cel amb les meves pròpies mans per trastornar la natura i capgirar les ciències. Semblaven oblidar que l'augment de les veritats conegudes estimula la investigació, l'establiment i el creixement de les arts, i no la seva disminució o destrucció.";
  CITES.novetat.barroc.src = "Galilei, Galileo. Carta a Cristina de Lorena, gran duquessa de Toscana. 1615. https://sourcebooks.fordham.edu/mod/galileo-tuscany.asp";
  CITES.novetat.illustracio.text = "Un cert grau de novetat ha de ser un dels materials de tot instrument que actuï sobre la ment; i la curiositat es barreja, més o menys, amb totes les nostres passions.";
  CITES.novetat.illustracio.src = "Burke, Edmund. *A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful*. Londres: R. and J. Dodsley, 1757. Part I, secció I. https://www.gutenberg.org/ebooks/15043";
  CITES.novetat.romanticisme.text = "Donem cops de martell a les teories, les poètiques i els sistemes. Enderroquem aquest vell guix que emmascara la façana de l'art! No hi ha regles ni models.";
  CITES.novetat.romanticisme.src = "Hugo, Victor. Prefaci a *Cromwell*. 1827. https://fr.wikisource.org/wiki/Cromwell_-_Pr%C3%A9face";
  CITES.novetat.modernitat.text = "Per a la filosofia dialèctica no hi ha res definitiu, absolut, sagrat. Revela el caràcter transitori de tot i en tot; res no pot subsistir davant seu excepte el procés ininterromput del devenir i del perir, de l’ascens sense fi d’allò inferior a allò superior.";
  CITES.novetat.modernitat.src = "Engels, Friedrich. *Ludwig Feuerbach und der Ausgang der klassischen deutschen Philosophie*. 1886. Cap. I. Versió anglesa: https://www.marxists.org/archive/marx/works/1886/ludwig-feuerbach/ch01.htm";
  CITES.novetat.avantguardes.text = "Inventar un sistema filosòfic contra els ja preestablerts, els uns damunt els altres, dintre les metafísiques és una solució. No dintre de la Vida. —La reflexió severa del filòsof que estima rarament perquè coneix el fons del fons de l’home, contradiu la veritat, que no pot existir si no és formosa: però el Poeta viu, i no hi ha cap sistema que valgui una conjura del Poeta";
  CITES.novetat.avantguardes.src = "Salvat-Papasseit, Joan. “Contra els poetes amb minúscula: primer manifest català futurista.” Barcelona, 1920.";
  CITES.novetat.contemporani.text = "Suposem que algú volgués copiar Las Meninas purament i simplement. Arribaria un moment, si fos jo qui hagués emprès aquesta tasca, en què em diria: “Què passaria si mogués aquella figura una mica cap a la dreta o cap a l’esquerra? Aleshores ja no serien Las Meninas tal com apareixen al quadre de Velázquez... serien les meves Meninas”";
  CITES.novetat.contemporani.src = "Picasso, Pablo. Conversa amb Jaime Sabartés. Citat a Bernard Ceysson, “La copie destructive.” *Revue de l’art*, núm. 21 (1973): 20.";
  CITES.novetat.present.text = "Des de la nostra perspectiva, els científics s’assemblen molt als artistes. Seleccionen activament experiments a la recerca de lleis simples però noves que comprimeixin la història d’observacions resultant. En particular, la creativitat dels pintors, ballarins, músics, matemàtics purs i físics es pot veure com un simple subproducte del nostre marc de curiositat basat en l’impuls del progrés de compressió. Tots ells intenten crear dades noves però no aleatòries ni arbitràries, amb regularitats sorprenents i prèviament desconegudes. Per exemple, molts físics inventen experiments per crear dades governades per lleis prèviament desconegudes que permeten comprimir encara més les dades. D’altra banda, molts artistes combinen objectes coneguts d’una manera subjectivament nova, de manera que la descripció subjectiva del resultat per part de l’observador és més curta que la suma de les longituds de les descripcions de les parts, gràcies a alguna regularitat, prèviament inadvertida, que les parts comparteixen";
  CITES.novetat.present.src = "Schmidhuber, Jürgen. “Driven by Compression Progress: A Simple Principle Explains Essential Aspects of Subjective Beauty, Novelty, Surprise, Interestingness, Attention, Curiosity, Creativity, Art, Science, Music, Jokes.” Dins *Anticipatory Behavior in Adaptive Learning Systems*, editat per Giovanni Pezzulo, Martin V. Butz, Olivier Sigaud i Gianluca Baldassarre, 48–76. Springer, 2009. Consultat el 20 de desembre de 2026. https://doi.org/10.1007/978-3-642-02565-5_4";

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
  const MEMBERS = ["Alba Salvador Basora", "Noa Romero González", "Ariadna Cometti Marquet", "Lucia Queija Aguilar", "Adrià Molina Rodríguez", "Anna Maria Hemaia"];

  return { UI, ERAS, FRAMES, CONCEPTS, DEFS, CITES, LOREM, SOURCE, MEMBERS };
})();
