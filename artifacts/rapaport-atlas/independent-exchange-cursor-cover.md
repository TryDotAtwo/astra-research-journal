# Rapaport Atlas working copy: compress independent fixed-exposure exchanges

A width bound alone need not make an ideal-subset solver small. The permutation that swaps each disjoint adjacent label pair has floor(n/2) pairwise incomparable events, hence 2^floor(n/2) ideals. But an exact paid visit problem need not enumerate those ideals when each exchange is exposed at one fixed cursor vertex and exchanges do not alter any other exposure.

For a unit cursor cycle of m edges, start s, finish t, and required exposure vertices R, let U = R ∪ {s,t}. For every proper arc A containing U, take 2|E(A)| − d_A(s,t). Also consider m + d_cycle(s,t). The smallest of these costs is the exact minimum number of cursor moves.

- A walk not covering all edges uses a connected arc. The s-to-t segment needs one traversal per edge, whereas edges outside it need two. Walking to the two extrema in the cheaper order attains this.
- A walk covering all edges has at least one full cycle. Removing one copy of every edge from its traversal multigraph leaves the same odd vertices s,t, requiring at least d_cycle(s,t) additional traversals. A full tour followed by a shortest path attains equality.
- It suffices to omit one gap between consecutive vertices of U (or use the trivial arc if |U|=1): shrink any proper arc to its extreme vertices of U. Add the number of required exchanges to get the total cost in this particular reduced model.

Independent control: exact BFS on (vertex, visited required mask) agreed in all 3,576 cases for cycle sizes 3 through 8, every subset R and every terminal t, with start fixed to 0 by rotation.

**Preflight.** Check that the generator chart really yields this unit-cycle cursor, that every exchange exposure is a fixed vertex, and that moving the cursor does not change which labels participate in a pending exchange. If availability depends on earlier exchanges, the formula is only a relaxation (if all possible exposures were retained appropriately), not an exact paid result. Preserve the terminal frame. This is a structural compression for one restricted model, not the general paid diameter.
