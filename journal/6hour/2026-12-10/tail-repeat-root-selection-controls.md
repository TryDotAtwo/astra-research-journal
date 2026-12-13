# Tail-repeat BFS: root selection and completeness checks

The December 10 aggregation for Rapaport M2 collects distances from a specified sorted multiset, not all-pairs diameters. Group atlas layers by the full `case_id` and inspect the recorded start state and completion status. Do not merge rows just because they share `(n,r)`.

## Independent finite check

With zero-based physical positions, S swaps (0,1), I swaps (0,1),(2,3),… and K swaps (1,2),(3,4),…. All moves cost one. A literal BFS from each tail-repeat root for 3 ≤ n ≤ 9 and 1 ≤ r < n reproduced every archive entry in this range. Across 35 runs it visited 702,958 states in aggregate; each run covered exactly n!/r! states.

| n | Root eccentricities, r = 1,…,n−1 |
|---:|:---|
| 3 | 3, 2 |
| 4 | 4, 4, 3 |
| 5 | 8, 8, 7, 4 |
| 6 | 16, 13, 11, 8, 5 |
| 7 | 22, 20, 17, 14, 11, 6 |
| 8 | 30, 28, 25, 22, 17, 12, 7 |
| 9 | 40, 38, 35, 31, 26, 20, 15, 8 |

A separate n=8, r=4 control gives eccentricity **22** from (0,1,2,3,4,4,4,4), but **25** from (0,0,0,0,1,2,3,4). Both traversals reach 1,680 states. Equal graph size does not certify that the right root was used.

## Larger atlas entries

The archive records an analogous n=16, r=4 split: **127** from the repeats-at-end root and **128** from the repeats-at-start root. It also distinguishes incomplete default n=17 runs for r=5,6 from separate completed runs (eccentricities 138 and 132). These larger computations were not independently rerun. An incomplete traversal depth is not an eccentricity, and the absence of an explicit start state does not establish a root. The [December 11 audit](../2026-12-11/tail-repeat-n17-pair-and-triple-certificates.md) separately covers later n=17 pair and triple certificates.
