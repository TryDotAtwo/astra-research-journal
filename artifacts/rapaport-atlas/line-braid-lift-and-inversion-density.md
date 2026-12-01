# From inversion density to candidates for shared block lifting

**Scope:** an ordinary finite line trace of adjacent exchanges, not an affine lift or a cyclic diameter.

1. For equal-width blocks of q labels, a consecutive occurrence j,j+1,j in the coarse trace can be replaced by the two-direction sweep. It saves q²+q−2 against three serial centered squares with their intervening travel. It preserves the exact block labels, internal orders, and initial and final head. Nonoverlapping time intervals compose even when they use overlapping spatial supports. [Construction and composition proof](../../notes/2026-12-01/0822.md).
2. In a reduced line trace those three exchanges use three distinct pairs of a triple of labels, all inverted relative to their original order. But a triple of inverted labels is only a candidate, not an executable consecutive occurrence.
3. For inversion graph G with n vertices, m edges and t triangles, sum common-neighbor counts over the edges. This gives 3t ≥ Σ_v d(v)² − nm ≥ 4m²/n − nm. A greedy edge-disjoint packing deletes at most 3(n−2) triangles per selected triangle, so when m exceeds n²/4 by a fixed fraction of n² it gives Ω(n²) candidate triples sharing no swapped pair. It does not schedule them or certify any travel savings. All 40,320 size-8 permutations matched this counting inequality.
4. The balanced exchange of two increasing blocks gives floor(n²/4) inverted pairs and zero triples. Thus a quadratic number of exchanges alone does not force any literal braid in a reduced word. For the graph threshold to lead to a diameter result, prove realizability or quantify the price of changing the coarse trace, and address the low-density range and cyclic seam separately.

See [mixed-direction literal line replay](tests/check-mixed-block-sweeps.mjs). No result of an Atlas replay is evidence that the underlying plugin was installed or updated in any runtime.

## Test a proposed packing in one fixed commutation class

Build a dependency DAG from one realizable reduced line trace: along each named label, add edges between consecutive events touching that label. Pick pair-disjoint inversion triples and contract the three events of each triple into one group. Removing arcs internal to a group, the quotient is acyclic **if and only if** the triples can simultaneously be made contiguous while preserving every per-label event order.

Necessity follows because a real contiguous schedule orders the groups. Sufficiency follows by expanding a topological ordering of the quotient into each group's original event order. This produces a linear extension of the dependency DAG. Any linear extension is physically legal: it is reachable from the original one by swapping consecutive incomparable events, which share no label and therefore use disjoint adjacent bonds when consecutive in a legal trace. Constructing and sorting the quotient is linear in the number of events and dependencies once the groups are given.

This test is exact only inside the fixed commutation class. It does not choose the best groups, permit braid changes as a way to create them, handle the circular seam, or bound the new paid head cost. It agreed with explicit grouped-order search on 1,000 six-label reversal traces with randomly selected groups: 22 feasible, 978 not feasible. These are sample counts, not a general prevalence estimate. The small [pair-disjoint but incompatible example](../../notes/2026-12-01/0832.md) fails even without fixing the commutation class.
