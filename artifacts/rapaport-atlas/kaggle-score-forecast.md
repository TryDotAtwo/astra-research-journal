# Rapaport M2 · empirical diameter and optimal Kaggle score forecast

Snapshot: 2026-12-01 UTC. This is a forecast, not an optimality certificate and not an achieved Kaggle score.

## Two different statistics

The diameter D(n) is the worst shortest-path length. For the competition the score is the sum of shortest distances for the actual test inputs; a diameter law alone does not determine that sum. For calibration, calculate the uniform mean μ(n)=Σ_d d·layers_n[d]/n! from the [CayleyPy growth vectors](https://github.com/cayleypy/cayleypy/blob/c3a7fbee5eca7586d60ef2b83cc645e958bd6f06/cayleypy/data/rapaport_m2_cayley_growth.csv). The layer counts sum to n! at every included size. The [room's public proof summary](https://dlgt.io/rooms/cayley/#findings) reports D(16)=134 and convergence of D(n)/n², with candidate limit 9/16 (0.5625), not a proved exact coefficient.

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

## Update rule

Check the [baseline-specific certificate register](kaggle-optimality-register.md). Freeze a representative sample by official row IDs within each size before running exact checks, ideally giving priority to n=75 and n=100, together 63.14% of accepted moves. Record lower and upper bounds for every sampled row, not just completed ones; a faster verified route updates the upper bound, and an exact distance updates both. Compare sample residuals with the forecast by size, update the fit and weight by the official row counts; retain previous dated forecasts and cite changed inputs. For inaccessible inputs, retain the previous estimate and do not treat synthetic cases or tractability-selected certificates as representative data.
