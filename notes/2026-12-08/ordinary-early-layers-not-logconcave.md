# 8 December archive — ordinary growth fails log-concavity for every n≥5

Late supplement for Tasks 2, 5 and 6. The archived n=9 complete growth vector was independently reproduced with literal BFS: all 362,880 states, diameter 40, unique peak 34,224 at depth 29, and eight terminal states. The last six counts (depth 35 onward) are 10871, 6438, 2612, 658, 85, 8. The observation about a trailing empty sentinel is correct: it does not count as a layer.

## An all-size obstruction

For every n≥5 the first five layer counts are **1, 3, 5, 8, 13**. Thus 8²=64<5·13=65. The following finite-to-uniform argument is sufficient, without assuming eventual unimodality or extrapolating from n=9.

- Compare the action of all words of lengths 0–4 on position labels. Each move changes any one position by at most one. For n≥12 use the five positions nearest each end as boundary positions. A boundary trajectory of length at most four cannot see the opposite end or its special moves. The left boundary trace is independent of n; the right boundary trace, in coordinates measured from the right end, depends only on n modulo 2 from the I/K pairings.
- The other positions have index 5 through n−6. Before the final move such a trajectory cannot see S at positions 0 and 1 or a missing pair at either end. Its displacement therefore depends only on the word and the initial parity. Both parities occur in the interior for n≥12.
- Consequently equality of two length-at-most-four word actions is determined by the two boundary traces and the two interior displacements, so the equality pattern is fixed for each parity for n≥12. The finite check needs only n=5–13. Starting from the identity, apply S/I/K by position swaps to the last layer, discard previously seen permutations, and count the new ones. The first five counts above agree at all nine sizes.

This rules out log-concavity as a route to proving ordinary unimodality, not unimodality itself. At n=9 the reproduced full vector violates log-concavity at depths 3 and 9.

## Imported parity bounds at n=39 and n=43

A separate Task 2 note uses all three generators odd (I,K each have 19 or 21 transpositions, respectively). For the reported even targets, a complete cap-810 or cap-986 exclusion implies lower bounds 812 and 988, respectively. That parity implication is exact. The large exclusions were not rerun here, and these are named-target lower bounds, not diameter equalities.
