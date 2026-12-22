/* Producte digital 2 · Genealogia digital (graf de coneixement) */
(function () {
  "use strict";

  const { UI, BIB, ERAS, LEVELS, NODES, GROUPS, EDGES, GALLERIES } = window.P2;
  // data-edit="path": lets the editor's preview find the field behind a text (see editor/hook.js)
  const ed = (p) => ` data-edit="${p}"`;
  const WORKS = window.WORKS || {};
  const LAYOUT = window.LAYOUT || {};
  const THUMBS = "../data/thumbs/";

  /* posició del node «Gust» sense dividir: punt mitjà dels dos subnodes */
  const POS = Object.assign({}, LAYOUT);
  Object.keys(POS).forEach((k) => { POS[k] = POS[k].slice(); });
  // grups desdoblables: l'identificador del grup és també el del node que el representa quan està unit
  const SPLITTABLE = Object.keys(GROUPS).filter((g) => GROUPS[g].collapsible);
  const membersOf = (g) => GROUPS[g].members;
  SPLITTABLE.forEach((g) => { POS[g] = mid(POS[membersOf(g)[0]], POS[membersOf(g)[1]]); });

  const state = { split: { estil: true, gust: false }, sel: null, pop: null, pair: 0 };

  const $ = (id) => document.getElementById(id);
  const canvas = $("canvas"), edgeLayer = $("edge-layer"), panel = $("panel"), layout = $("layout"), tip = $("tooltip");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  /* Chicago reference: *…* is italics, "\n" separates two references, URLs become links */
  const ref = (s) => esc(s).split("\n").map((r) => r
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/https?:\/\/\S+/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`)).join("<br>");
  const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize);
  const SVGNS = "http://www.w3.org/2000/svg";
  const svgEl = (tag, attrs) => {
    const e = document.createElementNS(SVGNS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  };

  /* ---------- visibilitat segons si cada grup està desdoblat o unit ---------- */
  const groupOf = (id) => NODES[id] && NODES[id].group;
  const nodeVisible = (id) => {
    if (NODES[id].splits) return !state.split[id];
    const g = groupOf(id);
    return g && GROUPS[g].collapsible ? state.split[g] : true;
  };
  // extrem real d'una aresta: si el grup està unit, l'aresta va al node que el representa
  const resolve = (id) => { const g = groupOf(id); return g && GROUPS[g].collapsible && !state.split[g] ? g : id; };
  const edgeVisible = (e) => Object.entries(e.requires || {}).every(([g, on]) => state.split[g] === on);
  const endsOf = (e) => [resolve(e.from), resolve(e.to)];

  /* ---------- nodes ---------- */
  const nodeEls = {};
  function buildNodes() {
    Object.entries(NODES).forEach(([id, n]) => {
      const b = document.createElement("button");
      b.className = "node";
      b.dataset.id = id;
      b.title = UI.nodeTitle;
      b.innerHTML = `<span class="open" aria-hidden="true">›</span><span class="nm"${ed(`P2/NODES/${id}/label`)}>${esc(n.label)}</span>` +
        `<ul class="sub">${n.sub.map((s, i) => `<li${ed(`P2/NODES/${id}/sub/${i}`)}>${esc(s)}</li>`).join("")}</ul>` +
        (n.splits ? `<span class="hint"${ed("P2/UI/splitHint")}>${esc(UI.splitHint)}</span>` : "") +
        (n.gallery ? `<span class="hint"${ed("P2/UI/galleryHint")}>${esc(UI.galleryHint)}</span>` : "");
      b.addEventListener("pointerdown", (ev) => startDrag(ev, id));
      b.addEventListener("click", (ev) => {
        if (b.dataset.dragged) { delete b.dataset.dragged; ev.preventDefault(); return; }
        onNode(id);
      });
      canvas.appendChild(b);
      nodeEls[id] = b;
    });
  }
  /* ---------- arrossegar nodes ---------- */
  const resetBtn = document.createElement("button");
  resetBtn.className = "reset";
  resetBtn.type = "button";
  resetBtn.textContent = UI.reset;
  resetBtn.hidden = true;
  resetBtn.addEventListener("click", () => {
    Object.keys(LAYOUT).forEach((k) => { POS[k] = LAYOUT[k].slice(); });
    SPLITTABLE.forEach((g) => { POS[g] = mid(POS[membersOf(g)[0]], POS[membersOf(g)[1]]); });
    resetBtn.hidden = true;
    placeNodes();
    animate(750);
  });
  canvas.appendChild(resetBtn);

  function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }

  function startDrag(ev, id) {
    if (ev.button !== 0) return;
    const el = nodeEls[id];
    const u = rem();
    const W = canvas.clientWidth - 2 * 7.5 * u, H = canvas.clientHeight - 2 * 6 * u;
    const sx = ev.clientX, sy = ev.clientY, start = POS[id].slice();
    let moved = false;
    const move = (e) => {
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) < 5) return;
      if (!moved) { moved = true; el.classList.add("drag"); el.setPointerCapture(ev.pointerId); }
      const clampN = (v) => Math.min(1.04, Math.max(-0.04, v));
      POS[id] = [clampN(start[0] + dx / W), clampN(start[1] + dy / H)];
      el.style.setProperty("--x", POS[id][0]);
      el.style.setProperty("--y", POS[id][1]);
      positionEdges();
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      if (moved) { el.dataset.dragged = "1"; el.classList.remove("drag"); resetBtn.hidden = false; }
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  }

  function placeNodes() {
    Object.keys(NODES).forEach((id) => {
      const el = nodeEls[id];
      const vis = nodeVisible(id);
      // un subnode amagat s'arrecera sobre el node del grup; el node del grup amagat, entre els dos subnodes
      const g = groupOf(id);
      const p = vis || NODES[id].splits || !g ? POS[id] : POS[g];
      el.style.setProperty("--x", p[0]);
      el.style.setProperty("--y", p[1]);
      el.classList.toggle("off", !vis);
      el.tabIndex = vis ? 0 : -1;
    });
  }

  /* ---------- grups (caixes discontínues) ---------- */
  const groupEls = {};
  function buildGroups() {
    Object.entries(GROUPS).forEach(([gid, g]) => {
      const d = document.createElement("div");
      d.className = "group";
      d.innerHTML = `<span class="gl"><span${ed(`P2/GROUPS/${gid}/label`)}>${esc(g.label)}</span>${g.collapsible ? ` <button type="button">${esc(UI.merge)}</button>` : ""}</span>`;
      if (g.collapsible) d.querySelector("button").addEventListener("click", () => setSplit(gid, false));
      canvas.appendChild(d);
      groupEls[gid] = d;
    });
  }

  /* ---------- arestes ---------- */
  let edgeItems = [];
  function buildEdges() {
    edgeLayer.innerHTML = "";
    canvas.querySelectorAll(".elabel").forEach((e) => e.remove());
    edgeItems = EDGES.filter(edgeVisible).map((e) => {
      const g = svgEl("g", { class: `edge ${e.kind}`, "data-id": e.id });
      const line = svgEl("path", { class: "line", "marker-end": "url(#arrow)" });
      const hit = svgEl("path", { class: "hit" });
      hit.addEventListener("click", () => select({ type: "edge", id: e.id }));
      g.append(line, hit);
      const beads = [];
      let ends = null;
      if (e.kind === "temporal") {
        ends = [svgEl("text", { class: "bead-end" }), svgEl("text", { class: "bead-end" })];
        ends[0].textContent = UI.start;
        ends[1].textContent = UI.end;
        ERAS.forEach((era) => {
          const info = e.eras[era.id] || { level: 0 };
          const b = svgEl("g", { class: `bead lv${info.level}`, tabindex: 0, role: "button", "aria-label": `${era.name}: ${LEVELS[info.level]}` });
          const halo = svgEl("circle", { class: "halo" });
          const dot = svgEl("circle", { class: "dot" });
          b.append(halo, dot);
          b.addEventListener("click", (ev) => { ev.stopPropagation(); openPop(e.id, era.id); });
          b.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); openPop(e.id, era.id); } });
          b.addEventListener("mouseenter", () => { tip.textContent = `${era.name} · ${LEVELS[info.level]}`; tip.hidden = false; });
          b.addEventListener("mouseleave", () => { tip.hidden = true; });
          g.appendChild(b);
          beads.push({ g: b, halo, dot, era: era.id });
        });
      }
      if (ends) g.append(...ends);
      edgeLayer.appendChild(g);

      const lab = document.createElement("button");
      lab.className = "elabel";
      lab.innerHTML = (e.kind === "temporal" ? `<span class="t">${esc(UI.temporal)}</span>` : "") +
        `<span class="lt"${ed(`P2/EDGES/[${e.id}]/label`)}>${esc(e.label)}</span><span class="open" aria-hidden="true"> ›</span>`;
      lab.addEventListener("click", () => select({ type: "edge", id: e.id }));
      canvas.appendChild(lab);
      return { e, g, line, hit, beads, ends, lab };
    });
    markSelection();
  }

  /* punt on la recta centre→centre talla el contorn d'una caixa */
  function clip(c, other, r, gap) {
    const dx = other.x - c.x, dy = other.y - c.y;
    const len = Math.hypot(dx, dy) || 1;
    const t = Math.min(r.w / 2 / Math.abs(dx || 1e-6), r.h / 2 / Math.abs(dy || 1e-6));
    return { x: c.x + dx * t + (dx / len) * gap, y: c.y + dy * t + (dy / len) * gap };
  }
  function rectOf(id) {
    const cr = canvas.getBoundingClientRect();
    const r = nodeEls[id].getBoundingClientRect();
    return { x: r.left - cr.left + r.width / 2, y: r.top - cr.top + r.height / 2, w: r.width, h: r.height, l: r.left - cr.left, t: r.top - cr.top };
  }

  function positionEdges() {
    const u = rem();
    const W = canvas.clientWidth, H = canvas.clientHeight;
    edgeItems.forEach(({ e, line, hit, beads, ends, lab }) => {
      const [from, to] = endsOf(e);
      const A = rectOf(from), B = rectOf(to);
      const a = clip(A, B, A, 0.35 * u), b = clip(B, A, B, 0.45 * u);
      const d = `M${a.x},${a.y} L${b.x},${b.y}`;
      line.setAttribute("d", d);
      hit.setAttribute("d", d);
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
      // el temps avança sempre d'esquerra a dreta (o de dalt a baix), sigui quin sigui el sentit de la fletxa
      const flip = Math.abs(dx) >= Math.abs(dy) ? dx < 0 : dy < 0;
      beads.forEach((bd, i) => {
        const k = flip ? beads.length - 1 - i : i;
        const t = 0.16 + (k * 0.68) / (beads.length - 1);
        const x = a.x + dx * t, y = a.y + dy * t;
        bd.halo.setAttribute("cx", x); bd.halo.setAttribute("cy", y); bd.halo.setAttribute("r", 0.85 * u);
        bd.dot.setAttribute("cx", x); bd.dot.setAttribute("cy", y);
        bd.dot.setAttribute("r", (bd.g.classList.contains("sel") ? 0.62 : 0.48) * u);
        bd.x = x; bd.y = y;
      });
      if (ends) {
        const first = beads[0], last = beads[beads.length - 1];
        const horiz = Math.abs(dx) >= Math.abs(dy);
        [[ends[0], first], [ends[1], last]].forEach(([tx, bd]) => {
          tx.setAttribute("x", bd.x);
          tx.setAttribute("y", horiz ? bd.y + 1.6 * u : bd.y + 0.3 * u);
          tx.setAttribute("text-anchor", horiz ? "middle" : "start");
          if (!horiz) tx.setAttribute("x", bd.x + 1.0 * u);
        });
      }
      // etiqueta: al costat de la recta (a dalt o a l'esquerra), sense tapar-la ni tapar les boles
      let nx = -dy / len, ny = dx / len;
      if (ny > 0 || (Math.abs(ny) < 0.2 && nx > 0)) { nx = -nx; ny = -ny; }
      const off = Math.abs(nx) * lab.offsetWidth / 2 + Math.abs(ny) * lab.offsetHeight / 2 + (e.kind === "temporal" ? 1.0 : 0.5) * u;
      const lw = lab.offsetWidth / 2 + 4, lh = lab.offsetHeight / 2 + 4;
      lab.style.left = Math.min(W - lw, Math.max(lw, a.x + dx / 2 + nx * off)) + "px";
      lab.style.top = Math.min(H - lh, Math.max(lh, a.y + dy / 2 + ny * off)) + "px";
    });

    // caixes de grup
    Object.entries(GROUPS).forEach(([gid, g]) => {
      const el = groupEls[gid];
      const show = g.members.every(nodeVisible);
      el.style.display = show ? "" : "none";
      if (!show) return;
      const rs = g.members.map(rectOf);
      const pad = 0.8 * u;
      const l = Math.min(...rs.map((r) => r.l)) - pad, t = Math.min(...rs.map((r) => r.t)) - pad;
      const rr = Math.max(...rs.map((r) => r.l + r.w)) + pad, bb = Math.max(...rs.map((r) => r.t + r.h)) + pad;
      Object.assign(el.style, { left: l + "px", top: t + "px", width: rr - l + "px", height: bb - t + "px" });
    });

    if (state.pop) positionPop();
  }

  // redibuixa durant les transicions CSS (desdoblament, amplada de la fitxa)
  let animUntil = 0;
  function animate(ms) {
    const start = !animUntil || performance.now() > animUntil;
    animUntil = Math.max(animUntil, performance.now() + ms);
    if (!start) return;
    (function frame() {
      positionEdges();
      if (performance.now() < animUntil) requestAnimationFrame(frame);
      else animUntil = 0;
    })();
  }

  /* ---------- selecció ---------- */
  function markSelection() {
    const s = state.sel;
    Object.entries(nodeEls).forEach(([id, el]) => el.classList.toggle("sel", !!s && s.type === "node" && s.id === id));
    edgeItems.forEach(({ e, g, line, lab }) => {
      const on = !!s && s.type === "edge" && s.id === e.id;
      g.classList.toggle("sel", on);
      lab.classList.toggle("sel", on);
      line.setAttribute("marker-end", on ? "url(#arrow-sel)" : "url(#arrow)");
      g.querySelectorAll(".bead").forEach((b, i) => b.classList.toggle("sel", !!state.pop && state.pop.edge === e.id && ERAS[i].id === state.pop.era));
    });
  }

  function select(sel) {
    state.sel = sel;
    if (!sel || !state.pop || sel.type !== "edge" || sel.id !== state.pop.edge) closePop();
    markSelection();
    renderPanel();
  }

  function onNode(id) {
    if (NODES[id].splits && !state.split[id]) setSplit(id, true);
    select({ type: "node", id });
  }

  function setSplit(g, on) {
    const [m1, m2] = membersOf(g);
    if (on) {
      // els dos subnodes s'obren al voltant d'on sigui ara el node del grup
      const m = mid(POS[m1], POS[m2]), dx = POS[g][0] - m[0], dy = POS[g][1] - m[1];
      POS[m1] = [POS[m1][0] + dx, POS[m1][1] + dy];
      POS[m2] = [POS[m2][0] + dx, POS[m2][1] + dy];
    } else {
      POS[g] = mid(POS[m1], POS[m2]);
    }
    state.split[g] = on;
    if (state.sel) {
      const s = state.sel;
      const goneNode = s.type === "node" && !nodeVisible(s.id);
      const goneEdge = s.type === "edge" && !edgeVisible(EDGES.find((e) => e.id === s.id));
      if (goneNode || goneEdge) state.sel = { type: "node", id: on ? m1 : g };
    }
    if (state.pop) closePop();
    placeNodes();
    buildEdges();
    renderPanel();
    animate(750);
  }

  /* ---------- finestra d'època (sobre una bola) ---------- */
  let popEl = null;
  function openPop(edgeId, eraId) {
    state.pop = { edge: edgeId, era: eraId };
    setTimeout(syncHash);
    if (!state.sel || state.sel.id !== edgeId) { state.sel = { type: "edge", id: edgeId }; renderPanel(); }
    const e = EDGES.find((x) => x.id === edgeId);
    const era = ERAS.find((x) => x.id === eraId);
    const info = e.eras[eraId] || { level: 0, quotes: [] };
    if (!popEl) {
      popEl = document.createElement("div");
      popEl.className = "pop";
      canvas.appendChild(popEl);
    }
    popEl.innerHTML = `
      <div class="head"><div><p class="kicker">${endsOf(e).map((n) => esc(NODES[n].label)).join(" → ")} · ${esc(era.yr)}</p>
      <h3${ed(`P2/ERAS/[${era.id}]/name`)}>${esc(era.name)}</h3></div><button class="x" type="button">${esc(UI.close)}</button></div>
      <p class="lv"><span class="sw lv${info.level}"></span>${esc(UI.relevance)}: ${esc(LEVELS[info.level])}</p>
      ${quotesHTML(info.quotes, `P2/EDGES/[${e.id}]/eras/${eraId}/quotes`)}`;
    popEl.querySelector(".x").addEventListener("click", closePop);
    markSelection();
    positionEdges();
  }
  function positionPop() {
    if (!popEl) return;
    const it = edgeItems.find((x) => x.e.id === state.pop.edge);
    const bd = it && it.beads.find((b) => b.era === state.pop.era);
    if (!bd) { closePop(); return; }
    const u = rem(), W = canvas.clientWidth, H = canvas.clientHeight;
    const pw = popEl.offsetWidth, ph = popEl.offsetHeight;
    let x = bd.x + 1.2 * u, y = bd.y + 1.2 * u;
    if (x + pw > W - u) x = bd.x - pw - 1.2 * u;
    if (y + ph > H - u) y = Math.max(u, bd.y - ph - 1.2 * u);
    popEl.style.left = Math.max(u, x) + "px";
    popEl.style.top = y + "px";
  }
  function closePop() {
    state.pop = null;
    setTimeout(syncHash);
    if (popEl) { popEl.remove(); popEl = null; }
    markSelection();
    positionEdges();
  }
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") closePop(); });

  /* ---------- fitxa lateral ---------- */
  function quotesHTML(qs, base, offset) {
    if (!qs || !qs.length) return `<p class="empty-note"${ed("P2/UI/noQuote")}>${esc(UI.noQuote)}</p>`;
    return qs.map((q, i) => {
      const p = base ? `${base}/${(offset || 0) + i}` : null;
      return `<blockquote><p${p ? ed(p + "/text") : ""}>${esc(q.text)}</p><cite${p ? ed(p + "/src") : ""}>${esc(q.src)}</cite></blockquote>`;
    }).join("");
  }
  function bibHTML(keys) {
    if (!keys || !keys.length) return "";
    return `<section><h3${ed("P2/UI/bibliography")}>${esc(UI.bibliography)}</h3><ol class="bib">${keys.slice().sort((x, y) => String(BIB[x] || x).localeCompare(String(BIB[y] || y), "ca")).map((k) => `<li${ed("P2/BIB/" + k)}>${ref(BIB[k] || k)}</li>`).join("")}</ol></section>`;
  }
  function commons(q, px) {
    const w = WORKS[q];
    if (w && w.url) return w.url; // replaced with the editor
    return w && w.f ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(w.f)}?width=${px}` : THUMBS + q + ".jpg";
  }
  function galleryHTML(side) {
    const items = side.qids.filter((q) => WORKS[q]).map((q) => {
      const w = WORKS[q];
      return `<a href="${esc(w.w)}" target="_blank" rel="noopener">
        <div class="frame"><img src="${commons(q, 360)}" alt="${esc(w.t)}" loading="lazy"${w.url ? "" : ` onerror="this.onerror=null;this.src='${THUMBS}${q}.jpg'"`}></div>
        <p class="cap"><i${ed(`WORKS/${q}/t`)}>${esc(w.t)}</i><br>${esc([w.a, w.y].filter(Boolean).join(" · "))}</p></a>`;
    }).join("");
    return `<div><h4${side.path ? ed(side.path + "/title") : ""}>${esc(side.title)}</h4><div class="grid">${items}</div></div>`;
  }
  function duelHTML(g, path) {
    return `<div class="duel">${galleryHTML(Object.assign({ path: path + "/left" }, g.left))}${galleryHTML(Object.assign({ path: path + "/right" }, g.right))}</div>`;
  }

  function legendHTML() {
    const line = (extra) => `<svg viewBox="0 0 72 16"><line x1="0" y1="8" x2="64" y2="8" ${extra}/><path d="M60,4 L66,8 L60,12" /></svg>`;
    return `
      <section><h3${ed("P2/UI/legend")}>${esc(UI.legend)}</h3><ul class="legend">
        <li>${line('stroke-width="1.25"')}<span${ed("P2/UI/solid")}>${esc(UI.solid)}</span></li>
        <li>${line('stroke-width="2.6"')}<span${ed("P2/UI/strong")}>${esc(UI.strong)}</span></li>
        <li>${line('stroke-width="1.6" stroke-dasharray="1.5 5" stroke-linecap="round"')}<span${ed("P2/UI/dotted")}>${esc(UI.dotted)}</span></li>
        <li><svg viewBox="0 0 72 16"><line x1="0" y1="8" x2="64" y2="8" stroke-width="1.25"/>
          <circle cx="16" cy="8" r="4" fill="#F7C8D3" stroke="#2D3A47"/><circle cx="32" cy="8" r="4" fill="#B46A72" stroke="#2D3A47"/>
          <circle cx="48" cy="8" r="4" fill="#FFF7E6" stroke="#2D3A47"/></svg><span${ed("P2/UI/legendTemporal")}>${esc(UI.legendTemporal)}</span></li>
        <li><span class="box"></span><span${ed("P2/UI/legendSplit")}>${esc(UI.legendSplit)}</span></li>
      </ul></section>
      <section><h3${ed("P2/UI/interaction")}>${esc(UI.interaction)}</h3><ul class="legend">
        <li><span class="cue">›</span><span${ed("P2/UI/howOpen")}>${esc(UI.howOpen)}</span></li>
        <li><span class="cue"><i class="sw lv2"></i></span><span${ed("P2/UI/howBead")}>${esc(UI.howBead)}</span></li>
        <li><span class="cue"><svg viewBox="0 0 72 16"><rect x="26" y="3" width="20" height="10" fill="none" stroke-width="1"/><path d="M12,8 H22 M18,5 L22,8 L18,11 M60,8 H50 M54,5 L50,8 L54,11" stroke-width="1"/></svg></span><span${ed("P2/UI/howDrag")}>${esc(UI.howDrag)}</span></li>
      </ul></section>
      <section><h3${ed("P2/UI/levelsTitle")}>${esc(UI.levelsTitle)}</h3><div class="legend"><div class="lvrow">
        ${LEVELS.map((l, i) => `<span><i class="sw lv${i}"></i><span${ed("P2/LEVELS/" + i)}>${esc(l)}</span></span>`).join("")}</div></div></section>`;
  }

  // keep the view in the URL: links to a view, and the editor's preview stays put when it refreshes
  function syncHash() {
    const q = [`gust=${state.split.gust ? 1 : 0}`, `estil=${state.split.estil ? 1 : 0}`];
    if (state.sel) q.push(`sel=${state.sel.type}:${state.sel.id}`);
    if (state.pop) q.push(`era=${state.pop.era}`);
    if (state.pair) q.push(`pair=${state.pair}`);
    const h = "#" + q.join("&");
    if (location.hash !== h) history.replaceState(null, "", location.pathname + location.search + h);
  }

  function renderPanel() {
    setTimeout(syncHash);
    const s = state.sel;
    let wide = false;
    if (!s) {
      panel.innerHTML = `
        <div class="head"><div><p class="kicker"${ed("P2/UI/introKicker")}>${esc(UI.introKicker)}</p><h2${ed("P2/UI/introTitle")}>${esc(UI.introTitle)}</h2>
        <p class="lede"${ed("P2/UI/introLede")}>${esc(UI.introLede)}</p></div></div>
        ${legendHTML()}`;
    } else if (s.type === "node") {
      const n = NODES[s.id];
      let gal = "";
      if (n.gallery === "estilArtista") {
        wide = true;
        const pairs = GALLERIES.estilArtista;
        const p = pairs[state.pair] || pairs[0];
        const pi = pairs.indexOf(p);
        gal = `<section><h3${ed("P2/UI/styleGallery")}>${esc(UI.styleGallery)}</h3>
          <div class="tabs">${pairs.map((x, i) => `<button type="button" data-pair="${i}" aria-pressed="${i === state.pair}"${ed(`P2/GALLERIES/estilArtista/${i}/period`)}>${esc(x.period)}</button>`).join("")}</div>
          ${duelHTML(p, `P2/GALLERIES/estilArtista/${pi}`)}</section>`;
      }
      panel.innerHTML = `
        <div class="head"><div><p class="kicker">${esc(UI.concept)}${n.group ? " · " + esc(GROUPS[n.group].label) : ""}</p><h2${ed(`P2/NODES/${s.id}/label`)}>${esc(n.label)}</h2></div>
        <button class="close" type="button">${esc(UI.close)}</button></div>
        ${gal}
        <section><h3${ed("P2/UI/secondary")}>${esc(UI.secondary)}</h3><ul class="chips">${n.sub.map((x, i) => `<li${ed(`P2/NODES/${s.id}/sub/${i}`)}>${esc(x)}</li>`).join("")}</ul></section>
        ${n.quotes.map((q, i) => `<section><h3${ed(`P2/NODES/${s.id}/quotes/${i}/h`)}>${esc(q.h)}</h3>${quotesHTML([q], `P2/NODES/${s.id}/quotes`, i)}</section>`).join("")}
        ${bibHTML(n.bib)}`;
      panel.querySelectorAll("[data-pair]").forEach((b) => b.addEventListener("click", () => { state.pair = +b.dataset.pair; renderPanel(); }));
    } else {
      const e = EDGES.find((x) => x.id === s.id);
      let body = "";
      if (e.gallery) { wide = true; body += `<section>${duelHTML(GALLERIES[e.gallery], "P2/GALLERIES/" + e.gallery)}</section>`; }
      if (e.kind === "temporal") {
        body += `<section><h3${ed("P2/UI/perEra")}>${esc(UI.perEra)}</h3><ul class="eras">${ERAS.map((era) => {
          const lv = (e.eras[era.id] || { level: 0 }).level;
          return `<li><button type="button" data-era="${era.id}"><span class="sw lv${lv}"></span><span class="en">${esc(era.name)}</span>
            <span class="ey">${esc(era.yr)}</span><span class="el">${esc(LEVELS[lv])}</span></button></li>`;
        }).join("")}</ul></section>`;
      } else {
        body += `<section><h3${ed("P2/UI/inDocs")}>${esc(UI.inDocs)}</h3>${quotesHTML(e.quotes, `P2/EDGES/[${e.id}]/quotes`)}</section>`;
      }
      const kind = UI[e.kind];
      panel.innerHTML = `
        <div class="head"><div><p class="kicker">${esc(kind)} · ${endsOf(e).map((n) => esc(NODES[n].label)).join(" → ")}</p><h2${ed(`P2/EDGES/[${e.id}]/label`)}>${esc(e.label)}</h2></div>
        <button class="close" type="button">${esc(UI.close)}</button></div>
        ${body}${bibHTML(e.bib)}`;
      panel.querySelectorAll("[data-era]").forEach((b) => b.addEventListener("click", () => openPop(e.id, b.dataset.era)));
    }
    const c = panel.querySelector(".close");
    if (c) c.addEventListener("click", () => select(null));
    panel.scrollTop = 0;
    if (String(wide) !== layout.dataset.wide) { layout.dataset.wide = wide; animate(650); }
  }

  /* tooltip de les boles */
  document.addEventListener("mousemove", (ev) => {
    if (tip.hidden) return;
    tip.style.left = ev.clientX + 12 + "px";
    tip.style.top = ev.clientY - 30 + "px";
  });

  /* ---------- inici (enllaç directe: #sel=node:estilA, #sel=edge:art-novetat&era=avantguardes, #gust=1&estil=0) ---------- */
  buildNodes();
  buildGroups();
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.has("gust")) state.split.gust = h.get("gust") === "1";
  if (h.has("estil")) state.split.estil = h.get("estil") === "1";
  placeNodes();
  buildEdges();
  const sel = (h.get("sel") || "").split(":");
  if (sel[0] === "node" && NODES[sel[1]]) state.sel = { type: "node", id: sel[1] };
  if (sel[0] === "edge" && EDGES.some((e) => e.id === sel[1] && edgeVisible(e))) state.sel = { type: "edge", id: sel[1] };
  markSelection();
  renderPanel();
  positionEdges();
  if (h.get("pair")) { state.pair = +h.get("pair") || 0; renderPanel(); }
  if (state.sel && state.sel.type === "edge" && h.get("era")) openPop(state.sel.id, h.get("era"));

  animate(800); // els nodes arriben a la seva posició amb una transició CSS
  window.addEventListener("resize", () => animate(100));
  if (document.fonts) document.fonts.ready.then(() => animate(100));
})();
