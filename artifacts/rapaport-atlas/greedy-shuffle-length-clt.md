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