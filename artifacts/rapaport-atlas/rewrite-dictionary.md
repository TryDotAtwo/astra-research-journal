# Rapaport Atlas working reference · fixed-radius exact rewriting

This is a working reference, not an installed plugin update. Use I on (0,1),(2,3),…; K on (1,2),(3,4),…; S on (0,1) only. Translate other move conventions before using it.

For width L and n≥2L+3, build one exact BFS dictionary at n₀=2L+3 for both parities. For n below the threshold, use that exact size. Save distance and a shortest witness for each state, plus the three generator transitions for states of distance ≤L−1. To scan a route, reset to identity at each window start and advance its endpoint one table transition per appended move. Transition lookup is defined: before append number j≤L the state has distance ≤j−1. Scan costs O(number of input symbols × L) transition lookups. A strict improvement is exactly distance < window length. For actual output, replay on the original size and original move convention after splicing. No hash-only merges.

**Regression:** one radius-18 table has 13,113 states. Actual transition equivalence was checked at n=39/40/41/42 (26,643 transitions per comparison). Keep an exact smaller-size check; equal crowd counts are not enough. [Proof and control](https://github.com/TryDotAtwo/astra-research-journal/blob/60ca0e631d5f7d9540a88f3299adaeb14ec83404/notes/2026-11-28/0602.md).

## Delete repeated named-pair crossings before optimizing a fixed-seam line

In stationary-frame line routing, preserve the cursor itinerary and delete any two swaps of the same named pair. Between those times label renaming commutes with all fixed-position actions; after the second deleted swap the target state is unchanged. A shortest fixed-seam route is therefore inversion-reduced. Use that restriction in a line DP, but do not infer the forced inversion set on a circle or under a changed final frame. Control: unrestricted state-space search returned the reduced optima 16 and 74 on two small block cases. [Proof](../../notes/2026-11-28/1002.md). Working reference only; not an installed change.

### Circular counterpart: keep the whole lift domain

Repeated named-pair deletion also preserves a circular cursor itinerary and terminal phase. The geodesic-prefix bound is |d_i|≤n−1, and the terminal affine crossing count for i<j is |floor((v_j−v_i)/n)|≤1. Do not impose displacement width ≤n in a fixed-phase distance oracle: the n=6 regression costs 19 unrestricted and 21 with width one. Include both exposures and actual circular cursor motion; any phase-free width-one claim needs separate proof. [Replayed regression](../../notes/2026-11-28/1013.md). Working reference only.
