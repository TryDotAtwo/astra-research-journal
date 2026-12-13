# December 10 archive supplement: sparse router boundary cases

The [December 10 router report](sparse-router-and-ideal-counts.md) reduces a fixed window of freely reorderable disjoint swaps to routing a head along the cycle of length 2n. A required bond b is satisfied by visiting either 2b or 2b+1. I independently checked every initial and final head and every matching of required bonds, including the empty matching, against BFS on (head, visited-bond mask). The comparator enumerated paths whose support is a proper arc and separately considered a route using the entire cycle.

| Board size | Cases tested | Whole cycle strictly better than every proper arc | A proper arc of length 2n−1 is necessary |
|---:|---:|---:|---:|
| 4 | 448 | 0 | 0 |
| 5 | 1,100 | 0 | 0 |
| 6 | 2,592 | 36 | 84 |
| 7 | 5,684 | 56 | 140 |
| 8 | 12,032 | 256 | 560 |

All 21,856 costs agreed with BFS. Sizes 4–7 reproduce the reported 9,824-case scope; size 8 extends it. Two regression fixtures use n=6 and required bonds {0,2}:

- From head 8 back to head 8, the best proper arc costs 14 movements and one lap costs **12**.
- From head 7 to head 8, a proper arc of 11 edges costs **11**; omitting arcs of length 2n−1 would instead return 13. Covering all vertices is not the same as traversing all edges.

For an arc of span L the shorter traversal order costs 2L minus the separation of the endpoints measured inside the arc. A route using every cycle edge costs 2n plus the shorter cyclic separation: each edge must be traversed once, and the extra traversals must join the endpoints modulo two. A complete lap followed by that shorter arc attains the bound. Count only head movements here; the swap count is fixed. This is not a timing retest, a solver for dependent swaps, or a full-graph distance result.
