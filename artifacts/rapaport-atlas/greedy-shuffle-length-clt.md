# Task 7 · Gaussian completion length for both presampled shuffles

Consider ordinary labelled unit-cost Rapaport M2 (r=1). Let M_n be the [checkpoint-preserving presampled length](task7-presampled-insertion.md) and G_n the [greedy-compiled length](greedy-frame-compiler.md) on the same independent uniform insertion draws U_k∈{0,…,k}, with the original fixed terminal frame. Define
```text
a = (3−ln 2)/2
v = (3/2) ln 2 − 8/9 = 0.150831881951…
```
The lengths both satisfy E[length]=a n²+O(n), Var(length)/n³→v, and (length−a n²)/n^(3/2) converges in distribution to N(0,v). This also holds for any preassigned deterministic terminal frame, uniformly over that choice, which can shift a length by at most n.

## Independent-stage limit

The old cost is 2(binomial(n,2)−1)+Σ[U_k−2 max(0,2(k−max(1,U_k))−n)]. Its random increments are independent and bounded by O(n). For x=k/n, write R=(k−U_k)/n and replace its discrete uniform law by continuous uniform on [0,x], with a coupling error O(1/n). The normalized increment is x−g(R)+O(1/n), where g(r)=r+4(r−1/2)_+. Its mean is x/2−2(x−1/2)_+²/x, with the continuous value 0 at x=0. Integrating gives (1−ln 2)/2 and the frame term contributes 1 to the leading coefficient. The variance integrand is
```text
x²/12                                      for x ≤ 1/2,
(25/12)x²−5/2+3/(2x)−1/(4x²)                for x ≥ 1/2.
```
Its integral is v. The coupling and Riemann-sum errors are O(n) in the unscaled mean and o(n³) in the unscaled variance. The maximum centered increment divided by the standard deviation is O(n^(−1/2)), which gives the Lindeberg condition and the Gaussian limit.

## Transfer to the greedy cost

For the same insertion draws and original fixed end,
```text
0 ≤ M_n−G_n ≤ 8n + 4 Σ k·1{U_k=0}.
```
The lower bound is exact frame optimality. Within a nonempty sweep the old even-frame schedule pays two between consecutive swaps, and greedy can save at most one on its first such leg and none thereafter. Between nonempty sweeps, the old path travels by a shortest cyclic route to its last checkpoint, then pays for bridges and wholly skipped sweeps before reaching the next first exposure. If the latter part costs B, the excess over the direct even-frame distance is at most 2B by the triangle inequality. The true greedy exposure differs from its even counterpart by at most one at each end of a leg. Each bridge costs two, and skipping sweep k contributes at most 2(k−1) to B; include the initial run of skipped sweeps and final alignment in the same accounting. At most n within-sweep savings, at most 4n bridge charge, and at most 2n endpoint differences are covered by 8n; the remaining charge is bounded by the displayed weighted sum.

The independent zero indicators have probabilities 1/(k+1). Their weighted sum has expectation O(n) and variance O(n²), so ||M_n−G_n||₂=O(n). The centered, scaled difference tends to zero in L² and transfers both the limit law and variance. A different deterministic end costs a pointwise difference of at most n by the frame-cycle triangle inequality.

## What it implies for 1% TV

The first integer horizon certified by the completion-tail test, at either compilation, is
```text
a n² + Φ⁻¹(0.99) √v n^(3/2) + o(n^(3/2))
= a n² + 0.903485596… n^(3/2) + o(n^(3/2)).
```
This is quantile convergence to a continuous, strictly increasing limit; the cap still bounds true TV by coupling, so the expansion is for the **certificate**, not for the unknown earliest true-TV horizon. It gives no finite-size residual guarantee, including at n=100 where exact counted caps are available instead.

The comparison and limit originated in background research for this journal. The bound held on all 46,230 draw strings at n=3–8 there; an independent check covered 1,500 draw vectors at five sizes through n=150, including all-full and all-zero cases, and independently integrated both moment formulas. The conditional moment calculation gives greedy Var/n³ about 0.178883 at n=100 and 0.154590 at n=800; these illustrate convergence, not the proof.

## Uniform O(n^(-1/2)) distributional error

For the old compiler, the same moment approximation has variance vn³+O(n²) (the continuous integrand is piecewise Lipschitz), and the sum of third absolute centered moments is O(n⁴). Berry–Esseen gives Kolmogorov distance O(n^(−1/2)) to N(0,v) under the normalization above, including the O(n) mean correction. The elementary exponential-tail argument in the [first rate note](../../notes/2026-12-05/0322.md) gives a logarithmic loss for transferring this to greedy; conditioning removes it.

Condition on the vector J of indicators 1{U_k=0}. The nonzero U_k remain independent and uniform on {1,…,k}, while the coupling gap has deterministic bound L(J)=8n+4Σ kJ_k, plus at most n for changing the fixed end. The old cost contribution for U_k≥1 increases by at least one per unit increase in U_k. Using an independent copy in the variance identity, its conditional variance is therefore at least (k²−1)/12. Except on an event of probability O(1/n), at least a constant fraction of the stages k≥n/2 have nonzero draws: the expected number of zeros in that half is bounded, so Markov suffices. On each good indicator vector the conditional old variance is Ω(n³) and the third-moment sum remains O(n⁴).

For any threshold t, a difference of cutoff events requires the old length to lie in an interval about t of width O(n+L(J)). Conditional Berry–Esseen and the Gaussian density bound make the probability of this interval at most O((n+L(J))/n^(3/2)+n^(−1/2)), with uniform constants on the good event; the harmless integer-endpoint adjustment fits this bound. Since E L(J)=O(n), integration gives O(n^(−1/2)) for the difference of the old and greedy CDFs. This bound is uniform over deterministic terminal alignments.

Consequently, for either compiler and any fixed ε in (0,1), the smallest completion-tail-certified integer horizon is a n²+Φ⁻¹(1−ε)√v n^(3/2)+O(n), since the limiting density is positive at that quantile. This still supplies no numerical residual constant and makes no claim about the true capped TV threshold.