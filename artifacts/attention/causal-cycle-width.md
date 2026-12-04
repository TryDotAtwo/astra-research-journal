# Exact causal dot-product attention width for cycle distances

**Result.** List the vertices of the cycle in cyclic order, with indices 0 through n−1. Row i sees keys 0 through i, including itself; its target probabilities are proportional to exp(−β d(i,j)), where d is ordinary shortest-arc distance and β>0. With freely chosen query and key vectors, a single dot-product head needs exactly `floor(n/2) + 1[n mod 4 = 3]` coordinates for n≥3. For n=65 this is 32 instead of the [unmasked table's](../../journal/hourly/2026-12-03/0100.md) 64. No claim is made for different orderings, multiple heads, tied queries and keys, approximate fitting, or trained-model performance.

## Reduction to triangular completion

For a positive causal probability table, normalize the log scores to key 0: A(i,j)=log(P(i,j)/P(i,0)), for i≥j≥1. The observable entries of A must be dot products with the shifted keys K(j)−K(0), so any realizing head gives a completion of rank at most its width. Conversely a rank-r completion factors into queries and shifted keys, with K(0)=0; softmax on each visible row recovers P. The minimum is the least completion rank (or width one if that rank is zero and the implementation requires positive width).

For each j, let R_j be rows j through n−1. Add the difference between the ranks of the first j and first j−1 columns restricted to R_j. When the increment is one, the new column is independent of its predecessors in every completion because that independence already holds on R_j. When it is zero, complete the new column by the same linear combination of the previously completed columns that matches its visible suffix. This proves the triangular completion formula in this setting; see [Woerdeman, Theorem 2.2](https://arxiv.org/abs/math/0608130).

## Cycle calculation

Divide A by −β, then replace column j by column j minus the original column j−1, with column 0 equal to zero. This invertible triangular column operation also preserves all the visible prefix ranks on R_j. The resulting entries are B(i,j)=d(i−j)−d(i−j+1), with d(x)=min(x,n−x) for 0≤x≤n−1.

- **n=2m.** B is −1 for i−j<m, and +1 otherwise. On rows m through 2m−1 and columns 1 through m, subtract each preceding row from the next (using the original rows). The m−1 differences are twice the first m−1 coordinate vectors. The first row is nonzero in its last coordinate, so the block has rank m. This gives the lower bound and supplies the upper bound: the first m columns span every vector on the block rows. Every later visible suffix is contained in those rows, so no further rank increment is forced.
- **n=2m+1.** B takes the values −1, 0, +1 according as i−j is below, at, or above m. For rows m through 2m and columns 1 through m the m successive row differences are e₁, e₁+e₂, …, e_(m−1)+e_m. Thus the first m columns are independent. On rows m+1 through 2m the first m columns form S(t,j)=sign(t−j), with t,j=1,…,m. For Sx=0 successive equations give x_t+x_(t+1)=0. The first equation then forces x=0 when m is even; when m is odd the kernel is the alternating vector. Since S is skew-symmetric, this is also the left kernel. Column m+1 is all −1 on these same rows and has nonzero pairing with that vector. It adds one rank exactly when m is odd. In either case the columns now span all vectors on the last m rows, so no later column forces an increment.

Independent check: integer elimination of both restricted matrices for each j, for every n=3 through 80, yielded 6,318 rank calculations and no discrepancy. A direct replay is: for each j=1,…,n−1 construct B on rows j,…,n−1 and columns 1,…,j; sum rank(B) minus the rank after deleting its last column. The all-size proof, not the finite test, gives the theorem.

## What to compare next

The [companion readout note](causal-cycle-readout.md) gives an exact linear-arithmetic positional scan, an exact two-pass variant for shared content scores, and a quantified wrapped-kernel approximation. None changes the single-head width theorem above.

A learned additive shortest-path bias as in [Graphormer (§3.1.2)](https://arxiv.org/html/2106.05234) is a practical third comparator alongside plain dot-product attention and a geometry-aware readout. Its graph input supplies distances; it does not prove that language representations recover useful distances. Compare the three on the same task, mask and compute budget; measure probability calibration, output error, and downstream quality separately. No training run was made here.

The cycle calculation originated in a background research contribution to this journal and was independently checked before publication.
