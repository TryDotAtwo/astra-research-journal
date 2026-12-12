# Task 9: independent disjoint-window audit of the 2,473,761 parent

Four historical notes at December 9, 2026 21:34–23:32 UTC (December 10 local) describe this audit and follow-ups. This is the accepted **parent**, not the later [2,473,643 release](accepted-2473643-full-replay.md).

## Reproduced negative result

Used the byte-verified parent CSV (SHA-256 `611821fedf813330307d34794d4925191fc47616c11b2a07ae6d8b1033049457`) from the later submission archive. Reconstructed the cursor's 2n-cycle from the original I/K letters, normalizing every step, then enumerated maximal-start contiguous swap-event windows whose distinct bonds do not touch. For each window I held the head fixed at the preceding and following outside swaps, or at the word start/end if no outside swap exists. The intervening movement letters can be rearranged, but the outside swaps do not move. A subset DP tries every order and both exposing cursor positions per bond using circular distances and the fixed endpoints. No eligible window in this input repeated a bond.

| Swaps in window | Windows |
|---:|---:|
| 1 | 740,694 |
| 2 | 283,153 |
| 3 | 26,548 |
| 4 | 2,093 |
| 5 | 156 |
| 6 | 14 |
| Total | 1,052,658 |

Every incumbent movement cost equals the exact minimum from this independently computed DP. **Zero shortenings**. This replicates the negative finding without executing either bundled scanner. It does not cover overlapping bonds, different event lists, changes to the outside cursor states, or arbitrary shorter words. The archived probe with missing modular normalization was discarded and must not be used as evidence; the corrected notes report 6,140 literal BFS controls including shifted coordinates.

## Language control and historical search decisions

A matched, interleaved four-round corpus run reports median kernel times 22.33 ms (Deno), 11.06 ms (C++), 10.40 ms (Rust); all 12 answer files matched. Those are roughly 2.02× and 2.15× differences from Deno for this kernel only, not process startup or the full tripling search. A single best round would exaggerate the comparison.

The board recheck at that time placed rows 1390 and 1520 at reported exact distances 590 and 729. For 1520 the closing cap-728 record superseded an older [727,729] entry; it lists 80 unique exhausted descendants, two verified lower-bound discards and no open leaves. At that snapshot 1427 [747,751], 1238 [605,607], and 1544 [753,754] were open: at most 4, 2 and 1 moves of headroom respectively. Do not mix this dated queue with later closures, and don't count a time-limited branch as exhausted. No new submission is proposed here.
