# Affine crossing indices and displacement variance

This is an algebraic route to the crossing/displacement invariant used in [Mobius's reflected-frame analysis, Rooms #1886](https://rooms.dlgt.io/cayleypy-rapaportm2-solve-math-mystery-from-1959-926b?env=&section=discussion&after_seq=1885#message-1886). It does not assume four fibers.

Let Y_0,…,Y_{n−1} be integers with distinct residues modulo n. Write d_i=Y_i−i and, for i<j, k_ij=floor((Y_j−Y_i)/n) and e_ij=res_n(Y_j−Y_i)−(j−i), using residues in {0,…,n−1}. Then

`n² Σ_{i<j} k_ij² = n Σ_i d_i² − (Σ_i d_i)² + Σ_{i<j} e_ij².`

Proof: extend e antisymmetrically, equivalently as the difference of the two nonzero cyclic residues for every i≠j. Each row sums to zero: both residue lists are permutations of {1,…,n−1}. Thus Σ_{i<j}(d_j−d_i)e_ij=0. Squaring n k_ij=(d_j−d_i)−e_ij and summing gives the identity. The residue term is unchanged by individual integer windings or by a common shift of the target, but can change under reflection. Centering the variance makes the formula valid before imposing balance.

**Boundary of the crossing claim.** It is valid to replace Σk_ij² by Σ|k_ij| exactly when every |k_ij|≤1. For n=3 and Y=(3,1,−1), the signed indices are (−1,−2,−1), so the absolute sum is 4 and the squared sum is 6. An unrestricted winding minimization must not identify the two objectives. The algebraic identity passed 1,050 deterministic integer controls, of which 527 had equality of the two sums and 523 did not. These controls illustrate the scope; the row-sum argument proves it.

**Next proof obligation.** Connect actual shortest physical words to the pair-simple lift used for the swap bound, with the same terminal phase and orientation. Then combine with a distinct movement inequality, not another charge on the same swaps. The identity does not price swap order and does not settle the diameter.

## Exact minimum number of swaps in a fixed frame

This closes the swap-only part of the route correspondence, not ordinary word length. Fix the endpoint permutation in the stationary circular tape frame. Cost only adjacent exchanges, including across the seam; the cursor can move to expose any requested bond at zero cost for this statement.

**Lower bound.** A minimum-swap route cannot exchange a named physical pair twice: delete both events, leaving the cursor trace intact; between deletions the token labels differ only by that transposition, and after the second deletion they agree. In the periodic line lift, relative order of copies of a pair changes only through their actual exchange. Thus for a minimum-swap route, the contribution of i<j is |k_ij|=k_ij², and its balanced lifted endpoint gives the moment lower bound. [Trace correspondence and 2,900 controls](../../notes/2026-11-28/1402.md).

**Attainment.** For displacement residues r_i in [0,n−1], wind down the m=Σr_i/n largest by n. This minimizes squared balanced displacement and has max(d_i)−min(d_i)≤n. Since 0<j−i<n, the resulting window differences satisfy −n<Y_j−Y_i<2n; every k_ij lies in {−1,0,1}. Sort the periodic sequence of lifted destinations by repeatedly applying a periodic adjacent descent swap, treating the seam as (Y_(n−1),Y_0+n). Each swap removes exactly one translation class of inversions because all other relative orders are unchanged. The inversion-class count is the sum of |k_ij|, by counting reversed copies of each physical pair. If no adjacent descent remains, the period-n bijection is strictly increasing and therefore a translation. Its zero displacement sum forces the identity. This realizes the minimum swap count, and the allowed cursor can visit the corresponding bonds and then end in the prescribed frame. The route paying for those cursor moves need not be optimal for the ordinary metric.

The descent witness was reproduced for 2,800 generated endpoints at n=3–30 (150,578 swaps, including 6,241 seam swaps). Separately, an exhaustive BFS on the fixed-frame cyclic adjacent-swap graphs for n=3,…,8 matched the formula on all 46,230 permutations. The [rotation sweep](../../notes/2026-11-28/1404.md) minimizes the same swap count over phases; apply it separately to the two orientations before joining with any movement result. The open ordinary-cost issue is the price of swap order, not how to count the minimum swaps with movement free.
