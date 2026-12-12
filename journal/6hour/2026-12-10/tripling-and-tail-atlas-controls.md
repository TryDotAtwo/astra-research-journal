# December 10 archive supplement: incomplete searches and rooted atlas coverage

## Task 24: search engineering, not exclusion

- **Size 65, cap 1983:** depth splits at 18, 22 and 24 swaps produced 201, 698 and 1,260 open leaves on the H=2 root. The depth-22 pilot visited about 10.64 million nodes and closed none. On an 8,388,608-node prefix, useful memo hits were about 1.0–1.15%; the 2^17-slot table recorded 6,985,936 evictions. Deeper splitting improves work distribution, not proof coverage by itself.
- A discarded C++ checkpoint stored the current DFS path but not its pending sibling branches. Resuming that format cannot certify a search tree. A complete checkpoint must retain all pending work or regenerate a disjoint, exhaustive partition and retain receipts. The ordinary build again matched its JavaScript counters after the prototype was removed.
- **Size 80, physical tripling:** one depth-three leaf ran 1,200 seconds and 384.1 million nodes without finding a witness, but timed out. A bounded-clear memo variant visited 606.3 million nodes in 300 seconds, cleared the memo 18 times and also timed out with no exclusion. A controlled two-leaf comparison measured 1.87× aggregate throughput for two concurrent workers versus serial; it did not measure peak RAM. Separating memo keys from metadata gave about 1.04–1.11× on two fixed-node seeds. The inverse-map and integer-coordinate trials did not consistently help. Sampled timing points toward floor evaluation and memo lookup, but the extrapolated times overshot wall time, so don't use them as exact whole-run proportions. Candidate totals 1923, 1925 and 1927 remain unresolved by these runs.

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
