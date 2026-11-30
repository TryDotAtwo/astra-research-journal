# Fixed line walk: exact exchange existence by a backward scan

**Input.** An ordered line of n distinct labels, the target rank array p, and a fixed visited bond list b₀,…,bₕ₋₁. A visit to b allows an optional exchange of sites b,b+1. The movement route and costs are already fixed. Rank the initial labels in their initial order so the initial array is the identity.

**Algorithm.** Scan visits backward. If the current target has a descent at the visited bond, swap its two entries and record that visit. Otherwise skip. At the end accept iff the target has become the identity. Execute recorded exchanges in forward order. This takes O(n+H) time with O(n) working memory plus the witness output. On success the number of recorded exchanges is the inversion count, which is the minimum possible; a swap cap can therefore be checked on the output.

**Why it works.** First, from any feasible exchange subword one can remove both crossings of any pair of named labels that crosses twice, keeping the endpoints: between the two removed crossings the same swaps occur at the same positions with just those names interchanged. Repeat. If no pair crosses twice, exactly the inverted pairs at the endpoint have crossed, so the remaining word is reduced. It is still a subword of the visit list.

At the last visit s, consider reachability by a reduced subword. If the target has an ascent at s, no reduced word for it can end with s, so skipping is necessary. If it has a descent, a reduced subword using the last visit immediately gives a prefix subword for target·s. If a reduced subword does not use the last visit, look at the two labels ending at the adjacent descending positions: they crossed exactly once. Delete that crossing from the subword; the same subsequent index swaps now carry those two labels interchanged and leave every other final entry unchanged. This gives a reduced prefix subword for target·s. Conversely append s to a prefix witness for target·s. The two cases prove the backward recurrence by induction on the visit list. No search over intermediate permutations is needed.

```text
chosen = []
for j from H−1 down to 0:
    i = bond[j]
    if p[i] > p[i+1]:
        swap p[i], p[i+1]
        append j to chosen
return failure if p is not identity else reverse(chosen)
```

**Controls.** Compared with literal enumeration of all swap subwords on 3,000 seeded schedules on 2–6 sites of at most 12 visits, including positive and arbitrary targets; all decisions and positive replays agreed. Seed 843719; unsigned LCG multiplier 1664525, increment 1013904223, random draw (state >>> 8) mod bound. The [32 near-tight walks of the real row-1067 prefix](../../notes/2026-11-30/0428.md) are all rejected. The [original 33-movement walk](task9-fixed-walk-segment-1067.md) accepts with 15 exchanges, at zero-based visits `0,2,3,5,8,9,13,16,17,19,21,25,29,32,33`. The exact physical prefix distance remains 48.

**Scope.** An exposure interval that is a proper path in the physical cycle can be cut and relabeled into this model, but a schedule using the whole cycle cannot simply be processed with the same line descent criterion. The result is not yet an all-walk optimizer, a quotient solution, or a new score.

**Independent lift screen on a whole-cycle fixed walk.** The [affine backward scan](../../notes/2026-11-30/0442.md) verifies an explicitly chosen balanced lift in linear time. For each initial token j, its marginal reachable integer positions after the visits form an interval [Lⱼ,Rⱼ]. An optional edge update extends Lⱼ left by one iff the present bond is Lⱼ−1 mod n, and extends Rⱼ right by one iff it is Rⱼ mod n; keeping old positions preserves contiguity. For a projected destination qⱼ, admissible lift integers kⱼ satisfy ceil((Lⱼ−qⱼ)/n)≤kⱼ≤floor((Rⱼ−qⱼ)/n). Reject an empty interval or if their extreme possible sums exclude zero. This takes O(nH) by direct updates; it is a necessary marginal test, not joint feasibility.

**Physical negative control.** For n=5, take the monotone signed head visits 0 through 16, with bond floor(h/2) mod 5. The window `[3,4,2,0,1]` passes every marginal interval and balance, with exactly one balanced vector `[-1,-1,0,1,1]` in token order. Its lifted target array is `[-2,-1,2,5,6]`. The affine backward scan leaves `[-1,1,2,3,5]` rather than the identity. Independent enumeration of every optional subword rejects the projected target as well. Thus balance and individually reachable endpoints are insufficient even on a real monotone cursor walk that visits the whole cycle; keep a joint lift check.

**Per-cut capacity before affine replay.** A consecutive run of one cyclic bond provides at most one exchange; compare its run count with the number of tokens whose specified lift must cross that cut in either direction. With only marginal winding intervals known, the [balanced independent-cut formula](../../notes/2026-11-30/0502.md) minimizes the required flow exactly for that cut. It rules out the five-token fixture immediately (two demanded and one available) and was verified on 734 zero-sum interval controls. Do not infer simultaneous feasibility across cuts or replace the affine replay with this necessary check.

**Temporal capacity before joint replay.** For each required directed crossing, intersect the one-token prefix and suffix reachability constraints on visits to its bond. The resulting interval of matching visits can be assigned greedily by earliest deadline for each direction of each bond separately ([temporal test](../../notes/2026-11-30/0512.md)). Rejection is sound. Passing is not sufficient: a [physical five-token fixture](../../notes/2026-11-30/0516.md) passes all separate assignments but has no subword for the specified lift. Another lift reaches the projected permutation. Do not turn a selected-lift rejection into a physical rejection without ruling out all other lifts.
