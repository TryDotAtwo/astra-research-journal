# Task 9: independent full replay of the 2,473,643 submission

Archive supplement for source notes dated December 10, 2026, 18:27 and 22:13 UTC. The [December 12 score forecast](../../../artifacts/rapaport-atlas/kaggle-score-forecast.md) quotes the accepted total and prior replay evidence. This supplement records a new replay of the **accepted** archive, not the earlier 2,484,377 archive.

## Verification

The 1,205,956-byte submission ZIP matched the published SHA-256 `760d4db8aecfaec92abdbfaaef48cacc2df476e58b4ed2cc582240a78d1b84bd`. Its accepted CSV and the candidate CSV in the embedded community source archive were byte-identical (SHA-256 `5f575d48d255f0d3a2fdda76dde6c14dfb2b33b6fe12b100c410ec047be566d1`). The embedded archive, parent and delta also matched the published digests. Both CSVs contained the same 2,401 distinct IDs and input permutations in the same order.

A separate verifier treated the archive as data and did not execute its bundled scripts. It replayed each accepted word from left to right with the original physical S, I and K position swaps. **All 2,401 routes sorted**. The parent totals 2,473,761 operations and the accepted file totals 2,473,643. Exactly 43 words changed, all strictly shorter; the replacement strings and before/after lengths agree with the archived delta.

| Size | Shortened routes | Operations saved |
|---:|---:|---:|
| 75 | 20 | 46 |
| 100 | 23 | 72 |
| Total | 43 | 118 |

The largest reduction is row 2385, 4,945→4,935. The historical source traces another reduction of 118 before this parent, from 2,473,879, with 44 first-stage IDs and five overlapping IDs; that earlier release was not replayed for this supplement.

Verification establishes the archived accepted CSV's legality and cost, not shortest routes or a global lower bound. No new submission or independent live Kaggle leaderboard check was performed.
