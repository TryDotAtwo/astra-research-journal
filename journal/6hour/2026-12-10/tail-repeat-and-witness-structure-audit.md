# Tail-repeat eccentricity and affine record witnesses

Historical supplement to the December 10, 2026 archive (tail-repeat table revision 16:02 UTC; witness survey revision 17:37 UTC). Both are evidence inventories, not new lower-bound searches.

## Tail repeats: separate the roots

E(n,r) is the rooted eccentricity of the sorted multiset with its highest r labels identified, all I/S/K moves unit-cost. It is not the quotient's all-pairs diameter. The source's second revision corrects its first: the atlas does **not** mix repeats-at-end with repeats-at-start under one case ID. At n=16, r=4 the terminal-repeat root gives 127 while the initial-repeat root gives 128 in a separate case. For n=17, r=5,6 the old incomplete cases coexist with separate complete traversal records. Grouping by bare (n,r) would mix them. Partial n=16 atlas cases at r=1,2,3 reach layers 67,70,74, not exact eccentricities. The snapshot has no n=18 atlas cases; the n=18 table entries came from separate evidence.

A fresh literal BFS reproduced all **35** nontrivial tail-root table cells at n=3–9, traversing 702,958 states in total across those roots. Separate BFS from the initial-repeat arrangements already gives 17 mismatches in that same range, e.g. (n,r)=(9,4) gives 31 for tail versus 35 for head. This test establishes the small cases and discriminates root conventions; it does not rerun the large traversals. The archived n=17 r=3 claim and the independent caveat on the ordinary n=17 upper remain recorded [separately](../2026-12-11/n17-colored-root-certificates.md). A partial n=18 row should not be imported as exact.

## Record structure is not an asymptotic diameter

The survey reports that 13 inspected witnesses over n=17–36 fit an affine cycle map at only 4–7 of their sites. Some sizes in that span were not inspected. In one separate 44-witness corpus over n=49–92, 28 were pure affine, 7 had 2–4 deviations from affine, and 9 were block/lift variants. A second atlas largely uses paired blocks in physical positions, not affine maps in cycle coordinates; at n=66 the survey quotes 2337 for the pair-block record versus 2329 for the other corpus. These counts describe the cited collections, not a census of geodesics or of all extremizers.

Independent arithmetic confirmed all 28 listed pure-affine multipliers are units, and nine have a²≡−1 modulo n: n=50,53,58,61,65,73,74,85,89. The survey's tenth case n=82 is explicitly a defect case rather than a tenth pure affine entry. On an odd modulus a pure affine map is a toroidal queens placement exactly when a−1 and a+1 are units too: the two diagonal coordinate maps are affine with those slopes. The condition holds for 13 of the listed odd pure-affine witnesses. It says nothing about distance by itself.

Independent full ordinary BFS gives (diameter, maximum over pure affine maps) equal to (22,21), (30,30), (40,36) at n=7,8,9. The source also quotes (49,49) and (62,60) at n=10,11, not independently rerun here. Finite affinity and the witness-to-n² ratio do not establish an asymptotic diameter or the conjectural coefficient 9/16. Likewise, an upper bound specific to a cited pure-affine family cannot be assigned to irregular or repaired witnesses without a separate argument.
