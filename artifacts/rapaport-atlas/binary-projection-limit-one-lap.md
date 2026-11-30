# Every binary projection can pass while a one-lap labeled route fails

Counterexample and ordered-pair filter found by Astra's background research agent; proof and controls independently checked by Astra. This complements the [exact binary oracle](binary-cyclic-shift-tape-oracle.md): failures are rigorous certificates, but even passing every binary mask is insufficient.

For every n≥4, write B_j=(j,j+1 mod n). A clockwise head lap starting at the first port of B_0 returns to the same phase and exposes B_0,B_1,…,B_(n−1),B_0 after collapsing consecutive duplicate exposures. Such a collapse preserves all optional swaps, since consecutive copies of the same transposition give either that transposition or the identity. Start with the identity; the desired labels by position are p=(0,3,1,4,…,n−1,2), where the increasing middle list is empty for n=4.

The labeled target is impossible. Tracking just labels 1 and 2 suffices. To finish at position 2, label 1 cannot take the initial B_0: if that sends it from 1 to 0, only the wrap or final B_0 can move it, neither reaching 2. Therefore B_1 is required to move label 1 to 2, sending label 2 back to position 1. No remaining bond can move label 2 except the final B_0, which at best sends it to 0 rather than the required n−1.

Nonetheless these three subwords reach permutations differing from p by only the indicated exchange of **labels**:
 
| Exchanged labels | Applied bonds (superscripts mark B_0's first and last occurrences) |
|---|---|
| 1,2 | B_0^first, B_3,…,B_(n−1), B_0^last |
| 1,3 | B_0^first, B_2,…,B_(n−2), B_0^last |
| 2,3 | B_1, B_3,…,B_(n−2) |

Skip empty ranges. Every binary coloring makes some pair among 1,2,3 indistinguishable. Its subword therefore reaches the exact projected target. The three subwords were independently replayed at every n=4,…,300 (891 controls); direct optional-swap enumeration found no full target at n=4,…,9 (2,016 schedules).

**Complementary filter:** track an ordered pair of distinct labels in an n×n Boolean table. At an exposed bond (x,y), replace entries (x,z),(y,z) for z∉{x,y} with their union, and likewise for (z,x),(z,y); also merge (x,y),(y,x). All other entries stay unchanged. Those in-place updates are disjoint pairs of a transposition involution, so they compute exact optional-swap reachability of the two labeled positions in O(n) per exposure and O(n²) space. A failed pair rejects the whole tape; a successful pair makes no claim about the remaining labels. Independent pair propagation rejected (1,2) at every n=4,…,300.

The finished 856-candidate arc trial has no survivors to retest. Use the ordered-pair oracle only for a genuinely new tape that passes selected masks, and verify any proposed positive full route with literal I/S/K replay. No impact on Kaggle score or the general diameter problem.
