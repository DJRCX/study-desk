# Final focus — LCS pseudocode & table

**Longest Common Subsequence (LCS):** longest sequence that appears in both strings **in order**, not necessarily contiguously.

Examples from class:

- $X=$ `EABCD`, $Y=$ `BACDE` → common subsequence ideas like `ABCD` / `ACD`…
- $X=$ `PRESIDENT`, $Y=$ `PROVIDENCE` → LCS length **6** (see filled table below)
- $X=$ `ABCBDAB`, $Y=$ `BDCABA` → LCS length **4** (e.g. `BCBA` / `BCAB`)

## The pseudocode you must write

Lecture slide core (the cell rule):

```
if X[i] == Y[j]:
    C[i][j] = C[i-1][j-1] + 1
else:
    C[i][j] = max( C[i][j-1], C[i-1][j] )
```

On the exam you usually need the **full algorithm**, not only that `if`. Write it like this:

### LCS-Length (build the DP table)

```
LCS-Length(X, Y):
    m ← length(X)
    n ← length(Y)

    // create table C[0..m][0..n]
    for i ← 0 to m:
        C[i][0] ← 0          // empty Y prefix
    for j ← 0 to n:
        C[0][j] ← 0          // empty X prefix

    for i ← 1 to m:
        for j ← 1 to n:
            if X[i] == Y[j]:
                C[i][j] ← C[i-1][j-1] + 1
            else:
                C[i][j] ← max( C[i][j-1], C[i-1][j] )

    return C                  // C[m][n] is the LCS length
```

**What each part does**

| Block | Meaning |
|---|---|
| First two loops | Base cases — any empty prefix has LCS length 0 |
| Outer `i` / inner `j` | Fill by increasing prefix lengths of $X$ then $Y$ |
| Match branch | Take diagonal + 1 (extend a common subsequence) |
| Mismatch branch | Take the better of “skip $Y[j]$” (left) or “skip $X[i]$” (up) |
| `C[m][n]` | Final LCS **length** |

Indexing note: if your course treats strings as 1-indexed, use $X[1..m]$, $Y[1..n]$. If 0-indexed in code, map carefully so row/col 0 still stay the empty-prefix borders.

### LCS-Print (reconstruct one LCS string)

After `LCS-Length`, walk backward from `C[m][n]`:

```
LCS-Print(C, X, Y, i, j):
    // call initially with i = m, j = n
    if i == 0 or j == 0:
        return                  // done

    if X[i] == Y[j]:
        LCS-Print(C, X, Y, i-1, j-1)
        print X[i]              // print after recursion → correct order
    else if C[i-1][j] ≥ C[i][j-1]:
        LCS-Print(C, X, Y, i-1, j)    // move up
    else:
        LCS-Print(C, X, Y, i, j-1)    // move left
```

Iterative version (same idea, builds the string in reverse):

```
LCS-Reconstruct(C, X, Y):
    i ← m, j ← n
    S ← empty list
    while i > 0 and j > 0:
        if X[i] == Y[j]:
            prepend X[i] to S
            i ← i - 1
            j ← j - 1
        else if C[i-1][j] ≥ C[i][j-1]:
            i ← i - 1
        else:
            j ← j - 1
    return S                  // one valid LCS
```

### Recurrence (math form)

$$
C[i,j] =
\begin{cases}
0 & i=0 \lor j=0 \\
C[i-1,j-1]+1 & X_i = Y_j \\
\max(C[i,j-1], C[i-1,j]) & X_i \neq Y_j
\end{cases}
$$

**Time / space:** $O(mn)$ to fill the table; reconstruction is $O(m+n)$ extra.

**Space tip (if asked):** you only need the previous row to compute lengths ($O(\min(m,n))$ space), but reconstructing the actual string usually needs the full table or parent pointers.

## Worked table — PRESIDENT × PROVIDENCE

Class fill (rows = letters of `PRESIDENT`, columns = `PROVIDENCE`):

|   | ∅ | P | R | O | V | I | D | E | N | C | E |
|---|---|---|---|---|---|---|---|---|---|---|---|
| ∅ | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| P | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| R | 0 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| E | 0 | 1 | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 | 3 |
| S | 0 | 1 | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 | 3 |
| I | 0 | 1 | 2 | 2 | 2 | 3 | 3 | 3 | 3 | 3 | 3 |
| D | 0 | 1 | 2 | 2 | 2 | 3 | 4 | 4 | 4 | 4 | 4 |
| E | 0 | 1 | 2 | 2 | 2 | 3 | 4 | 5 | 5 | 5 | 5 |
| N | 0 | 1 | 2 | 2 | 2 | 3 | 4 | 5 | 6 | 6 | 6 |
| T | 0 | 1 | 2 | 2 | 2 | 3 | 4 | 5 | 6 | 6 | **6** |

**LCS length = 6.** One LCS is `PRIDEN` (reconstruct by walking diagonally on matches).

## Second class example — ABCBDAB × BDCABA

|   | ∅ | B | D | C | A | B | A |
|---|---|---|---|---|---|---|---|
| ∅ | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| A | 0 | 0 | 0 | 0 | 1 | 1 | 1 |
| B | 0 | 1 | 1 | 1 | 1 | 2 | 2 |
| C | 0 | 1 | 1 | 2 | 2 | 2 | 2 |
| B | 0 | 1 | 1 | 2 | 2 | 3 | 3 |
| D | 0 | 1 | 2 | 2 | 2 | 3 | 3 |
| A | 0 | 1 | 2 | 2 | 3 | 3 | 4 |
| B | 0 | 1 | 2 | 2 | 3 | 4 | 4 |

Length **4**. Slide lists reconstructions such as `BCBA` / `BCAB`.

## How to reconstruct the string

Start at bottom-right $C[m][n]$:

1. If $X_i=Y_j$, that letter is in the LCS → move diagonally up-left.
2. Else move to the neighbor with the larger value (`left` or `up`).
3. Stop at the top/left border.

## Common mistakes

- Confusing **substring** (contiguous) with **subsequence** (not contiguous).
- Forgetting the $+1$ only on **equal** characters.
- Off-by-one indexing when rows/cols include the empty prefix.
- Reporting length without being able to show one actual LCS.

## Quiz quick-review

- Match → diagonal $+1$; mismatch → $\max(\text{left},\text{up})$.
- PRESIDENT / PROVIDENCE → length 6.
- Always initialize first row/column to 0.
- Reconstruction walks from $C[m][n]$ toward $C[0][0]$.
