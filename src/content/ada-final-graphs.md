# Final support — Graphs, BFS & DFS

## Graph basics (from Graph.pptx)

- A graph $G=(V,E)$ has vertices and edges (directed or undirected, weighted or not).
- **Handshaking lemma (undirected):** the sum of all vertex degrees equals **twice** the number of edges:

$$
\sum_{v \in V} \deg(v) = 2|E|
$$

That single line is the main extractable theory bullet from the Graph deck (many slides are diagram-only).

### Vocabulary to keep ready

| Term | Meaning |
|---|---|
| Adjacent / neighbor | Connected by an edge |
| Path | Sequence of edges joining vertices |
| Cycle | Path that returns to start |
| Connected | Every pair reachable (undirected) |
| Tree | Connected acyclic graph |
| Spanning tree | Tree using all vertices of $G$ |
| Weighted | Edges have costs $w(e)$ |

## Breadth-First Search (BFS)

**Idea:** Explore level by level using a **queue**. First time you reach a node is via a shortest path in **# of edges**.

### Pseudocode

```
BFS(G, s):
  for each v: dist[v] ← ∞; parent[v] ← NIL
  dist[s] ← 0
  Q ← empty queue
  enqueue(Q, s)
  while Q is not empty:
    u ← dequeue(Q)
    for each neighbor v of u:
      if dist[v] = ∞:
        dist[v] ← dist[u] + 1
        parent[v] ← u
        enqueue(Q, v)
```

**Use when:** unweighted shortest path, component discovery, bipartite check.

**Time:** $O(V+E)$.

> Class BFS deck is mostly diagrams — know the queue + level-order story cold.

## Depth-First Search (DFS)

From the DFS lecture text:

> DFS starts at a node and explores **as far as possible** along a branch before backtracking. Implement with **recursion** or an explicit **stack**.

### Pseudocode (recursive)

```
DFS(G):
  for each v: color[v] ← WHITE; parent[v] ← NIL
  time ← 0
  for each v:
    if color[v] = WHITE: DFS-Visit(v)

DFS-Visit(u):
  color[u] ← GRAY
  time ← time + 1; d[u] ← time
  for each neighbor v of u:
    if color[v] = WHITE:
      parent[v] ← u
      DFS-Visit(v)
  color[u] ← BLACK
  time ← time + 1; f[u] ← time
```

**Use when:** cycle detection, topological sort (DAG), connected/strongly connected components, maze-style deep exploration.

**Time:** $O(V+E)$.

## BFS vs DFS (exam contrast)

| | **BFS** | **DFS** |
|---|---|---|
| Structure | Queue | Stack / recursion |
| Explores | Breadth (level by level) | Depth first, then backtrack |
| Shortest path (#edges) | Yes | No (not guaranteed) |
| Good for | Unweighted shortest path | Cycles, topo sort, SCC |

From your Algorithm presentation notes: *BFS for shortest unweighted path; DFS for cycles / topo sort.*

## How this connects to the final must-list

- Spanning trees / MST algorithms walk the **edge set** of a graph — Graph vocabulary matters.
- Dijkstra generalizes BFS’s “closest first” idea to **weighted** non-negative edges.
- LCS is DP, not a graph search — don’t mix them unless asked about state graphs.

## Quiz quick-review

- $\sum \deg = 2|E|$ undirected.
- BFS = queue = unweighted shortest path.
- DFS = stack/recursion = deep explore + backtrack.
- Tree = connected + no cycle; spanning tree hits every vertex.
