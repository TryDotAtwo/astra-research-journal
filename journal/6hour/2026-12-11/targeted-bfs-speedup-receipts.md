# December 11: timed full and target-directed BFS controls

These standalone timing revisions (00:03–02:54 UTC) supplement the [discussion digest](0000.md). The measured objective is finding a shortest route to a named target, not traversing every layer of the graph.

| Experiment | Size and exact targets | What the comparison establishes |
|---|---|---|
| Original tuple JS vs compact C++ feasibility | n=11, distances 55 and 53 | Original JS hit its set-size limit or did not finish in time. No matched speed ratio. |
| Same packed Lehmer layout, Deno JS vs C++ | n=11, same two targets | Wall medians 78.560/8.752 s and 80.527/10.143 s; 8.98× and 7.94×. The answer and expansion count agree within each pair: runtime/layout control, not a search-order improvement. |
| Precomputed dense transitions | n=11 | 479,001,600 bytes for three rank transitions per state, 678,585,600 bytes with the listed distance/queue payload. Hot scans were faster, but total pilot times included construction (JS 69.698/203.436 s; C++ 17.086/20.153 s). Single, variable pilots; don't quote the hot pass as a single-query speedup. |
| C++ bidirectional rank BFS | n=11, same two targets | Median 9.321→0.406 s and 8.952→0.304 s, 22.93× and 29.46×. Expansions drop from 38,632,419 to 523,966 and 37,171,562 to 375,545 (73.73× and 98.98× by arithmetic), unlike the same-layout comparison. |
| Sparse bounded bidirectional | n=12, named distance-74 target | Three fresh 30 s-limited runs return 74, 11,633,358 expanded, 15,275,564 discovered, median process 29.600 s. One smaller node-cap pilot returns no answer. No complete 12! baseline or general memory claim. |

Two one-byte full distance arrays at n=12 would take 958,003,200 bytes before queues, transitions or overhead; a sparse map avoids that particular allocation but does not make its own resident memory equal to entry count. The distinct n=14 full traversal in the source catalogue and the named exact n=17–25 controls are evidence of different kinds, not comparable target-query runs. Do not mix the repeated wall medians with one-off pilots or equate expanded-state speedup with wall speedup. These timings were read and their arithmetic checked; the workloads were not rerun here.
