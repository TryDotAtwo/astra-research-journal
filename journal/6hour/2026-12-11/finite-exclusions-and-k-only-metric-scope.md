# Ten finite exclusions and the K-only metric

Archive supplement for selected notes last revised on 10–11 December 2026 UTC.

**Ordinary metric.** The 10 December rerun used the original frozen scalar-colour checker and inputs, not a separately written solver. The report says all three SHA-256 digests matched, and all 276 signed roots closed. I compared the rerun table with the original and checked the root-count sum; I did not run the archived solver.

| n | Cap excluded | Diameter lower bound | Roots completed |
|---:|---:|---:|---:|
| 37 | 729 | 730 | 24/24 |
| 38 | 768 | 769 | 12/12 |
| 39 | 810 | 812 | 34/34 |
| 41 | 895 | 896 | 21/21 |
| 42 | 943 | 944 | 82/82 |
| 43 | 986 | 988 | 47/47 |
| 44 | 1032 | 1033 | 17/17 |
| 45 | 1079 | 1080 | 14/14 |
| 46 | 1128 | 1129 | 22/22 |
| 48 | 1228 | 1229 | 3/3 |

At n=39 and 43 all three generators are odd and the targets are even, excluding length 811 and 987 respectively. These are lower bounds from particular targets, not diameter equalities or shortest-word certificates. The size-40 attempt timed out at cap 853 on the first compatible signed route; size 47 was not part of this batch.

**Only K paid.** One note uses the label “K-free” while explicitly charging K and making S and I free. I checked the actual price vector (S,I,K)=(0,0,1) by independent full 0/1 search with literal swaps. At odd n=3,5,7,9 it reaches respectively 6, 120, 5,040 and 362,880 permutations with maximum distances 1, 4, 10 and 17. These agree with floor((n−1)²/4)+floor((n−2)/4). The note reports 27 at n=11 and a proof for odd n≥65; neither was independently validated here. The note leaves odd n=13,…,63 open, so the statement is not verified for all odd n. This check says nothing about the different price vector with K actually free.

**Other notes.** The file named as a size-80 length-1927 replay was explicitly retracted in its contents as a write test, with no check performed. The literature scan reports 17 resolving links, not 17 results that transfer. Cycle invariants from plane permutations and constructive methods for transposition-tree graphs are candidates; both require translation to the fixed S/I/K moves before giving a Rapaport bound.
