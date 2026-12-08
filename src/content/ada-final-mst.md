# Final focus — MST: Prim, Kruskal & properties

A **Minimum Spanning Tree (MST)** of a connected, undirected, weighted graph $G=(V,E)$ is a subset of edges that:

- connects **all** vertices
- has **no cycles** (so it is a tree)
- has the **minimum possible total edge weight** among all spanning trees

If $|V|=n$, every spanning tree (and every MST) has exactly **$n-1$ edges**.

## MST is a subset of the graph

Important exam phrasing:

> An MST is a **subset of the edges** of $G$ that forms a spanning tree of minimum weight.

So:

- MST edges $\subseteq E$
- MST uses all vertices $V$
- MST never invents new edges that are not in $G$
- Removing any MST edge disconnects the tree; adding any unused edge creates a cycle

### Core MST properties (memorize)

1. **Cut property.** For any cut of the graph, a lightest edge crossing the cut belongs to some MST. Prim repeatedly picks such an edge.
2. **Cycle property.** In any cycle, a heaviest edge is not needed in some MST. Kruskal never adds an edge that would close a cycle.
3. **Uniqueness.** If all edge weights are distinct, the MST is unique.
4. **Subset / tree shape.** Connected, acyclic, $|E_{\text{MST}}|=n-1$.
5. **Optimality.** Total weight is $\le$ any other spanning tree’s weight.

## Prim’s algorithm

**Idea:** Grow one tree from a start vertex. Always add the **cheapest edge that connects a new vertex** to the tree (safe cut edge).

### Pseudocode (exam style)

```
Prim(G, w, s):
  for each vertex u:
    key[u] ← ∞
    parent[u] ← NIL
  key[s] ← 0
  Q ← all vertices   // priority queue by key
  while Q is not empty:
    u ← ExtractMin(Q)
    for each neighbor v of u:
      if v ∈ Q and w(u,v) < key[v]:
        parent[v] ← u
        key[v] ← w(u,v)
  return parent      // MST edges are (parent[v], v)
```

### Complexity (typical answers)

| Implementation | Time |
|---|---|
| Binary heap | $O(E \log V)$ |
| Fibonacci heap (theory) | $O(E + V \log V)$ |
| Dense graph, array PQ | $O(V^2)$ |

**Best intuition:** Prim likes **dense** graphs (many edges).

## Kruskal’s algorithm

**Idea:** Sort all edges by weight. Add an edge if it **does not create a cycle** (union–find / disjoint sets).

### Pseudocode

```
Kruskal(G, w):
  A ← ∅
  for each vertex v:
    MakeSet(v)
  sort edges of E by increasing weight
  for each edge (u,v) in sorted order:
    if FindSet(u) ≠ FindSet(v):
      A ← A ∪ {(u,v)}
      Union(u,v)
  return A
```

### Complexity

Sorting dominates: $O(E \log E)$ (≈ $O(E \log V)$). Union–find is nearly $O(E\,\alpha(V))$.

**Best intuition:** Kruskal likes **sparse** graphs.

## Prim vs Kruskal (high-yield table)

| | **Prim** | **Kruskal** |
|---|---|---|
| Growth style | Grows **one** tree | Builds a **forest**, merges components |
| Edge choice | Cheapest edge leaving the current tree | Globally cheapest safe edge |
| Data structure | Priority queue on vertices | Sort edges + Union–Find |
| Starts from | A chosen start vertex | No special start (edge list) |
| Graph preference | Dense | Sparse |
| Works on | Connected undirected weighted | Same (or yields forest on disconnected) |
| Cycle handling | Never connects inside the tree | Explicitly skips cycle-making edges |

**One-line exam answer:**  
*Prim grows a single tree using a priority queue; Kruskal sorts edges and uses Union–Find to avoid cycles. Prefer Prim for dense graphs, Kruskal for sparse.*

## 3 real-life applications (Prim & Kruskal)

Use these three — they cover networking, utilities, and clustering:

1. **Network / cable layout (ISP, LAN backbone).** Connect every office/router with minimum total cable cost → MST. Kruskal is natural when you have a long list of possible links; Prim when you expand from a hub.
2. **Utility grids (electricity, water, gas).** Lay pipes/wires so every house is connected with minimum pipe length → MST. Same algorithms; disconnected regions would need a forest of MSTs.
3. **Clustering / image segmentation approximation.** Build an MST, then remove the heaviest edges to split into clusters (single-linkage style). Kruskal’s edge-order view makes “cut expensive links” intuitive.

Honorable mentions if they ask for more: circuit design (wire length), approximating TSP (MST is a building block), road networks between cities with minimum construction cost.

## Tiny worked intuition

Suppose edges sorted: $(A,B)=1,\ (B,C)=2,\ (A,C)=5,\ (C,D)=3$.

**Kruskal:** take $AB$, then $BC$, skip $AC$ (cycle), take $CD$. MST weight $1+2+3=6$.

**Prim from A:** grow with $AB$, then $BC$, then $CD$ — same tree.

## Quiz quick-review

- MST = connected + acyclic + min total weight; **$n-1$ edges**; edges ⊆ $E$.
- Cut property → Prim; cycle property → Kruskal.
- Prim: PQ; Kruskal: sort + Union–Find.
- Dense → Prim; sparse → Kruskal.
- Apps: cable networks, utility grids, clustering by cutting heavy MST edges.
