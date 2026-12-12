# December 11 archive supplement: size-80 native search controls

The archived physical-tripling runs tested whether three changes accelerated the same native search. They did not close a mathematical case.

| Change | Reported control | Outcome |
| --- | --- | --- |
| Compile-time specialization for the two route widths | All eight differential leaf checks matched; 1M-node timing control | About 2.3 times slower than the native baseline |
| Apple Clang profile-guided optimization | Eight differential leaf checks passed; same 300-second two-worker comparison | 319.0M total node visits vs 834.1M baseline, or 38.2% of baseline throughput. Serial timings alone were noisy |
| Memo cap reduced from 4M to 2M | Two-worker 60-second control | 42.8M visits total, about 99.5 MiB peak RSS as reported, and two table clears per worker. The report retained the 4M cap for continuation |

A separate level-6 queue test used the smaller memo cap to smoke-test execution and memory rather than select the fastest configuration. Filtering for stage-zero native seeds produced 64 unique records. The 1M smoke pass produced 64 receipts without duplicates or assertions. Then 64 × 20M = 1.28B visits in 207.1 s gave about 6.18M visits/s aggregate for four workers. **All 64 seeds reached their node limit; none closed and no witness was found.** This does not conflict with the smaller memo cap losing in the separate matched configuration screen.

For the related [size-65 queue](tripling-continuation-controls.md), the 698 recorded rows are evidence of complete manifest accounting, not complete search: 698 × 2²⁴ = 11,710,496,768 visits with all 698 stopped at the node limit. A different root at cap 1977 was reported closed after 36,605,488 nodes. This validates the distinction in the receipt interface, not exclusion of the open cap 1983.
