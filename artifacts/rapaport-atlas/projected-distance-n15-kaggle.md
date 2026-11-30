# Additive projections on the 200 official size-15 Rapaport M2 rows

This benchmark follows the [cost-partition lemma](../../notes/2026-11-30/1142.md). In each of two partitions, retain three groups of five distinct labels. The groups are consecutive fifths (0–4, 5–9, 10–14) or residues modulo 3 (0,3,…,12; 1,4,…,13; 2,5,…,14). For each group, compute an exact shortest-distance table for labelled positions, once with ordinary unit costs and once with the additive weights. In the weighted table, charge I and K two units, charge S three units per retained label currently in physical slot 0 or 1, and divide the sum of table distances by six, rounding up. Compare the best additive among the two partitions against the largest unit-cost group estimate among the same six groups.

- All 200 size-15 official states were tested, with 360,360 reached projected states per table.
- Additive was strictly stronger on 124 of 200, with a maximum gain of 10 unit moves.
- The mean unit-only bound was 52.695; the mean of the stronger of the unit and additive bounds was 55.305.
- No row was certified shortest by these bounds alone. The incumbent upper bound was respected on all rows.
- The table build and evaluation took 5.94 s in one local Python implementation. This does not yet measure the pruning or runtime of an actual route search. No score gain or general diameter result is claimed.

Next run the identical exact search under separate heuristics on the same size-15 rows: unit-only projection vs max(unit, additive). Compare complete proof or improvement count, node count, and elapsed time including table cost. Do not confuse tighter lower bounds with shorter routes.
