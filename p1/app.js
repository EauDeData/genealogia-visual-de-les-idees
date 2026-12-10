/* Producte digital 1 · Línia del temps interactiva */
(function () {
  "use strict";

  const THUMBS = "../data/thumbs/";

  const CONCEPTS = [
    { id: "art", name: "Art" },
    { id: "bellesa", name: "Bellesa" },
    { id: "estil", name: "Estil" },
    { id: "geni", name: "Geni" },
    { id: "gust", name: "Gust" },
    { id: "novetat", name: "Novetat" },
  ];

  const NOW = new Date().getFullYear();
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

  /* ---- text provisional (el contingut definitiu el redacta el grup) ---- */
  const LOREM = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper, et sollicitudin lacus convallis.",
    "Cras mattis consectetur purus sit amet fermentum. Aenean lacinia bibendum nulla sed consectetur. Maecenas faucibus mollis interdum. Nullam quis risus eget urna mollis ornare vel eu leo, cum sociis natoque penatibus et magnis dis parturient montes.",
    "Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Etiam porta sem malesuada magna mollis euismod. Curabitur blandit tempus porttitor. Sed posuere consectetur est at lobortis, donec sed odio dui, nulla vitae elit libero.",
    "Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus. Duis mollis, est non commodo luctus, nisi erat porttitor ligula.",
    "Nulla vitae elit libero, a pharetra augue. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Aenean eu leo quam, pellentesque ornare sem lacinia quam venenatis vestibulum. Etiam porta sem malesuada magna mollis.",
  ];
  const SECTIONS = ["Concepció en el període", "Transformacions", "Tensions teòriques"];

  function hash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return Math.abs(h);
  }
  function lorem(key, i) { return LOREM[(hash(key) + i * 2) % LOREM.length]; }

  /* ---- dades ---- */
  const WORKS = (window.ARTWORKS || []).slice().sort((a, b) => a.y - b.y);
  const eraOf = (y) => ERAS.find((e) => y >= e.from && y < e.to);
  WORKS.forEach((w) => { w.era = eraOf(w.y); });

  const worksFor = (cid, era) =>
    WORKS.filter((w) => w.c.includes(cid) && (!era || w.era === era));

  const representative = (cid, era) => {
    const list = worksFor(cid, era);
    if (!list.length) return null;
    return list.slice().sort((a, b) => (b.n[cid] || 0) - (a.n[cid] || 0) || a.y - b.y)[0];
  };

  const conceptName = (id) => CONCEPTS.find((c) => c.id === id).name;
  // Imatge a resolució adequada des de Wikimedia Commons; la miniatura local (128 px) només com a reserva
  const commons = (w, px) => w.f
    ? "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(w.f) + "?width=" + px
    : THUMBS + w.id + ".jpg";
  const fallback = (w) => `onerror="this.onerror=null;this.src='${THUMBS}${w.id}.jpg'"`;
  const fmtYear = (y) => (y < 0 ? `${-y} aC` : String(y));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---- estat ---- */
  const state = { concept: "bellesa", era: null, relOpen: false };

  /* ---- elements ---- */
  const $ = (id) => document.getElementById(id);
  const stage = $("stage"), conceptsEl = $("concepts"), erasEl = $("eras"), svg = $("lline");
  const lower = $("lower"), win = $("window"), tab = $("drawer-tab"), rel = $("relations");
  const tip = $("tooltip"), note = $("tl-note");

  /* ---------- conceptes ---------- */
  function renderConcepts() {
    conceptsEl.innerHTML = CONCEPTS.map((c) => {
      const n = worksFor(c.id).length;
      return `<button class="concept" data-c="${c.id}" aria-pressed="${c.id === state.concept}">
        <span class="name">${c.name}</span><span class="count">${n} obres</span></button>`;
    }).join("");
  }
  conceptsEl.addEventListener("click", (e) => {
    const b = e.target.closest(".concept");
    if (!b || b.dataset.c === state.concept) return;
    state.concept = b.dataset.c;
    conceptsEl.querySelectorAll(".concept").forEach((x) =>
      x.setAttribute("aria-pressed", x.dataset.c === state.concept));
    renderTimeline(true);
    renderWindow();
    renderRelations();
  });

  /* ---------- línia del temps ---------- */
  // unitat de disseny: 1 a 1910px d'amplada de finestra (vegeu html{font-size} a styles.css)
  const unit = () => parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
  let U = unit();
  let GAP = Math.max(1, Math.round(2 * U));

  function plotHeight() {
    return Math.round(Math.min(320 * U, Math.max(190 * U, window.innerHeight * 0.4)));
  }

  // Calcula la mida de quadre més gran que permet mostrar totes les obres.
  function layout(list, colW, plotH) {
    const sMax = Math.round(26 * U), sMin = Math.max(5, Math.round(6 * U));
    for (let s = sMax; s >= sMin; s--) {
      const step = s + GAP;
      const cols = Math.max(1, Math.floor((colW - 8 * U) / step));
      const rows = Math.floor((plotH - 8 * U) / step);
      const stacks = new Map();
      let ok = true;
      const placed = list.map((w) => {
        const e = w.era;
        const f = (w.y - e.from) / (e.to - e.from);
        const col = Math.min(cols - 1, Math.floor(f * cols));
        const k = `${e.id}:${col}`;
        const row = stacks.get(k) || 0;
        stacks.set(k, row + 1);
        if (row + 1 > rows) ok = false;
        return { w, col, row };
      });
      if (ok || s === sMin) return { s, step, cols, placed };
    }
  }

  function renderTimeline(animate) {
    U = unit();
    GAP = Math.max(1, Math.round(2 * U));
    const plotH = plotHeight();
    erasEl.style.setProperty("--plot-h", plotH + "px");
    const list = worksFor(state.concept);

    erasEl.innerHTML = ERAS.map((e) => {
      const n = list.filter((w) => w.era === e).length;
      return `<button class="era" data-e="${e.id}" aria-pressed="${state.era === e}">
        <span class="plot"></span>
        <span class="label"><span class="nm">${e.name}</span><span class="yr">${e.yr}</span>
        <span class="n">${n} ${n === 1 ? "obra" : "obres"}</span></span></button>`;
    }).join("");

    const colW = erasEl.firstElementChild.getBoundingClientRect().width;
    const { s, step, cols, placed } = layout(list, colW, plotH);
    const used = cols * step - GAP;
    const offX = Math.max(4 * U, (colW - used) / 2);
    const plots = Object.fromEntries(
      [...erasEl.querySelectorAll(".era")].map((b) => [b.dataset.e, b.querySelector(".plot")]));

    placed.forEach(({ w, col, row }, i) => {
      const d = document.createElement("span");
      d.className = "thumb";
      d.dataset.id = w.id;
      d.style.cssText = `width:${s}px;height:${s}px;left:${offX + col * step}px;bottom:${4 * U + row * step}px`;
      d.innerHTML = `<img src="${THUMBS}${w.id}.jpg" alt="" loading="lazy" decoding="async">`;
      plots[w.era.id].appendChild(d);
      const delay = animate ? Math.min(700, i * 4) : 0;
      setTimeout(() => d.classList.add("in"), 20 + delay);
    });

    note.textContent =
      `Cada quadre representa una obra pictòrica citada a les pàgines de Wikipedia vinculades al concepte «${conceptName(state.concept)}» ` +
      `(${list.length} obres). L’amplada de cada època és constant; dins de cada època la posició és proporcional a la data.`;

    drawL(animate);
  }

  erasEl.addEventListener("click", (e) => {
    const b = e.target.closest(".era");
    if (!b) return;
    const era = ERAS.find((x) => x.id === b.dataset.e);
    state.era = state.era === era ? null : era;
    erasEl.querySelectorAll(".era").forEach((x) => x.setAttribute("aria-pressed", x.dataset.e === (state.era && state.era.id)));
    if (!state.era) setRel(false);
    renderWindow();
    renderRelations();
    if (state.era) lower.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  /* tooltip */
  const byId = new Map(WORKS.map((w) => [w.id, w]));
  erasEl.addEventListener("mouseover", (e) => {
    const t = e.target.closest(".thumb");
    if (!t) return;
    const w = byId.get(t.dataset.id);
    tip.innerHTML = `<span class="ttl">${esc(w.t)}</span><span class="sub">${esc([w.a, w.d || fmtYear(w.y)].filter(Boolean).join(" · "))}</span>`;
    tip.hidden = false;
  });
  erasEl.addEventListener("mousemove", (e) => {
    if (tip.hidden) return;
    const r = tip.getBoundingClientRect();
    let x = e.clientX + 14, y = e.clientY - r.height - 12;
    if (x + r.width > window.innerWidth - 8) x = e.clientX - r.width - 14;
    if (y < 8) y = e.clientY + 18;
    tip.style.left = x + "px";
    tip.style.top = y + "px";
  });
  erasEl.addEventListener("mouseout", (e) => {
    if (e.target.closest(".thumb")) tip.hidden = true;
  });

  /* ---------- la L: del concepte actiu a l'eix temporal ---------- */
  function drawL(animate) {
    const sr = stage.getBoundingClientRect();
    const btn = conceptsEl.querySelector(`[data-c="${state.concept}"]`).getBoundingClientRect();
    const first = erasEl.firstElementChild;
    const plot = first.querySelector(".plot").getBoundingClientRect();
    const eras = erasEl.getBoundingClientRect();

    const x0 = btn.left + btn.width / 2 - sr.left;
    const y0 = btn.bottom - sr.top;
    const yMid = y0 + (plot.top - btn.bottom) / 2;
    const xL = eras.left - sr.left - 28 * U;        // tram vertical, al marge esquerre
    const yAxis = plot.bottom - sr.top;
    const xEnd = eras.right - sr.left + 18 * U;

    const d = `M${x0},${y0} V${yMid} H${xL} V${yAxis} H${xEnd}`;
    let ticks = "";
    erasEl.querySelectorAll(".era").forEach((b) => {
      const x = b.getBoundingClientRect().left - sr.left;
      ticks += `<line class="tick" x1="${x}" x2="${x}" y1="${yAxis - 4 * U}" y2="${yAxis + 4 * U}"/>`;
    });

    svg.innerHTML =
      `<path class="draw" d="${d}"/>` +
      `<path d="M${xEnd - 7 * U},${yAxis - 4 * U} L${xEnd},${yAxis} L${xEnd - 7 * U},${yAxis + 4 * U}"/>` + ticks;

    const p = svg.querySelector(".draw");
    const len = p.getTotalLength();
    p.style.strokeDasharray = len;
    if (animate) {
      p.style.strokeDashoffset = len;
      p.getBoundingClientRect();
    }
    p.style.strokeDashoffset = 0;
  }

  /* ---------- finestra de l'època ---------- */
  function figureHTML(w, cid) {
    if (!w) {
      return `<figure><div class="frame"><span class="none">Sense obra pictòrica d’aquest període al corpus</span></div>
        <figcaption>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</figcaption></figure>`;
    }
    const meta = [w.a, w.d || fmtYear(w.y)].filter(Boolean).map(esc).join(" · ");
    return `<figure>
      <div class="frame"><img src="${commons(w, 800)}" alt="${esc(w.t)}" ${fallback(w)}></div>
      <figcaption><span class="ttl">${esc(w.t)}</span>${meta ? "<br>" + meta : ""}<br>
      <a href="${esc(w.w)}" target="_blank" rel="noopener">Font: Wikipedia</a></figcaption></figure>`;
  }

  function renderWindow() {
    const era = state.era;
    if (!era) {
      win.innerHTML = `<div class="empty"><p class="kicker">Instruccions</p>
        <p>Seleccioneu una època de la línia del temps per consultar com s’ha concebut el concepte en aquell període.</p></div>`;
      tab.hidden = true;
      return;
    }
    const cid = state.concept, key = cid + era.id;
    const text = SECTIONS.map((h, i) => `<h3>${h}</h3><p>${lorem(key, i)}</p>`).join("");
    win.innerHTML = `
      <header class="win-head">
        <div><p class="kicker">${conceptName(cid)} · ${era.yr}</p><h2>${era.name}</h2></div>
        <button class="close" id="win-close">Tancar ×</button>
      </header>
      <div class="win-body"><div class="text">${text}</div>${figureHTML(representative(cid, era), cid)}</div>`;
    tab.hidden = false;
    $("win-close").addEventListener("click", () => {
      state.era = null;
      erasEl.querySelectorAll(".era").forEach((x) => x.setAttribute("aria-pressed", "false"));
      setRel(false);
      renderWindow();
    });
  }

  /* ---------- desplegable de relacions ---------- */
  function setRel(open) {
    state.relOpen = open;
    lower.dataset.open = open;
    tab.setAttribute("aria-expanded", open);
    rel.hidden = !open;
  }
  tab.addEventListener("click", () => {
    setRel(!state.relOpen);
    renderRelations();
  });

  function renderRelations() {
    if (!state.relOpen || !state.era) return;
    const cid = state.concept, era = state.era;
    const base = worksFor(cid, era);
    const pairs = CONCEPTS.filter((c) => c.id !== cid).map((c) => {
      const shared = base.filter((w) => w.c.includes(c.id));
      const gallery = shared.length
        ? `<div class="gallery">${shared.map((w) =>
            `<a href="${esc(w.w)}" target="_blank" rel="noopener" title="${esc(w.t + (w.a ? " · " + w.a : "") + " · " + (w.d || fmtYear(w.y)))}">
              <img src="${commons(w, 200)}" alt="${esc(w.t)}" loading="lazy" ${fallback(w)}></a>`).join("")}</div>`
        : `<p class="gallery-empty">Cap obra compartida en aquest període.</p>`;
      return `<section class="pair"><div class="pair-head"><h3>${conceptName(cid)} + ${c.name}</h3>
        <span class="n">${shared.length} ${shared.length === 1 ? "obra" : "obres"}</span></div>${gallery}</section>`;
    }).join("");
    rel.innerHTML = `<header class="rel-head"><p class="kicker">Relacions · ${era.name} · ${era.yr}</p>
      <h2>${conceptName(cid)} en relació amb altres conceptes</h2></header>${pairs}`;
  }

  /* ---------- inici (admet enllaços directes: #c=bellesa&e=renaixement&r=1) ---------- */
  const h = new URLSearchParams(location.hash.slice(1));
  if (CONCEPTS.some((c) => c.id === h.get("c"))) state.concept = h.get("c");
  state.era = ERAS.find((e) => e.id === h.get("e")) || null;

  renderConcepts();
  renderTimeline(true);
  renderWindow();
  if (state.era && h.get("r") === "1") { setRel(true); renderRelations(); }

  let rt;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => renderTimeline(false), 120);
  });
  // la transició de la graella inferior no altera la L, però les fonts sí
  if (document.fonts) document.fonts.ready.then(() => drawL(false));
})();
