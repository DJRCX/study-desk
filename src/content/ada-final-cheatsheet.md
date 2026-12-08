# SE214 Final — last-night cheatsheet

Built around your exam shortlist: **Kruskal · Prim · Dijkstra · Bellman · LCS · MST properties · IRL apps · comparisons**.

## 30-second algorithm picker

| Problem | Algorithm |
|---|---|
| Min cable to connect all nodes | **Prim** or **Kruskal** (MST) |
| Dense graph MST | **Prim** |
| Sparse graph MST | **Kruskal** |
| Shortest path, weights ≥ 0 | **Dijkstra** |
| Shortest path, negative weights / detect neg cycle | **Bellman-Ford** |
| Shortest path, unweighted | **BFS** |
| Deep exploration / cycles / topo | **DFS** |
| Longest common subsequence | **LCS DP** |

## Prim vs Kruskal

| | Prim | Kruskal |
|---|---|---|
| Grows | One tree | Forest → merges |
| DS | Priority queue | Sort + Union–Find |
| Prefer | Dense | Sparse |

## MST properties

- Connected, no cycles, **$n-1$ edges**
- Edge set is a **subset of $E$**
- Cut property (Prim) / cycle property (Kruskal)
- Distinct weights ⇒ unique MST

## 3 IRL applications (Prim & Kruskal)

1. Telecom / LAN cable layout — min total wire  
2. Utility networks (power, water, gas)  
3. Clustering by cutting heavy MST edges  

## Dijkstra vs Bellman-Ford

| | Dijkstra | Bellman-Ford |
|---|---|---|
| Weights | ≥ 0 only | Negatives OK |
| Neg cycle | No | Detects |
| Core loop | Extract-min + relax adj | $\|V\|-1$× relax **all** edges |
| Time | Better with heap | $O(VE)$ |

**Relaxation (both):** if $d(u)+c(u,v)<d(v)$ then update $d(v)$.

## LCS pseudocode (write this)

```
// init: C[i][0]=C[0][j]=0
for i ← 1 to m:
  for j ← 1 to n:
    if X[i] == Y[j]:
      C[i][j] ← C[i-1][j-1] + 1
    else:
      C[i][j] ← max(C[i][j-1], C[i-1][j])
// length = C[m][n]
// reconstruct: from (m,n) — match → diagonal+letter; else go to larger neighbor
```

Anchor example: `PRESIDENT` / `PROVIDENCE` → length **6**.

## Graph one-liners

- Undirected: $\sum \deg(v)=2|E|$
- BFS = queue; DFS = stack/recursion

## Drill order (60–90 min)

1. Write Prim vs Kruskal table from memory  
2. Write Dijkstra vs Bellman-Ford table  
3. Blank-fill one LCS table (PRESIDENT or ABCBDAB)  
4. List 3 MST apps + “MST ⊆ edges, $n-1$ edges”  
5. One Dijkstra relaxation row by hand  

You’re ready when you can do steps 1–4 without peeking.
