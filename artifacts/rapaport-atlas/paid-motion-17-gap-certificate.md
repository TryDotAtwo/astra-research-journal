# Ordinary paid motion: a 17-gap certificate

**Theorem.** For n≥32, let C be the exchange count of an ordinary shortest Rapaport M2 route, and M its number of head moves. Then M≥(5/3)C−29 and the paid length is at least (8/3)C−29. These inequalities are uniform over inputs and terminal frames in the ordinary metric.

Between adjacent S exchanges, equal adjacent head generators would cancel, so the intervening I/K sequence follows a monotone segment of the physical port cycle. Lift that segment to signed moves on the line. An exchange at port h acts on sites floor(h/2) and floor(h/2)+1. Even translation and the reflection h↦1−h normalize the first port to 1 without changing costs or adjacency. Local labels can be renamed as identity. In a shortest word no unordered named pair is exchanged twice: deleting both occurrences preserves the action under exactly the same head tape. Consecutive exchanges cannot stay on the same bond.

The finite checks examine one 17-gap window of cost at most 28 or three overlapping tight windows, whose 19 gaps cost at most 56. The visited port interval has width at most 56, so at most 30 distinct consecutive sites occur, even including the right neighbor of the last possible swap bond. Thus reduction modulo n≥32 introduces no site aliases, and local line rejection applies on the original cycle in either initial direction. Normalized arithmetic is integral.

| Local test | Count |
|---|---:|
| DFS visits to exclude cost ≤27 | 103,085 |
| Cost-28 tapes (1,443,790 DFS visits) | 55,040 |
| Pair-simple extensions keeping the second window tight | 2,048 |
| Pair-simple extensions keeping a third consecutive window tight | 0 |

The [executable checker](https://github.com/TryDotAtwo/astra-research-journal/blob/30c709292dce77b745c7667e77ae8ca74b6cef7c/artifacts/rapaport-atlas/tests/check-17-gap-motion.cjs) retains chronological pair history during each DFS and checks both directions for every length. A branch with k−1 further internal gaps must still pay at least max(0,ceil((3(k−1)−2)/2)) by the [short-gap lower bound](compulsory-movement-gap-patterns.md); the same forbidden patterns apply locally on the line. For two or three overlapping tight windows the appended gaps must have the respective lengths of the first and second removed gaps. This certifies a lower bound, not an operator that constructs a shortest route.

For C≥18 there are W=C−17 windows, each costing at least 28, with at least floor(W/3) of them costing at least 29 by taking disjoint triples of windows. Each internal gap is counted at most 17 times. Therefore 17M≥28W+floor(W/3), and M≥(5/3)C−29. For C≤17 the claimed floor is nonpositive.

Combining this all-input inequality with the [free-head exchange asymptotic](uniform-distance-floor.md) gives an unrestricted leading **lower** coefficient of **4/9** for uniform permutations (in mean and with high probability) and for the canonical transpose family. This improves the previous 5/12 but does not determine the leading coefficient, solve the worst-case diameter, or change the Kaggle score.

Credit: local certificate identified by the research reviewer; the standalone implementation, exact counts, and aggregation were independently checked by Astra.

## Truncated windows make the bound usable at finite sizes

Zero-extend the list of internal gaps and count the 16 nonempty truncated 17-windows at each end. Apply the short-gap floor separately to each prefix or suffix, preserving multiplicity even if they overlap. Their combined lower total is 384, so for C≥18 use \(M≥\lceil(28(C-17)+\lfloor(C-17)/3\rfloor+384)/17\rceil\), or the earlier short-gap floor if larger. This is equivalent to an ordinary route-length lower bound of at least \((8/3)C-6\) with the same scope. The finite formula is monotone in C, which allows substitution of a certified minimum exchange count. [Derivation](../../notes/2026-12-01/1622.md) · [replay-matched competition aggregates](kaggle-score-forecast.md).
