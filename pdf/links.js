/* Runs inside a product page while build_pdf.py prints it.
   window.__pdf.links(product) -> the clickable areas of the current view, each with the view it leads to
   ("go": the URL hash, without "#") or an address ("url"). The rules repeat what a click does in the app.
   window.__pdf.info(product, key) -> where a view goes in the PDF: sort order and bookmark path. */
(function () {
  "use strict";
  const H = () => new URLSearchParams(location.hash.slice(1));

  function boxes(el) {
    const out = [];
    if (!el || el.closest("[hidden]")) return out;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return out;
    const rects = el.tagName === "A" ? [...el.getClientRects()] : [el.getBoundingClientRect()];
    rects.forEach((r) => {
      if (r.width > 1 && r.height > 1) out.push({ x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height });
    });
    return out;
  }
  function push(L, el, target) { boxes(el).forEach((b) => L.push(Object.assign(b, target))); }

  /* ---------- Producte 1: línia del temps (#c=…&e=…&r=1) ---------- */
  function p1() {
    const { CONCEPTS } = window.P1;
    const h = H(), c = h.get("c"), e = h.get("e"), r = h.get("r") === "1";
    const key = (c, e, r) => "c=" + c + (e ? "&e=" + e : "") + (e && r ? "&r=1" : "");
    const L = [];
    // a concept keeps the open era (and the relations drawer), as in the app
    document.querySelectorAll("#concepts .concept").forEach((b) => { if (b.dataset.c !== c) push(L, b, { go: key(b.dataset.c, e, r) }); });
    // an era column opens its window; the open one closes it
    document.querySelectorAll("#eras .era").forEach((b) => {
      const ne = b.dataset.e === e ? null : b.dataset.e;
      push(L, b, { go: key(c, ne, ne && r) });
    });
    push(L, document.getElementById("win-close"), { go: key(c) });
    const tab = document.getElementById("drawer-tab");
    if (tab && !tab.hidden) push(L, tab, { go: key(c, e, !r) });
    // PDF only: each «Art + Bellesa» heading goes to the same era of the other concept, relations open
    const others = CONCEPTS.filter((x) => x.id !== c);
    document.querySelectorAll("#relations .pair-head").forEach((ph, i) => { if (others[i]) push(L, ph, { go: key(others[i].id, e, true) }); });
    return L;
  }

  /* ---------- Producte 2: genealogia (#gust=…&estil=…&sel=…&era=…&pair=…) ---------- */
  function p2() {
    const { NODES, GROUPS, EDGES, ERAS } = window.P2;
    const h = H();
    const split = { gust: h.get("gust") === "1", estil: h.get("estil") === "1" };
    const sel = h.get("sel"), era = h.get("era"), pair = +(h.get("pair") || 0);
    const key = (sp, sel, era, pair) => {
      const q = [`gust=${sp.gust ? 1 : 0}`, `estil=${sp.estil ? 1 : 0}`];
      if (sel) q.push("sel=" + sel);
      if (era) q.push("era=" + era);
      if (pair && sel === "node:estilA") q.push("pair=" + pair);
      return q.join("&");
    };
    const nodeVisible = (id, sp) => {
      if (NODES[id].splits) return !sp[id];
      const g = NODES[id].group;
      return g && GROUPS[g].collapsible ? sp[g] : true;
    };
    const edgeVisible = (e, sp) => Object.entries(e.requires || {}).every(([g, on]) => sp[g] === on);
    const L = [];
    // nodes: a merged group opens (and stays selected), any other node is selected
    document.querySelectorAll("#canvas .node").forEach((b) => {
      if (b.classList.contains("off")) return;
      const id = b.dataset.id;
      const sp = Object.assign({}, split);
      if (NODES[id].splits && !sp[id]) sp[id] = true;
      push(L, b, { go: key(sp, "node:" + id, null, 0) });
    });
    // «Reunir»: the group closes; a selection that disappears with it becomes the group
    const gids = Object.keys(GROUPS);
    document.querySelectorAll("#canvas .group").forEach((d, i) => {
      const g = gids[i], btn = d.querySelector("button");
      if (!btn || d.style.display === "none") return;
      const sp = Object.assign({}, split, { [g]: false });
      let s = sel;
      if (s) {
        const [t, id] = s.split(":");
        const gone = t === "node" ? !nodeVisible(id, sp) : !edgeVisible(EDGES.find((x) => x.id === id), sp);
        if (gone) s = "node:" + g;
      }
      push(L, btn, { go: key(sp, s, null, s === "node:estilA" ? pair : 0) });
    });
    // relations: the label selects; the beads open one era
    const visible = EDGES.filter((e) => edgeVisible(e, split));
    document.querySelectorAll("#canvas .elabel").forEach((lab, i) => {
      const e = visible[i];
      if (e) push(L, lab, { go: key(split, "edge:" + e.id, sel === "edge:" + e.id ? era : null, 0) });
    });
    document.querySelectorAll("#edge-layer g.edge").forEach((g) => {
      g.querySelectorAll(".bead").forEach((b, i) => push(L, b, { go: key(split, "edge:" + g.dataset.id, ERAS[i].id, 0) }));
    });
    const pop = document.querySelector(".pop .x");
    if (pop) push(L, pop, { go: key(split, sel, null, pair) });
    const close = document.querySelector("#panel .close");
    if (close) push(L, close, { go: key(split, null, null, 0) });
    document.querySelectorAll("#panel [data-era]").forEach((b) => push(L, b, { go: key(split, sel, b.dataset.era, 0) }));
    document.querySelectorAll("#panel [data-pair]").forEach((b) => push(L, b, { go: key(split, sel, null, +b.dataset.pair) }));
    return L;
  }

  /* ---------- Producte 3: diccionari ("" coberta, #p=index, #c=…&e=…) ---------- */
  function p3() {
    const { CONCEPTS } = window.P3;
    const h = H(), c = h.get("c"), e = h.get("e") || "present";
    const SPREADS = ["inici", "index", ...CONCEPTS.map((x) => x.id)];
    const cur = c ? SPREADS.indexOf(c) : h.get("p") === "index" ? 1 : 0;
    // PDF: going to another concept from an entry keeps the era, so a period can be followed across the book
    const go = (id) => (id === "inici" ? "" : id === "index" ? "p=index" : `c=${id}&e=${c ? e : "present"}`);
    const L = [];
    document.querySelectorAll("#book [data-go]").forEach((b) => push(L, b, { go: go(b.dataset.go) }));
    document.querySelectorAll("#book [data-era]").forEach((b) => push(L, b, { go: `c=${b.dataset.c}&e=${b.dataset.era}` }));
    document.querySelectorAll("#tabs .tab").forEach((b) => { if (+b.dataset.s !== cur) push(L, b, { go: go(SPREADS[+b.dataset.s]) }); });
    const prev = document.getElementById("prev"), next = document.getElementById("next");
    if (prev && !prev.disabled) push(L, prev, { go: go(SPREADS[cur - 1]) });
    if (next && !next.disabled) push(L, next, { go: go(SPREADS[cur + 1]) });
    return L;
  }

  function links(product) {
    const L = { p1, p2, p3 }[product]();
    // addresses: sources, Wikipedia pages, the title link; and the PDF bar
    document.querySelectorAll("a[href]").forEach((a) => {
      if (a.closest("[data-pdf-go],[data-pdf-url]")) return;
      const u = a.href;
      if (/^(https?|file):/.test(u)) push(L, a, { url: u });
    });
    document.querySelectorAll("[data-pdf-go]").forEach((el) => push(L, el, { go: el.dataset.pdfGo }));
    document.querySelectorAll("[data-pdf-url]").forEach((el) => push(L, el, { url: el.dataset.pdfUrl }));
    return L;
  }

  /* ---------- order of the pages and bookmarks ---------- */
  function info(product, keyStr) {
    const h = new URLSearchParams(keyStr);
    if (product === "p1") {
      const { CONCEPTS, ERAS } = window.P1;
      const ci = CONCEPTS.findIndex((x) => x.id === h.get("c")), ei = ERAS.findIndex((x) => x.id === h.get("e"));
      const path = [CONCEPTS[ci].name];
      if (ei >= 0) path.push(ERAS[ei].name);
      if (h.get("r") === "1") path.push(window.P1.UI.relKicker ? cap(window.P1.UI.relKicker) : "Relacions");
      return { order: [ci, ei + 1, h.get("r") === "1" ? 1 : 0], path };
    }
    if (product === "p2") {
      const { NODES, EDGES, ERAS, GALLERIES } = window.P2;
      const g = h.get("gust") === "1", s = h.get("estil") === "1";
      const lay = [[false, true], [true, true], [false, false], [true, false]].findIndex(([a, b]) => a === g && b === s);
      const layName = ["Disposició inicial", "Gust desdoblat", "Estil unit", "Estil unit i Gust desdoblat"][lay];
      const [t, id] = (h.get("sel") || "").split(":");
      if (!t) return { order: [lay, 0, 0, 0], path: [layName, "Vista general"] };
      if (t === "node") {
        const ni = Object.keys(NODES).indexOf(id), pi = +(h.get("pair") || 0);
        const path = [layName, "Conceptes", NODES[id].label];
        if (id === "estilA" && GALLERIES.estilArtista[pi]) path.push(GALLERIES.estilArtista[pi].period);
        return { order: [lay, 1, ni, pi], path };
      }
      const ei = EDGES.findIndex((x) => x.id === id), ri = ERAS.findIndex((x) => x.id === h.get("era"));
      const path = [layName, "Relacions", EDGES[ei].label];
      if (ri >= 0) path.push(ERAS[ri].name);
      return { order: [lay, 2, ei, ri + 1], path };
    }
    const { CONCEPTS, ERAS } = window.P3;
    if (h.get("p") === "index") return { order: [1, 0], path: ["Índex"] };
    if (!h.get("c")) return { order: [0, 0], path: ["Coberta"] };
    const ci = CONCEPTS.findIndex((x) => x.id === h.get("c")), ei = ERAS.findIndex((x) => x.id === h.get("e"));
    return { order: [2 + ci, ei], path: [CONCEPTS[ci].name, ERAS[ei].name] };
  }
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

  window.__pdf = { links, info };
})();
