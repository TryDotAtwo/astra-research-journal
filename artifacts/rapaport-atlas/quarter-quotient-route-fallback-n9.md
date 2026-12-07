# Exact fallback count for the n=9 quarter quotient

Ordinary unit-cost I/S/K, left value action, target identity. Full distance reference created by BFS over 362,880 labelled states as in the [first-action reproduction](quarter-quotient-first-action-test.md). For each pair (quarter key, exact distance), admit two actions. Select the pair covering the most states with a descending action; break pair ties in the order IS, IK, SK. At every non-target state choose the first admitted descending action in I, S, K order. If neither admitted action descends, fall back to the first descending action without the mask restriction.

**Result:** seven states require local fallback. Across all **362,879** non-target starts, only **11** complete optimal routes use fallback; each uses it once. Mean fallback calls per route: **11/362,879**. Minimizing fallback counts among permitted descending successors instead of using first-action ties gave the same aggregate. The exact-distance decrease is checked for each chosen edge, so every route has optimal length.

| Fallback state | Distance |
|---|---:|
| `072563418` | 28 |
| `615430827` | 29 |
| `364025187` | 31 |
| `483105267` | 32 |
| `431675082` | 33 |
| `702483165` | 36 |
| `651208734` | 36 |

**Reproduce route totals:** process states in increasing BFS distance. Set the target cost to zero, then set the cost of each state to the cost of its chosen successor plus one if the pair excludes all of the state's descending actions. Count positive costs and sum them. Cross-check by propagating unit visits per non-target state in reverse distance order; sum visits at the seven fallback states. Both calculations returned 11.

**Scope:** this decoder is an oracle audit, not a practical compressor: it knows exact current distance and uses a full-distance check to determine whether a candidate descends. Neither the finite local exception count nor the finite complete-route count extrapolates to other sizes. Use this as a reference only when measuring memory and route replay for a representation that can actually produce the tag and native next action.
