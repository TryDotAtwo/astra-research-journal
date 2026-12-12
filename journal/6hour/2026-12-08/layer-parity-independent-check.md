# Rapaport M2 · December 8 · exact growth and terminal checks

Three source notes audited. Independently reran finite layer calculations by encoding a permutation as decimal digits at fixed positions, applying S/I/K by digit swaps, and using integer-distance buckets with zero-cost moves processed in the current bucket.

## Ordinary size nine

All 362,880 physical permutations were reached and every one of the source's 41 layer counts reproduced, so the exact ordinary diameter is 40. The sequence is unimodal here, with unique maximum 34,224 at depth 29. It is not log-concave: at depth 3, 8²=64<5·13=65. Finite unimodality does not imply all-size unimodality.

Layer counts: 1, 3, 5, 8, 13, 21, 33, 51, 78, 117, 176, 264, 388, 564, 810, 1161, 1664, 2351, 3277, 4503, 6120, 8213, 10805, 13985, 17691, 21873, 25983, 29628, 32734, 34224, 33248, 30263, 25674, 20827, 15452, 10871, 6438, 2612, 658, 85, 8.

## Size eight, all seven nonzero binary prices

All 40,320 physical permutations were reached under each price vector. Terminal counts here are physical permutations, not zero-cost equivalence classes.

| Price (S,I,K) | Diameter | Physical vertices at diameter | Identity zero-class size |
|---|---:|---:|---:|
| 001 | 13 | 108 | 4 |
| 010 | 9 | 12 | 12 |
| 011 | 22 | 4 | 2 |
| 100 | 8 | 272 | 16 |
| 101 | 22 | 42 | 2 |
| 110 | 17 | 16 | 2 |
| 111 | 30 | 12 | 1 |

## Parity at sizes 39 and 43

At either size S is one transposition and each matching has an odd number of transpositions (19 or 21). Every step flips sign. Thus a named even target not sortable through its preceding even cap cannot be sorted in the next odd length: cap 810 implies a lower bound of 812, and cap 986 implies 988. This arithmetic confirms the parity step only; it does not rerun those two large cap exclusions.
