# Task 24: size-65 native ports, memo capacity, and failed resume

Archive supplement covering four source revisions from December 9 at 22:05 to December 10 at 10:15 UTC. This is physical-position tripling at size 65 with unit-cost I/S/K. The controls compare throughput, not the time required to close an exact branch.

| Engine | H=2, length 1983 | H=6, length 1981 | Speedup over corresponding JavaScript |
|---|---:|---:|---:|
| JavaScript | 6.224 s | 7.051 s | 1× |
| C++ | 2.559 s | 2.771 s | 2.43–2.54× |
| Rust | 2.583 s | 2.736 s | 2.41–2.58× |
| GNU Fortran | 2.696 s | 2.913 s | 2.31–2.42× |
| Cython | 2.418 s | 2.632 s | 2.57–2.68× |

Each cell is a median of three serial 8,388,608-node runs with 2^21 memo slots on the same Apple Silicon machine. The five engines matched eight counters, termination flags and returned words; the two main cases stopped at the node cap. A feasible 41-swap subwindow was returned in 42 nodes by all five. A **separate** tuned compact-memo experiment on one saved prefix gives 8.02/1.90 ≈ **4.22×** using the displayed medians. Different source revisions, root handling and measurement boundaries make this a different comparison.

The compact layout removes one rank recoverable from the invariant sum of lifted ranks, and uses 80 bytes per slot, including metadata. The 2^17 and 2^21 tables therefore occupy 10 and 160 MiB per worker, excluding all other memory. Layout-only deltas were mixed. At a fixed node cap the smaller table was faster than 2^18 and 2^19 by 1.37× and 1.45× on eight saved prefixes with four workers, but changing capacity can change hits and the search order; time-to-proof was not established.

Four workers versus one saved 3.15× on a four-prefix native batch (9.08→2.88 s); eight versus four saved only 1.027× on a different eight-prefix batch (6.607→6.434 s). The shorter cap continuation over 201 prefixes ran 1,686,110,208 nodes at 2^23 per prefix and completed no exclusion. A [later larger run](cap-receipts-versus-search-pilots.md) reached 13,488,881,664 nodes at 2^26 per prefix with the same zero completed exclusions.

The single-path resume prototype was rejected: the active path alone omits pending siblings. A checkpoint capable of supporting an exclusion must preserve the active DFS frames and their remaining choices, associate itself with the exact prefix/kernel/parameters, and be checked against an uninterrupted run. Saved deeper-prefix queues and memo instrumentation were proposed; neither is a proved performance gain in these reports. All quantitative ratios above were recalculated from archived measurements; the original benchmark engines and timing runs were not re-executed.
