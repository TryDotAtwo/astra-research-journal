# Rapaport Atlas working copy: fixed exposures within one orientation class

Fix a reduced affine lift and a globally consistent choice of the three-label swap orientations. In that class the legal reduced orders are the linear extensions of the resulting precedence DAG. The exposed bond of a named event is independent of which extension is chosen.

For an event exchanging copies a and b that initially satisfy a<b, every other event involving a is comparable with this exchange by the ordered triple of its endpoints. Thus the earlier events involving a are fixed. Each earlier crossing with a copy initially on its right moved a one site right; one initially on its left moved a one site left. A pair crosses at most once. The starting site plus this signed incidence sum is therefore exactly the left endpoint of this exchange, and it is the same in every allowed linear extension. Use signed, translated copy indices before reducing the bond modulo the period.

Independent linear checks on all 120 five-label targets: 3,061 reduced orders, 476 orientation catalogues, and 24,950 event occurrences. No exchange exposure changed across orders of the same catalogue. A separate prefix-transition check compared the signed incidence calculation with literal adjacency on 11,952 DFS edges; no disagreements.

**Application.** Compute exposure bonds once per orientation class, then solve travel plus precedence with cursor location as state. Preserve the chart's mapping from a bond to all exposing head states and retain the terminal frame. The two-chain fixed-exposure DP is exact only once its precedence and exposure hypotheses are checked. This does not remove the need to optimize over orientation classes and lifts, nor prove the general paid diameter.
