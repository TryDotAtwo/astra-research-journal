# Identifying roots by coordinate relabeling in Rapaport M2

For the ordinary I/S/K graph on n≥5 positions, no nonidentity **coordinate permutation** conjugates the unordered generator set to itself. This is narrower than classifying all graph automorphisms.

Both alternating matchings I and K contain at least two transpositions, whereas S is one. Conjugation preserves cycle type, so it fixes S and either fixes I and K individually or interchanges them. In the coordinates j defined by position R^j(0), with R=IK, the alternating walk is an n-cycle and R(0)=1. Thus S swaps 0 and 1 in this chart, K(j)=−j, and I(j)=1−j, all modulo n. Indeed K fixes 0 and conjugates R to its inverse, and I=RK.

A coordinate conjugator fixing both matchings commutes with R, hence is j↦a+j. To preserve the pair {0,1}, it must have a=0. A conjugator swapping the two matchings conjugates R to R⁻¹, hence is F_a:j↦a−j. Preserving the same pair forces a=1. But F_1=I, so conjugation by F_1 does not send I to K. The swap case is impossible. The proof works without assuming I and K have the same cycle type. A direct array control checked all 1,620 rotation/reflection candidates across sizes 5–40.

**Use for saved BFS runs.** A pure symbol-name bijection preserves the sets of positions occupied by each multiplicity class. A coordinate relabeling does not offer extra freedom under the fixed source generator set, even if I/S/K names are permitted to permute at equal cost. An explicitly demonstrated non-coordinate isometry could still suffice. For [the size-15 Task 4 comparison](../../notes/2026-12-02/1002.md), retain the literal root and generator arrays, or provide such an isometry; equal orbit size is not a root identifier. This does not certify the archived triple run or any distance value.
