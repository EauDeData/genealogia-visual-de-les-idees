/* =====================================================================
   Miniatures que orbiten al voltant dels nodes (efecte decoratiu).
   Mòdul independent: per eliminar-lo, esborreu la línia
   <script src="orbit.js"></script> d'index.html (i, si voleu, aquest fitxer).
   Fa servir window.CONCEPT_WORKS (data.js): obres més citades de cada concepte.
   ===================================================================== */
(function () {
  "use strict";
  const WORKS = window.CONCEPT_WORKS;
  const canvas = document.getElementById("canvas");
  if (!WORKS || !canvas) return;

  // quin concepte representa cada node
  const CONCEPT = {
    art: "art", bellesa: "bellesa", novetat: "novetat", geni: "geni",
    estil: "estil", estilE: "estil", estilA: "estil",
    gust: "gust", gustM: "gust", gustP: "gust",
  };
  const PER_NODE = 5;
  const PERIOD = 90; // segons per volta: lent, perquè no distregui

  const style = document.createElement("style");
  style.textContent = `
    .orbit { position: absolute; left: 0; top: 0; width: 2.4rem; height: 2.4rem; z-index: 2;
             pointer-events: none; overflow: hidden; border: 1px solid var(--cream); }
    .orbit img { width: 100%; height: 100%; object-fit: cover; filter: saturate(.75); }`;
  document.head.appendChild(style);

  const items = [];
  canvas.querySelectorAll(".node").forEach((node, n) => {
    const list = WORKS[CONCEPT[node.dataset.id]] || [];
    // cada node agafa un tros diferent de la llista, perquè els subnodes no repeteixin
    const offset = ["estilA", "gustP"].includes(node.dataset.id) ? PER_NODE : 0;
    for (let i = 0; i < PER_NODE; i++) {
      const q = list[(offset + i) % (list.length || 1)];
      if (!q) continue;
      const el = document.createElement("span");
      el.className = "orbit";
      const w = (window.WORKS || {})[q];
      el.innerHTML = `<img src="${w && w.url ? w.url : "../data/thumbs/" + q + ".jpg"}" alt="">`;
      canvas.appendChild(el);
      items.push({ el, node, phase: (i / PER_NODE) * Math.PI * 2 + n * 0.9 });
    }
  });

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t0 = performance.now();
  function frame(now) {
    const a0 = still ? 0 : ((now - t0) / 1000 / PERIOD) * Math.PI * 2;
    items.forEach(({ el, node, phase }) => {
      const hidden = node.classList.contains("off");
      // el node està centrat a (offsetLeft, offsetTop) perquè fa servir translate(-50%, -50%)
      const cx = node.offsetLeft, cy = node.offsetTop;
      const rx = node.offsetWidth * 0.72, ry = node.offsetHeight * 0.95;
      const a = a0 + phase;
      const depth = Math.sin(a);                 // -1 (lluny) … 1 (a prop); sempre per sota dels nodes
      const s = 0.7 + 0.3 * (depth + 1) / 2;     // perspectiva: més petit quan és lluny
      const x = cx + rx * Math.cos(a), y = cy + ry * 0.55 * depth;
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${s})`;
      el.style.opacity = hidden ? 0 : (0.35 + 0.5 * (depth + 1) / 2).toFixed(2);
    });
    if (!still) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  if (still) window.addEventListener("resize", () => requestAnimationFrame(frame));
})();
