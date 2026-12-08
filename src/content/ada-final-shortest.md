# Final focus — Shortest paths: Dijkstra & Bellman-Ford

## Dijkstra’s algorithm (from class slides)

**Goal:** Single-source shortest paths in a graph with **non-negative** edge weights.

### Relaxation rule (memorize exactly)

From the lecture slide:

$$
\text{if } d(u) + c(u,v) < d(v)\ \text{ then }\ d(v) \leftarrow d(u) + c(u,v)
$$

That is the only update Dijkstra ever does.

### Pseudocode

```
Dijkstra(G, w, s):
  for each vertex v:
    d[v] ← ∞
    parent[v] ← NIL
  d[s] ← 0
  S ← ∅                 // settled (visited) vertices
  Q ← all vertices      // priority queue by d[]
  while Q is not empty:
    u ← ExtractMin(Q)
    S ← S ∪ {u}
    for each neighbor v of u:
      if d[u] + w(u,v) < d[v]:
        d[v] ← d[u] + w(u,v)
        parent[v] ← u
```

### Class table walk (undirected example)

Slides track **Visited vertices** vs tentative distances for $A..F$, starting at $A$:

| Settled order (from slide) | Idea |
|---|---|
| Start $A$ | $d(A)=0$, others $\infty$ |
| Then $F$ | Edge $A$–$F$ gave $d(F)=7$ (cheapest first hop in their figure) |
| Then $C$, $B$, $D$, $E$ | Repeatedly pick unsettled vertex with smallest $d$ and relax neighbors |

Path reconstructions mentioned on the slide:

- $A \rightarrow E$ reconstructed via intermediate vertices (e.g. cost $20$)
- $A \rightarrow D$ likewise via $A,C,B,D$ style path listing

**Exam tip:** On paper, keep a row per settled vertex and a column per node — exactly like the slide table. Never re-open a settled vertex when weights are non-negative.

### Complexity

| PQ | Time |
|---|---|
| Binary heap | $O((V+E)\log V)$ |
| Dense + array | $O(V^2)$ |

## Bellman-Ford algorithm

**Goal:** Single-source shortest paths that **allow negative weights**, and can detect **negative cycles**.

### Pseudocode

```
BellmanFord(G, w, s):
  for each v: d[v] ← ∞; parent[v] ← NIL
  d[s] ← 0
  for i ← 1 to |V|-1:
    for each edge (u,v) in E:
      if d[u] + w(u,v) < d[v]:
        d[v] ← d[u] + w(u,v)
        parent[v] ← u
  for each edge (u,v) in E:          // |V|-th pass
    if d[u] + w(u,v) < d[v]:
      report "negative cycle reachable from s"
```

After $|V|-1$ rounds, if anything still relaxes, a negative cycle is reachable.

**Time:** $O(VE)$.

## Bellman-Ford vs Dijkstra (must-know)

| | **Dijkstra** | **Bellman-Ford** |
|---|---|---|
| Edge weights | **Non-negative only** | Negative OK |
| Negative cycle | Cannot handle / assume none | Detects if reachable from source |
| Speed | Faster with heap | Slower $O(VE)$ |
| Technique | Greedy + PQ | Dynamic programming–style $|V|-1$ relax-all-edges |
| Typical use | Maps with positive costs | Arbitrage, routing with penalties |

**One-line exam answer:**  
*Use Dijkstra when all weights ≥ 0; use Bellman-Ford when negatives are possible or you must detect negative cycles.*

### Also remember vs BFS

- **BFS** = shortest path in **unweighted** graphs (or equal-weight edges), measured in #edges.
- **Dijkstra** = weighted non-negative.
- **Bellman-Ford** = weighted, negatives allowed.

## Quiz quick-review

- Relaxation: `if d(u)+c(u,v) < d(v) then update`.
- Dijkstra settles the globally closest unsettled vertex; never use with negative edges.
- Bellman-Ford: $|V|-1$ full edge passes + one detection pass.
- Negative weights / cycle detection → Bellman-Ford; positive dense/sparse maps → Dijkstra.
