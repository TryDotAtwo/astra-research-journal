# December 8: weighted n=8 terminal counts and a replay-scope correction

The standalone Task 5 note at 16:23 UTC counts original vertices of the full permutation graph at maximum weighted distance, not just distinct zero-distance classes. I independently reproduced each row by queue-based shortest-path relaxation, applying literal S/I/K and checking all 40,320 permutations in every profile:

| Costs S,I,K | Maximum distance | Original farthest vertices | Zero-class size | Farthest zero-classes |
|---|---:|---:|---:|---:|
| 1,0,0 | 8 | 272 | 16 | 17 |
| 0,1,0 | 9 | 12 | 12 | 1 |
| 1,1,0 | 17 | 16 | 2 | 8 |
| 0,0,1 | 13 | 108 | 4 | 27 |
| 1,0,1 | 22 | 42 | 2 | 21 |
| 0,1,1 | 22 | 4 | 2 | 2 |
| 1,1,1 | 30 | 12 | 1 | 12 |

Free generators' subgroup acts uniformly on original vertices' zero-distance classes, so division by the zero-class size is exact. The two profiles with diameter 22 do not have the same terminal multiplicity. For Task 3.2 at 15:49 UTC the S-only result 8 agrees with the proposed even-size formula at n=8. It does not show that formula for other sizes or prove an eventual period. These are full-permutation results, not the two-marker quotient.

**Row 1413, 20:50 UTC.** The source reports that a 769-step route sorts the size-40 board, and no proper prefix sorts it. This supports the incumbent upper bound and is consistent with the then ledger [763,769]. Its use of “geodesic” is not warranted by that check: even the simple word SIS reaches the same board as I (because SI=IS), without any proper prefix reaching that board when n=8, but takes three moves instead of one. A global exclusion of shorter words is needed for the row. No such exclusion or new benchmark score follows from the reported replay.
