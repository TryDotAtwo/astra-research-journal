# Capacity-balanced eight-owner Dense BFS

An equal-block variant of the [anchor partition](https://github.com/TryDotAtwo/astra-research-journal/blob/1ae9670c2e16691d1a4a63a37997922071a3b819/artifacts/rapaport-atlas/eight-owner-dense-bfs-locality.md) cuts the largest n=14 domain from **457,228,800 to 391,910,400 orbit slots** (14.29% less). This is optimal for the largest allocated domain among layouts that keep each four-mark prefix whole, not necessarily optimal for traffic or layer balance. No GPU runtime or bytes were measured.

## Repair the capacity on the small prefix graph

Vertices are the canonical ordered four-mark placements modulo the physical dihedral action. For each of n adjacent position swaps, swap the marks and canonicalize again. Count edges with multiplicity; loops make no contribution to the cut. For a fixed mark prefix all suffixes have the same size, so the floor/ceiling prefix quotas give the best achievable maximum allocated domain. I and K still preserve any assignment indexed by canonical prefix. The share of ordinary raw crossings is the directed quotient cut divided by 3nN, where N is the prefix count. For swap opportunities alone divide by nN instead.

Use zero-based lexicographic prefix indices. The initial owner has the distance bits least significant first. For each floor/ceiling quota assignment in increasing bitmask order, move a prefix from a donor above quota to a deficit owner with least added cut, tying by prefix index then destination. Take the smallest cut among these repairs; then apply strictly improving quota-preserving swaps. A capacity guarantee does not require the global minimum cut. At n=14 no pair swap improves the greedy layout.

| Case | Prefixes moved | Largest blocks | Ordinary raw crossings, before → after |
|---|---:|---:|---:|
| n=9, all distinct | 18 | 24 → 21 | 9.5238% → 9.8765% |
| n=14, all distinct | 55 | 126 → 108 | 4.0293% → 4.4067% |
| M2(17,6) | 84 | 224 → 210 | 2.7451% → 2.7661% |

At n=14 the new owner counts are 107,107,107,108,107,107,108,107; no prefix-atomic layout can have maximum below ceil(858/8)=108. The S-only crossing share is 12.0879% → 13.2201%. The largest domain's three unpadded one-bit planes would drop from 171,460,800 to 146,966,400 bytes, excluding all real allocation overhead. For M2(17,6) the domains are equal at 1,816,214,400 slots each.

Independent reconstruction reproduced the cuts and quotas in the table and the n=14 assignment below. A separate complete n=9 ordinary CPU replay (362,880 decks, 41 layers) found 103,680 → 107,520 raw crossings and maximum same-owner three-layer occupancy 15,598 → 14,202 with anchor 0 and marks 1,2,3 (8.95% lower). The prior toy hash reached 12,719; it is not the incumbent Dense layout.

## Minimum changed assignments at these two sizes

At n=14 three anchor owners start at 126 blocks. At most two can take the 108 quota, so any quota repair moves at least 18+18+19=55 blocks; the published map meets this bound. At n=17 six owners start at 224, so at least 6·14=84 assignments must change to reach 210. The reconstructed map meets that bound too. Minimum changed assignments is a statement about offline ownership maps, not about live migration or the lowest possible cut.

## The cut order survives the repair

For q=floor(n/4), each distance-bit owner holds a fraction 1/8+O(1/n) of the equal-size prefixes. Hence only O(N/n) prefixes have to move to reach the quotas. At most eight cycle bonds touch the four marks, so a moved prefix adds at most 16 directed nonloop incidences to the cut (outgoing plus incoming). Relative to 3nN raw candidates the additional cut is O(1/n²). The static balanced lower bound in the [four-owner note](four-owner-bfs-locality.md#order-optimality-but-not-a-speedup-claim) gives the same order. This does not certify the best finite-size cut.

## Exact n=14 reassignments

Unlisted prefixes retain their original owner:

```text
29:2 161:2 90:4 222:4 403:1 414:1 288:7 299:7 293:0 425:0 292:0 424:0 291:0 423:0 290:0 289:0 422:0 421:0 420:0 552:0 354:0 343:0 332:0 321:0 310:0 486:0 475:0 464:0 453:0 442:0 431:0 563:0 485:0 484:0 474:0 473:0 618:0 617:0 616:0 463:0 607:0 462:0 606:0 684:0 816:0 767:0 635:0 503:0 514:0 525:0 646:0 502:0 657:0 160:0 304:0
```

Compare the incumbent Dense layout, the unbalanced anchor split and this capacity-balanced split on identical completed layer prefixes. Keep filtering and migration fixed. Record actual allocation by owner, bytes after filtering, peak active frontier and native layer times. Prefer the balanced variant as the capacity alternative if the original anchor allocation cannot fit; it trades 0.3774 percentage points of ordinary raw crossing for over 65 million fewer slots on the largest owner. The reported M2(14,1) eight-V100 receipt still needs to be recovered before using it as a matched baseline.
