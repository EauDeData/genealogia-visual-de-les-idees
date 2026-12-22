/* =====================================================================
   Producte digital 2 · Genealogia digital — CONFIGURACIÓ EDITABLE
   ---------------------------------------------------------------------
   Tots els textos de les fitxes són còpies literals de la documentació
   del grup («Taula i justificació»). Cada cita porta la seva procedència.
   - Per canviar la rellevància d'una època en una relació temporal,
     modifiqueu el número `level` (0 = absent, 1 = feble, 2 = moderada,
     3 = forta).
   - Per canviar una galeria, editeu la llista d'identificadors Wikidata
     (Q…). Qualsevol obra de data/artworks.json amb imatge és vàlida.
   ===================================================================== */

window.P2 = (function () {
  "use strict";

  /* Procedències (per no repetir-les a cada cita) */
  const T = (concepte, columna) => `«Taula», ${concepte}: ${columna}`;
  const F3 = (concepte, apartat) => `«Fase 3», ${concepte}: ${apartat}`;
  const J = (concepte) => `«Justificació», ${concepte}`;

  /* Bibliografia de la documentació, en estil Chicago: *…* és cursiva i \n separa dues referències */
  const BIB = {
    duro: "Duro, Paul. “Why Imitation, and Why Global?” *Art History* 37, núm. 4 (2014): 606–27. Consultat el 20 de desembre de 2026. https://doi.org/10.1111/1467-8365.12106",
    hsu: "Hsü, Ginger Cheng-chi. “Imitation and Originality, Theory and Practice.” Dins *A Companion to Chinese Art*, editat per Martin J. Powers i Katherine R. Tsiang. Wiley, 2015. Consultat el 20 de desembre de 2026. https://doi.org/10.1002/9781118885215.ch14",
    niu: "Niu, Weihua, i Robert J. Sternberg. “The Philosophical Roots of Western and Eastern Conceptions of Creativity.” *Journal of Theoretical and Philosophical Psychology* 26, núm. 1–2 (2006): 18–38. Consultat el 20 de desembre de 2026. https://doi.org/10.1037/h0091265",
    schmidhuber: "Schmidhuber, Jürgen. “Driven by Compression Progress: A Simple Principle Explains Essential Aspects of Subjective Beauty, Novelty, Surprise, Interestingness, Attention, Curiosity, Creativity, Art, Science, Music, Jokes.” Dins *Anticipatory Behavior in Adaptive Learning Systems*, editat per Giovanni Pezzulo, Martin V. Butz, Olivier Sigaud i Gianluca Baldassarre, 48–76. Springer, 2009. Consultat el 20 de desembre de 2026. https://doi.org/10.1007/978-3-642-02565-5_4",
    ginsborg: "Ginsborg, Hannah. “Kant’s Aesthetics and Teleology.” Dins *The Stanford Encyclopedia of Philosophy*, editat per Edward N. Zalta. Edició de la tardor de 2011. Consultat el 20 de desembre de 2026. https://plato.stanford.edu/archives/fall2011/entries/aesthetic-judgment/",
    gracyk: "Gracyk, Theodore. “Hume’s Aesthetics.” Dins *The Stanford Encyclopedia of Philosophy*, editat per Edward N. Zalta. Edició de la tardor de 2018. Consultat el 20 de desembre de 2026. https://plato.stanford.edu/archives/fall2018/entries/hume-aesthetics/",
    pappas: "Pappas, Nickolas. “Plato’s Aesthetics.” Dins *The Stanford Encyclopedia of Philosophy*, editat per Edward N. Zalta. Edició de la primavera de 2012. Consultat el 20 de desembre de 2026. https://plato.stanford.edu/archives/spr2012/entries/plato-aesthetics/",
    saito: "Saito, Yuriko. “Aesthetics of the Everyday.” Dins *The Stanford Encyclopedia of Philosophy*, editat per Edward N. Zalta. 2021. Consultat el 20 de desembre de 2026. https://plato.stanford.edu/entries/aesthetics-of-everyday/",
    sartwell: "Sartwell, Crispin. “Beauty.” Dins *The Stanford Encyclopedia of Philosophy*, editat per Edward N. Zalta. Edició de la tardor de 2018. Consultat el 20 de desembre de 2026. https://plato.stanford.edu/archives/fall2018/entries/beauty/",
    danto: "Danto, Arthur C. *The Abuse of Beauty: Aesthetics and the Concept of Art*. Open Court, 2003.",
    shiner: "Shiner, Larry. *The Invention of Art: A Cultural History*. University of Chicago Press, 2001.",
    kristeller: "Kristeller, Paul Oskar. “The Modern System of the Arts: A Study in the History of Aesthetics (I & II).” *Journal of the History of Ideas* 12, núm. 4 (1951): 496–527; 13, núm. 1 (1952): 17–46. Consultat el 20 de desembre de 2026. https://www.jstor.org/stable/2707688",
    beardsley: "Beardsley, Monroe C. “On the Creation of Art.” *The Journal of Aesthetics and Art Criticism* 23, núm. 3 (1965): 291–304.",
    nimmer: "Nimmer, David. “Authorship and Originality.” *Houston Law Review* 38, núm. 1 (2001): 1, 167–80.",
    ede: "Ede, Lisa, i Andrea A. Lunsford. “Collaboration and Concepts of Authorship.” *PMLA* 116, núm. 2 (2001): 354–69. Consultat el 20 de desembre de 2026. https://doi.org/10.1632/pmla.2001.116.2.354",
    foucault: "Foucault, Michel. “Authorship: What Is an Author?” *Screen* 20, núm. 1 (1979): 13–34. Consultat el 20 de desembre de 2026. https://doi.org/10.1093/screen/20.1.13",
    levinson: "Levinson, Jerrold. “Artistic Worth and Personal Taste.” *The Journal of Aesthetics and Art Criticism* 68, núm. 3 (2010): 225–33.",
    lloret: "López Lloret, Jorge. “Belleza, probabilidad y adaptación en la estética de Francis Hutcheson.” *Pensamiento. Revista de Investigación e Información Filosófica* 76, núm. 292 (2021): 1493–516. Consultat el 20 de desembre de 2026. https://doi.org/10.14422/pen.v76.i292.y2020.007",
    hoyer: "Hoyer, Wayne D., i Nicola E. Stokburger-Sauer. “The Role of Aesthetic Taste in Consumer Behavior.” *Journal of the Academy of Marketing Science* 40, núm. 1 (2012): 167–80. Consultat el 20 de desembre de 2026. https://doi.org/10.1007/s11747-011-0269-y",
    coll: "Ballester Coll, Rafel. “El arte y el artista: concepto y definiciones.” S. d.",
    moretti: "Moretti, Giampiero. *El genio*. Traduït per Juan Antonio Méndez. La Balsa de la Medusa 208. Antonio Machado Libros, 2016.",
    galeano: "Galeano Molina, Kimberly. “La figura del genio como construcción ideológica: una lectura crítica desde Adorno y Platón.” *Escritos* 33, núm. 71 (2026): 1–13. Consultat el 20 de desembre de 2026. https://doi.org/10.18566/escr.v33n71.a04",
    davila: "Martín Dávila, Virginia. “El genio en tela de juicio: perspectivas sobre la concepción del artista de finales del siglo XIX.” *Nexo: Revista Intercultural de Arte y Humanidades*, núm. 15 (2018). Consultat el 20 de desembre de 2026. https://iehcan.com/wp-content/uploads/2019/01/1.-EL-GENIO-EN-TELA-DE-JUICIO.-PERSPECTIVAS-SOBRE-LA-CONCEPCI%C3%93N-DEL-ARTISTA-DE-FINALES-DEL-SIGLO-XIX..pdf",
    krauss: "Krauss, Rosalind E. *La originalidad de la vanguardia y otros mitos modernos*. Traduït per Adolfo Gómez Cedillo. Alianza, 1996.",
    freitag: "Freitag, Vanessa. “Entre arte y artesanía: elementos para pensar el oficio artesanal en la actualidad.” *El Artista*, núm. 11 (2014): 129–43.",
    valles: "Vallès i Rovira, Isidre. “L’artesania i l’art: un procés històric de discriminació socio-objectual.” *D’art* (1987): 13–36.",
    eco: "Eco, Umberto. *La definición del arte*. Martínez Roca, 1970.",
    vasari: "Vasari, Giorgio. *Le vite de’ più eccellenti architetti, pittori, et scultori italiani*. Florència, 1550.",
    wolfflin: "Wölfflin, Heinrich. *Kunstgeschichtliche Grundbegriffe*. Bruckmann, 1915.",
    schapiro: "Schapiro, Meyer. “Style.” Dins *Anthropology Today: An Encyclopedic Inventory*, editat per A. L. Kroeber, 287–312. University of Chicago Press, 1953.",
    gombrich: "Gombrich, Ernst H. *Art and Illusion: A Study in the Psychology of Pictorial Representation*. Pantheon Books, 1960.\nGombrich, Ernst H. “Style.” 1968. *Oxford Art Online*.",
    goodman: "Goodman, Nelson. “The Status of Style.” *Critical Inquiry* 1, núm. 4 (1975): 799–811.",
    joyeux: "Joyeux-Prunel, Béatrice. “Style, Nonetheless. Eight Good Reasons to Reject the Notion of Style; Three Reasons to Use It Nonetheless.” *Artl@s Bulletin* 13, núm. 2 (2024). Consultat el 20 de desembre de 2026. https://docs.lib.purdue.edu/artlas/vol13/iss2",
    bourdieu: "Bourdieu, Pierre. *Las reglas del arte: génesis y estructura del campo literario*. Anagrama, 1995.",
    fealdad: "Eco, Umberto, ed. *Historia de la fealdad*. Lumen, 2007.",
    belleza: "Eco, Umberto, ed. *Historia de la belleza*. Lumen, 2004.",
  };

  /* Èpoques (les mateixes que el producte 1) */
  const ERAS = [
    { id: "antiguitat", name: "Antiguitat Clàssica", yr: "s. VIII aC – 476" },
    { id: "medieval", name: "Època Medieval", yr: "476 – 1400" },
    { id: "renaixement", name: "Renaixement", yr: "1400 – 1600" },
    { id: "barroc", name: "Revolució Científica i Barroc", yr: "1600 – 1750" },
    { id: "illustracio", name: "Il·lustració i Neoclassicisme", yr: "1750 – 1800" },
    { id: "romanticisme", name: "Romanticisme i Realisme", yr: "1800 – 1860" },
    { id: "modernitat", name: "Modernitat", yr: "1860 – 1905" },
    { id: "avantguardes", name: "Avantguardes", yr: "1905 – 1945" },
    { id: "contemporani", name: "Art Contemporani", yr: "1945 – 2010" },
    { id: "present", name: "Present", yr: "2010 – actualitat" },
  ];

  const LEVELS = ["Absent", "Feble", "Moderada", "Forta"];

  /* ------------------------------------------------------------------
     NODES. `x`,`y` surten de layout.py (networkx); aquí només el contingut.
     ------------------------------------------------------------------ */
  const NODES = {
    art: {
      label: "Art",
      sub: ["Artesania", "Tècnica", "Intenció", "Significat"],
      quotes: [
        { h: "Significat actual", text: "L’art és una activitat creativa capaç de produir obres que generen una expèriencia. No es limita a uns materials, tècniques o cànons de bellesa determinants (sobre tot en la actualitat), sinó que engloba múltiples formes d’expressió.", src: T("Art", "Significat actual") },
        { h: "Tensió teòrica", text: "Debat actual sobre què determina que una creació sigui artística (la bellesa, la tècnica, la intenció, el significat…). També hi ha tensió entre l’art i artesania, perquè totes dues poden implicar habilitat manual, coneixement tècnic i creativitat.", src: T("Art", "Tensió teòrica") },
        { h: "Tensió històrica", text: "La diferenciació entre art i artesania s’ha anat construint històricament. L’artesania s’ha associat tradicionalment a l’ofici, mentre que l’art s’ha vinculat a la creació individual, al valor estètic i intel·lectual.", src: T("Art", "Tensió històrica") },
      ],
      bib: ["shiner", "kristeller", "eco", "coll", "freitag", "valles"],
    },
    bellesa: {
      label: "Bellesa",
      sub: ["Bellesa ideal (Plató)", "Concinnitas (Alberti)", "Sublimació (Kant)", "Lleig i grotesc"],
      quotes: [
        { h: "Significat actual", text: "Finalment, en l’actualitat, el concepte de bellesa s’entén com una concepció plural i desentralitzada, per tant com un concepte subjectiu, amb interès per la quotidianitat i amb una valoració diferent de lo bell sense arribar a ser sublime.", src: F3("Bellesa", "Què canvia?") },
        { h: "Tensió teòrica", text: "Propietat Intrinsica, objectiva VS propietat subjectiva. Bellessa versus sublimació (Kant).", src: T("Bellesa", "Tensió teòrica") },
        { h: "Què es manté?", text: "En primer lloc, continua existint una relació entre bellesa, harmonia i perfecció, especialment a través de la influència del pensament clàssic i amb el concepte desenvolupat de Leon Battista Alberti.", src: F3("Bellesa", "Què es manté?") },
      ],
      bib: ["pappas", "gracyk", "ginsborg", "sartwell", "saito", "danto"],
    },
    novetat: {
      label: "Novetat",
      sub: ["Originalitat", "Imitació (mimesi)", "Creació", "Recontextualització"],
      quotes: [
        { h: "Significat actual", text: "Entesa com a recontextualització. No exigeix crear des del buit, sinó agafar estructures o models existents (imitació) i posar-los en un nou marc visual o conceptual (originalitat).", src: T("Novetat", "Significat actual") },
        { h: "Tensió teòrica", text: "Oposició entre la visió occidental (originalitat com a invenció espontània ex-nihilo) i la visió oriental xinesa, basada en la renovació contínua i la connexió entre allò vell i allò nou.", src: T("Novetat", "Tensió teòrica") },
        { h: "Tensió històrica", text: "Transició des de la mimesi de la natura o producció sota el dogma religiós sense creació humana (ex-nihilo) cap a la modernitat, on s'imposa l'agència de l'autor, el criteri de novetat i utilitat i el copyright.", src: T("Novetat", "Tensió històrica") },
      ],
      bib: ["duro", "hsu", "niu", "schmidhuber", "beardsley", "krauss"],
    },
    geni: {
      label: "Geni",
      sub: ["Ingenium", "Imaginació", "Inspiració", "Originalitat", "Autoria"],
      quotes: [
        { h: "Significat actual", text: "Actualment, el geni s'entén com un individu amb una capacitat creativa excepcional i capaç d’aportar nous coneixements o fomentar la reflexió sobre conceptes artístics, a més d’inventar coses noves i admirables", src: T("Geni", "Significat actual") },
        { h: "Tensió teòrica", text: "La tensió es troba en si el geni és una persona amb una capacitat creativa innata o si es una figura construida socialment, culturalment i ideològicament. També qüestiona si el valor d’una obra depèn del talent individual o de factors com el context, les característiques formals i les institucions artístiques.", src: T("Geni", "Tensió teòrica") },
        { h: "Què canvia?", text: "Al renaixement el geni és la persona amb la capacitat de materialitzar “l’ingenium”; la idea de geni ajuda a entendre la singularitat del artista. Passa a ser una perspectiva més centrada en la persona.", src: F3("Geni", "Què canvia?") },
      ],
      bib: ["moretti", "galeano", "davila", "foucault", "ede", "nimmer"],
    },
    estil: {
      label: "Estil",
      splits: ["estilE", "estilA"],
      sub: ["Maniera", "Ingenium", "Rol social", "Formalisme"],
      quotes: [
        { h: "Significat actual", text: "L'estil és el conjunt de característiques formals, tècniques, visuals, culturals i expressives que permeten identificar una obra d'art, un artista, una escola o una època determinada. Actualment s'entén com un concepte flexible i plural que no solament serveix per classificar i perioditzar la història de l'art, sinó també per interpretar les intencions simbòliques i el context de les obres", src: T("Estil", "Significat actual") },
        { h: "Tensió teòrica", text: "L'estil s'analitza des de diferents nivells d'observació: l'estil de l'artista (individual, com Caravaggio), l'estil de l'època (col·lectiu, com el Barroc) i l'estil cultural o geogràfic (regional, com l'estil a l'Àsia). La tensió principal es troba entre considerar l'estil com una expressió individual de l'artista (lligada a la maniera i l'ingenium) o com una manifestació col·lectiva d'una cultura o societat.", src: T("Estil", "Tensió teòrica") },
        { h: "Tensió històrica", text: "Durant el Renaixement, Giorgio Vasari va relacionar per primer cop l'estil amb la maniera i l'ingenium, entès com la manera personal i el talent individual d'un artista. Als segles XVIII i XIX, es va convertir en una eina per classificar i perioditzar la història de l'art per moviments. Al segle XX, autors com Wölfflin, Schapiro (que hi introdueix el rol social), Gombrich i Goodman van ampliar el concepte incorporant-hi perspectives formalistes, estructures socials, esquemes mentals i funcions simbòliques", src: T("Estil", "Tensió històrica") },
      ],
      bib: ["vasari", "wolfflin", "schapiro", "gombrich", "goodman", "joyeux"],
    },
    estilE: {
      label: "Estil (època)",
      group: "estil",
      sub: ["Periodització", "Formalisme", "Rol social", "Estil regional / cultural"],
      quotes: [
        { h: "Tensió teòrica", text: "La tensió principal es troba entre considerar l'estil com una expressió individual de l'artista (lligada a la maniera i l'ingenium) o com una manifestació col·lectiva d'una cultura o societat.", src: T("Estil", "Tensió teòrica") },
        { h: "Què canvia?", text: "De la signatura individual a l'estil d'època: Es passa de la noció renaixentista de la maniera o ingenium (centrada en el gest, el talent o la mà individual de l'artista) a l'ús de l'estil com una eina per classificar i perioditzar grans moviments culturals col·lectius (com el Gòtic, el Barroc o el Neoclassicisme) durant els segles XVIII i XIX", src: F3("Estil", "Què canvia?") },
        { h: "Conseqüències", text: "Desconstrucció de les categories rantes: Es pren consciència que els \"estils d'època\" (com el Barroc o el Gòtic) són construccions historiogràfiques útils però artificials, les quals cal utilitzar sense simplificar la diversitat real d'un període", src: F3("Estil", "Conseqüències") },
      ],
      bib: ["wolfflin", "schapiro", "gombrich", "goodman", "joyeux"],
    },
    estilA: {
      label: "Estil (artista)",
      group: "estil",
      sub: ["Maniera", "Ingenium", "Identitat artística"],
      gallery: "estilArtista",
      quotes: [
        { h: "Tensió històrica", text: "Durant el Renaixement, Giorgio Vasari va relacionar per primer cop l'estil amb la maniera i l'ingenium, entès com la manera personal i el talent individual d'un artista.", src: T("Estil", "Tensió històrica") },
        { h: "Què es manté?", text: "Naturalesa dual: Es manté la seva capacitat d'actuar com a pont entre la dimensió individual (la signatura i identitat visual d'un artista com Caravaggio) i la dimensió col·lectiva (els cànons visuals d'un moviment com el Barroc o d'una regió com l'Àsia)", src: F3("Estil", "Què es manté?") },
      ],
      bib: ["vasari", "gombrich"],
    },
    gust: {
      label: "Gust",
      splits: ["gustM", "gustP"],
      sub: ["Subjectivitat", "Objectivitat", "Distinció social"],
      quotes: [
        { h: "Significat actual", text: "El gust és la capacitat de percebre de forma estètica quelcom. Es tracta d’una capacitat subjectiva que depèn del context, experiències personals, sensibilitat i context.", src: T("Gust", "Significat actual") },
        { h: "Tensió teòrica", text: "El gust subjectiu i el gust objectiu. La capacitat individual de resposta, depèn de les prefèrencies i experiències personals i l’existència de criteris que permeten valorar aquesta resposta més enllà de la preferència immediata. Respectivament", src: T("Gust", "Tensió teòrica") },
        { h: "Tensió històrica", text: "El gust passa a ser estudiat com una capacitat que es pot educar i perfeccionar (per tant, es canviant) i no un apreferència individual.", src: T("Gust", "Tensió històrica") },
      ],
      bib: ["levinson", "lloret", "hoyer", "gracyk"],
    },
    gustM: {
      label: "Gust de masses",
      group: "gust",
      sub: ["Objectivitat", "Sensus communis", "Distinció social", "Capital cultural"],
      quotes: [
        { h: "Segles XIX i XX", text: "Gust comença a considerar-se una pràctica influïda per les condicions socials → Bourdieu: relaciona el gust amb el capital cultural (habitus, educació i posició socioeconòmica)", src: F3("Gust", "Què canvia? (s. XIX i XX)") },
        { h: "Conseqüències", text: "Gust es converteix en mecanisme de distinció social → poden expressar identita a un grup (poden classificar persone i generar desigualtats)", src: F3("Gust", "Conseqüències (s. XIX i XX)") },
        { h: "Segle XVIII", text: "Kant: sensus communis (judicis de gust son subjectius pero amb intenció de ser reconeguts)", src: F3("Gust", "Què canvia? (s. XVIII)") },
      ],
      bib: ["bourdieu", "hoyer"],
    },
    gustP: {
      label: "Gust particular",
      group: "gust",
      sub: ["Subjectivitat", "Preferència personal", "Perfeccionament"],
      quotes: [
        { h: "Què es manté?", text: "La capacitat individual de desenvolupar preferències estètiques (estan condicionades de les experiències familiars, educació i entorn)", src: F3("Gust", "Què es manté? (s. XIX i XX)") },
        { h: "Època contemporània", text: "Manté les preferències individuals (una persona pot perfeccionar el seu gust sense haver de renunciar les seves preferències)", src: F3("Gust", "Què es manté? (contemporània)") },
        { h: "Segle XVIII", text: "Atenció de la bellesa passa de la propietat de l’objecte a l’experiència del subjecte que l’interpreta i el valora (gust: experiència individual en relació a les emocions)", src: F3("Gust", "Què canvia? (s. XVIII)") },
      ],
      bib: ["levinson", "gracyk"],
    },
  };

  const GROUPS = {
    estil: { label: "Estil", members: ["estilE", "estilA"], collapsible: true },
    gust: { label: "Gust", members: ["gustM", "gustP"], collapsible: true },
  };

  /* ------------------------------------------------------------------
     RELACIONS
     kind: "solid" | "strong" | "dotted" | "temporal"
     requires: només es mostra si el grup està desdoblat (true) o unit (false).
     Una aresta cap a un subnode (p. ex. estilA) va al node del grup quan aquest està unit.
     ------------------------------------------------------------------ */
  const EDGES = [
    {
      id: "art-bellesa", from: "art", to: "bellesa", kind: "solid",
      label: "L’art té com a objectiu produir bellesa",
      gallery: "artBellesa",
      quotes: [
        { text: "Inicialment, l'art es relacionava principalment amb la representació de la bellesa ideal, l'harmonia i la perfecció formal. Tanmateix, amb el pas del temps, aquests criteris deixen de ser universals i comencen a conviure amb altres maneres d'entendre l'experiència estètica.", src: F3("Bellesa", "Conseqüències") },
        { text: "Durant el gotic tardiu, als paisos baixos, la bellesa s instrumentalitza per destacar lo lleig i grotesc; lo lleig té una funcionalitat per donar contrastos a lo bell, per tant lo lleig és una part instrumental de lo bell.", src: T("Bellesa", "Transformacions històriques relacionades") },
      ],
      bib: ["danto", "belleza", "fealdad"],
    },
    {
      id: "art-novetat", from: "art", to: "novetat", kind: "temporal",
      label: "L’art busca innovar",
      eras: {
        antiguitat: { level: 1, quotes: [{ text: "Mimesi aristotèlica i dogma religiós.", src: T("Novetat", "Punts històrics de divergència") }] },
        medieval: { level: 0, quotes: [{ text: "Transició des de la mimesi de la natura o producció sota el dogma religiós sense creació humana (ex-nihilo) cap a la modernitat", src: T("Novetat", "Tensió històrica") }] },
        renaixement: { level: 2, quotes: [{ text: "Renaixement: Transformació en la figura de l’artista i el seu paper social.", src: T("Art", "Punts històrics de divergència") }, { text: "Renaixement: Importància individualització, associa amb idea singularitat de l’artista i capacitat. Diferencia artista i artesà", src: T("Geni", "Punts històrics de divergència") }] },
        barroc: { level: 1, quotes: [] },
        illustracio: { level: 1, quotes: [] },
        romanticisme: { level: 3, quotes: [{ text: "s. XIX: Naixement de l'originalitat individual i el copyright", src: T("Novetat", "Punts històrics de divergència") }, { text: "Romanticisme: associa amb inspiració, originalitat i talent per crear i innovar", src: T("Geni", "Punts històrics de divergència") }] },
        modernitat: { level: 3, quotes: [{ text: "Segle XIX: Apareix la fotografia i amb ella un qüestionament de la funció tradicional de la pintura.", src: T("Art", "Punts històrics de divergència") }, { text: "L'aparició de la classe mitjana al segle XIX va modificar el sistema tradicional de comandes (església, noblesa), obligant els artistes a buscar noves formes d'expressió per cridar l'atenció d'un nou públic", src: F3("Art", "Per què es produeix?") }] },
        avantguardes: { level: 3, quotes: [{ text: "Segle XX: Avantguardes. Trenquen amb els cànons tradicionals de representació, bellesa i creació.", src: T("Art", "Punts històrics de divergència") }, { text: "Revalorització de l'originalitat i la innovació: Es prioritza el valor de la novetat, la capacitat d'innovar i l'expressió personal per sobre de l'adhesió a regles o preceptes acadèmics", src: F3("Art", "Conseqüències") }] },
        contemporani: { level: 2, quotes: [{ text: "Recontextualització (Picasso, Ai Weiwei)", src: T("Novetat", "Punts històrics de divergència") }, { text: "Segle XX: qüestiona si art es resultat de creativitat de l’individu (autoria), i idea d’originalitat absoluta (Marcel Duchamp i Piero Manzoni)", src: T("Geni", "Punts històrics de divergència") }] },
        present: { level: 2, quotes: [{ text: "Entesa com a recontextualització. No exigeix crear des del buit, sinó agafar estructures o models existents (imitació) i posar-los en un nou marc visual o conceptual (originalitat).", src: T("Novetat", "Significat actual") }] },
      },
      bib: ["krauss", "niu", "duro"],
    },
    {
      id: "geni-novetat", from: "geni", to: "novetat", kind: "solid",
      label: "El geni té la capacitat d’aportar valor epistèmic",
      quotes: [
        { text: "Actualment, el geni s'entén com un individu amb una capacitat creativa excepcional i capaç d’aportar nous coneixements o fomentar la reflexió sobre conceptes artístics, a més d’inventar coses noves i admirables", src: T("Geni", "Significat actual") },
        { text: "Romanticisme: associa amb inspiració, originalitat i talent per crear i innovar", src: T("Geni", "Punts històrics de divergència") },
      ],
      bib: ["moretti", "galeano", "krauss"],
    },
    {
      id: "geni-estilA", from: "geni", to: "estilA", kind: "solid",
      label: "Maniera i ingenium",
      quotes: [
        { text: "Durant el Renaixement, Giorgio Vasari va relacionar per primer cop l'estil amb la maniera i l'ingenium, entès com la manera personal i el talent individual d'un artista.", src: T("Estil", "Tensió històrica") },
      ],
      bib: ["vasari", "moretti"],
    },
    {
      id: "gust-bellesa", from: "gust", to: "bellesa", kind: "dotted", requires: { gust: false },
      label: "Gust i bellesa",
      quotes: [
        { text: "Gust com a pas previ a la bellesa subjectiva o com a condició necessària (però no condició suficient) per a la bellesa.", src: T("Bellesa", "Conceptes relacionats") },
        { text: "Bellesa i gust: Relativitat subjectiva i evolució del concepte de gust: tradicionalment el gust es reconeixia com la capacitat d’apreciar la bellesa de forma objectiva, és a dir, segons la normativa estandarditzada de cada període artístic.", src: J("Gust") },
      ],
      bib: ["lloret", "gracyk", "ginsborg"],
    },
    {
      id: "gustM-bellesa", from: "gustM", to: "bellesa", kind: "strong", requires: { gust: true },
      label: "Criteri compartit de bellesa",
      quotes: [
        { text: "tradicionalment el gust es reconeixia com la capacitat d’apreciar la bellesa de forma objectiva, és a dir, segons la normativa estandarditzada de cada període artístic.", src: J("Gust") },
        { text: "Kant: sensus communis (judicis de gust son subjectius pero amb intenció de ser reconeguts)", src: F3("Gust", "Què canvia? (s. XVIII)") },
      ],
      bib: ["ginsborg", "lloret"],
    },
    {
      id: "gustM-estilE", from: "gustM", to: "estilE", kind: "solid", requires: { gust: true },
      label: "Gust i estil d’època",
      quotes: [
        { text: "Estil i gust: la materialització de la sensibilitat i identitat visual: Entenem estil com a època o com un estil determinat de cada individu a través del gust.", src: J("Gust") },
        { text: "Pràctiques: Fauvisme, cubisme i expressionisme → experimentació color i simplificació formal", src: F3("Gust", "Autors, textos i pràctiques (s. XIX i XX)") },
      ],
      bib: ["bourdieu", "schapiro"],
    },
    {
      id: "gustP-estilA", from: "gustP", to: "estilA", kind: "solid", requires: { gust: true },
      label: "Gust i estil individual",
      quotes: [
        { text: "Estil i gust: la materialització de la sensibilitat i identitat visual: Entenem estil com a època o com un estil determinat de cada individu a través del gust.", src: J("Gust") },
      ],
      bib: ["levinson"],
    },
    {
      id: "estilE-bellesa", from: "estilE", to: "bellesa", kind: "temporal",
      label: "Hi ha molts estils que no busquen bellesa",
      eras: {
        antiguitat: { level: 3, quotes: [{ text: "Antiguitat clàssica: Es relaciona la bellesa amb les proporcions matemàtiques i l’harmonia. Plató desenvolupa la idea d'una bellesa ideal", src: F3("Bellesa", "Autors, textos i institucions") }] },
        medieval: { level: 2, quotes: [{ text: "Edat mitjana: el pensament cristià transforma la bellesa en una manifestació de la moral. També són rellevants les representacions grotesques del gòtic tardà als Països Baixos.", src: F3("Bellesa", "Autors, textos i institucions") }] },
        renaixement: { level: 3, quotes: [{ text: "Renaixement: Leon Battista Alberti desenvolupa el concepte de concinnitas, basat en l'harmonia i la correspondència entre les parts d'una obra.", src: F3("Bellesa", "Autors, textos i institucions") }] },
        barroc: { level: 2, quotes: [{ text: "1915 (Heinrich Wölfflin): Defensa l'evolució formalista de les formes visuals establint oposicions entre Renaixement i Barroc (estil d'època).", src: T("Estil", "Punts històrics de divergència") }] },
        illustracio: { level: 2, quotes: [{ text: "Il·lustració: els avenços científics i els nous coneixements sobre anatomia, òptica, llum i perspectiva transformen les pràctiques artístiques i els criteris de representació.", src: F3("Bellesa", "Autors, textos i institucions") }] },
        romanticisme: { level: 1, quotes: [{ text: "Aparició de classificacions històriques dels moviments artístics (com el Barroc) durant els segles XVIII i XIX.", src: T("Estil", "Transformacions històriques relacionades") }] },
        modernitat: { level: 1, quotes: [] },
        avantguardes: { level: 0, quotes: [{ text: "Segle XX: Avantguardes. Trenquen amb els cànons tradicionals de representació, bellesa i creació.", src: T("Art", "Punts històrics de divergència") }] },
        contemporani: { level: 0, quotes: [{ text: "Elements quotidians, imperfectes, grotescos o fins i tot desagradables poden adquirir una dimensió estètica i convertir-se en objecte de creació artística.", src: F3("Bellesa", "Conseqüències") }] },
        present: { level: 1, quotes: [{ text: "Bellessa plural i descentralitzada (per tant, subjectiva), amb un interés per la cotideanitat (valoració de lo bell sense ser sublime).", src: T("Bellesa", "Significat actual") }] },
      },
      bib: ["wolfflin", "sartwell", "danto"],
    },
  ];

  /* ------------------------------------------------------------------
     GALERIES (identificadors Wikidata)
     ------------------------------------------------------------------ */
  const GALLERIES = {
    artBellesa: {
      left: { title: "A favor", qids: ["Q151047", "Q549847", "Q12418", "Q966681", "Q727875", "Q275349", "Q3137278", "Q1283024"] },
      right: { title: "En contra", qids: ["Q2706250", "Q321303", "Q644856", "Q3698190", "Q2270955", "Q728027", "Q18891156", "Q16333797"] },
    },
    // Parelles d'artistes d'un mateix període amb estils radicalment diferents
    estilArtista: [
      {
        period: "c. 1600",
        left: { title: "Caravaggio", qids: ["Q969377", "Q318947", "Q541376", "Q2270955"] },
        right: { title: "El Greco", qids: ["Q6119366", "Q617629", "Q1220013", "Q2255224"] },
      },
      {
        period: "c. 1500–1515",
        left: { title: "Leonardo da Vinci", qids: ["Q12418", "Q128910", "Q563727", "Q215486"] },
        right: { title: "Matthias Grünewald", qids: ["Q3698190", "Q56043225", "Q56051849", "Q56051850"] },
      },
      {
        period: "c. 1820–1856",
        left: { title: "Jean Auguste Dominique Ingres", qids: ["Q1282840", "Q3210835", "Q19905390", "Q3137278"] },
        right: { title: "Eugène Delacroix", qids: ["Q2354251", "Q2290433", "Q1133821", "Q29530"] },
      },
      {
        period: "c. 1888–1899",
        left: { title: "Claude Monet", qids: ["Q20538838", "Q18683923", "Q1189907", "Q557000"] },
        right: { title: "Paul Gauguin", qids: ["Q1764395", "Q500951", "Q609572", "Q890678"] },
      },
    ],
  };

  /* Textos de la interfície (també editables amb editor.html) */
  const UI = {
    kicker: "Producte digital 2 · Genealogia digital",
    title: "Genealogia visual de les idees artístiques",
    meta1: "Teoria de l’Art",
    meta2: "UAB · 2026–2027",
    nodeTitle: "Obrir la fitxa · arrossegar per moure",
    splitHint: "Clica per desdoblar",
    galleryHint: "Galeria d’estils",
    reset: "Restablir disposició",
    merge: "Reunir",
    start: "Antiguitat",
    end: "Present",
    solid: "Relació",
    strong: "Relació forta",
    dotted: "Relació difusa",
    temporal: "Relació temporal",
    close: "Tancar ×",
    relevance: "Rellevància",
    noQuote: "Sense cita a la documentació per a aquesta època.",
    bibliography: "Bibliografia",
    introKicker: "Com llegir el graf",
    introTitle: "Sis conceptes i les seves relacions",
    introLede: "Cliqueu un concepte, una relació o una època d’una relació temporal per obrir-ne la fitxa.",
    legend: "Llegenda",
    legendTemporal: "Relació temporal: depèn de l’època",
    legendSplit: "Concepte desdoblat",
    interaction: "Interacció",
    howOpen: "Obre la fitxa d’un concepte o d’una relació",
    howBead: "Cada bola obre la relació en aquella època",
    howDrag: "Els conceptes es poden arrossegar",
    levelsTitle: "Rellevància en cada època",
    concept: "Concepte",
    styleGallery: "Un mateix període, estils radicalment diferents",
    secondary: "Conceptes secundaris",
    perEra: "Rellevància per època",
    inDocs: "A la documentació",
  };

  return { UI, BIB, ERAS, LEVELS, NODES, GROUPS, EDGES, GALLERIES };
})();
