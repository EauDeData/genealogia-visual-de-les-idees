/* Editor de textos i imatges — motor comú dels tres editors (p1/, p2/, p3/editor.html).

   Each editor.html loads the product's data (data.js, config.js, edits.js, ../editor/hook.js) and
   then defines window.EDITOR_SCHEMA before loading this file. The editor:
   - lists every text of the configured roots as a field (lazily, grouped, with search);
   - lets the user replace any image with a link (checked by loading it as an image);
   - shows the real page as a live preview (iframe), and finds a text by clicking it there;
   - "Guardar" downloads one HTML file with a readable list of changes and the changes as JSON
     (<script id="edicions" type="application/json">), which editor/apply_edits.py applies. */
(function () {
  "use strict";
  const S = window.EDITOR_SCHEMA;
  const K = window.EDITKIT;
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const STORE = "editor-" + S.product;
  const IMG_KEY = "url";

  /* ---------------- state ---------------- */
  // sets: path -> {p, v, o} ; adds: [{op:"add", p, v}]
  let state = { sets: {}, adds: [] };
  // originals of every field touched, captured before any edit in this session
  const ORIG = {};
  const original = (p) => (p in ORIG ? ORIG[p] : K.get(p));

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE) || "null");
      if (s && s.sets) state = s;
    } catch (e) { /* ignore */ }
    applyAll();
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* ignore */ }
    count();
    schedulePreview();
  }
  // apply the session edits onto the live globals so fields show current values
  function applyAll() {
    Object.values(state.sets).forEach((e) => { if (!(e.p in ORIG)) ORIG[e.p] = e.o; K.set(e.p, e.v); });
    state.adds.forEach((a) => K.apply([a]));
  }
  function setValue(p, v) {
    if (!(p in ORIG)) ORIG[p] = K.get(p);
    const o = ORIG[p];
    if (v === o || (v === "" && o == null)) { delete state.sets[p]; K.set(p, o); }
    else { state.sets[p] = { p, v, o: o == null ? null : o }; K.set(p, v); }
    save();
  }
  const isModified = (p) => p in state.sets;
  function allEdits() {
    return state.adds.map((a) => ({ op: "add", p: a.p, v: a.v }))
      .concat(Object.values(state.sets).map((e) => ({ p: e.p, v: e.v, o: e.o })));
  }
  function count() {
    const n = Object.keys(state.sets).length + state.adds.length;
    $("#count").innerHTML = n ? `<b>${n}</b> ${n === 1 ? "canvi" : "canvis"}` : "Cap canvi";
    document.querySelectorAll("details[data-path]").forEach((d) => {
      const p = d.dataset.path + "/";
      const m = Object.keys(state.sets).filter((k) => k.startsWith(p)).length;
      const el = d.querySelector(":scope > summary .mod");
      if (el) el.textContent = m ? `· ${m} ${m === 1 ? "canvi" : "canvis"}` : "";
    });
  }

  /* ---------------- labels ---------------- */
  const LABELS = Object.assign({
    text: "Text", h: "Títol", src: "Font", label: "Etiqueta", name: "Nom", title: "Títol", t: "Títol",
    a: "Autor/a", d: "Data (com es mostra)", yr: "Dates", short: "Nom curt", quotes: "Citacions", sub: "Subconceptes",
    bib: "Bibliografia", level: "Rellevància (0–3)", credit: "Crèdit de la imatge", left: "Galeria esquerra",
    right: "Galeria dreta", items: "Obres", eras: "Per època", y: "Any", url: "Imatge", w: "Enllaç a la font",
  }, S.labels || {});
  const SKIP = new Set(["id", "kind", "from", "to", "requires", "splits", "members", "gallery", "c", "n", "f", "w", "page",
    "url", "fallback", "slice", "width", "img", "collapsible", "group", "era"].concat(S.skip || []));
  (S.unskip || []).forEach((k) => SKIP.delete(k));
  const NUMBERS = new Set(S.numbers || []);

  function itemName(v, key) {
    if (S.itemLabel) { const s = S.itemLabel(v, key); if (s) return s; }
    if (v && typeof v === "object" && !Array.isArray(v)) return v.name || v.label || v.t || v.title || v.h || v.id || null;
    return null;
  }
  function segLabel(seg, parent) {
    const m = /^\[(.+)\]$/.exec(seg);
    if (m && Array.isArray(parent)) {
      const it = parent.find((x) => x && String(x.id) === m[1]);
      return (it && itemName(it, m[1])) || m[1];
    }
    if (Array.isArray(parent) && /^\d+$/.test(seg)) {
      const it = parent[+seg];
      const nm = it && typeof it === "object" ? itemName(it, seg) : null;
      return nm ? nm : "#" + (+seg + 1);
    }
    if (LABELS[seg]) return LABELS[seg];
    const it = parent && parent[seg];
    const nm = it && typeof it === "object" && !Array.isArray(it) ? itemName(it, seg) : null;
    return nm || seg;
  }
  function pathLabel(p) {
    const segs = p.split("/");
    const root = (S.roots.find((r) => p === r.path || p.startsWith(r.path + "/")) || {});
    let o = window, out = [];
    const rootSegs = root.path ? root.path.split("/").length : 0;
    segs.forEach((s, i) => {
      if (i >= rootSegs) out.push(segLabel(s, o));
      o = o == null ? undefined : (/^\[(.+)\]$/.test(s) ? (Array.isArray(o) ? o.find((x) => x && "[" + x.id + "]" === s) : undefined) : o[s]);
    });
    return [root.label || segs[0]].concat(out).join(" › ");
  }

  /* ---------------- children of a value ---------------- */
  function children(v) {
    if (Array.isArray(v)) {
      const byId = v.length && v.every((x) => x && typeof x === "object" && x.id != null);
      return v.map((x, i) => [byId ? "[" + x.id + "]" : String(i), x]);
    }
    return Object.keys(v).map((k) => [k, v[k]]);
  }
  const editable = (k, v, p) => !SKIP.has(k) && (!S.include || !p || S.include(p, v)) &&
    (typeof v === "string" || (typeof v === "number" && NUMBERS.has(k)) || (v && typeof v === "object"));
  function hasEditable(v, depth) {
    if (depth > 8 || v == null) return false;
    if (typeof v !== "object") return true;
    if (S.imageOf && S.imageOf(v)) return true;
    return children(v).some(([k, x]) => editable(k, x) && hasEditable(x, depth + 1));
  }

  /* ---------------- rendering ---------------- */
  function render(container, v, path) {
    const img = S.imageOf ? S.imageOf(v, path) : null;
    if (img !== null && img !== undefined) container.appendChild(imageField(path, v, img));
    children(v).forEach(([k, x]) => {
      const p = path + "/" + k;
      if (!editable(k, x, p)) return;
      if (typeof x === "string" || typeof x === "number") container.appendChild(textField(p, k, x, v));
      else if (hasEditable(x, 0)) container.appendChild(group(p, segLabel(k, v), x));
    });
  }
  function group(p, label, v) {
    const d = document.createElement("details");
    d.dataset.path = p;
    const n = Array.isArray(v) ? v.length : (S.include && v && typeof v === "object" ? children(v).filter(([k, x]) => editable(k, x, p + "/" + k)).length : null);
    d.innerHTML = `<summary><span>${esc(label)}</span>${n != null && n > 1 ? `<span class="n">${n}</span>` : ""}<span class="mod"></span></summary><div class="kids"></div>`;
    d.addEventListener("toggle", () => { if (d.open) fill(d); });
    return d;
  }
  function fill(d) {
    if (d.dataset.done) return;
    d.dataset.done = "1";
    render(d.querySelector(".kids"), K.get(d.dataset.path), d.dataset.path);
    count();
  }
  function textField(p, k, v, parent) {
    const f = document.createElement("label");
    f.className = "field" + (isModified(p) ? " modified" : "");
    f.dataset.path = p;
    const lab = (S.fieldLabel && S.fieldLabel(p, k)) || (Array.isArray(parent) ? "#" + (+k + 1) : (LABELS[k] || k));
    const num = typeof v === "number";
    const long = !num && String(v).length > 60;
    f.innerHTML = `<span class="lab"><span>${esc(lab)}</span><button type="button" class="reset">desfer</button></span>` +
      (num ? `<input type="number" min="0" max="3" step="1">` : long ? `<textarea rows="${Math.min(16, Math.max(3, Math.ceil(String(v).length / 70) + String(v).split("\n").length - 1))}"></textarea>` : `<input type="text">`) +
      `<span class="orig"></span>`;
    const inp = f.querySelector("input, textarea");
    inp.value = v;
    const orig = () => { const o = original(p); f.querySelector(".orig").textContent = "Original: " + (o == null ? "—" : o); };
    if (inp.tagName === "TEXTAREA") {
      const fit = () => { inp.style.height = "auto"; inp.style.height = Math.min(400, inp.scrollHeight + 2) + "px"; };
      inp.addEventListener("input", fit);
      requestAnimationFrame(fit);
    }
    inp.addEventListener("input", () => {
      const nv = num ? Number(inp.value) : inp.value;
      setValue(p, nv);
      f.classList.toggle("modified", isModified(p));
      orig();
    });
    f.querySelector(".reset").addEventListener("click", (ev) => {
      ev.preventDefault();
      setValue(p, original(p));
      inp.value = K.get(p);
      f.classList.remove("modified");
      inp.dispatchEvent(new Event("input"));
    });
    if (isModified(p)) orig();
    return f;
  }

  /* image: preview + link field; the link is checked by loading it as an image */
  function imageField(path, obj, src) {
    const p = path + "/" + IMG_KEY;
    const f = document.createElement("div");
    f.className = "field" + (isModified(p) ? " modified" : "");
    f.dataset.path = p;
    f.innerHTML = `<span class="lab"><span>Imatge</span><button type="button" class="reset">desfer</button></span>
      <div class="imgfield"><div class="thumb"><img alt="" loading="lazy"></div>
      <div><input type="url" placeholder="Enllaç a una imatge nova (https://…)"><div class="st"></div></div></div>`;
    const im = f.querySelector("img"), inp = f.querySelector("input"), st = f.querySelector(".st");
    im.src = obj[IMG_KEY] || src;
    if (S.imageFallback) im.onerror = () => { im.onerror = null; im.src = S.imageFallback(obj); };
    if (obj[IMG_KEY] && isModified(p)) inp.value = obj[IMG_KEY];
    let t;
    inp.addEventListener("input", () => {
      clearTimeout(t);
      const url = inp.value.trim();
      if (!url) { setValue(p, original(p)); f.classList.remove("modified"); im.src = src; status(st, ""); return; }
      status(st, "Comprovant l’enllaç…", "wait");
      t = setTimeout(() => checkImage(url).then((r) => {
        if (inp.value.trim() !== url) return;
        if (r.url !== url) inp.value = r.url;
        im.src = r.url;
        setValue(p, r.url);
        f.classList.add("modified");
        status(st, `Imatge correcta (${r.w} × ${r.h} px)`, "ok");
      }).catch((msg) => { if (inp.value.trim() === url) status(st, msg, "err"); }), 500);
    });
    f.querySelector(".reset").addEventListener("click", () => {
      inp.value = "";
      setValue(p, original(p));
      f.classList.remove("modified");
      im.src = src;
      status(st, "");
    });
    return f;
  }
  function status(el, msg, cls) { el.textContent = msg; el.className = "st" + (cls ? " " + cls : ""); }

  /* Basic checks: http(s), Commons/Wikipedia file pages converted to the image itself, and the link must
     actually load as an image (so pages, PDFs or broken links are refused). */
  function checkImage(raw) {
    return new Promise((resolve, reject) => {
      let url = raw.trim();
      if (!/^https?:\/\//i.test(url)) return reject("L’enllaç ha de començar per https:// (o http://).");
      const m = /^https?:\/\/(?:commons\.wikimedia\.org|[a-z]+\.(?:m\.)?wikipedia\.org)\/wiki\/(?:File|Fitxer|Archivo|Fichier|Datei):([^?#]+)/i.exec(url)
        || /#\/media\/(?:File|Fitxer|Archivo|Fichier|Datei):([^?#]+)/i.exec(url);
      if (m) url = "https://commons.wikimedia.org/wiki/Special:FilePath/" + m[1] + "?width=1200";
      const img = new Image();
      const timer = setTimeout(() => { img.src = ""; reject("L’enllaç no respon (temps esgotat)."); }, 15000);
      img.onload = () => {
        clearTimeout(timer);
        if (!img.naturalWidth) return reject("L’enllaç no conté cap imatge.");
        if (img.naturalWidth < 150 || img.naturalHeight < 150) return reject(`La imatge és massa petita (${img.naturalWidth} × ${img.naturalHeight} px).`);
        resolve({ url, w: img.naturalWidth, h: img.naturalHeight });
      };
      img.onerror = () => { clearTimeout(timer); reject("Aquest enllaç no és una imatge (o no es pot carregar). Copieu l’adreça de la imatge, no la de la pàgina."); };
      img.referrerPolicy = "no-referrer";
      img.src = url;
    });
  }

  /* ---------------- reveal a path (search result, click in preview) ---------------- */
  function reveal(p) {
    const segs = p.split("/");
    for (let i = 1; i <= segs.length; i++) {
      const pre = segs.slice(0, i).join("/");
      const d = document.querySelector(`details[data-path="${CSS.escape(pre)}"]`);
      if (d) { d.open = true; fill(d); }
    }
    let el = document.querySelector(`.field[data-path="${CSS.escape(p)}"]`);
    if (!el) el = document.querySelector(`details[data-path="${CSS.escape(p)}"] > summary`);
    if (!el) { note("Aquest text no es pot editar des d’aquí."); return; }
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    const f = el.closest(".field") || el;
    f.classList.remove("flash"); void f.offsetWidth; f.classList.add("flash");
    const inp = f.querySelector && f.querySelector("input, textarea");
    if (inp) setTimeout(() => inp.focus({ preventScroll: true }), 300);
  }

  /* ---------------- search ---------------- */
  let INDEX = null;
  function buildIndex() {
    INDEX = [];
    const walk = (v, p, depth) => {
      if (depth > 9 || v == null) return;
      if (S.imageOf && typeof v === "object" && S.imageOf(v, p)) INDEX.push({ p: p + "/" + IMG_KEY, s: "imatge " + (itemName(v) || "") });
      children(v).forEach(([k, x]) => {
        const q = p + "/" + k;
        if (!editable(k, x, q)) return;
        if (typeof x === "string" || typeof x === "number") INDEX.push({ p: q, s: String(x) });
        else walk(x, q, depth + 1);
      });
    };
    S.roots.forEach((r) => walk(K.get(r.path), r.path, 0));
  }
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  function search(q) {
    const ul = $("#results");
    if (q.trim().length < 2) { ul.innerHTML = ""; return; }
    if (!INDEX) buildIndex();
    const nq = norm(q);
    const hits = [];
    for (const it of INDEX) {
      if (norm(it.s).includes(nq) || norm(pathLabel(it.p)).includes(nq)) hits.push(it);
      if (hits.length >= 80) break;
    }
    ul.innerHTML = hits.length ? hits.map((h) => `<li><button type="button" data-p="${esc(h.p)}"><span class="rp">${esc(pathLabel(h.p))}</span><span class="rv">${esc(String(K.get(h.p) ?? h.s))}</span></button></li>`).join("")
      : `<li style="padding:6px 4px;color:var(--muted)">Cap resultat.</li>`;
  }

  /* ---------------- preview ---------------- */
  let hash = S.startHash || "", scrollY = 0, pick = true, pt;  // click-to-edit is on by default
  // live preview: redrawn shortly after each change (double-buffered: the old view stays until the new one is ready)
  function schedulePreview() { clearTimeout(pt); pt = setTimeout(reloadPreview, 450); }
  function reloadPreview() {
    const box = $("#frame");
    const old = box.querySelector("iframe");
    const fr = document.createElement("iframe");
    fr.name = "pedit:" + JSON.stringify({ edits: allEdits(), scroll: scrollY });
    fr.title = "Vista prèvia";
    fr.src = S.page + (hash || "");
    fr.style.visibility = "hidden";
    fr.addEventListener("load", () => {
      fr.style.visibility = "";
      if (old && old.parentNode) old.remove();
      send({ type: "pick", on: pick });
    });
    box.appendChild(fr);
  }
  const send = (m) => { const fr = $("#frame iframe:last-of-type"); if (fr && fr.contentWindow) fr.contentWindow.postMessage(Object.assign({ pedit: true }, m), "*"); };
  window.addEventListener("message", (ev) => {
    const m = ev.data || {};
    if (!m.pedit) return;
    if (m.type === "hash") hash = m.hash || "";
    if (m.type === "scroll") scrollY = m.y || 0;
    if (m.type === "ready") send({ type: "pick", on: pick });
    if (m.type === "locate") reveal(m.path);
  });
  function note(msg) { const n = $("#note"); n.textContent = msg; n.classList.add("show"); clearTimeout(n._t); n._t = setTimeout(() => n.classList.remove("show"), 2200); }

  /* ---------------- export / import ---------------- */
  function exportHTML() {
    const who = $("#who").value.trim();
    if (!who) { $("#who").focus(); note("Escriviu el vostre nom abans de guardar."); return; }
    const edits = allEdits();
    if (!edits.length) { note("Encara no hi ha cap canvi per guardar."); return; }
    const date = new Date();
    const payload = { format: "edicions-genealogia/1", product: S.product, title: S.title, author: who, date: date.toISOString(), edits };
    const json = JSON.stringify(payload, null, 1).replace(/</g, "\\u003c");
    const cell = (v) => {
      if (v == null || v === "") return `<span class="none">—</span>`;
      const s = String(v);
      return /^https?:\/\/\S+$/.test(s) ? `<a href="${esc(s)}">${esc(s)}</a><br><img src="${esc(s)}" alt="">` : esc(s);
    };
    const rows = edits.map((e) => e.op === "add"
      ? `<tr><td>${esc(S.addLabel ? S.addLabel(e) : "Nou element · " + e.p)}</td><td><span class="none">(nou)</span></td><td>${Object.entries(e.v).filter(([k, v]) => !["id", "n", "c"].includes(k) && v !== "" && v != null).map(([k, v]) => `<b>${esc(LABELS[k] || k)}:</b> ${cell(v)}`).join("<br>")}</td></tr>`
      : `<tr><td>${esc(pathLabel(e.p))}<br><code>${esc(e.p)}</code></td><td>${cell(e.o)}</td><td>${cell(e.v)}</td></tr>`).join("");
    const html = `<!doctype html>
<html lang="ca"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Edicions · ${esc(S.title)} · ${esc(who)}</title>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@200;300;400&display=swap" rel="stylesheet">
<style>
body{font-family:"Jost","Helvetica Neue",Helvetica,Arial,sans-serif;font-weight:300;color:#2D3A47;background:#FFF7E6;margin:0;padding:32px 40px;line-height:1.5}
h1{font-weight:200;font-size:30px;margin:4px 0 6px}.k{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#5B6673}
table{border-collapse:collapse;width:100%;margin-top:22px;background:#FFFBF2}th,td{border:1px solid rgba(45,58,71,.25);padding:8px 10px;vertical-align:top;text-align:left;font-size:14px}
th{font-weight:400;font-size:11px;letter-spacing:.14em;text-transform:uppercase;background:#2D3A47;color:#FFF7E6}td:first-child{width:28%;color:#5B6673}
td code{font-size:11px;color:#A9B7C6}td img{max-width:220px;max-height:160px;margin-top:6px}.none{color:#A9B7C6}p.n{max-width:60em;color:#5B6673}
</style></head><body>
<p class="k">Edicions · ${esc(S.title)}</p>
<h1>${edits.length} ${edits.length === 1 ? "canvi" : "canvis"} de ${esc(who)}</h1>
<p class="k">${esc(date.toLocaleString("ca-ES"))}</p>
<p class="n">Aquest fitxer recull els canvis fets amb l’editor. Per continuar editant, obriu l’editor i premeu «Importar». Per publicar-los: <code>python3 editor/apply_edits.py aquest-fitxer.html</code>.</p>
<table><thead><tr><th>On</th><th>Abans</th><th>Després</th></tr></thead><tbody>${rows}</tbody></table>
<script type="application/json" id="edicions">${json}</script>
</body></html>`;
    const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    a.download = `edicions-${S.product}-${slug(who) || "anonim"}-${date.toISOString().slice(0, 10)}.html`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    note("Fitxer guardat a les baixades.");
  }
  function importFile(file) {
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const doc = new DOMParser().parseFromString(rd.result, "text/html");
        const node = doc.getElementById("edicions");
        const data = JSON.parse(node ? node.textContent : rd.result);
        if (data.product !== S.product) { alert(`Aquest fitxer és de l’editor «${data.product}», no d’aquest («${S.product}»).`); return; }
        const n = Object.keys(state.sets).length + state.adds.length;
        if (n && !confirm(`Teniu ${n} canvis sense guardar. Voleu substituir-los pels del fitxer?`)) return;
        resetAll(true);
        data.edits.forEach((e) => {
          if (e.op === "add") { state.adds.push({ op: "add", p: e.p, v: e.v }); K.apply([e]); }
          else { ORIG[e.p] = K.get(e.p); state.sets[e.p] = { p: e.p, v: e.v, o: ORIG[e.p] }; K.set(e.p, e.v); }
        });
        if (data.author && !$("#who").value) $("#who").value = data.author;
        save();
        rebuild();
        note(`Importats ${data.edits.length} canvis.`);
      } catch (err) { alert("No s’ha pogut llegir el fitxer: no és un fitxer d’edicions."); }
    };
    rd.readAsText(file);
  }
  function resetAll(silent) {
    Object.values(state.sets).forEach((e) => K.set(e.p, ORIG[e.p]));
    if (state.adds.length && S.removeAdded) state.adds.forEach((a) => S.removeAdded(a));
    state = { sets: {}, adds: [] };
    if (!silent) { save(); rebuild(); }
  }

  /* ---------------- page ---------------- */
  function rebuild() {
    INDEX = null;
    const tree = $("#tree");
    tree.innerHTML = "";
    if (S.extras) S.extras(api, tree);
    S.roots.forEach((r) => {
      const d = group(r.path, r.label, K.get(r.path));
      tree.appendChild(d);
      if (r.open) { d.open = true; fill(d); }
    });
    count();
    schedulePreview();
  }

  const api = {
    get state() { return state; }, save, note, checkImage, esc, reveal,
    addItem(a) { state.adds.push(a); K.apply([a]); save(); },
    removeItem(id) {
      const i = state.adds.findIndex((a) => a.v.id === id);
      if (i < 0) return;
      const a = state.adds.splice(i, 1)[0];
      if (S.removeAdded) S.removeAdded(a);
      save();
    },
    updateItem(id, v) {
      const a = state.adds.find((x) => x.v.id === id);
      if (!a) return;
      if (S.removeAdded) S.removeAdded(a);
      a.v = v;
      K.apply([a]);
      save();
    },
  };

  document.title = "Editor · " + S.title;
  document.body.innerHTML = `
  <aside class="side">
    <header>
      <p class="kicker">Editor · ${esc(S.title)}</p>
      <h1>Editeu textos i imatges</h1>
      <div class="who"><input id="who" type="text" placeholder="El vostre nom (apareixerà al fitxer)" autocomplete="name"></div>
      <div class="actions">
        <button class="primary" id="save" type="button">Guardar</button>
        <button id="imp" type="button">Importar</button>
        <button class="ghost" id="clear" type="button">Descartar tots els canvis</button>
        <span class="count" id="count"></span>
        <input type="file" id="file" accept=".html,.htm,.json" hidden>
      </div>
      <p class="help">Els canvis es desen sols en aquest navegador. «Guardar» descarrega un fitxer HTML amb tots els canvis: és el que cal enviar. Per canviar una imatge, enganxeu l’enllaç a la imatge (per exemple, d’un fitxer de Wikimedia Commons).</p>
    </header>
    <div class="search"><input id="q" type="search" placeholder="Cerca un text (p. ex. «Vasari», «Renaixement»)…"><ul class="results" id="results"></ul></div>
    <div class="tree" id="tree"></div>
  </aside>
  <section class="view">
    <div class="bar"><span class="kicker">Vista prèvia</span>
      <label id="pickl" class="on" title="Amb aquesta opció activada, clicar un text de la vista prèvia obre el seu camp. Desactiveu-la per navegar per la pàgina (canviar de concepte, d’època…)."><input type="checkbox" id="pick" checked> Clicar un text obre el seu camp</label>
      <button class="small" id="open" type="button">Obrir en una pestanya</button></div>
    <div class="frame" id="frame"><div class="note" id="note"></div></div>
  </section>
  <div class="modal" id="modal" hidden><div class="box" id="mbox"></div></div>`;

  $("#who").value = localStorage.getItem("editor-who") || "";
  $("#who").addEventListener("input", () => localStorage.setItem("editor-who", $("#who").value));
  $("#save").addEventListener("click", exportHTML);
  $("#imp").addEventListener("click", () => $("#file").click());
  $("#file").addEventListener("change", () => { if ($("#file").files[0]) importFile($("#file").files[0]); $("#file").value = ""; });
  $("#clear").addEventListener("click", () => {
    const n = Object.keys(state.sets).length + state.adds.length;
    if (!n || confirm(`Es descartaran ${n} canvis. Segur?`)) resetAll(false);
  });
  $("#q").addEventListener("input", () => search($("#q").value));
  $("#results").addEventListener("click", (ev) => { const b = ev.target.closest("[data-p]"); if (b) reveal(b.dataset.p); });
  $("#pick").addEventListener("change", () => { pick = $("#pick").checked; $("#pickl").classList.toggle("on", pick); send({ type: "pick", on: pick }); });
  $("#open").addEventListener("click", () => {
    const w = window.open("", "_blank");
    if (w) { w.name = "pedit:" + JSON.stringify({ edits: allEdits() }); w.location = S.page + (hash || ""); }
  });

  load();
  rebuild();
})();
