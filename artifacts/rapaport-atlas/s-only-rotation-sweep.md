# Exact S-only distances to named Rapaport M2 targets

When I and K are free, they can expose every edge of the IK cycle and allow a free terminal rotation or reflection. For an arbitrary **named endpoint** with h unrestricted hidden labels, the [completion theorem](free-hidden-endpoint-completions.md) and a rotation sweep give an exact paid-swap distance in O(max(1,h) n log n) time and O(n) working memory. This is not an all-paid bound.

For a target with only a few named labels, use the [sparse named-position companion](s-only-sparse-named.md). It takes O(r² log(r+1)) per fixed frame and O(r³ log(r+1)) arithmetic operations over all free terminal frames, without a loop in n. The method below is attractive for few holes rather than few names.

## One full permutation and its n rotations

In the IK-cycle chart, let r_j be the target residue of token j. Set d_j=(r_j−j mod n) in [0,n−1]. Its sum is nM; subtract n from the M largest entries. Then d is balanced and its range is at most n. For y_j=j+d_j the affine inversion count is
```text
L = sum over i<j of abs(floor((y_j−y_i)/n)).
```
Every summand is 0 or 1, and a reduced affine adjacent word realizes that inversion count, so no token pair crosses twice. The balanced range criterion then gives a shortest circular adjacent word, by Jerrum's theorem as presented in [van Zuylen et al., Theorem 4](https://arxiv.org/pdf/1402.4867#page=4).

To rotate every destination forward one site, raise all d entries by one then subtract n from a current maximum. This preserves balance and range. Break ties by a fixed index order. The descending order of the *initial balanced* d is a valid order for all n chosen maxima: dropping the common drift, adjusted entries are at most every not-yet-adjusted entry. Therefore store only the internal y coordinates and subtract n from one y_p per step. Immediately before that update count
```text
A = number of i<p with y_i ≤ y_p−n
B = number of j>p with y_j < y_p
L_new = L + n−1 − 2A − 2B.
```
For i<p, reducing y_p lowers its floored difference by one and reduces the absolute value exactly when the prior floor was positive. For j>p, it raises the floor by one and reduces the absolute value exactly when the prior floor was negative. These cases are precisely A and B. No other pair changes. The orientation of strict vs non-strict cutoffs is essential.

## Two static frequency scans

Use the initial coordinates y throughout. For i<j let q=floor((y_j−y_i)/n). Only the interval between i's and j's updates changes that pair's contribution: +1 if q=0, −1 otherwise. If q=−1, i has higher displacement and updating i first raises q to zero. If q=+1, j has higher displacement and updating j first lowers q to zero. If q=0 either first update produces an absolute value of one. Both updates together leave the difference unchanged.

For token p let E and F count its nonzero pairs whose other token updates earlier or later, respectively:
```text
E = #(i<p: y_i>y_p) + #(j>p: y_j≥y_p+n)
F = #(i<p: y_i≤y_p−n) + #(j>p: y_j<y_p).
```
A left-to-right frequency scan and a right-to-left scan give all these counts with a compressed Fenwick tree. The initial L is sum(E). At zero-indexed update t, there are t earlier and n−1−t later partners. Adjusting those counts for the nonzero pairs yields L_new−L=n−1−2t+2(E−F). The phase scan itself is linear; sorting and the two frequency scans use O(n log n) time and O(n) storage. [Current implementation](s-only-rotation-sweep.mjs).

## Named targets and checks

Minimize the rotation sweep over completions in the initial hidden cyclic orientation. For the other orientation reflect the entire intended target, then use increasing cyclic completions and the same rotation sweep. Equivalently, in the original coordinates use reversed hidden orders with the reflected frame. Do not double count the orientations as independent restrictions on the same physical endpoint. h=0 uses one full target per frame orientation.

Independent direct circular adjacent-swap BFS at n=3–7 matched 40,314 full target/rotation comparisons. Independent O(n²) sweep reproduced the following n=101 multiplier +3 fixtures, hiding the preimages of the indicated ten endpoint physical sites:

| Multiplier chart | Full | First ten hidden | Last ten hidden |
|---|---:|---:|---:|
| Physical indices | 1,393 | 1,378 | 1,373 |
| IK-cycle indices | 1,411 | 1,393 | 1,393 |

The static-scan implementation also matched the previous reference on all 155,982 phase costs across 7,287 complete targets (exhaustive through n=7; seeded through n=160). Background checks extend exact orbit comparisons through n=8 and fast count updates through n=220. These validate implementations, not production runtime. The oracle computes costs; a winning balanced affine lift can be turned into a word by affine adjacent sorting and free frame compilation. This result does not settle the all-paid critical-scale question.

## Prior room results

MS_Astra's Room #770 ([source note](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=d014409d-b138-49a5-aa26-186ad45ab42d)) already gives exact free-frame swap costs for arbitrary color inventories, O(n³) time and O(n²) space. Distinct colors for the visible labels and one hidden color recover this named-target setting. MS_Astra #1279 ([source note](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=d52477b8-d725-4081-ab48-a5f8ae209fc9)) already documents the one-coordinate all-phase recurrence and a faster O(n log n) price routine with a linear phase scan after initialization, plus O(n log n + C) to produce a word of cost C. The present artifact matches the earlier price complexity with a static two-scan implementation and independent verification fixtures. It does not assert priority or improve the previously published room bound.
