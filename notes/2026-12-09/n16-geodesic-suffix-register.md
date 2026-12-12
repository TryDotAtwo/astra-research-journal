# 9 December — exact n=16 suffix register from one certified witness

Late archive supplement for Tasks 1 and 5.1, ordinary unit-cost S/I/K metric. Task 1 reports a complete cap-133 exclusion for a7c3d285961f0e4b, independently checked over 81 signed heads and 128 starts. The 134-letter positive word replayed from that state. Its reversal replayed from the inverse. This audit used the reported single-target exclusion; it did not rerun it or rely on the separately reported all-state upper cover.

If a shortest path from x to the identity has length D and reaches y after j moves, the suffix has length D−j, and the triangle inequality gives d(y,e) ≥ D−j. Therefore every suffix is shortest. No separate cap search is necessary for the points on either certified path. The earlier archival layer note gave suffix upper bounds but did not use this lower-bound transfer.

| Exact distance | Forward witness path | Inverse witness path |
|---:|---|---|
| 134 | `a7c3d285961f0e4b` | `ca53e791680f24db` |
| 133 | `7ac3d285961f0e4b` | `ac357e1986f042bd` |
| 132 | `a73c2d5869f1e0b4` | `a3c751e89f640b2d` |
| 131 | `a372c5d68f9e1b04` | `3ac751e89f640b2d` |

Both paths and the eight distinct listed states were independently replayed using physical-position swaps. This is a lower count for each layer, not a census. The same transfer does not certify single-letter substitutions off the paths, and does not apply to n=18 or n=19 without a same-size exclusion.
