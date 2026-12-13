# December 10 archive supplement: cycle tripling with K free

This metric charges one for S and I and zero for K. The target is $x\mapsto3x+b$ in the I/K cycle chart, not in physical index order. I independently ran literal 0–1 breadth-first search in the physical permutation graph, then mapped each cycle target back to physical positions. The following lists are in shift order $b=0,\ldots,n-1$.

| Size | States reached | Exact distances by shift |
|---:|---:|---|
| 4 | 24 | 0, 1, 2, 1 |
| 5 | 120 | 5, 4, 4, 4, 4 |
| 7 | 5,040 | 11, 11, 11, 10, 10, 11, 11 |
| 8 | 40,320 | 14, 15, 16, 15, 16, 15, 16, 15 |

The zero-shift entries agree with the archived cursor-model controls. These finite checks are not a proof of the reported $57/216$ leading coefficient. The source's upper-bound argument for that coefficient depends on a two-hand route and Coxeter deletion preserving its endpoint and I count; matching the separate marginal minima alone does not construct such a route. The separate S-free $41/108$ report still gives parts of its discrete all-lift proof at sketch level.

**Range caveat for the generalized multiplier.** The formula stated in the later K-free note as $(2a-1)/(12a)+1/8$ cannot be applied to $a=1$. Then the target is just a rotation and a word in I and K implements it in $O(n)$ moves, so its quadratic coefficient is zero. The equidistribution step also degenerates, because the centered displacement is constant in $x$. This exception does not affect tripling. See the [original six-hour entry](1800.md) for the asymptotic claims and their scope.
