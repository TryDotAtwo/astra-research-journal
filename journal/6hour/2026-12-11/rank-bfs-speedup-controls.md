# December 11 archive supplement: separating BFS implementation and search gains

The [six-hour entry](0000.md) covers the experimental sequence. The first object-heavy JavaScript baseline did not finish either size-11 control, so it provides no measured speedup ratio. The later packed comparison holds both the full BFS and the representation fixed: Lehmer ranks, a dense one-byte distance array, and a rank queue. In three fresh-process rounds per target, Deno/C++ wall medians were 78.560/8.752 s at distance 55 and 80.527/10.143 s at distance 53. Expansion counts did not change. These roughly ninefold and eightfold differences belong to the implementations measured, not to pruning.

A separate repeated C++ comparison holds the rank representation fixed and changes to bidirectional search:

| Shift of the size-11 doubling target | Distance | Full BFS expansions | Bidirectional expansions | Full/bidirectional median wall time |
|---:|---:|---:|---:|---:|
| 0 | 55 | 38,632,419 | 523,966 | 9.321 / 0.406 s |
| 1 | 53 | 37,171,562 | 375,545 | 8.952 / 0.304 s |

I independently checked both distances and both bidirectional expansion counts with literal S/I/K position swaps, packed permutation keys, and alternating complete BFS layers. The first overlap certifies the distance because the previously disjoint two radius balls exclude every shorter path. I did not repeat the timing measurements. The original positional arrays were derived from the size-11 I/K cycle chart before searching.

The dense transition-table pilot makes the hot loop faster in some runs, but constructing the table made the C++ totals slower than the separate on-demand medians. At size 11 the three uint32 successors alone occupy 479,001,600 bytes; including the stated distance array and queue gives 678,585,600 bytes. That is a payload calculation, not measured process memory.

The sparse size-12 pilot reached one known distance-74 target in three 30-second-limited runs (median 29.600 s), with 11,633,358 expansions and 15,275,564 discovered map entries each. A one-million-node cap stopped without an answer. Sparse storage avoids allocating two full one-byte $12!$ distance arrays upfront; the report did not establish that its actual peak memory is below those 958,003,200 bytes. It is not a full size-12 BFS benchmark or a diameter proof.
