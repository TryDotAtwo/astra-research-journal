# Exact clockwise price of a fixed cyclic swap heap

Measure distance in cursor-height steps. On a ring of circumference (2n), label the two exposure heights of bond (j) by (2j,2j+1), with (0\le j<n). Fix an acyclic precedence relation on the swap events, start and finish at height 0, and allow only clockwise travel (including waiting at a height for multiple swaps).

Visit events in topological order for the recurrence. Set the earliest lap of event (e) to
```
lap[e] = max(0, max over predecessors p of lap[p] + (bond[p] > bond[e]))
laps_to_close = max(0, max over events e of lap[e] + (bond[e] != 0))
```
The exact clockwise movement is `2*n*laps_to_close`. A descent forces a later lap because the two bonds' exposure intervals are disjoint and ordered. Conversely, sort events by (lap, bond), breaking ties topologically, and perform each swap at its even exposure. This order respects every precedence edge. Bond 0 can be used just as the walk closes, so an event there need not incur another lap; an event at a positive bond must leave enough distance to return to 0. The recurrence is linear in the number of events and supplied precedence edges.

Controls on a three-bond ring with chain precedence: `[0]` costs 0; `[1]` costs 6; `[1,0]` also costs 6; `[0,1,0,1]` costs 12. A separate ideal-and-exposure dynamic program matched the formula for all 6,554 swap-bond words of length at most 6 on rings of 3 or 4 bonds, using same-bond and cyclic adjacent-bond dependencies.

**Scope:** fixed heap, closed height-0 endpoints, clockwise movement only. This is an attainable upper bound for unrestricted travel in that heap, not an exact unrestricted optimum and not a bound on the graph diameter. Compare it with a cut-line route or a specified mixed-direction route instead of treating one orientation as compulsory.
