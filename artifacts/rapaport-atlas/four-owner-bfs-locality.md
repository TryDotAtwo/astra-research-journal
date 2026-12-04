# Four-owner locality for ordinary Rapaport M2 BFS

A static partition of the full labelled ordinary graph at n=14 keeps **97.0918% of directed I/K/S candidates on their current owner**, before any deduplication, batching or transport. Owner shares are 21.6783%, 24.4755%, 24.4755%, 29.3706%. This is a graph-count result, not a GPU transfer or timing measurement.

For eight contiguous Dense domains, see the [four-singleton anchor construction](eight-owner-dense-bfs-locality.md).

## The owner rule and exact count

Use [physical cycle coordinates](task7-mixing-tv-order.md#a-lifted-one-card-mode) with I(x)=1−x, K(x)=−x and S swapping positions 0 and 1, all modulo n. Fix four distinct labels and group them into two pairs. For each pair, set its bit if its shorter cycle distance exceeds q=floor(n/4). Use the two bits as the owner ID. I and K preserve both bits. This owner is also constant on dihedral orbits, but the counts below concern the ordinary graph with each of the three generators counted, not a compressed kernel's actual messages.

For 1≤q<floor(n/2), a bit flips under S iff one mark is at a swapped position and the other's location is −q or q+1. For a specified pair these configurations occur with probability 8/[n(n−1)], counting the two swapped positions, two boundary partners, and two label orders. Both bits flip on 16 ordered four-mark placements: choose the first pair's endpoint, partner and label order; the second must occupy the remaining endpoint and partner, with two label orders. Thus the raw cross-owner fraction is

```text
(16/[n(n−1)] − 16/[n(n−1)(n−2)(n−3)]) / 3 .
```

At n=14, q=3, exactly 2,096 of 24,024 ordered placements cross under S, and the four bucket counts are (5,208, 5,880, 5,880, 7,056). Each placement occurs in (n−4)! full permutations. For general n let d=2q and p=d/(n−1). Given a close first pair, remove its two endpoints from the d-regular proximity graph. There are d(n−4)+2 remaining directed edges, because the two directed edges between the deleted endpoints were counted twice in the removal. The both-close mass is p₁₁=p·[d(n−4)+2]/[(n−2)(n−3)]. The other masses are p−p₁₁, p−p₁₁ and 1−2p+p₁₁. All four tend to 1/4.

## Order optimality, but not a speedup claim

For any static partition with owner masses pⱼ, choose a uniform deck V and an independent uniform multiplier g. The endpoint owners differ with probability 1−Σpⱼ². Fix a shortest word for each g; every intermediate deck is uniform conditional on g. A difference of endpoint owners implies a crossing somewhere on that word. If D is the ordinary graph diameter and c is the mean of the three per-generator crossing probabilities, the union bound gives 1−Σpⱼ² ≤ 3Dc. The [labelled repair bound](task9-labelled-repair-criterion.md#constructive-upper-bound) gives D=O(n²). So any such partition bounded away from a single owner needs c=Ω(n⁻²); the two-bit construction attains Θ(n⁻²) for four asymptotically equal shards. This proves an order, not a minimum finite-size cut.

## Reproduction and hardware decision

An independent exhaustive placement check matched the cut formula for all 81 pairs (n,q) with 4≤n≤20 and 1≤q<floor(n/2). A separate exact CPU BFS used the identity root, positions of labels 0…8 encoded in base 9, the three maps above and an exact visited set. It visited 362,880 decks, counted 78,720 S crossings over the full traversal and reproduced the n=9 layer imbalance for mark pairs (0,1) and (2,3). At peak depth 29 the biggest owner held 9,097/34,224 decks (26.58%); at depth 31 it held 10,016/30,263 (33.10%). Full-graph balance does not guarantee per-layer balance.

Compare with the current owner rule on an otherwise identical n=9 traversal first. Require equal completed layer counts. Measure maximum/mean occupancy for previous, current and next banks, and raw versus surviving cross-owner candidates by layer; only then measure actual bytes, peak VRAM and time in a physical multi-GPU test. The candidate-count advantage can be offset by skew, owner calculation, transport padding or local processing. The [public launcher](https://github.com/TryDotAtwo/MultiGPUBFS/blob/codex/integrated-bfs-best-practices-delivery/docs/unified-launch.md) describes weighted hash intervals for the generic path; the owner rule and receipt of the reported n=14 specialized run are not established here.
