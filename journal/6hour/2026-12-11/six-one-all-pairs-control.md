# Task 11 independent control: diameter versus root eccentricity

This follow-up to the [December 11 Discussion supplement](1200-discussion-addendum.md) checks the finite six-one binary Schreier graph, with S swapping positions 0 and 1, I swapping even–odd pairs and K swapping odd–even pairs, all at unit cost. Bit strings below put physical position 0 at the left. The usual root begins with six ones.

| n | States | Usual-root eccentricity | All-pairs diameter | Pivot BFS runs | One diameter pair |
| ---: | ---: | ---: | ---: | ---: | --- |
| 15 | 5005 | 57 | 60 | 90 | `110000110000110`, `000000000111111` |
| 16 | 8008 | 63 | 67 | 131 | `0000000000111111`, `0011000110001100` |
| 17 | 12376 | 69 | 74 | 147 | `00000111100110000`, `00000000000111111` |
| 18 | 18564 | 75 | 81 | 199 | `000000000000111111`, `000110001100011000` |
| 19 | 27132 | 81 | 88 | 266 | `0000000000000111111`, `0001100011000001100` |
| 20 | 38760 | 87 | 95 | 333 | `00000000000000111111`, `00001100011000110000` |
| 21 | 54264 | 92 | 102 | 413 | `000000011110011000000`, `000000000000000111111` |
| 22 | 74613 | 99 | 109 | 548 | `0000000000000000111111`, `0000011000110001100000` |

**Certificate:** Enumerate the masks of weight six in ascending numerical order. Each pivot BFS visits every mask and gives exact distances and pivot eccentricity e(p). Keep the best upper bound U(v)=min_p[d(v,p)+e(p)] for each vertex and the lower bound L=max_p e(p). Start at the usual root, then take the smallest mask with maximal U as the next pivot. Stop when max_v U(v)≤L. In this audit every size terminated under that criterion. A separately implemented check used literal position swaps and all-source BFS at 15 and 16, and verified pivot coverage and a diameter pair at 19 and 22. In the rerun for this entry, direct BFS from the displayed first endpoint at n=15 gave distance 60 to the second, while the usual root sees only 57.

The values equal 7n−45 on the tested interval. They are exact finite checks, not a proof of the all-size formula, not a claim of discovery priority, and not diameters of the full permutation Cayley graph.
