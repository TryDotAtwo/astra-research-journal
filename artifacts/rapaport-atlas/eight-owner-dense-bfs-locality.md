# Eight dense owners for Rapaport M2 BFS

A four-singleton rule gives eight contiguous dihedral rank domains, with **95.9707% raw ordinary locality at n=14**. The largest domain contains 14.6853% of all orbit slots (1.1748 times an equal eighth). These are exact graph and layout counts, **not** a GPU timing or physical traffic measurement. This is the eight-owner companion to the [four-owner cut](four-owner-bfs-locality.md).

When static capacity is the bottleneck, the [balanced variant](balanced-eight-owner-dense-bfs.md) has the smallest possible largest owner among prefix-atomic layouts; its cut is slightly higher.

## Cut and capacity

Use physical coordinates where I(x)=1−x, K(x)=−x and S exchanges sites 0 and 1, modulo n. Fix four distinct singleton labels A, B, C, D. Set one owner bit for each of B,C,D whose shortest physical cycle distance from A exceeds q, with 1 ≤ q < floor(n/2). I and K preserve all bits. For S, the only other sites that distinguish 0 from 1 at threshold q are −q and q+1. A bit can flip in exactly two disjoint ways: A is on a swapped endpoint and at least one of the other marks is on a boundary site, or A is on a boundary site and at least one of the other marks is on a swapped endpoint. Thus the raw all-generator cross fraction is

```text
4/(3n) · [1 − binom(n−3,3)/binom(n−1,3)].
```

Among S candidates alone the cross fraction is three times as high: 12.0879% at n=14. The headline locality includes I/K traffic that is always local; a dense quotient that only exposes swaps must not use that denominator as a packet estimate.

If f of the three bits are far, one specified owner's share is (2q)_(3−f)·(n−1−2q)_f/(n−1)_3, using falling factorials. Choosing q near n/4 makes the eight shares tend to 1/8; the cut scales as Θ(n⁻²), optimal in order by the diameter argument in the four-owner proof. At q=floor(n/4), exhaustive labelled placement counts reproduced the following:

| n | S crossings / ordered mark placements | Raw I/K/S local | Largest owner | Total / largest owner prefixes |
|---:|---:|---:|---:|---:|
| 9 | 864 / 3,024 | 90.4762% | 14.2857% | 168 / 24 |
| 14 | 2,904 / 24,024 | 95.9707% | 14.6853% | 858 / 126 |
| 17 | 4,704 / 57,120 | 97.2549% | 13.3333% | 1,680 / 224 |

## Contiguous dihedral rank

Rotate A to zero. Of B,C,D in that order, find the first mark not at an antipode and keep the reflection that places it in the positive half of the cycle. This mark exists because there is at most one antipodal site, and fixes the reflection uniquely. The three positions are a prefix with no stabilizer. Sort prefixes by owner and give each an equal contiguous block of exact multiset ranks of the unmarked labels, filling the remaining sites in their physical order. The prefix index and suffix rank reproduce the representative; keep the inverse frame only where the original literal deck is needed. This is an ownership/address construction, not a shortcut for paid distances.

At n=14 with all labels distinct, the largest owner has 126·10! = 457,228,800 orbit slots. For M2(17,6) the largest has 224·13!/6! = 1,937,295,360 slots. Both require four singleton labels. Independently checked all 70 (n,q) placements for n=6–19 and every allowed q, and all 53,640 decks in four labelled or multiset rank controls at n=6–8. Each occupied dense rank had exactly 2n preimages, and there were no rank holes.

## Matched comparison before adopting it

An independent ordinary n=9 CPU traversal from the identity recovered all 362,880 decks and all 41 layers. The anchor rule gave 103,680 crosses among 1,088,640 raw candidates (9.52%) and peak combined previous/current/next occupancy of 15,598 for one owner. A separate deterministic toy-hash control in the same graph counted 952,612 crosses (87.50%) and a 12,719 peak: a 22.6% increase in peak occupancy for the anchor rule relative to the hash. The hash is not the incumbent Dihedral Dense partition. This is an occupancy count, not allocated bitmap size, allocated transport storage, or measured hardware traffic.

Use the actual eight-V100 Dihedral Dense layout as the comparison arm. The [public V100 runner](https://github.com/TryDotAtwo/MultiGPUBFS/blob/93a08c24587ce8898fc9da653a8fc4f286d6f9b5/scripts/run_rapaport_m2_v100.py#L115) records owner intervals, layer counts, and backend evidence for other cases; it does not establish the reported M2(14,1) run's layout. Retrieve the actual receipt before comparing to its reported 75.30 s. Use the same input, geometry, completed layer prefix and fixed filtering/migration settings. Compare physical peak memory, bytes after filtering, slowest owner time and time to commit the prefix. Reuse the repository's [matched-prefix comparator](https://github.com/TryDotAtwo/MultiGPUBFS/blob/d7fae4741a5729a7162b171abed5c412fad0e5f0/multigpubfs/owner_layout.py#L231), not a full traversal until the matched test warrants it. No GPU run or backend change was made.
