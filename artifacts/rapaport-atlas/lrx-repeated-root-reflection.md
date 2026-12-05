# Root coverage under reflection for LRX with repeated labels

Settings: L and R rotate a word one site in opposite directions and X swaps sites 0 and 1, all at unit cost. The position reflection i ↦ 1−i mod n conjugates L↔R and X↔X. It is an isometry of this LRX graph, not in general of directed LX with only one rotation. A global permutation of the distinct labels fixing the repeated label 0 also commutes with every position generator. Hence each placement of r zeros has one representative after relabeling, and reflected pairs of placements require only one BFS for their layer vectors and eccentricities. The reflection conjugacies were checked on roots with binary and nonbinary repeats.

For fixed r, a mask of zero positions is fixed only if it includes whole transposed pairs of sites, plus the unique fixed site when n and r are both odd. Thus the fixed-mask count F is binom((n−1)/2, floor(r/2)) for odd n; for even n it is zero at odd r and binom(n/2,r/2) at even r. The number of orbits under this specific involution is (binom(n,r)+F)/2.

| Distinct labels m | Zeros r | n | Masks | Fixed | Orbits |
|---:|---:|---:|---:|---:|---:|
| 8 | 2 | 10 | 45 | 5 | 25 |
| 8 | 3 | 11 | 165 | 5 | 85 |
| 8 | 4 | 12 | 495 | 15 | 255 |
| 9 | 2 | 11 | 55 | 5 | 30 |
| 9 | 3 | 12 | 220 | 0 | 110 |
| 9 | 4 | 13 | 715 | 15 | 365 |
| 10 | 2 | 12 | 66 | 6 | 36 |
| 10 | 3 | 13 | 286 | 6 | 146 |
| 10 | 4 | 14 | 1001 | 21 | 511 |
| 11 | 2 | 13 | 78 | 6 | 42 |
| 11 | 3 | 14 | 364 | 0 | 182 |
| 12 | 2 | 14 | 91 | 7 | 49 |
| | | **Total** | **3581** | **91** | **1836** |

Direct mask enumeration matched the table on all 12 parameter pairs. This is coverage under a proved symmetry, not a claim that there are no other graph automorphisms or accidental equal layer vectors. Retain the representative, the symmetry map and the target orientation when reconstructing a literal witnessed route; do not silently make rotation or reflection free in the distance metric. [Root-dependence control](../../notes/2026-12-05/1240.md).
