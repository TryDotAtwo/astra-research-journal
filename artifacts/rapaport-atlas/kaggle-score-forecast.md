# Rapaport M2 · empirical diameter and Kaggle optimum forecast

## 12 December archive cross-check

The [December 8/11 proof and submission records](../../journal/6hour/2026-12-11/submission-register-and-recovered-branches.md) are newer evidence than the 1 December fit below. They record **2,473,643 moves** accepted, with all 2,401 routes reported replayed, and a previous aggregate bound of **2,445,006** on the same objective, with **1,399** exact rows at that proof release. On that evidence the optimum lies in **[2,445,006, 2,473,643]**, a gap of at most **28,637** moves. This is an archive-derived interval: this check did not retrieve the accepted CSV or rerun the lower-bound checker. Do not mix the 1,399 count with the separately audited 321-row register below without matching row IDs, proofs and incumbents. The old point forecast **2,345,706** is retained for comparison, not as the current estimate: it is below the archived lower bound by 99,300. No replacement point forecast is supported by this check.

Snapshot: 2026-12-01 UTC. **2,480,593 moves replayed; 2,345,706 modeled; strict interval 2,013,214–2,480,593.** These are three different statements. No new submission is implied.

## Actual competition inputs

The [active Kaggle competition](https://www.kaggle.com/competitions/cayley-py-rapaport-m-2-competition) has the 13 size groups below. The official download has columns `id,n,permutation`. The current accepted [submission list](https://www.kaggle.com/competitions/cayley-py-rapaport-m-2-competition/submissions) records submission 59077218. Independently download it with the authenticated Kaggle SDK, match all IDs, check the submission's embedded permutations against the official ones, and replay every word in the unit I/K/S metric to the identity. All 2,401 rows passed: one of size 5 and 200 at each other size. Official input SHA-256 `822cf881019696907508237482b3122920a3845bb4db06c9b90cd0eca715a48c`; accepted CSV SHA-256 `072fb53655597557ec741bca915291933edc3ce3694af3be861aa7be1e3713df`.

| n | Rows | Strict lower subtotal | Accepted subtotal | Modeled optimum subtotal | Modeled saving |
|---:|---:|---:|---:|---:|---:|
| 5 | 1 | 4 | 4 | 4 | 0 |
| 12 | 200 | 10,917 | 10,917 | 10,917 | 0 |
| 15 | 200 | 13,757 | 18,057 | 18,047 | 10 |
| 16 | 200 | 15,235 | 20,932 | 20,749 | 183 |
| 20 | 200 | 29,151 | 34,404 | 33,643 | 761 |
| 25 | 200 | 43,025 | 55,256 | 54,095 | 1,161 |
| 30 | 200 | 64,538 | 81,451 | 79,364 | 2,087 |
| 35 | 200 | 90,031 | 112,039 | 109,450 | 2,589 |
| 40 | 200 | 120,922 | 150,485 | 144,352 | 6,133 |
| 45 | 200 | 155,070 | 191,962 | 184,071 | 7,891 |
| 50 | 200 | 193,585 | 238,882 | 228,606 | 10,276 |
| 75 | 200 | 452,217 | 555,407 | 523,533 | 31,874 |
| 100 | 200 | 824,762 | 1,010,797 | 938,875 | 71,922 |
| **All** | **2,401** | **2,013,214** | **2,480,593** | **2,345,706** | **134,887** |

The strict lower column takes the row-wise maximum of the earlier [paid swap-and-motion floor](exact-free-cursor-swap-floor.md), [literal endpoint access](../../notes/2026-12-01/1422.md), all previously verified individual certificates, and the new [22-gap signed-history bound and cyclic verification](../../notes/2026-12-01/1720.md). The last bound is available for n≥15 and certified swap floor at least 23; its internal cost is monotone in swaps. It raised 1,897 of the preceding row floors. A second [signed-history refinement](../../notes/2026-12-01/1726.md) then raised 1,206 by 2,603 further moves. The [latest cyclic certificate](../../notes/2026-12-01/1732.md#small-cycle-and-competition-verification-at-1738-utc) raises another 1,289 floors by 3,308, yielding the preceding explicit sum 2,003,647. The [38-mean refinement](../../notes/2026-12-01/1822.md) raises 1,389 more floors by 4,348, giving explicit sum 2,007,995. The new [cost-38 equality exclusions](https://github.com/TryDotAtwo/astra-research-journal/blob/e50eedac0b22b427c21960b6536ba5884a86e170/notes/2026-12-01/1930.md) for n≥22 add 2,872 moves across 1,252 rows, giving explicit sum 2,010,867. The [three further equality obstructions](https://github.com/TryDotAtwo/astra-research-journal/blob/0baa59858144c67393d2210ebb66083950aced17/notes/2026-12-01/1932.md) raise 267 rows by one each, to 2,011,134. A [further signed bound](https://github.com/TryDotAtwo/astra-research-journal/blob/71ed0fe11dbb29efa198d7b1f0c819d159aa52bc/notes/2026-12-01/1939.md) raises 835 rows by 1,340, to an explicit total of 2,012,474. No bound exceeds its incumbent or point model and no new row closes. At n=15 the [certificate register](kaggle-optimality-register.md) documents 38 exact rows without publicly identified IDs. Add only the 38 smallest remaining gaps, totaling 740, without guessing their identities. At n=30 the explicit sum 64,538 already dominates the [historical whole-cohort bound 60,353](../../notes/2026-12-01/0502.md); take the maximum, not the sum. The exact input and submission files, model and accepted score are unchanged.

## Diameter and uniform mean are different

The diameter is a maximum. An optimal competition score is the sum of exact distances on the **specific** test permutations, not a sum of diameters. The earlier finite-diameter fit is D(n)≈0.58160 n²−0.85276 n (n=8–13 and 16), or D(n)≈(9/16)n²−0.6390 n with the quadratic coefficient fixed to the [room's unproved candidate limit](https://dlgt.io/rooms/cayley/). The latter predicts roughly D(100)=5,561. Neither model supplies the optimal score. The room reports exact D(16)=134. Independently of the fit, the [uniform-input theorem](https://github.com/TryDotAtwo/astra-research-journal/blob/64630804286e07eb24ddfdf179d6055623683605/artifacts/rapaport-atlas/uniform-distance-floor.md) proves the swap asymptotic behind the typical-distance bound. The [paid-motion refinement](../../notes/2026-12-01/1720.md) and the [further signed-history constraints](../../notes/2026-12-01/1726.md) were refined further by the [equality-cycle exclusions](../../notes/2026-12-01/1732.md), first raising the lower coefficient to 419/924, then to **5/11** by the [38-mean certificate](../../notes/2026-12-01/1822.md). The [next refinement](https://github.com/TryDotAtwo/astra-research-journal/blob/e50eedac0b22b427c21960b6536ba5884a86e170/notes/2026-12-01/1930.md) raises the typical lower coefficient to **661/1452** for n≥22. The next [signed obstruction](https://github.com/TryDotAtwo/astra-research-journal/blob/0baa59858144c67393d2210ebb66083950aced17/notes/2026-12-01/1932.md) raises this floor to **601/1320**, and the [next signed exclusions](https://github.com/TryDotAtwo/astra-research-journal/blob/71ed0fe11dbb29efa198d7b1f0c819d159aa52bc/notes/2026-12-01/1939.md) raise it to **421/924**. These lower bounds prove neither the limit nor the optimum for the Kaggle input distribution.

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
