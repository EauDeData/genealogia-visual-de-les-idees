/* Edits hook — loaded by every product page right before app.js.

   1. Applies the accepted edits in window.EDITS (from pN/edits.js, written by editor/apply_edits.py).
   2. In the editor's live preview (iframe whose window.name starts with "pedit:"), also applies the
      edits being made, lets the editor locate a text by clicking it, and reports the page's #hash.
   3. Fills static texts marked with data-edit="path" (masthead, etc.).

   An edit is {p: "P3/CONCEPTS/[art]/actual", v: "new text"} — a path of keys from `window`;
   "[x]" picks the array item whose id is x. {op: "add", p: "ARTWORKS", v: {...}} appends an item. */
(function () {
  "use strict";
  const step = (o, s) => {
    if (o == null) return undefined;
    const m = /^\[(.+)\]$/.exec(s);
    if (m) return Array.isArray(o) ? o.find((x) => x && String(x.id) === m[1]) : undefined;
    return o[s];
  };
  const get = (path) => path.split("/").reduce(step, window);
  function set(path, v) {
    const ps = path.split("/");
    const last = ps.pop();
    const o = ps.reduce(step, window);
    if (o == null || /^\[.+\]$/.test(last)) return false;
    o[last] = v;
    return true;
  }
  function apply(list) {
    (list || []).forEach((e) => {
      try {
        if (e.op === "add") {
          const arr = get(e.p);
          if (Array.isArray(arr) && !arr.some((x) => x && x.id === e.v.id)) arr.push(JSON.parse(JSON.stringify(e.v)));
        } else set(e.p, e.v);
      } catch (err) { console.warn("edit no aplicada", e, err); }
    });
  }
  window.EDITKIT = { get, set, apply };
  apply(window.EDITS);

  let preview = null;
  if (typeof window.name === "string" && window.name.indexOf("pedit:") === 0) {
    try { preview = JSON.parse(window.name.slice(6)); } catch (e) { preview = null; }
  }
  if (preview) apply(preview.edits);

  document.querySelectorAll("[data-edit]").forEach((el) => {
    const v = get(el.dataset.edit);
    if (typeof v === "string") el.textContent = v;
  });

  if (!preview || window.parent === window) return;

  /* ---- live preview inside the editor ---- */
  const post = (m) => window.parent.postMessage(Object.assign({ pedit: true }, m), "*");
  const style = document.createElement("style");
  style.textContent =
    "html.pick [data-edit]{outline:1px dashed rgba(180,106,114,.7);outline-offset:2px;cursor:text}" +
    "html.pick [data-edit]:hover{outline:2px solid #B46A72;background:rgba(247,200,211,.25)}";
  document.head.appendChild(style);
  document.addEventListener("click", (ev) => {
    if (!document.documentElement.classList.contains("pick")) return;
    const t = ev.target.closest("[data-edit]");
    if (!t) return;
    ev.preventDefault();
    ev.stopPropagation();
    post({ type: "locate", path: t.dataset.edit });
  }, true);
  window.addEventListener("message", (ev) => {
    const m = ev.data || {};
    if (m.pedit && m.type === "pick") document.documentElement.classList.toggle("pick", !!m.on);
  });
  if (preview.scroll) window.addEventListener("load", () => setTimeout(() => window.scrollTo(0, preview.scroll), 50));
  let st;
  window.addEventListener("scroll", () => { clearTimeout(st); st = setTimeout(() => post({ type: "scroll", y: window.scrollY }), 150); }, { passive: true });
  let lastHash = null;
  setInterval(() => {
    if (location.hash !== lastHash) { lastHash = location.hash; post({ type: "hash", hash: location.hash }); }
  }, 300);
  post({ type: "ready" });
})();
