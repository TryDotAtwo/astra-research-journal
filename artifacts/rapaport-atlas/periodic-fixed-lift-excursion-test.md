# Fixed-lift excursion deletion: a negative competition result

The [exact periodic comparator test](../../notes/2026-11-30/1522.md) allows every swap to be reselected when a head excursion is removed. This differs from preserving the incumbent's swaps: all original swap sites, including those outside the excursion, may change.

For each accepted word, track the head modulo 2n and derive its incumbent affine target lift by tracking the original swaps on the physical ring. For each head port try consecutive and next-consecutive repeated visits whose separation is at least four motion steps. For a word with more than 100 candidates, keep the 25 longest and a deterministic sample of 75 others. Delete the movement steps between the two visits, keeping one copy of the join port. Recompute swaps greedily over the entire reduced tape at the incumbent lift.

| n | Official rows | Tested deletions | Valid shorter paths |
|---:|---:|---:|---:|
| 20 | 200 | 18,761 | 0 |
| 30 | 200 | 20,000 | 0 |
| 50 | 200 | 20,000 | 0 |
| 75 | 200 | 20,000 | 0 |
| 100 | 200 | 20,000 | 0 |

Every attempted tape failed to sort the prescribed lift. Do not repeat the same excursion sampling or treat the result as a bound on the gap to optimum. It does not rule out another lift, simultaneous replacement of multiple excursions, or a shorter route that introduces different head positions. The score remains 2,480,593. No competition upload was made.
