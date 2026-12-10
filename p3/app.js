/* Producte digital 3 · Diccionari crític il·lustrat
   The book is a list of spreads: 0 = cover, 1 = index, 2.. = one spread per concept.
   Turning pages animates 1–3 leaves around the spine; the last one carries the target page. */
(function () {
  "use strict";
  const { ERAS, FRAMES, CONCEPTS, LOREM, SOURCE, MEMBERS } = window.P3;
  const IMAGES = window.IMAGES;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const SPREADS = ["inici", "index", ...CONCEPTS.map((c) => c.id)];
  const CI = Object.fromEntries(CONCEPTS.map((c, i) => [c.id, i]));
  const TURN_MS = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--turn")) || 900;
  const state = { spread: 0, era: Object.fromEntries(CONCEPTS.map((c) => [c.id, "present"])), busy: false };

  const pageNo = (s, side) => 2 * s + (side === "R" ? 1 : 0);
  const eraIdx = (id) => ERAS.findIndex((e) => e.id === id);
  const commons = (f, px) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f.replace(/ /g, "_")) + "?width=" + px;

  /* ---------- page renderers: return {cls, html} ---------- */
  function folio(n) { return `<span class="folio">${n}</span>`; }

  function leftPage(s) {
    const id = SPREADS[s];
    if (id === "inici") return { cls: "endpaper", html: `<div class="pg"><p>Teoria de l’Art · UAB · 2026–2027</p></div>` };
    if (id === "index") return { cls: "", html: tocPage(s) };
    return { cls: "", html: entryLeft(CONCEPTS[CI[id]], s) };
  }
  function rightPage(s) {
    const id = SPREADS[s];
    if (id === "inici") return { cls: "cover", html: coverPage() };
    if (id === "index") return { cls: "", html: aboutPage(s) };
    return { cls: "", html: entryRight(CONCEPTS[CI[id]], s) };
  }

  function coverPage() {
    return `<div class="pg">
      <p class="kicker">Genealogia visual de les idees artístiques</p>
      <h2>Diccionari crític il·lustrat</h2>
      <p class="sub">Sis conceptes i la seva genealogia</p>
      <hr>
      <ol>${CONCEPTS.map((c) => `<li><button data-go="${c.id}">${esc(c.name)}</button></li>`).join("")}</ol>
      <div class="members"><p class="kicker">Integrants del grup</p>${MEMBERS.map(esc).join("<br>")}</div>
    </div>`;
  }

  function tocPage(s) {
    return `<div class="pg toc">
      <div class="runhead"><span>Diccionari crític il·lustrat</span><span>Índex</span></div>
      <h2>Índex</h2>
      <p class="intro lorem">${esc(LOREM[0])}</p>
      <ol>${CONCEPTS.map((c, i) => `<li><button data-go="${c.id}">
        <span class="n">${String(i + 1).padStart(2, "0")}</span><span class="t">${esc(c.name)}</span><span class="p">${pageNo(i + 2, "L")}</span>
      </button></li>`).join("")}</ol>
      ${folio(pageNo(s, "L"))}
    </div>`;
  }

  function aboutPage(s) {
    return `<div class="pg">
      <div class="runhead"><span>Pregunta de recerca</span><span>Com llegir el diccionari</span></div>
      <p class="kicker">Pregunta de recerca</p>
      <p style="font-size:1.6rem;font-weight:200;line-height:1.3;margin:0.6rem 0 2rem">Els gran conceptes amb què pensem l’art han significat sempre el mateix?</p>
      <p class="kicker">Com llegir el diccionari</p>
      <p class="lorem" style="margin-top:0.6rem">${esc(LOREM[1])}</p>
      <p class="lorem" style="margin-top:0.8rem">${esc(LOREM[2])}</p>
      ${folio(pageNo(s, "R"))}
    </div>`;
  }

  function definition(c, era) {
    if (era === "present") return { text: c.actual, src: "Taula i justificació · " + c.name + " · Significat actual", lorem: false };
    return { text: LOREM[(eraIdx(era) + CI[c.id]) % LOREM.length], src: SOURCE, lorem: true };
  }

  function entryLeft(c, s) {
    const era = state.era[c.id];
    const e = ERAS[eraIdx(era)];
    const d = definition(c, era);
    const cite = LOREM[(eraIdx(era) * 2 + CI[c.id] + 3) % LOREM.length];
    return `<div class="pg entry">
      <div class="runhead"><span>Diccionari crític il·lustrat</span><span>${String(CI[c.id] + 1).padStart(2, "0")} · ${esc(c.name)}</span></div>
      <h2>${esc(c.name)}</h2>
      <div class="defbox">
        <div class="lbl"><span class="kicker">${era === "present" ? "Definició actual" : "Definició"}</span><span class="era-name">${esc(e.name)} · ${esc(e.yr)}</span></div>
        <p class="txt${d.lorem ? " lorem" : ""}">${esc(d.text)}</p>
        <p class="src">Font: ${esc(d.src)}</p>
      </div>
      <div class="eras" role="tablist" aria-label="Època">${ERAS.map((x) => `<button role="tab" aria-selected="${x.id === era}" class="${x.id === era ? "on" : ""}" data-era="${x.id}" data-c="${c.id}">${esc(x.short)}<small>${esc(x.yr)}</small></button>`).join("")}</div>
      <p class="hint">Trieu una època per canviar la definició i el marc de la imatge.</p>
      <blockquote class="cite"><q class="lorem">${esc(cite)}</q><span class="who">${esc(SOURCE)}</span></blockquote>
      ${folio(pageNo(s, "L"))}
    </div>`;
  }

  function entryRight(c, s) {
    const era = state.era[c.id];
    const w = (IMAGES[c.id] || {})[era];
    const fr = FRAMES[era];
    const frameStyle = `border-width:${fr.width};border-image:url(frames/${era}.png) ${fr.slice}`;
    let plate = `<p class="lorem">Sense imatge per a aquesta època.</p>`;
    if (w) {
      const src = w.src || commons(w.f, 900);
      const fb = w.src ? "" : `this.onerror=null;this.src='../data/thumbs/${w.id}.jpg'`;
      const credit = w.page ? `<a href="${esc(w.page)}" target="_blank" rel="noopener">${esc(w.credit)}</a>` : esc(w.credit);
      plate = `<div class="frame${era === "present" ? " feed" : ""}" style="${frameStyle}">
          <img src="${esc(src)}" alt="${esc(w.t)}" ${fb ? `onerror="${fb}"` : ""}>
        </div>
        <div class="caption">
          <p class="ti">${w.w ? `<a href="${esc(w.w)}" target="_blank" rel="noopener" style="text-decoration:none">${esc(w.t)}</a>` : esc(w.t)}</p>
          <p class="by">${esc([w.a, w.y].filter(Boolean).join(" · "))}</p>
          <p class="cr">${credit}</p>
          ${w.fallback ? `<p class="fb">Obra de l’època · el corpus no en té cap per a aquest concepte</p>` : ""}
        </div>`;
    }
    const v = c.veg;
    const rel = v.rel.map((r) => `<button class="tag" data-go="${r}">${esc(CONCEPTS[CI[r]].name)}</button>`).join("");
    const tags = (xs) => xs.map((x) => `<span class="tag">${esc(x)}</span>`).join("");
    return `<div class="pg">
      <div class="runhead"><span>${esc(ERAS[eraIdx(era)].name)}</span><span>Il·lustració</span></div>
      <div class="plate">${plate}</div>
      <div class="see">
        <h3>Vegeu també</h3>
        <div class="row"><span>Conceptes</span>${rel}</div>
        <div class="row"><span>Subconceptes</span>${tags(v.sub)}</div>
        <div class="row"><span>Autors</span>${tags(v.autors)}</div>
      </div>
      ${folio(pageNo(s, "R"))}
    </div>`;
  }

  /* ---------- drawing ---------- */
  function paint(el, p) { el.className = "page " + (el.id === "pageL" ? "left" : "right") + (p.cls ? " " + p.cls : ""); el.innerHTML = p.html; }
  function render() {
    paint($("#pageL"), leftPage(state.spread));
    paint($("#pageR"), rightPage(state.spread));
    thickness(state.spread);
    chrome();
  }
  function chrome() {
    $("#prev").disabled = state.spread === 0;
    $("#next").disabled = state.spread === SPREADS.length - 1;
    placeTabs(state.spread);
    const id = SPREADS[state.spread];
    const h = id === "inici" ? "" : id === "index" ? "#p=index" : `#c=${id}&e=${state.era[id]}`;
    history.replaceState(null, "", location.pathname + location.search + h);
  }

  function buildTabs() {
    const colours = { inici: "var(--misty)", index: "var(--sage)" };
    $("#tabs").innerHTML = SPREADS.map((id, s) => {
      const label = id === "inici" ? "Inici" : id === "index" ? "Índex" : CONCEPTS[CI[id]].name;
      const top = 2.5 + s * 3.1 + (s >= 2 ? 1.2 : 0); // rem; a small gap between Índex and the entries
      return `<button class="tab" data-s="${s}" style="--c:${colours[id] || "var(--blush)"};top:${top}rem">${esc(label)}</button>`;
    }).join("");
  }

  /* Post-its follow the page they are stuck to: ahead -> right, turned -> left, open -> on the page. */
  function placeTabs(cur) {
    document.querySelectorAll("#tabs .tab").forEach((b) => {
      const s = +b.dataset.s;
      b.classList.toggle("R", s > cur || (cur === 0 && s === 0)); // closed book: Inici under the cover too
      b.classList.toggle("L", s < cur);
      b.classList.toggle("cur", s === cur && cur !== 0);
      b.setAttribute("aria-current", s === cur ? "page" : "false");
    });
  }

  /* Page block: one visible sheet edge per page on each side; the closed cover shows none on the left. */
  function sheets(n, dir) {
    const out = [];
    for (let i = 1; i <= n; i++) {
      const x = (dir * i * 1.5).toFixed(1), y = (i * 1.1).toFixed(1);
      out.push(`${x}px ${y}px 0 0 #FFFBF2`, `${(dir * (i * 1.5 + 0.6)).toFixed(1)}px ${(i * 1.1 + 0.6).toFixed(1)}px 0 0 rgba(45,58,71,.22)`);
    }
    return out.join(",");
  }
  function thickness(s) {
    const last = SPREADS.length - 1;
    $("#blockL").style.boxShadow = sheets(1 + 2 * s, -1);
    $("#blockR").style.boxShadow = sheets(1 + 2 * (last - s), 1);
    $("#book").classList.toggle("closed", s === 0);
  }

  /* ---------- page turning ---------- */
  function face(p, side) {
    return `<div class="face ${side}${p ? (p.cls ? " " + p.cls : "") : " blank"}">${p ? p.html : ""}</div>`;
  }

  function goto(target) {
    if (state.busy || target === state.spread || target < 0 || target >= SPREADS.length) return;
    const from = state.spread;
    const fwd = target > from;
    const k = Math.min(Math.abs(target - from), 3);
    const L = $("#leaves");
    state.busy = true;
    state.spread = target;
    chrome();             // arrows + hash now
    // forward: the destination page is already underneath the turning leaf, so its post-it goes there now
    // and is revealed with it; backward: the open page stays visible until the leaf covers it
    placeTabs(fwd ? target : from);

    // which post-its ride on which leaf: a post-it is stuck to the right page of its spread
    const moving = [];
    if (fwd) for (let s = from; s < target; s++) moving.push(s);
    else for (let s = from - 1; s >= target; s--) moving.push(s);
    const carried = Array.from({ length: k }, (_, n) => (n < k - 1 ? [moving[n]] : moving.slice(k - 1)));
    const curOnLeaf = fwd ? from : target; // the open page's post-it sits on the page surface
    const tabHtml = (s) => {
      const b = document.querySelector(`#tabs .tab[data-s="${s}"]`);
      b.classList.add("hold");
      const cur = s === curOnLeaf && s !== 0;
      return `<div class="ltab${cur ? " cur" : ""}" style="top:${b.style.top};--c:${b.style.getPropertyValue("--c")}"><span class="f">${b.textContent}</span><span class="b">${b.textContent}</span></div>`;
    };
    // opening the cover: the book slides to centre while the cover turns; closing it: at the end
    if (from === 0) $("#book").classList.remove("closed");

    const leaves = [];
    for (let n = 0; n < k; n++) {
      const first = n === 0, last = n === k - 1;
      const el = document.createElement("div");
      el.className = "leaf";
      if (fwd) el.innerHTML = face(first ? rightPage(from) : null, "front") + face(last ? leftPage(target) : null, "back");
      else el.innerHTML = face(last ? rightPage(target) : null, "front") + face(first ? leftPage(from) : null, "back");
      el.insertAdjacentHTML("beforeend", carried[n].map(tabHtml).join(""));
      el.style.transform = fwd ? "rotateY(0deg)" : "rotateY(-180deg)";
      el.style.zIndex = 20 + (k - n);
      L.appendChild(el);
      leaves.push(el);
    }
    // the page underneath the moving leaves already shows the target
    if (fwd) paint($("#pageR"), rightPage(target));
    else paint($("#pageL"), leftPage(target));
    void L.offsetWidth;

    const stagger = 150;
    leaves.forEach((el, n) => {
      setTimeout(() => {
        el.classList.add("flying");
        el.style.transform = fwd ? "rotateY(-180deg)" : "rotateY(0deg)";
        setTimeout(() => { el.style.zIndex = 20 + k + n; }, TURN_MS / 2);
      }, n * stagger);
    });
    // swap the leaves for the static pages only once the last leaf has really landed
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      if (fwd) paint($("#pageL"), leftPage(target));
      else paint($("#pageR"), rightPage(target));
      placeTabs(target);   // held post-its move while still hidden, then show in the same frame
      document.querySelectorAll("#tabs .tab.hold").forEach((b) => b.classList.remove("hold"));
      L.innerHTML = "";
      thickness(target);
      state.busy = false;
    };
    leaves[k - 1].addEventListener("transitionend", (ev) => { if (ev.target === leaves[k - 1] && ev.propertyName === "transform") finish(); });
    setTimeout(finish, (k - 1) * stagger + TURN_MS + 400); // fallback
  }

  function setEra(cid, era) {
    state.era[cid] = era;
    render();
  }

  /* ---------- events ---------- */
  $("#book").addEventListener("click", (ev) => {
    const go = ev.target.closest("[data-go]");
    if (go) { goto(SPREADS.indexOf(go.dataset.go)); return; }
    const er = ev.target.closest("[data-era]");
    if (er) { setEra(er.dataset.c, er.dataset.era); return; }
    const tab = ev.target.closest("#tabs .tab");
    if (tab) { goto(+tab.dataset.s); return; }
  });
  $("#prev").addEventListener("click", () => goto(state.spread - 1));
  $("#next").addEventListener("click", () => goto(state.spread + 1));
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowRight") goto(state.spread + 1);
    if (ev.key === "ArrowLeft") goto(state.spread - 1);
  });

  /* ---------- init (deep links: #p=index, #c=art&e=barroc) ---------- */
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get("p") === "index") state.spread = 1;
  if (h.get("c") && CI[h.get("c")] != null) {
    state.spread = SPREADS.indexOf(h.get("c"));
    if (h.get("e") && eraIdx(h.get("e")) >= 0) state.era[h.get("c")] = h.get("e");
  }
  buildTabs();
  render();
  window.P3.goto = (id) => goto(SPREADS.indexOf(id)); // used by tests
})();
