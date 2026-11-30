# Additive projections on the 200 official size-15 Rapaport M2 rows

This benchmark follows the [cost-partition lemma](../../notes/2026-11-30/1142.md). In each of two partitions, retain three groups of five distinct labels. The groups are consecutive fifths (0–4, 5–9, 10–14) or residues modulo 3 (0,3,…,12; 1,4,…,13; 2,5,…,14). For each group, compute an exact shortest-distance table for labelled positions, once with ordinary unit costs and once with the additive weights. In the weighted table, charge I and K two units, charge S three units per retained label currently in physical slot 0 or 1, and divide the sum of table distances by six, rounding up. Compare the best additive among the two partitions against the largest unit-cost group estimate among the same six groups.

- All 200 size-15 official states were tested, with 360,360 reached projected states per table.
- Additive was strictly stronger on 124 of 200, with a maximum gain of 10 unit moves.
- The mean unit-only bound was 52.695; the mean of the stronger of the unit and additive bounds was 55.305.
- No row was certified shortest by these bounds alone. The incumbent upper bound was respected on all rows.
- The table build and evaluation took 5.94 s in one local Python implementation. This does not yet measure the pruning or runtime of an actual route search. No score gain or general diameter result is claimed.

Next run the identical exact search under separate heuristics on the same size-15 rows: unit-only projection vs max(unit, additive). Compare complete proof or improvement count, node count, and elapsed time including table cost. Do not confuse tighter lower bounds with shorter routes.

## Paired search control

The [strict-improvement DFS benchmark](../../notes/2026-11-30/1204.md) now distinguishes where to use this bound. On the 16 official rows with the smallest combined gap between the incumbent length and the lower bound, enabling the additive tables in the same solver certified 15 routes instead of 14, with 6,917,667 versus 12,968,907 search calls. On a separate 16-row ID-stride sample both arms reached the same two-million-call cap on every row; additive lookup increased search time there from 8.14 s to 9.03 s (table construction excluded). Neither batch found a shorter route.

Use the bound to prioritize *certificates* on small-gap rows. Do not promote a stronger bound on most input rows into a default speed claim or a predicted score gain. For optimization rather than certification, a full-cap batch is a reason to switch construction method rather than increase the cap blindly.

## Later decision: inverse symmetry is cheap; larger groups are not automatically faster

For full permutations only, inversion also supplies a certified bound: d(p,1)=d(p⁻¹,1) by reversing the word. Recompute the maximum of the two projected bounds at each state, rather than preselecting one root orientation or adding the two. [Matched result](../../notes/2026-11-30/1242.md): 30/32 certified vs 22/32 for the same two-million-call cap on the first small-gap rank band. Root-only selection did not improve the certificate count.

Reserve added 6+5+4 patterns for a certificate-first mode: eight exact exclusions versus four on the [next disjoint 14 rows](../../notes/2026-11-30/1249.md), but total DFS time increased from 4.37 s to 6.04 s despite fewer calls. Decide under the budget actually charged: give a paired elapsed-time result before setting a runtime-oriented default. A failed strict-budget check at the node cap leaves the row unknown; only a completed exclusion certifies it. Neither experiment shortened a route.

### Inconsistent heuristic: do not close A* nodes permanently

The inverse maximum remains admissible, but inversion does not map a left-generator edge to another left-generator edge in general. In the [size-six control](../../notes/2026-11-30/1252.md), 86 of 2,160 directed edges violated consistency, including a one-move change from heuristic 8 to 1; none overestimated exact distance. The strict-budget DFS remains valid. Keep A* reopening on a better g, or use the consistent one-sided bound if a permanently closed implementation cannot reopen. Validate any solver change against that witness before scaling.
