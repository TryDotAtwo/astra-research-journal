# December 8 finite controls: weighted-metric labels and ordinary growth

Two standalone reports attach the same size-8 number to different free sets. To resolve the discrepancy, a fresh literal 0–1 BFS used the physical swaps S=(0 1), I=(0 1)(2 3)… and K=(1 2)(3 4)… . Each traversal covered all 40,320 original permutations.

| Costs S,I,K | Diameter | Physical vertices at that distance | Zero-cost component size |
| --- | ---: | ---: | ---: |
| 0,0,1 | 13 | 108 | 4 |
| 0,1,0 | 9 | 12 | 12 |
| 0,1,1 | 22 | 4 | 2 |
| 1,0,0 | 8 | 272 | 16 |
| 1,0,1 | 22 | 42 | 2 |
| 1,1,0 | 17 | 16 | 2 |
| 1,1,1 | 30 | 12 | 1 |

Thus **I free is 22, not 17**; 17 is the K-free value. Similarly the standalone item under the “S,K free” task computes **22 for S free alone**, not for both S and K free. When only I costs one, the value is **9**. The all-price table in the archive agrees with the fresh traversal. Counts here are physical vertices, not zero-cost classes.

A separate ordinary BFS on all 362,880 size-9 permutations reproduced diameter 40 and terminal sizes 10,871; 6,438; 2,612; 658; 85; 8 at depths 35–40. The unique peak is 34,224 at depth 29. The sequence is unimodal but fails log-concavity at depths 3 and 9; the first failure is 8² < 5·13. The mean is 2544133/90720 and variance 167360891591/8230118400. Removing an empty storage sentinel does not change vertex coverage; it is not an extra distance layer. These are finite checks, not an all-size growth theorem.

A separate archival wording issue: the December 8 replay of a 769-step route for row 1413 verifies an upper bound only. “No proper prefix sorts” does not establish geodesicity. The [later 767-step witness and archived cap-766 audit](../2026-12-09/row1413-cap766-receipt-audit.md) are compatible with that earlier upper bound.
