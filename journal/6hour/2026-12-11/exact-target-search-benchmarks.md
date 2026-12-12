# December 11 archive supplement: exact-target search performance

Five experiment notes distinguish memory feasibility, implementation speed, and changes of algorithm. All are **single-target** searches, not full layer censuses.

| Attempt | What was actually compared | Result |
| --- | --- | --- |
| 0012 | Original JavaScript physical BFS vs packed C++ at size 11 | JS hit a Set capacity error on one target and produced no result by 40 s on the other. The C++ baseline solved both; no valid speedup ratio from this pilot. |
| 0013 | Same Lehmer-rank BFS layout and expansion counts, packed Deno vs C++, size 11 | Three interleaved rounds per target. Wall medians 78.560 vs 8.752 s at distance 55 and 80.527 vs 10.143 s at distance 53: 8.98× and 7.94×. This is implementation/runtime, not pruning. |
| 0014 | Full transition-table precomputation, size 11 | 479,001,600 bytes for transitions; 678,585,600 bytes declared for transitions, distances and queue together. Precompute dominated the observed single-search totals. Reuse across queries is a possible benefit, not a measured amortized win. |
| 0015 | Single-direction vs bidirectional rank BFS, both C++, size 11 | Distance 55: 38,632,419 → 523,966 expansions and 9.321 → 0.406 s wall median. Distance 53: 37,171,562 → 375,545 and 8.952 → 0.304 s. Approx. 22.9× and 29.5× wall improvements on these two targets only. Bidirectional payload was reported as about 80.6 MB, not process RSS. |
| 0016 | Sparse bidirectional rank BFS, size 12, known distance-74 target | All three 30-second-limited runs found 74; 11,633,358 expansions and 15,275,564 entries, median process wall 29.600 s. A one-million-node pilot correctly stopped without an answer. Avoids two dense one-byte 12! arrays (958,003,200 bytes) but the hashmap entry count is not peak RAM. No completed full size-12 baseline was timed in this note. |

The reason to prefer bidirectional search for another exact **pair** experiment is the measured reduction in explored states at identical answers. Neither that speedup nor precomputed-table timing predicts full-atlas throughput. The archive reports these measurements; no benchmark was rerun for this supplement.
