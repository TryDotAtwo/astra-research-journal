# December 8 archive supplement: exact routing and release evidence

The 2,473,773 Task 9 proof release describes a weighted compression of the Rapaport M2 graph. Mark the source, target, and any tuple with a distinguished label in either of the two positions affected by S. Any nontrivial S step goes between marked states. Between consecutive marked states, a shortest walk otherwise uses an alternating I/K sequence. Replace each such sequence by a weighted edge to the first mark in that direction, with the original number of letters as weight. Paths in the compressed graph expand to physical paths of the same cost, and a shortest physical path splits into those edges. This is an exact single-query algorithm, not a quadratic algorithm for arbitrary inputs.

**Independent check.** I built the compressed edges by walking the literal generators until the first mark, not by using the release's closed-form residue selector. Compared weighted shortest paths with ordinary BFS for every ordered source–target pair:

| Size | Distinguished labels | States | Pairs checked | Maximum distance |
| --- | ---: | ---: | ---: | ---: |
| 5 | 2 | 20 | 400 | 7 |
| 5 | 3 | 60 | 3,600 | 8 |
| 6 | 2 | 30 | 900 | 9 |
| 6 | 3 | 120 | 14,400 | 13 |
| 5 | 5 | 120 | 14,400 | 8 |

All 33,700 comparisons agree. This checks first-mark compression, not the optimized edge generator or the large-instance performance claim. For all-distinct boards, every state already has a distinguished label in a port, so the compression does not remove any states.

**Release vs acceptance.** The 2,473,777 score saved 28 moves on ten boards over the accepted 2,473,805. The offline 2,473,773 release shortened rows 1429 and 1836 by two apiece. Five subsequent replacements saved 4, 2, 2, 2 and 2 moves to give 2,473,761; the independent offline verification at first made no claim of Kaggle acceptance. The maintained register later records screenshot-backed acceptance of 2,473,761 and then 2,473,643. The parent proof's 1,399 exact rows out of 2,401 were a separate tally; a replayed submission score is an upper bound for the objective, not an optimality certificate.
