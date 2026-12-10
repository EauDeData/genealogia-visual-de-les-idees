"""Find an organic node layout for the P2 knowledge graph with as few edge crossings as possible.

The graph is built with networkx and checked for planarity. Candidate layouts come from
networkx's force-directed spring layout (many random seeds); the two "Estil" nodes and the
two "Gust" nodes are tied by a strong extra edge so each pair stays together (they are
drawn inside a dashed group box). A candidate is scored, in this order of importance, by:
  1. edge crossings in the four states of the graph: "Gust" and "Estil" each either split
     in two or collapsed into one node (placed between its two halves);
  2. overlaps: node boxes overlapping each other, the two group boxes overlapping, a group box covering another node,
     or an edge passing through a node it does not belong to;
  3. readability: temporal edges long enough for their beads, nodes well spread out.

Usage:  python3 p2/layout.py   ->  writes p2/layout.json (positions in 0..1)
"""
import itertools
import json
import os

import networkx as nx

SINGLES = ["art", "bellesa", "novetat", "geni"]
PAIRS = [("estilE", "estilA"), ("gustM", "gustP")]
EDGES_ALWAYS = [("art", "bellesa"), ("art", "novetat"), ("geni", "novetat"),
                ("geni", "estilA"), ("estilE", "bellesa")]
EDGES_SPLIT = [("gustM", "bellesa"), ("gustM", "estilE"), ("gustP", "estilA")]
EDGES_COLLAPSED = [("gust", "bellesa")]
ASPECT = 1.45  # width / height of the drawing area


def graph(gust_split, estil_split):
    g = nx.DiGraph()
    edges = EDGES_ALWAYS + (EDGES_SPLIT if gust_split else EDGES_COLLAPSED)
    if not estil_split:  # edges to either Estil half go to the collapsed "estil" node
        edges = [tuple("estil" if n in ("estilE", "estilA") else n for n in e) for e in edges]
    g.add_edges_from(edges)
    return g


STATES = [(gs, es) for gs in (True, False) for es in (True, False)]


def ccw(a, b, c):
    return (c[1] - a[1]) * (b[0] - a[0]) - (b[1] - a[1]) * (c[0] - a[0])


def crosses(p1, p2, p3, p4):
    return ccw(p1, p3, p4) * ccw(p2, p3, p4) < 0 and ccw(p1, p2, p3) * ccw(p1, p2, p4) < 0


def through_cell(p, q, c, half=0.32):
    for i in range(1, 20):
        t = i / 20
        x, y = p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t
        if abs(x - c[0]) < half and abs(y - c[1]) < half:
            return True
    return False


def evaluate(pos, g):
    pts = {n: (pos[n][0] * ASPECT, pos[n][1]) for n in g.nodes}
    edges = list(g.edges)
    cr = sum(crosses(pts[a], pts[b], pts[c], pts[d])
             for (a, b), (c, d) in itertools.combinations(edges, 2) if len({a, b, c, d}) == 4)
    return cr, edges, pts


BOX = (0.22, 0.24)  # node box (w, h) in the normalised drawing area, measured with the wide side panel open


def boxes_overlap(a, b, w, h):
    return abs(a[0] - b[0]) < w and abs(a[1] - b[1]) < h


def normalise(pos):
    xs, ys = [p[0] for p in pos.values()], [p[1] for p in pos.values()]
    sx, sy = (max(xs) - min(xs)) or 1, (max(ys) - min(ys)) or 1
    return {n: ((p[0] - min(xs)) / sx, (p[1] - min(ys)) / sy) for n, p in pos.items()}


def score(pos, g_full, g_others):
    for grp, (m1, m2) in (("gust", ("gustM", "gustP")), ("estil", ("estilE", "estilA"))):
        pos[grp] = ((pos[m1][0] + pos[m2][0]) / 2, (pos[m1][1] + pos[m2][1]) / 2)
    crossings = sum(evaluate(pos, g)[0] for g in [g_full] + g_others)
    real = [n for n in pos if n not in ("gust", "estil")]
    overlaps = sum(boxes_overlap(pos[a], pos[b], BOX[0], BOX[1]) for a, b in itertools.combinations(real, 2))
    for m1, m2 in PAIRS:  # group box = union of its two node boxes
        l = min(pos[m1][0], pos[m2][0]) - BOX[0] / 2; r = max(pos[m1][0], pos[m2][0]) + BOX[0] / 2
        t = min(pos[m1][1], pos[m2][1]) - BOX[1] / 2; b = max(pos[m1][1], pos[m2][1]) + BOX[1] / 2
        overlaps += sum(l < pos[n][0] < r and t < pos[n][1] < b for n in real if n not in (m1, m2))
    gboxes = []
    for m1, m2 in PAIRS:
        gboxes.append((min(pos[m1][0], pos[m2][0]) - BOX[0] / 2, max(pos[m1][0], pos[m2][0]) + BOX[0] / 2,
                       min(pos[m1][1], pos[m2][1]) - BOX[1] / 2, max(pos[m1][1], pos[m2][1]) + BOX[1] / 2))
    (l1, r1, t1, b1), (l2, r2, t2, b2) = gboxes
    overlaps += 3 * (l1 < r2 and l2 < r1 and t1 < b2 and t2 < b1)  # the two group boxes overlap
    pts = {n: (pos[n][0] * ASPECT, pos[n][1]) for n in real}
    overlaps += sum(through_cell(pts[a], pts[b], pts[n], half=0.09)
                    for a, b in g_full.edges for n in real if n not in (a, b))
    temporal = min(((pts[a][0] - pts[b][0]) ** 2 + (pts[a][1] - pts[b][1]) ** 2) ** 0.5
                   for a, b in (("art", "novetat"), ("estilE", "bellesa")))
    spread = min(((pts[a][0] - pts[b][0]) ** 2 + (pts[a][1] - pts[b][1]) ** 2) ** 0.5
                 for a, b in itertools.combinations(real, 2))
    return (crossings, overlaps, -round(temporal + spread, 3))


def main():
    for gs, es in STATES:
        print(f"planar (Gust {'dividit' if gs else 'unit'}, Estil {'dividit' if es else 'unit'}):",
              nx.check_planarity(graph(gs, es).to_undirected())[0])
    g_full = graph(True, True)
    g_others = [graph(gs, es) for gs, es in STATES[1:]]
    layout_graph = g_full.to_undirected()
    for a, b in PAIRS:
        layout_graph.add_edge(a, b, weight=3)

    best = None
    for seed in range(1500):
        raw = nx.spring_layout(layout_graph, seed=seed, weight="weight", k=0.9)
        pos = normalise({n: tuple(p) for n, p in raw.items()})
        key = score(pos, g_full, g_others)
        if best is None or key < best[0]:
            best = (key, seed, pos)

    (crossings, overlaps, neg), seed, pos = best
    print(f"best: spring seed {seed}  crossings (4 states)={crossings}  overlaps={overlaps}")
    pos = {n: p for n, p in pos.items() if n not in ("gust", "estil")}
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "layout.json")
    with open(out, "w") as fh:
        json.dump({n: [round(x, 3), round(y, 3)] for n, (x, y) in pos.items()}, fh, indent=1)
    print(json.dumps({n: [round(x, 2), round(y, 2)] for n, (x, y) in pos.items()}))


if __name__ == "__main__":
    main()
