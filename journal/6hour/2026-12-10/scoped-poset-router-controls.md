# Task 9: fixed-event cursor routing with short precedence chains

Archive supplement covering four source revisions from December 9 at 23:48 to December 10 at 02:00 UTC. The plain sparse router solves the fixed list of pairwise disjoint swaps with freely reorderable events. The poset extension admits neighboring swaps in a **prescribed** chain order. Neither searches over alternative traces.

## Exact subproblem

The cursor starts and ends at height 0 on a cycle of length 2n. It may execute an enabled event on bond e at either height 2e or 2e+1. Movement costs one, while the event costs zero **in this router**; its fixed cost can be added afterward when the underlying metric charges it. DP over (executed ideal, cursor height) tries each enabled event at both positions, with shortest circular movement and the final return. This is exact because each cursor-only segment of any valid itinerary can be replaced by a shortest segment without changing event precedence. The counting distinction matters: four and five events have 16 and 32 raw masks, but two chains have only 9 legal ideals and two chains plus a singleton have 18. One chain plus a singleton has 6.

An independent control compared this recurrence with literal cost-0/1 BFS on the cursor graph for n=5–11, both orientations of every adjacent chain and cyclically separated factors. All **2,928** instances matched (504 one-chain-plus-singleton, 784 two-chain, 1,640 two-chain-plus-singleton). This tests the finite optimization, not whether an arbitrary Rapaport word realizes the assumed fixed poset.

## Archived performance and transfer limits

| Family | JS/Deno | C++ | Rust | Basis |
|---|---:|---:|---:|---|
| One chain + singleton | 380 ms | 77 ms | 82 ms | Four-round process median |
| Two chains | 9.112 s | 1.517 s | 1.534 s | Single displayed resource pass, not four-round medians |
| Two chains + singleton | 1.77 s | 0.189 s | 0.413 s | Four-round process median |

The one-chain source reports 580,638 generated cases with matching implementations and 10,000 independent checks. The five-event source reports 100,000 matching answers and 10,000 independent checks. In separate resource passes the two-chain RSS was 72.01/2.85/4.10 MB (JS/C++/Rust) and the five-event RSS 74.66/3.26/5.23 MB. The latter Rust resource-pass wall time was about 0.198 s, not the 0.413 s four-round median. These different batches and runtimes support only within-row performance comparisons, not a general language or scaling conclusion.

The applicability audit reports **no shortening** across 1,052,658 disjoint-swap windows in 2,401 benchmark words. It prioritizes adding precedence-aware DP to structured Coxeter windows and caching the roughly 6,392 canonical classes for repeated requests. Fixed-itinerary automata, one-use tables and SIMD batches are proposals, not measured improvements in this report. For the residual n=80 search this router is a candidate only after a valid event decomposition; none of these controls excludes a global length or improves the accepted score.
