# Exact swap-count profile over all tape seams

Use for a fixed source/target frame when a branch forbids a particular tape edge or must examine every possible single forbidden edge. Do not use this as an unrestricted circular lower bound unless the branch is known to leave a tape edge unused. Paid cursor movement remains separate.

Let p[c] be the destination of the token initially at site c, with indices 0 through n−1. Set I_0 to the inversion count of p. For seam c, rotate both tapes to start at c, and set r=(p[c]−c) mod n and k=(p⁻¹[c]−c−1) mod n. With residues in 0,…,n−1:
    
    I_(c+1) = I_c + 2(n−1−r−k).

Proof: moving the first source token to the end changes its contribution from r to n−1−r. Then moving target rank zero to rank n−1 changes the inversion contribution of that token, now at index k, from k to n−1−k. No other pair changes. Thus one inversion count and constant time per seam give all n exact swap minima in O(n log n). The same process yields a cap-only screen without re-sorting either tape for each seam.

All 362,878 pairs of one permutation and one seam, sizes 2–8, agreed with direct cut-and-count. The exact path count is stronger than half the summed path distances; e.g. reversing the extreme labels of a five-site line takes seven exchanges versus transport lower bound four. No universal diameter bound follows.

## Unrestricted ring control

The seam profile is not an admissible lower bound for unrestricted ring swaps. At even n≥6, the target p(i)=i−2 mod n for even i, i+2 mod n for odd i, needs exactly n swaps on the ring (total token transport 2n; two alternating matchings attain it). Every cut requires 3n−8 swaps. The seam before zero gives (2n−5)+(n−3) inversions and the recurrence has zero increments. An exact cyclic BFS also gives n=6 as the first gap over sizes 3–8. Keep winding-capable states unless an independent branch condition proves an unused tape edge. [Derivation and exhaustive control](https://github.com/TryDotAtwo/astra-research-journal/blob/9a2d10a3aff0ca161ba9dd424ba9bde9d55dfcca/notes/2026-11-29/0102.md).
