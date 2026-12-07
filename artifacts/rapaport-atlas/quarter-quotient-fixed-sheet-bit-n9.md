# Fixed sheet bits are not oracle tags at n=9

We tested a concrete tag obtained directly from the lift of the ordinary permutation under the I/S right-action quarter quotient, not chosen using the correct next action. Use the canonical representative and encode the relative lift as `j = i + 2s` under the commuting right involutions I and S. Try (i), (s), (i\oplus s), and the full sheet, with and without exact ordinary distance as an additional feature. All 362,879 non-target starts are from the [ordinary BFS reproduction](quarter-quotient-first-action-test.md).

| Tag | Distance feature | Local exceptions | Starts using fallback | Total fallback calls | Max per route |
|---|---|---:|---:|---:|---:|
| I sheet bit | No | 6051 | 13082 | 13082 | 1 |
| I sheet bit | Yes | 6051 | 13377 | 13377 | 1 |
| S sheet bit | No | 4387 | 8484 | 8484 | 1 |
| S sheet bit | Yes | 4387 | 8940 | 8940 | 1 |
| XOR of sheet bits | No | 7603 | 185204 | 187449 | 3 |
| XOR of sheet bits | Yes | 570 | 153847 | 153847 | 1 |
| Both bits | No | 0 | 0 | 0 | 0 |
| Both bits | Yes | 0 | 0 | 0 | 0 |

Fit one action per bin by the most descending starts with I/S/K tie order; replay along descending edges, falling back only when that single picked action does not descend. Count fallback visits using the successor recurrence. Full two-bit sheet as a positive control has no exceptions.

**Decision for this finite witness.** A fixed S-sheet bit without a distance feature had the fewest full-route calls among the three one-bit tags tried, but still used 8,484 calls versus 10 in the [per-state oracle audit](../../notes/2026-12-07/2152.md). XOR with distance had the fewest local exceptions among fixed tags but much worse full-route counts. A learned or more structured tag would need to beat this stated baseline on complete routes and pay for its lookup; do not treat the oracle tag as implementable evidence. Counts still use the exact-distance table for validation and fallback, and do not extrapolate across n.
