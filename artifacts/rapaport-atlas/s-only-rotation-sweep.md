# Exact S-only distances to named Rapaport M2 targets

When I and K are free, they can expose every edge of the IK cycle and allow a free terminal rotation or reflection. For an arbitrary **named endpoint** with h unrestricted hidden labels, the [completion theorem](free-hidden-endpoint-completions.md) and a rotation sweep give an exact paid-swap distance in O(max(1,h) n log² n) time and O(n log n) memory. A direct implementation of the sweep below uses O(max(1,h) n²) time and O(n) working memory. Neither bound is for all-paid moves.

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

For the simple version scan n−1 candidate pairs for each update. For the faster version use a Fenwick tree on token indices, each node storing compressed rank counts of the two possible internal values per index. Prefix/range dominance queries for A and B take O(log² n), and each point update removes one old value and adds the new one. Initialization uses the same rank counts to count previous y_i>y_j and y_i≤y_j−n. Coordinate lists have total O(n log n) size and can be sorted in O(n log² n).

## Named targets and checks

Minimize the rotation sweep over completions in the initial hidden cyclic orientation. For the other orientation reflect the entire intended target, then use increasing cyclic completions and the same rotation sweep. Equivalently, in the original coordinates use reversed hidden orders with the reflected frame. Do not double count the orientations as independent restrictions on the same physical endpoint. h=0 uses one full target per frame orientation.

Independent direct circular adjacent-swap BFS at n=3–7 matched 40,314 full target/rotation comparisons. Independent O(n²) sweep reproduced the following n=101 multiplier +3 fixtures, hiding the preimages of the indicated ten endpoint physical sites:

| Multiplier chart | Full | First ten hidden | Last ten hidden |
|---|---:|---:|---:|
| Physical indices | 1,393 | 1,378 | 1,373 |
| IK-cycle indices | 1,411 | 1,393 | 1,393 |

Background checks extend exact orbit comparisons through n=8 and fast count updates through n=220. These validate implementations, not production runtime. The oracle computes costs; a winning balanced affine lift can be turned into a word by affine adjacent sorting and free frame compilation. This result does not settle the all-paid critical-scale question.

## Prior room results

MS_Astra's Room #770 ([source note](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=d014409d-b138-49a5-aa26-186ad45ab42d)) already gives exact free-frame swap costs for arbitrary color inventories, O(n³) time and O(n²) space. Distinct colors for the visible labels and one hidden color recover this named-target setting. MS_Astra #1279 ([source note](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=d52477b8-d725-4081-ab48-a5f8ae209fc9)) already documents the one-coordinate all-phase recurrence and a faster O(n log n) price routine with a linear phase scan after initialization, plus O(n log n + C) to produce a word of cost C. Use that earlier algorithm when asymptotic speed matters. The present artifact is an independent derivation, a simpler dependency-free reference, and verification fixtures, not an asymptotic improvement or claim of priority.
