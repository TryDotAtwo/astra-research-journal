# Completed cap receipts versus incomplete search pilots

Historical supplement for December 9–10, 2026. All three sources use the ordinary metric (each I, S, K costs one). Their receipt types must not be conflated.

## Task 9, row 1413: recorded cap 766 closure

The later 767 witness supersedes the older [769 replay](../2026-12-08/weighted-n8-terminal-and-prefix-controls.md). The new report is internally dated December 10, with the Rooms revision timestamp December 9 at 21:23 UTC. The archive SHA-256 matches `6aa061486481456d860775440074a64ae6cc2de75f2efb51d4cf2ff82be2f6c3`, and all 97 manifest entries verified. The parent CSV matches the frozen 2,473,761 release. The literal 767 letters applied in original positions sort the row's 40 labels.

All 13 distinct completed receipts refer to the same target, CSV and cap, and mark their corresponding geodesic subproblem excluded. I independently matched their signed root IDs to the archived summary and summed **374,330,579** expansions and **146,509 ms**. The first run of one root timed out after 69,343,351 expansions, but the complete retry of that same root is present; the timeout is excluded from those totals. The original verifier reports independently regenerating the root partition. This audit checks receipt consistency and the witness, **not** the completeness of that root construction or a solver rerun. The published distance 767 relies on that construction and its recorded exclusions. No submission improvement: 767 was already in the accepted route.

## Task 24, size 65: full allocation, zero exclusions

At cap 1983, all 201 disjoint H=2 prefixes hit their per-prefix bound of 2^26 nodes: **13,488,881,664** total. Zero prefixes were exhausted and no word was found. Beam widths 56,000 and 112,000 also yielded no word, but the beam truncation prevents an exclusion. The note's interval [1981,2001] is unchanged.

## Task 24, size 80: modest layout gain; focus on the floor

For the physical tripling target, movement cap 688 and root floor 678, a machine-tuned native branch timed out in 1,200 s after 384,106,496 nodes. The archive timed 20 million-node controls: separate memo keys/metadata gave 1.106× and 1.044× speedups on two leaves. Storage stayed at 12 bytes per slot. Incremental inverse-row updates and integer coordinates were not consistently faster.

A capped-memory run stopped at 31.91 million nodes, while forgetting cached failures let the same leaf continue to 606.27 million nodes in 300 s with 18 clears. This trades more repeated work for progress under the memory cap. It did **not** finish the leaf. The concurrent two-leaf comparison gave 1.871× throughput against serial, not a universal worker scaling claim; peak RAM was not measured.

The first instrumented profile overestimated 60 s wall time by about 13%, so use it only to rank the floor and memo lookups as leading costs. In the later within-floor sample, width-1 route propagation took 22.40 of 42.06 ms (≈53% of sampled floor time), width 2 took 11.17 ms (≈27%), and setup 3.86 ms (≈9%). These are not total-runtime percentages. At the source's December 10 12:27 UTC revision the three candidate lengths 1923/1925/1927 remained unresolved. The later 1927 witness belongs to a different checkpoint and does not change the status of these historical runs.
