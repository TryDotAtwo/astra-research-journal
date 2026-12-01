# Rapaport M2 · empirical diameter and optimal Kaggle score forecast

Snapshot: 2026-12-01 UTC. This is a forecast, not an optimality certificate and not an achieved Kaggle score.

## Two different statistics

The diameter D(n) is the worst shortest-path length. For the competition the score is the sum of shortest distances for the actual test inputs; a diameter law alone does not determine that sum. For calibration, calculate the uniform mean μ(n)=Σ_d d·layers_n[d]/n! from the [CayleyPy growth vectors](https://github.com/cayleypy/cayleypy/blob/c3a7fbee5eca7586d60ef2b83cc645e958bd6f06/cayleypy/data/rapaport_m2_cayley_growth.csv). The layer counts sum to n! at every included size. The [room's public proof summary](https://dlgt.io/rooms/cayley/) reports D(16)=134 and convergence of D(n)/n², with candidate limit 9/16 (0.5625), not a proved exact coefficient.

| n | Exact diameter | Exact uniform mean |
|---:|---:|---:|
| 7 | 22 | 15.05992 |
| 8 | 30 | 21.04437 |
| 9 | 40 | 28.04379 |
| 10 | 49 | 35.87671 |
| 11 | 62 | 44.79619 |
| 12 | 74 | 54.59452 |
| 13 | 87 | 65.49022 |
| 16 | 134 | Not used |

A least-squares fit of D(n)/n² against 1/n on n=8–13 and n=16 gives D(n)≈0.58160 n²−0.85276 n. Fitting without n=16 predicts 136.42 against its exact 134. With the leading coefficient instead fixed at the room conjecture, the mean residual (D(n)−9n²/16)/n on those same seven sizes is −0.6390; the working law becomes D(n)≈(9/16)n²−0.6390n. It predicts 212, 487, 1,374, 3,116, 5,561 at n=20,30,50,75,100. These are models; finite fit does not measure the limiting constant.

## Score model and current estimate

On the exact n=7–13 distributions, fit μ(n)/n² by a+b/n using unweighted least squares: **μ(n)≈0.4803226 n²−1.2110748 n**. A fit on n=7–11 predicts the means at n=12 and 13 with absolute errors 0.024 and 0.080 moves. This is a short holdout, not validation at n=100. Combining leading coefficients gives a model-based typical-to-worst ratio ≈0.854, not an identity or an assumption that all rows are worst cases.

| n | Official test rows | Current mean | Forecast shortest mean | Forecast moves saved |
|---:|---:|---:|---:|---:|
| 20 | 200 | 172.020 | 167.9 | 822 |
| 30 | 200 | 407.255 | 396.0 | 2,259 |
| 50 | 200 | 1194.410 | 1140.3 | 10,831 |
| 75 | 200 | 2777.035 | 2611.0 | 33,210 |
| 100 | 200 | 5053.985 | 4682.1 | 74,373 |

These 1,000 rows cost 1,920,941 moves in the accepted file. **Holding the other 1,401 rows at their existing 559,652 moves, the model gives ≈2,359,096** (≈121,497 fewer moves, 4.90%). This is a partial-replacement forecast; it is not a bound on the actual optimum and assumes the five Kaggle groups are representative of uniform permutations for shortest distance. The per-size current means are in the [official-route analysis](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/6hour/2026-11-30/1200.md#exact-optimality-and-size-dependent-gaps). The same score construction with linear 1/n fits starting at n=7,8,9,10 gives 2.358–2.367M; adding a 1/n² term gives 2.363–2.417M. A simple 1/√n model also fits small sizes reasonably but predicts means above incumbents at large sizes under the representative-input assumption. These alternatives illustrate model uncertainty, not a confidence interval. There is no verified representative large-n sample to calibrate the extrapolation yet.

## Verified competition coverage

The [official competition data description](https://www.kaggle.com/competitions/cayley-py-rapaport-m-2-competition/data) defines each task by `initial_state_id`, `state_size`, and the literal permutation `initial_state`. The [official evaluation](https://www.kaggle.com/competitions/cayley-py-rapaport-m-2-competition/overview) costs each legal move one unit and sums lengths over the test rows. Some sample words were used in generating inputs; this does not establish uniform sampling or distinguish generation families row by row. Group by the official `state_size` field rather than infer difficulty from row IDs or assume equal size. The public page describes the schema but requires a signed-in account that has accepted the competition rules to read the CSV.

The previously replayed [baseline audit](https://github.com/TryDotAtwo/astra-research-journal/blob/6b85733a3c36e3ad63488e93a582559d0b8ab860/notes/2026-11-30/1140.md) covers 2,401 rows. The [paid-word lower-bound audit](exact-free-cursor-swap-floor.md) recorded twelve 200-row strata at n≥12 and gives the per-size means below where published. The current baseline and exact-route sources directly identify nine groups. A [literal replay of the older 2,481,103 release](../../notes/2026-11-28/0112.md) identifies n=40 and n=45 as well. If the input population is unchanged, those account for 400 more rows. Current-baseline subtotals for those two sizes still need verification. No per-row extrapolation is being presented as run against the missing file.

| n | Rows | Mean optimum: proven lower–upper | Mean forecast | Projected saving in moves |
|---:|---:|---:|---:|---:|
| 5 | 1 | 4–4 | 4 exact | 0 |
| 12 | 200 | All accepted routes exact | Use the exact accepted subtotal | 0 |
| 15 | 200 | ≥55.305 (sum ≥11,061); 38 exact | Not estimated from a biased exact subset | — |
| 20 | 200 | 141.850–172.020 | 167.91 | 822 |
| 25 | 200 | 200.505–276.280 | 269.92 | 1,271 |
| 30 | 200 | 301.765–407.255 | 395.96 | 2,259 |
| 40 (archived) | 200 if same inputs | Not recovered | 720.07 | — |
| 45 (archived) | 200 if same inputs | Not recovered | 918.15 | — |
| 50 | 200 | 888.950–1,194.410 | 1,140.25 | 10,831 |
| 75 | 200 | 2,071.595–2,777.035 | 2,610.98 | 33,210 |
| 100 | 200 | 3,775.095–5,053.985 | 4,682.12 | 74,373 |
| Two still-unidentified strata | 400 total if same inputs | Not available per stratum | Not calculated | — |

Two archived full-replay counts, [2,200 inputs with n≥13 and 1,800 with n≥19](https://github.com/TryDotAtwo/astra-research-journal/blob/d940e4a2bbe6f679ca368a67de039beaa3c26c0c/notes/2026-11-27/2316.md), together with [1,600 at n≥25](https://github.com/TryDotAtwo/astra-research-journal/commit/808aad9abe023d63c9be63db3491079c36125ba1), narrow the missing sizes to one in 13–18 excluding 15, and one at least 25 distinct from all already listed sizes, conditional on the same population. The n=40/45 numbers are uniform-model means, not estimates evaluated on 400 individual starts. Their combined model subtotal is about 327,646 moves, and they are not added to the overall replacement scenario until their accepted subtotals are recovered.

The [n=15 floor](../../notes/2026-12-01/1212.md) uses all 200 inputs, not just the certified subset. Summing the recovered disjoint group floors gives a conservative full-score interval **[1,487,017, 2,480,593]**; five groups still contribute only a zero lower bound to this bookkeeping. This is separate from the model forecast and does not establish a gap of five percent.

The n=20 aggregate lower bound is conservative and predates the last three exact rows. Extending the same model to the verified n=25 stratum gives **2,357,825** in place of the earlier five-size **2,359,096** scenario, with **1,201** other rows held at incumbent lengths. Both round to ≈2.36M. The smaller number is not evidence that a better route was found. To complete the breakdown, load the official test and accepted submission, join by `initial_state_id`, validate each permutation and replay, then publish counts and strict intervals per size and per row; do not copy the same mean onto every row as an instance-specific estimate.

## Worked example: n=100

1. **Calibrate on exact small graphs.** For each n from 7 to 13, multiply the number of permutations at distance d by d, sum over all layers and divide by n!. Regress y=μ(n)/n² on x=1/n with equal weight per size. The intercept is 0.4803226033 and the slope is −1.211074808. This is a fit to **uniform-permutation means**, not diameters or heuristic solution lengths.
2. **Extrapolate, then weight by the official count.** At n=100 the fit gives 0.4803226033×10,000−1.211074808×100 ≈ **4,682.12 moves per row**. Multiplying by the 200 Kaggle rows gives **≈936,424 moves**, against the incumbent's exact **1,010,797** (mean **5,053.985**). The difference is **≈74,373 moves**, about **7.36% of that size's incumbent subtotal**, if both assumptions hold: the small-size trend generalizes and the official size-100 inputs have a mean difficulty close to uniform.
3. **Keep the deterministic interval separate.** Over those same 200 official inputs, the sum of shortest distances lies in **[755,019, 1,010,797]**, or mean **[3,775.095, 5,053.985]**. The upper endpoint is the sum of already replayed routes. For the lower endpoint, compute the free-head minimum swap count C at each compatible terminal position, then lower-bound the head movement by the maximum of the required endpoint distance, zero, and ceil((3C−5)/2), rounded up to the terminal parity. Minimize swaps plus this lower bound over terminal positions, and sum over inputs. This is the [published lower-bound analysis](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/6hour/2026-11-30/1200.md#exact-optimality-and-size-dependent-gaps). Finding that 4,682 lies inside the interval does not independently confirm the forecast. **No complete n=100 route is certified optimal in the current register.** Exact windows are not complete routes.
4. **Validate on the actual inputs.** Choose official IDs before running the verifier, keep rows that hit the cap as intervals, and distinguish solver-comparison samples from probability samples. See the [sampling and censoring protocol](../../notes/2026-12-01/1040.md).

## Update rule

Check the [baseline-specific certificate register](kaggle-optimality-register.md). Freeze a representative sample by official row IDs within each size before running exact checks, ideally giving priority to n=75 and n=100, together 63.14% of accepted moves. Record lower and upper bounds for every sampled row, not just completed ones; a faster verified route updates the upper bound, and an exact distance updates both. Compare sample residuals with the forecast by size, update the fit and weight by the official row counts; retain previous dated forecasts and cite changed inputs. For inaccessible inputs, retain the previous estimate and do not treat synthetic cases or tractability-selected certificates as representative data.

## Per-instance pilot

**Actual published example:** for [Mobius's size-30 input labelled row 1109](../../notes/2026-12-01/1252.md), the recomputed paid floor is **305 moves** and the literal replayed witness costs **407**. This strict interval concerns a specific permutation from a public witness. It neither implies that this is the current accepted route nor replaces the independently verified competition-wide per-ID dataset. The [exit-phase screen](../../notes/2026-12-01/1302.md) retains 48 of 60 exits for a strict improvement, even though only one survives at length 305. [Fixed-order repricing](../../notes/2026-12-01/1304.md) and [local commutations and braid reversals](../../notes/2026-12-01/1312.md) at the witness exit did not lower 407. These are scoped negative results, not optimality proofs. Subsequently, a [complete two-phase search through budget 309](../../notes/2026-12-01/1314.md) strengthened the literal input's interval to **[310,407]**. The [literal search through budget 314](../../notes/2026-12-01/1322.md) allows nonminimum exchange counts without assuming a fixed lift and further strengthened the interval to [315,407]. The [completed cap-317 check](../../notes/2026-12-01/1328.md) using equivalent gap histories and remaining-budget dominance gives the current **[318,407]**. This does not establish a saving or an exact optimum.


A size-only estimate assigns the same length to every row, so cannot prioritize instances. As an inexpensive input-specific feature, compute the minimum free-head cyclic adjacent swap count across all I/K terminal frames. It ignores paid head motion and by itself is not a paid-distance prediction. Compute the cycle from the product of the even and odd adjacent matchings starting at physical position 0, with direction chosen so physical position 1 is its successor. At every dihedral frame map the residual into those cycle coordinates, balance its displacements by subtracting n from the largest residues as in [the exact swap-floor derivation](exact-free-cursor-swap-floor.md), and count periodic inversions.

On the complete n=5–8 permutation spaces, literal BFS reproduced the published diameters and uniform means. A one-feature linear fit of exact distance versus the swap floor, separately at each size, gave:

| n | States | Distance R² versus size-only mean |
|---:|---:|---:|
| 5 | 120 | 0.400 |
| 6 | 720 | 0.440 |
| 7 | 5,040 | 0.532 |
| 8 | 40,320 | 0.651 |

These are descriptive fits to complete small spaces, not held-out large-n accuracy. A row-specific optimum estimate should be calibrated on independent exact cases and clipped to that row's certified lower and valid upper bounds. Do not copy a fitted small-n slope to n=100 or infer that the official instances are uniformly distributed.

A separate size holdout, [fit at n=5–7 then evaluated on all n=8 permutations](https://github.com/TryDotAtwo/astra-research-journal/blob/a7994b2a7521400b2d717e05b4720924c8bdba58/notes/2026-12-01/1052.md), reduced per-instance RMSE from 3.8534 to 2.3051 moves when the n=7 slope was applied to the centered n=8 swap count. The centering uses the target inputs, not their true distances. By construction this correction cannot revise a size subtotal; aggregate calibration needs representative measured distances or tight intervals. This is not a large-size result.

**Constrain the final per-row estimates.** Keep certified distances fixed. For a group with a separately calibrated and feasible subtotal, [project the row estimates onto their intervals with a common shift](../../notes/2026-12-01/1112.md); clipping independently can change the total. If the subtotal lies outside the sum of certified intervals, flag the forecast as inconsistent instead. The [paid floor is a valid bound](../../notes/2026-12-01/1102.md), but [adding it to the free-head feature did not improve the held-out small-size prediction](../../notes/2026-12-01/1104.md), so do not adopt it as a new model input solely on that basis.

## Separate sampling noise from extrapolation error

Using the exact layer counts (total $n!$ at each size), the uniform distance standard deviation is 5.257, 6.114, 6.978 and 7.910 moves at n=10, 11, 12 and 13. Dividing by $n^{3/2}$ gives 0.1662–0.1688 across those four sizes. The [transposition argument](../../notes/2026-12-01/1128.md) proves the $O(n^{3/2})$ scale as an upper bound; it does not prove that the small-size coefficient persists.

If the four-size coefficient average (0.1676) extrapolates **and** the 200 n=100 rows are independent uniform inputs, sampling alone would give a standard error of roughly 12 moves per row for their mean (about 2,370 moves for their total). This is a scale illustration, **not** a confidence interval for the projected score: it excludes model bias, differences in how test inputs were generated, and error from not knowing the true optimums. Without the official rows the assumptions are untested. When they are available, first compare the certified swap-count feature on each official size group with the same feature on independently drawn uniform controls, then calibrate on representative rows with exact distances or report their remaining intervals.

A [forward size holdout](../../notes/2026-12-01/1152.md) at n=10–13 favored the 1/n correction among the three tested two-parameter fits. Their predictions at n=100 still differed by more than 1,100 moves. The [frozen predictions at n=14–15](../../notes/2026-12-01/1202.md) can be checked against a complete ordinary-distance layer vector without refitting. These tests address extrapolation across sizes, not whether the Kaggle inputs resemble uniform permutations.

**Frozen sampling check at n=12.** The 200 certified n=12 rows provide exact distances once the matched routes are recovered. Convolving the [published n=12 layer frequencies](https://github.com/cayleypy/cayleypy/blob/c3a7fbee5eca7586d60ef2b83cc645e958bd6f06/cayleypy/data/rapaport_m2_cayley_growth.csv#L11) 200 times gives the 2.5% and 97.5% subtotal quantiles **10,724 and 11,111 moves** (53.620–55.555 per row) under independent uniform starts. Compare the observed subtotal and the full empirical distance CDF with that reference. This is a check of the sampling model at n=12, not an observed range, an interval for the competition score, or validation at larger sizes. The actual subtotal has not been recovered.
