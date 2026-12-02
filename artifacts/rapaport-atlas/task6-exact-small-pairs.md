# Task 6 · Exact paid-distance/displacement pairs on the smallest rings

This finite diagnostic uses all named permutations for n=4,…,8 (46,224 total), not competition inputs or random samples. In physical IK-cycle coordinates the ordinary generators are I:i↦1−i, K:i↦−i, and S=(0 1), all at cost one. BFS from identity gives exact paid distance X. For each same endpoint p calculate F*=min_(s,b) Σ_i d_circle(p(i),si+b), over s=±1 and b modulo n. The [limiting theorem for F*](task6-displacement-limit.md) does not transfer to X from this table.

| n | Count | Diameter | ΣX | ΣF* | ΣX² | ΣF*² | ΣXF* | Cov | Cov/n³ | Correlation |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 4 | 24 | 4 | 66 | 32 | 214 | 64 | 100 | 0.500000 | 0.007813 | 0.455733 |
| 5 | 120 | 8 | 664 | 360 | 4060 | 1360 | 2200 | 1.733333 | 0.013867 | 0.632799 |
| 6 | 720 | 16 | 7033 | 3456 | 73669 | 18432 | 35872 | 2.935556 | 0.013591 | 0.698308 |
| 7 | 5040 | 22 | 75902 | 35224 | 1197116 | 262948 | 552520 | 4.374872 | 0.012755 | 0.732424 |
| 8 | 40320 | 30 | 848509 | 397824 | 18450333 | 4125696 | 8647972 | 6.845648 | 0.013370 | 0.799811 |

The covariance is positive throughout, and Cov/n³ for n=5,…,8 lies in [0.01275,0.01387]. These sizes only establish a positive signal in exact finite controls. They give no asymptotic lower bound, no convergence claim and no statement about the paid fluctuation law. The next useful decision test is a matched endpoint set at a larger size from an existing exact traversal, not additional tiny graphs. [Certified intervals](task6-paired-covariance-interval.md) suffice for that finite test if the weighted uncertainty does not span zero.

To reproduce, start a FIFO list with the identity tuple and its distance zero. For every tuple a in the list and each of the displayed generators g in turn, form b_i=a_(g(i)). Assign an unseen b distance X(a)+1 and append it. Assert the final list has n! states. Evaluate all 2n candidate frames for each a, then accumulate the five integer sums in the table. For count m, compute Cov=(mΣXF*−(ΣX)(ΣF*))/m². The distances are identity-rooted; inversion or a changed frame must not be applied to only one column.

## Linear-time observable for a larger traversal

Use the [verified rolling histogram recurrence](https://github.com/TryDotAtwo/astra-research-journal/blob/56b0c690c38c7c642c65edfb8d7a439ce3566014/notes/2026-12-02/2012.md) to evaluate all shifts in O(n) for each decoded endpoint. It replaces only the direct F* calculation, not the exact paid distance. The sliding recurrence matched direct costs on 5,820 orientation sweeps over sizes 3 through 99. In a future traversal preserve the same endpoint IDs and accumulate the same five integer sums to check the covariance and distinguish it from a shrinking centered residual.
