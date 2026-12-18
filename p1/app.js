/* Producte digital 1 · Línia del temps interactiva */
(function () {
  "use strict";

  const THUMBS = "../data/thumbs/";

  const { UI, CONCEPTS, ERAS, SECTIONS, TEXTS } = window.P1;
  const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  // data-edit="path": lets the editor's preview find the field behind a text (see editor/hook.js)
  const ed = (p) => ` data-edit="${p}"`;
  const ci = (id) => CONCEPTS.findIndex((c) => c.id === id);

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
  // w.url: image replaced (or added) with the editor
  const commons = (w, px) => w.url ? w.url : w.f
    ? "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(w.f) + "?width=" + px
    : THUMBS + w.id + ".jpg";
  const thumb = (w) => (w.url ? w.url : THUMBS + w.id + ".jpg");
  const fallback = (w) => (w.url ? "" : `onerror="this.onerror=null;this.src='${THUMBS}${w.id}.jpg'"`);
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
        <span class="name"${ed("P1/CONCEPTS/[" + c.id + "]/name")}>${esc(c.name)}</span><span class="count">${n} ${n === 1 ? esc(UI.work) : esc(UI.works)}</span></button>`;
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
        <span class="label"><span class="nm"${ed("P1/ERAS/[" + e.id + "]/name")}>${esc(e.name)}</span><span class="yr"${ed("P1/ERAS/[" + e.id + "]/yr")}>${esc(e.yr)}</span>
        <span class="n">${n} ${n === 1 ? esc(UI.work) : esc(UI.works)}</span></span></button>`;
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
      d.innerHTML = `<img src="${thumb(w)}" alt="" loading="lazy" decoding="async">`;
      plots[w.era.id].appendChild(d);
      const delay = animate ? Math.min(700, i * 4) : 0;
      setTimeout(() => d.classList.add("in"), 20 + delay);
    });

    note.textContent = fill(UI.note, { concepte: conceptName(state.concept), n: list.length });
    note.dataset.edit = "P1/UI/note";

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
      return `<figure><div class="frame"><span class="none"${ed("P1/UI/noWork")}>${esc(UI.noWork)}</span></div>
        <figcaption${ed("P1/UI/noWorkCaption")}>${esc(UI.noWorkCaption)}</figcaption></figure>`;
    }
    const meta = [w.a, w.d || fmtYear(w.y)].filter(Boolean).map(esc).join(" · ");
    return `<figure>
      <div class="frame"><img src="${commons(w, 800)}" alt="${esc(w.t)}" ${fallback(w)}></div>
      <figcaption><span class="ttl"${ed("ARTWORKS/[" + w.id + "]/t")}>${esc(w.t)}</span>${meta ? "<br>" + meta : ""}<br>
      ${w.w ? `<a href="${esc(w.w)}" target="_blank" rel="noopener"${ed("P1/UI/source")}>${esc(UI.source)}</a>` : ""}</figcaption></figure>`;
  }

  // keep the view in the URL (#c=…&e=…&r=1): links to a view, and the editor's preview stays put when it refreshes
  function syncHash() {
    const h = `#c=${state.concept}` + (state.era ? `&e=${state.era.id}` : "") + (state.era && state.relOpen ? "&r=1" : "");
    if (location.hash !== h) history.replaceState(null, "", location.pathname + location.search + h);
  }

  /* Un apartat pot tenir diversos paràgrafs (separats per salts de línia). Els paràgrafs
     «Títol: text» que segueixen una introducció acabada en «:» (o un altre d'aquests) són una llista. */
  function parasHTML(t) {
    const ps = String(t || "").split(/\n+/).map((x) => x.trim()).filter(Boolean);
    let list = false;
    return ps.map((p, k) => {
      const m = /^([^:]{3,150}):\s+(\S[\s\S]*)$/.exec(p);
      list = !!m && (k === 0 || list || /:$/.test(ps[k - 1]));
      return list ? `<p class="item"><span class="lead">${esc(m[1])}:</span> ${esc(m[2])}</p>` : `<p>${esc(p)}</p>`;
    }).join("");
  }

  function renderWindow() {
    syncHash();
    const era = state.era;
    if (!era) {
      win.innerHTML = `<div class="empty"><p class="kicker"${ed("P1/UI/instrKicker")}>${esc(UI.instrKicker)}</p>
        <p${ed("P1/UI/instr")}>${esc(UI.instr)}</p></div>`;
      tab.hidden = true;
      return;
    }
    const cid = state.concept;
    const paras = (TEXTS[cid] && TEXTS[cid][era.id]) || [];
    const text = SECTIONS.map((h, i) => `<h3${ed("P1/SECTIONS/" + i)}>${esc(h)}</h3><div class="sec"${ed(`P1/TEXTS/${cid}/${era.id}/${i}`)}>${parasHTML(paras[i])}</div>`).join("");
    win.innerHTML = `
      <header class="win-head">
        <div><p class="kicker">${esc(conceptName(cid))} · ${esc(era.yr)}</p><h2${ed("P1/ERAS/[" + era.id + "]/name")}>${esc(era.name)}</h2></div>
        <button class="close" id="win-close">${esc(UI.close)}</button>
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
    setTimeout(syncHash);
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
        : `<p class="gallery-empty"${ed("P1/UI/noShared")}>${esc(UI.noShared)}</p>`;
      return `<section class="pair"><div class="pair-head"><h3>${conceptName(cid)} + ${c.name}</h3>
        <span class="n">${shared.length} ${shared.length === 1 ? esc(UI.work) : esc(UI.works)}</span></div>${gallery}</section>`;
    }).join("");
    rel.innerHTML = `<header class="rel-head"><p class="kicker">${esc(UI.relKicker)} · ${esc(era.name)} · ${esc(era.yr)}</p>
      <h2${ed("P1/UI/relTitle")}>${esc(fill(UI.relTitle, { concepte: conceptName(cid) }))}</h2></header>${pairs}`;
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
