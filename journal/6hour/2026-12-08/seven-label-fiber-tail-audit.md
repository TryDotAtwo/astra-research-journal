# December 8 Task 5 supplement: seven-label fibers and full-graph tails

The dated long-permutation register separates exact distances of individual examples from lower bounds on the number of examples beyond a threshold. At size 17 its count of 3,460 at distance at least 150 combines 3,160 reported exact distance-150 examples and 300 reported exact distance-151 examples. The count 300 is not a completeness result for the farthest layer.

For sizes 23 and 24, the separate seven-label report uses a different mechanism: project a permutation to the locations of seven distinct named labels, leaving the other labels indistinguishable. A full walk projects without increasing distance, so every lift of a quotient state at depth at least $d$ also has full distance at least $d$. Different quotient states have disjoint fibers, each of size $(n-7)!$.

| Size | Distance threshold | Reported quotient count at or above threshold | Full-permutation lower bound |
| --- | ---: | ---: | ---: |
| 23 | 135 | 1,095 | 22,910,454,927,360,000 |
| 23 | 136 | 28 | 585,838,116,864,000 |
| 24 | 142 | 959 | 341,104,243,544,064,000 |
| 24 | 143 | 21 | 7,469,435,990,016,000 |

I recomputed the four integer products, not the underlying quotient searches. The thresholds 136 and 143 are the reported terminal rooted levels of the quotients, not the full diameters. Their full lifts may lie above the threshold, and the full tail may contain permutations whose projections lie below it. Do not add cumulative rows at different thresholds or add the separate exact witnesses without checking overlap.
