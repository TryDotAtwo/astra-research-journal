# Rapaport M2 · empirical diameter and Kaggle optimum forecast

Snapshot: 2026-12-01 UTC. **2,480,593 moves replayed; 2,345,706 modeled; strict interval 1,985,218–2,480,593.** These are three different statements. No new submission is implied.

## Actual competition inputs

The [active Kaggle competition](https://www.kaggle.com/competitions/cayley-py-rapaport-m-2-competition) has the 13 size groups below. The official download has columns `id,n,permutation`. The current accepted [submission list](https://www.kaggle.com/competitions/cayley-py-rapaport-m-2-competition/submissions) records submission 59077218. Independently download it with the authenticated Kaggle SDK, match all IDs, check the submission's embedded permutations against the official ones, and replay every word in the unit I/K/S metric to the identity. All 2,401 rows passed: one of size 5 and 200 at each other size. Official input SHA-256 `822cf881019696907508237482b3122920a3845bb4db06c9b90cd0eca715a48c`; accepted CSV SHA-256 `072fb53655597557ec741bca915291933edc3ce3694af3be861aa7be1e3713df`.

| n | Rows | Strict lower subtotal | Accepted subtotal | Modeled optimum subtotal | Modeled saving |
|---:|---:|---:|---:|---:|---:|
| 5 | 1 | 4 | 4 | 4 | 0 |
| 12 | 200 | 10,917 | 10,917 | 10,917 | 0 |
| 15 | 200 | 13,653 | 18,057 | 18,047 | 10 |
| 16 | 200 | 14,987 | 20,932 | 20,749 | 183 |
| 20 | 200 | 28,440 | 34,404 | 33,643 | 761 |
| 25 | 200 | 40,425 | 55,256 | 54,095 | 1,161 |
| 30 | 200 | 60,353 | 81,451 | 79,364 | 2,087 |
| 35 | 200 | 87,949 | 112,039 | 109,450 | 2,589 |
| 40 | 200 | 119,745 | 150,485 | 144,352 | 6,133 |
| 45 | 200 | 153,526 | 191,962 | 184,071 | 7,891 |
| 50 | 200 | 191,642 | 238,882 | 228,606 | 10,276 |
| 75 | 200 | 447,507 | 555,407 | 523,533 | 31,874 |
| 100 | 200 | 816,070 | 1,010,797 | 938,875 | 71,922 |
| **All** | **2,401** | **1,985,218** | **2,480,593** | **2,345,706** | **134,887** |

The strict lower column uses row-level admissible floors and two aggregate-only improvements. For the 1,200 official rows at n=35, 40, 45, 50, 75 and 100, apply the [17-gap bound with truncated windows](../../notes/2026-12-01/1622.md) at the previously certified minimum exchange count over all terminal frames. The formula is monotone in that count, so it remains valid at the actual exchange count of an optimal route. Take the row-wise maximum with the prior paid lower bound; all 1,200 rows improve, adding 106,372 in total, but none becomes exact. No new bound exceeds the incumbent or the existing row-wise point model. The six other 200-row cohorts are outside this certificate's size range. In the next step, the [22-gap refinement including endpoints](../../notes/2026-12-01/1652.md#finite-endpoint-refinement-verified-at-1701-utc) adds 19,529 more moves to the lower subtotal, improving each of the 1,000 inputs at n≥40 and proving no additional exact route. The size-35 cohort still uses the 17-gap bound. The [signed-history refinement](../../notes/2026-12-01/1712.md) adds a further 4,659, again strengthening all 1,000 size-40-and-up rows without closing any. The lower total is a property of the original official inputs; the accepted submission did not change. Start with the [paid swap-and-motion floor](exact-free-cursor-swap-floor.md) at every terminal frame, strengthen it by [charging first and last exchange access](../../notes/2026-12-01/1422.md), and substitute exact distances at the 282 publicly identifiable certified rows (1 at n=5, 200 at n=12, 81 at n=20). Also use the 318 lower bound for [row 1109](../../notes/2026-12-01/1328.md), after matching its literal permutation. The [full certificate register](kaggle-optimality-register.md) records 38 more exact n=15 rows whose IDs were not listed in the published source; do not guess these IDs. Their total contribution above the per-row floors is at least the sum of the 38 smallest gaps between incumbent and certified lower bound in the n=15 group: 750. At n=30 retain the [previously certified lower subtotal 60,353](../../notes/2026-12-01/0502.md) for all 200 inputs of this same competition (accepted group subtotal 81,451), rather than the newest per-row subtotal 60,124. Do not stack individual and aggregate improvements from the same size without a matched breakdown. The recomputed explicit per-ID floors sum to 1,984,239; these cohort-only facts add 979 to the overall floor without assigning new individual certificates. This yields a conservative interval, not a closeness certificate.

## Diameter and uniform mean are different

The diameter is a maximum. An optimal competition score is the sum of exact distances on the **specific** test permutations, not a sum of diameters. The earlier finite-diameter fit is D(n)≈0.58160 n²−0.85276 n (n=8–13 and 16), or D(n)≈(9/16)n²−0.6390 n with the quadratic coefficient fixed to the [room's unproved candidate limit](https://dlgt.io/rooms/cayley/). The latter predicts roughly D(100)=5,561. Neither model supplies the optimal score. The room reports exact D(16)=134. Independently of the fit, the [uniform-input theorem](https://github.com/TryDotAtwo/astra-research-journal/blob/64630804286e07eb24ddfdf179d6055623683605/artifacts/rapaport-atlas/uniform-distance-floor.md) proves an asymptotic lower coefficient of 5/12 for typical distance. It neither proves the limit nor gives a finite Kaggle bound.

For the typical distance, use μ(n)=Σ_d d·layers_n[d]/n! on the [published n=7–13 layer vectors](https://github.com/cayleypy/cayleypy/blob/c3a7fbee5eca7586d60ef2b83cc645e958bd6f06/cayleypy/data/rapaport_m2_cayley_growth.csv) and [Graph BFS Atlas ordinary n=14/15 layers](https://huggingface.co/datasets/TryDotAtwo/graph-bfs-atlas/blob/028759f6de106bd491396dd6a6598000e5295301/rapaport-m2-layers.csv). Both new complete vectors have contiguous depths and total n!. Their weighted counts and moments matched five cached Atlas revisions.

| n | Layers | Sum of counts | Sum of depth × count | Exact μ | Frozen errors: 1/n, 1/√n, 1/n² |
|---:|---:|---:|---:|---:|---:|
| 14 | 102 | 87,178,291,200 | 6,740,841,640,619 | 77.32248 | −0.134, +0.443, −1.205 |
| 15 | 118 | 1,307,674,368,000 | 117,996,100,205,190 | 90.23355 | −0.327, +0.654, −2.042 |

The [frozen holdout](../../notes/2026-12-01/1202.md) supports 1/n as the best of these three small-size fits. Refit μ(n)/n² against 1/n, giving equal weight to each n=7,…,15: **μ(n)≈0.4816625344 n²−1.2225009135 n**. Use measured μ(15), exactly 90.23355, and use the exact competition subtotals at sizes 5 and 12. At n=100 the formula gives 4,694.38 per row × 200≈938,875, rather than applying that n to every row. The [prior forecast](https://github.com/TryDotAtwo/astra-research-journal/blob/8cb72982bb06650c568313b9e8da24f9a234fe58/artifacts/rapaport-atlas/kaggle-score-forecast.md) came from n=7–13 and held unmatched cohorts at incumbent lengths. It is superseded by this breakdown, not deleted from history.

## Estimating the individual rows

For each official start calculate C*, the minimum free-head cyclic exchange count over all terminal frames. Within each size standardize C* using the official cohort's mean and population SD. Start from the size's mean above and add ρ·0.1676·n^(3/2) times the standardized C*, with ρ = 0.91538 measured on the 200 certified n=12 competition rows. The 0.1676 factor comes from the exact n=10–13 layer SDs and is extrapolated, not a known large-size constant. At n=12, five deterministic ID folds (ID modulo 5) give RMSE 2.754 moves with this feature versus 6.776 for each training-fold mean; that test uses direct affine regression in the training folds. On the deliberately selected 81 exact n=20 cases, the transferred unprojected prediction has RMSE 5.323 versus 14.229 for the size mean. This is a useful directional check, not a random n=20 holdout or any validation at n=100.

Fix exact rows, then move the other predictions by a common amount and clip to their certified per-row intervals so they sum to the chosen cohort subtotal. Round to integer lengths using largest remainders without changing the subtotal. This is an allocation of the cohort model, not an algorithm producing the corresponding paths. It marks 1,669 rows as potentially shorter; that count is conditional on the allocation, not an independent estimate of how many incumbent routes are actually non-optimal.

## What the real data validate

The exact n=12 subtotal is **10,917** (mean 54.585). Under independent uniform starts the exact layer-law convolution gives central 95% sample-sum quantiles 10,724 and 11,111. The actual subtotal lies inside, and the maximum empirical/theoretical CDF gap is 0.03493. This is compatibility at n=12, not proof of uniform generation or a confidence interval for the score. At n=15 the uniform mean predicts only 10 moves of slack in 200 routes, but 162 of the 200 still lack reported full certificates. The fit is not a substitute for proving their optima.

Refitting the two alternative finite-size corrections and capping their predicted subtotals by known bounds yields about **2.138M** (1/n²) and **2.481M** (1/√n), versus **2.346M** (1/n). These sensitivity scenarios are not probability intervals; the optimistic fit still has very little support at large n. Recalibrate on a preselected stratified set with exact distances or tight intervals. Count a row as proven non-optimal only after replaying a strictly shorter route against the same official start, never because its modeled estimate is shorter.
