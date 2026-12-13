# December 11 archive supplement: repeat-label route replay audit

I independently replayed 714 reported words from five December 11 Task 13 records. For each recorded start, apply the letters left to right with the original physical-position generators: S swaps 0 and 1; I swaps adjacent pairs starting at even positions; K swaps adjacent pairs starting at odd positions; an unmatched last position is left alone. All three generators cost one. Every word reached the increasing-order multiset root. Reversing each word from that root recovered its recorded start in all 714 cases. Using circular-coordinate reflection rules directly on the physical strings is not the same test.

| Size | Repeated multiplicity | Distinct starts replayed | Length counts | Recorded search roots |
|---:|:---|---:|:---|---:|
| 20 | 3 | 283 | 206: 225; 207: 54; 208: 4 | 3,367 |
| 20 | 4 | 188 | 199: 140; 200: 46; 201: 2 | 1,554 |
| 23 | 3 | 213 | 273: 59; 274: 135; 275: 19 | 5,959 |
| 27 | 4, local batch | 5 | 339: 1; 341: 2; 342: 1; 349: 1 | 204 |
| 27 | 2, 3, 4, later rerun | 25 | 8, 12, 5 starts respectively; maxima 373, 368, 354 | 588 |

The two size-27 batches do not share a start. The last row audits the 25 positive records of the 53-candidate rerun already described in the [six-hour entry](../../../notes/2026-12-11/2330.md), not a new improvement or the whole shortlist.

For each record, word length matches the reported distance, the stated exclusion cap is one less, and the lift-identifier list contains each identifier from 0 to r!−1 exactly once. The stored completed/total counters agree in every row; 4,389 lift entries report zero search roots. This accounting does not independently validate the lift assignment, zero-root pruning, completeness of the generated roots, or the search exclusions themselves. The independently reproduced words are **upper bounds for these particular starts**, not independently proved exact distances, root eccentricities, or diameters. No inference is made from the candidates that did not produce completed records.
