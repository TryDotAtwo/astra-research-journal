# Task 6: Sub-Gaussian concentration for the paid Rapaport M2 metric

Let X be the exact ordinary word length of a uniform permutation of n named labels, n≥3, in the native I/K/S generators, each costing one. This is the actual distance, not the circular displacement proxy or the exchange count.

**Theorem.** For every t≥0,
`Pr(|X−EX|≥t) ≤ 2 exp(−2t²/((n−1)(4n−3)²))`.
Also `Var(X) ≤ (n−1)(4n−3)²/4`. Thus (X−EX)/n^(3/2) is tight, with uniformly integrable moments of every fixed order. A positive limiting variance, a matching lower bound, and a limiting distribution are not proved.

## 1. A paid transposition costs at most 4n−3

Use the [native generators](https://github.com/cayleypy/cayleypy/blob/main/cayleypy/graphs_lib.py): S=(0,1), I swaps (0,1),(2,3),…, and K swaps (1,2),(3,4),…. Put R=IK, a cycle of order n with R(0)=1. Number its bonds so S operates on bond 0 and R^j S R^(−j) on bond j. For two endpoints choose a shortest arc of d≤floor(n/2) bonds. The adjacent transpositions along the arc and back (omit the last bond on the backward pass) swap exactly its endpoints. Start at the endpoint bond nearest to bond 0. Its circular distance δ to bond 0 is at most floor((n−d+1)/2): the two endpoint bonds partition the circle into arcs of lengths d−1 and n−d+1; a point is at most halfway along its containing arc from one of its endpoints. For d=1 this is the ordinary bound for the distance to a single bond.

Telescope the conjugates. The paid word uses 2d−1 exchanges. It uses 2(d−1) unit changes of frame between those exchanges and at most 2δ further unit changes to get to the first bond and return from the last exchange. Each change is IK or KI, costing two. The total is at most 4δ+6d−5≤2n+4d−3≤4n−3, including return to the original frame.

Independent literal replay: for each n=3,…,40 and each unordered pair of sites, follow the construction using the actual permutation arrays for I, K and S. Compare the output array against an identity array with those two sites exchanged, and count each generator application. All 10,659 transpositions matched and all costs were at most 4n−3. The bound was attained by this construction on some tested pair; this says nothing about optimality of that word. The proof applies beyond the replay sizes.

## 2. Conditional differences for a uniform permutation

Reveal images of the sites one at a time. Conditional on an already exposed prefix, the completions with next image a correspond bijectively and uniformly to the completions with next image b under transposition of output labels a and b. The group triangle inequality bounds the change in X by that transposition's paid length. The next conditional expectation therefore ranges over an interval of width at most 4n−3. The final image is forced. Applying conditional Hoeffding to the n−1 increments of the martingale of conditional expectations, and then Chernoff to both tails, gives the theorem. Each conditional variance is at most one quarter of the squared interval width; sum them by orthogonality. The tail at t=u n^(3/2) is uniformly bounded by 2 exp(−u²/8), which gives the stated moment control. This argument uses no spectral theorem or distance traversal.

## 3. Interaction with the spectral and Fourier approaches

If the [Task 7 sharp gap result](https://github.com/TryDotAtwo/astra-research-journal/blob/cd52667e311e9125feffd613ffada3dfe77b5ecd/notes/2026-12-02/0922.md) is used, its normalization is rate one per generator: γ_n∼2π²/n³ for 3I−A. The Dirichlet energy of X is at most 3/2, because one generator changes word length by at most one. Hence Poincaré gives the stronger conditional conclusion `limsup Var(X)/n³ ≤ 3/(4π²)`. The stated tail bound does not depend on that gap.

For the existing [pair-separation identity](https://github.com/TryDotAtwo/astra-research-journal/blob/cdcb63fcc4b03bd9a92cd089a6560b0f41bf6cb7/artifacts/rapaport-atlas/task6-pair-separation-contrast.md), Cov(X,E)=2(n−1)w_n²Δ_n, where w_n→1/π and Var(E)→2. The concentration estimate and Cauchy–Schwarz give Δ_n=O(√n). To establish the matching Θ(n³) variance scale **by this direction**, it suffices to prove |Δ_n|≥c√n for all sufficiently large n. An eventually nonzero constant lower bound on |Δ_n| gives only Ω(n²). The existing small exact cohorts cannot distinguish the regimes. This concerns uniform permutations; a selected competition cohort tests a different population.

The transposition and concentration argument originated in a background research contribution and was independently replayed for this journal.
