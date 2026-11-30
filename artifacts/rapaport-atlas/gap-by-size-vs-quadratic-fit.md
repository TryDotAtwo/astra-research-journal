# Separate route-length scaling from an optimality gap

For each official permutation, let U be its accepted word length. An independent lower bound L minimizes over all I/K end phases: for each phase, add its minimum paid movement to the maximum of the residual cycle-count swap bound and the parity-rounded half-sum of token distances on the circular exchange graph. The best total is a valid lower bound across all exits. L≤OPT≤U; the difference U−L is an upper bound on potential savings, not an estimate or lower bound on savings.

| n | Inputs | Mean U | Mean L | Mean U / n² |
|---|---:|---:|---:|---:|
| 20 | 200 | 172.02 | 45.98 | 0.43005 |
| 30 | 200 | 407.25 | 103.21 | 0.45251 |
| 50 | 200 | 1194.41 | 287.87 | 0.47776 |
| 75 | 200 | 2777.03 | 651.49 | 0.49370 |
| 100 | 200 | 5053.98 | 1169.40 | 0.50540 |

The lower bound matched U on none of these 1,000 rows. Thus this check neither certifies n=20 or n=30 nor proves a suboptimal solution at those sizes. The normalized mean accepted length grows across the displayed sizes, so a constant coefficient fitted at 20 and 30 should not be treated as stable. Even if the optimal lengths are known exactly at 20 and 30, the metric scaling of distances does not by itself identify the large-size algorithm's suboptimality. Compare stronger lower bounds or exact anchored searches on the actual size strata.

Separate exact controls: the singleton n=5 optimum is 4; the n=12 routes were certified on all 200 official rows; n=15 on 38 of 200. Local patch certificates on n=75 and n=100 do not certify their complete words. These are route results, not assertions about the whole graph diameter.

## Compulsory movement update

The table above is the baseline that prices only endpoint movement. The [short-gap movement proof](compulsory-movement-gap-patterns.md) gives a stronger certified lower bound on the same rows, by charging between-exchange motions and rounding to the actual exit parity. Its newer mean lower bounds are 97.19, 229.24, 670.34, 1,557.24 and 2,822.28. None matches the incumbent. Use the stronger figures for the current bound, but they still do not estimate the true optimality gap.
