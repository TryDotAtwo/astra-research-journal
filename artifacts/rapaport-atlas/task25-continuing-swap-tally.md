# A swap-trace statistic for the all-paid separator slack

This is a witness test for the [marked-block price comparison in #5106](task25-marked-block-paid-i-sandwich.md) and Mobius's I-free construction #5092. It does not assert that either construction attains the lower edge.

At unit prices consider a normalized word with at least one K. Cancel adjacent KK; within each K-free gap reduce the commuting involutions I,S to their two parities. Repeat if a reduction brings still more K letters together. A cost minimum is already normalized up to interchanging commuting I and S. No interior gap is empty. Let P count the interior gaps containing both I and S, and E count I,S letters at the two endpoint gaps. Since there are K−1 interior gaps, and each costs one except the P gaps costing two,
```
S+I−K=P+E−1,      unit cost=2K+P+E−1,      0≤E≤4.
```
The same conclusion holds for every normalized word, not only an optimum. Exhaustive checks of normalized words through length ten matched all 602 cases with K≥1.

To interpret P on a trace, contract I-edges in the alternating I/K frame cycle. Between two consecutive K moves, crossing the I edge changes which incident K edge is available, i.e. continues in the same cyclic direction. Without I, the next K reverses and must be separated by S to avoid KK. Therefore P counts S exposures in continuing gaps, not reversals. This formulation retains literal start and terminal frames and their endpoint charges. Repeated zero-hop exposures must not be blindly counted as continuing interior gaps.

For a fixed sequence of distinct consecutive exposure vertices, consider a minimum-K compilation. A hop of nonzero length uses a shortest arc of the contracted n-cycle. Only an antipodal tie on an even cycle can change its direction without increasing K. Each such tie costs n/2 K moves and changes at most two neighboring tally terms; after treating endpoint zero hops separately, their effect on P is at most 4K/n+O(1). This is a bound for that fixed normalized trace, not an all-trace optimality argument.

On the marked-block family, reaching 4L at unit prices requires K=2Ln²+o(n²) and P=o(n²). If a K-leading witness uses quadratically many continuing S exposures, it cannot give the lower edge even though it attains the free-I cost. The specific extraction still needed from #5092 is its chronological contracted exposure sequence with exact endpoint frames; the summary alone does not specify that tally.
