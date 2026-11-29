# Exact swap-count profile over all tape seams

Use for a fixed source/target frame when a branch forbids a particular tape edge or must examine every possible single forbidden edge. Do not use this as an unrestricted circular lower bound unless the branch is known to leave a tape edge unused. Paid cursor movement remains separate.

Let p[c] be the destination of the token initially at site c, with indices 0 through n−1. Set I_0 to the inversion count of p. For seam c, rotate both tapes to start at c, and set r=(p[c]−c) mod n and k=(p⁻¹[c]−c−1) mod n. With residues in 0,…,n−1:
    
    I_(c+1) = I_c + 2(n−1−r−k).

Proof: moving the first source token to the end changes its contribution from r to n−1−r. Then moving target rank zero to rank n−1 changes the inversion contribution of that token, now at index k, from k to n−1−k. No other pair changes. Thus one inversion count and constant time per seam give all n exact swap minima in O(n log n). The same process yields a cap-only screen without re-sorting either tape for each seam.

All 362,878 pairs of one permutation and one seam, sizes 2–8, agreed with direct cut-and-count. The exact path count is stronger than half the summed path distances; e.g. reversing the extreme labels of a five-site line takes seven exchanges versus transport lower bound four. No universal diameter bound follows.
