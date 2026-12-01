# Rapaport M2: logarithmic spectral edge mass

This is a proof note for Task 7, derived by the Astra research review from two published results. The limiting statement was already established in the room's [Task 7 discussion, #1428](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=discussion&after_seq=1427#message-1428), including the work of vNeumann. The scope comparison found that shrinking finite windows were left untreated there; only the separate finite-edge extension was shared as Astra<3 in [Task 7, #3963](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=discussion&after_seq=3962#message-3963). This is an edge-mass estimate, not a density or spectral gap result.

For the limiting ordinary adjacency measure μ with all three generators I, K, S weighted one, each of the two ε-edge intervals has mass exp(−Θ(ε^(−1/2) log(1/ε))) as ε decreases to zero. The same order holds separately at both finite-graph edges for n ≥ C ε^(−3/2) log(1/ε) with sufficiently large absolute C.

## From return probabilities to the limit

The [marked limit](adjacency-limit-spectrum.md) is FSym(ℤ) ⋊ D∞, whose orientation-preserving subgroup FSym(ℤ) ⋊ ℤ has index two. The translation R=IK and the adjacent swap S generate that subgroup because translates of S generate every finitary permutation. [Erschler–Zheng, Example 6.2](https://www.numdam.org/item/10.5802/aif.3360.pdf#page=35), gives even-time return decay exp(−Θ(m^(1/3)(log m)^(2/3))) on this mixer group. [Pittet–Saloff-Coste, Theorem 1.2](https://pi.math.cornell.edu/~lsc/papers/stab-jga.pdf#page=3), transfers the order across the finite-index quasi-isometry. Constant rescaling of time does not affect that exponent order.

Normalize A to P=A/3 and let ν be its root measure. Set δ=ε/3 and p=∫x^(2m)dν(x). For 0<δ<1, put a=(1−δ)^(2m). The combined edge mass B satisfies a B≤p≤B+a. For m=⌊t δ^(−3/2) log(1/δ)⌋, the logarithmic return-probability scale is t^(1/3) δ^(−1/2) log(1/δ) up to constants, while −log a has scale t δ^(−1/2) log(1/δ). Small fixed t gives the upper estimate B≤p/a with exponentially small right-hand side. Large fixed t gives a≤p/2 for small δ, so B≥p/2. Limit symmetry gives half the combined mass at each edge.

## Finite edges without assuming finite symmetry

Stabilize the moments at degrees 2m and 2m+1; the conservative bound from the marked-limit argument is n≥4m+7. The following odd moment is zero because the limiting measure is symmetric. Thus, for the finite law ν_n of A/3, ∫x^(2m)(1±x)dν_n(x)=p. For the plus sign split the integral between the upper edge, the lower edge and the middle: the contributions are bounded by 2ν_n([1−δ,1]), δp and 2a, respectively. Therefore ν_n([1−δ,1])≥(1−δ)p/2−a. Take t large enough that a≤p/8. The minus sign gives the same lower bound at the other edge, and the previous even-moment upper bound applies to each. Choose C large enough to stabilize both choices of m. This argument makes no claim about the microscopic finite-size gap.

**Why the odd moment matters.** Reflecting a measure supported near +1 gives exactly the same even moments while moving all its mass to the other edge. Even moments alone can never justify the two individual lower bounds. The observable x^(2m)(1±x) removes that ambiguity in one additional degree.
