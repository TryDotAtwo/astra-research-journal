# December 10 archive supplement: incomplete searches and rooted atlas coverage

## Task 24: search engineering, not exclusion

- **Size 65, cap 1983:** depth splits at 18, 22 and 24 swaps produced 201, 698 and 1,260 open leaves on the H=2 root. The depth-22 pilot visited about 10.64 million nodes and closed none. On an 8,388,608-node prefix, useful memo hits were about 1.0–1.15%; the 2^17-slot table recorded 6,985,936 evictions. Deeper splitting improves work distribution, not proof coverage by itself.
- A discarded C++ checkpoint stored the current DFS path but not its pending sibling branches. Resuming that format cannot certify a search tree. A complete checkpoint must retain all pending work or regenerate a disjoint, exhaustive partition and retain receipts. The ordinary build again matched its JavaScript counters after the prototype was removed.
- **Size 80, physical tripling:** one depth-three leaf ran 1,200 seconds and 384.1 million nodes without finding a witness, but timed out. A bounded-clear memo variant visited 606.3 million nodes in 300 seconds, cleared the memo 18 times and also timed out with no exclusion. A controlled two-leaf comparison measured 1.87× aggregate throughput for two concurrent workers versus serial; it did not measure peak RAM. Separating memo keys from metadata gave about 1.04–1.11× on two fixed-node seeds. The inverse-map and integer-coordinate trials did not consistently help. Sampled timing points toward floor evaluation and memo lookup, but the extrapolated times overshot wall time, so don't use them as exact whole-run proportions. Candidate totals 1923, 1925 and 1927 remain unresolved by these runs.

### Fixed-node controls for the size-65 search

- The matched H=2 cap-1983 prefix ran for 8,388,608 nodes in each implementation with the same 2¹⁷-slot memo. Three runs per implementation had median wall time 8.02 s in JavaScript versus 1.90 s in tuned C++ (**4.22×**). An earlier harness gave 6.224 s versus 2.559 s (**2.43×**) with different startup/root preparation accounting; these ratios are not interchangeable. The 13.49-billion-visit continuation still produced no exhausted prefix. This is cheaper traversal, not an exclusion or a measured speedup to a full result.
- In the period-18 direct-test record, the inverse H=2 cap-1983 depth-18 partition retained 201 prefixes. All 201 stopped at the per-prefix time limit, totaling 63,905,792 visits. At cap 1981 the H=6 run also hit its time limit. Two-ended trials at that cap for 923, 925 and 927 K moves all timed out. Treat exhausted local rewrite windows separately: 391 short windows and 38 of 69 larger windows finished with no gain, with the outer word held fixed.
- The reported physical replay of the 2,001-word used 571 S, 503 I and 927 K. It improves the old 2,027 upper word, not the lower bound. The candidates 1,981 and 1,983 remain open; see [the conditional period-18 screen](../2026-12-09/odd-tripling-period-controls.md), which distinguishes the disallowed 2,003 prediction from the remaining hypotheses.

## Tail repeats: preserve the root

The revised atlas note corrects a false data-mixing alarm. At (16,4), the repeats-at-end root has eccentricity **127**; the separate repeats-at-start root has **128**. At (17,5) and (17,6), older incomplete cases and complete runs have different case IDs. Filter by case identity and starting state, not just by size and multiplicity. A complete layer table must have contiguous depths and total n!/r! for the single repeated class. A resource-pruned row has no traversal and supplies no distance.

One cheap inference from the table: for nested **tail** repeats, relabeling one more singleton as repeated is a surjective edge-preserving map taking the old root to the new root (loops can be discarded). Hence the rooted eccentricity E(n,r) is nonincreasing in r. Using only this note's values gives E(17,2) in [150,151], E(17,4) in [138,149], E(17,7–9) in [94,132] for each r in that range, and E(17,13) in [44,69]. These are inferred bounds, not missing traversals filled with exact values, and they don't compare the two different root choices.

### Independent completion of three missing tail-repeat cells

Full rooted BFS with literal S, I and K fills three gaps in the 10 December table. A state is the ordered tuple of positions of the distinct labels; all other slots belong to the single repeated class. Start with the distinct labels at positions 0 through k−1. Apply each generator to every tracked position and process unweighted layers until the queue is empty.

| n | Tail repeats r | Distinct labels k | States visited (expected n!/r!) | Root eccentricity | Farthest layer size |
|---:|---:|---:|---:|---:|---:|
| 16 | 12 | 4 | 43,680 | 54 | 1 |
| 17 | 13 | 4 | 57,120 | **57** | 10 |
| 17 | 12 | 5 | 742,560 | 69 | 11 |
| 18 | 14 | 4 | 73,440 | **61** | 9 |
| 18 | 13 | 5 | 1,028,160 | **74** | 1 |

The n=16, r=12 and n=17, r=12 entries reproduce existing table values. These numbers concern the stated tail-packed root, not the quotient's all-pairs diameter. Remaining gaps include (17,2), (17,4), (17,7–9) and the larger-label n=18 cells; no claim is made for those.

### Same quotient, different roots

For n=18 and r=13, packing the identical labels at the end or at the beginning does not change the 1,028,160-state quotient. It changes the root. The tail-packed root has eccentricity **74**, with one farthest state; the head-packed root has eccentricity **87**, with 20 farthest states. The latter is a lower bound on the all-pairs diameter, not an equality. Key atlas rows by the actual starting tuple, not just by n and r.

| n | Repeats r | Distinct-label positions at root | States | Root eccentricity | Farthest layer size |
|---:|---:|:---|---:|---:|---:|
| 17 | 11 | 0–5 | 8,910,720 | 83 | 36 |
| 18 | 12 | 0–5 | 13,366,080 | 90 | 1 |
| 18 | 13 | 0–4 | 1,028,160 | 74 | 1 |
| 18 | 13 | 13–17 | 1,028,160 | 87 | 20 |
| 19 | 14 | 0–4 | 1,395,360 | 79 | 2 |
| 19 | 15 | 0–3 | 93,024 | 65 | 5 |

All queues exhausted at n!/r! states with the literal position generators. Two separate implementations agreed for both five-label roots at n=18 and for the n=19 controls. The 17- and 18-position six-label rows were checked with the dense ranked traversal only. A reproducible fixture for n=18,r=13: the increasing-identity tuple [8,2,16,11,5] is the only depth-74 state from the tail-packed root; [11,5,2,16,8] is one depth-87 state from the other root.
