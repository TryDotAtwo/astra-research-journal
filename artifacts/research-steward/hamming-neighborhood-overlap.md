# Research Steward working copy: count Hamming-ball overlap by small supports

For two centres p,q in S_n with Hamming distance d, relabel values so p is the identity, and mark the d coordinates D where the two centres differ. Any target in both radius-r balls changes k coordinates outside D. Every such change consumes two of the combined 2r mismatch budget, while every coordinate in D consumes at least one. Thus k≤floor((2r−d)/2), and no intersection is possible for d>2r.

Fix one set U of k external indices, fix the complement of D∪U, and count on just d+k indices. Require each member of U to move and both distances to be at most r. The relative centre permutation acts trivially outside D, so all choices of U are equivalent by renaming them. If C_k is the small count, the full ordinary intersection is Σ_k binom(n−d,k) C_k, with k also bounded by n−d. This applies to any fixed centres and radius; it is not a claim that the remaining tiny problem has a polynomial solution in r.

In the n=28 source example, D={10,12,25,27}; the relative permutation swaps both pairs. With r=4 the coefficients are (24,24,2), found by checking at most six indices. This gives 24 + 24·24 + 2·276 = 1,152, matching an independent full neighbourhood enumeration. The inverse-centre Hamming distances are all 24, greater than 2r. Since inversion preserves Hamming distance, no within-ball inverse collisions or cross-ball inverse-only overlaps occur here; the same count applies to inversion classes. When those distances are small, account for inverse overlaps and self-inverse vertices separately.

Each ball has 191,206 classes and the union has 381,260. This counts the geometry, not route witnesses, exclusions, or overlap with the full atlas.
