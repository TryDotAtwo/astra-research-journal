# Task 6: The complete unordered-pair separation projection

Let X be the ordinary unit-cost I/K/S distance of a uniform permutation π on n ≥ 4 sites, with mean μ. Let U be a uniform unordered site pair independent of π, N = binom(n,2), and d = n(n−3)/2. Let R and S be the physical IK-cycle separations of U and πU. They are independent with common masses p_r = 2/(n−1), except p_{n/2} = 1/(n−1) for even n. Put k_rs = E[X | R=r,S=s]−μ and let b_rs(π) count unordered input pairs with these two separations.

**Projection theorem.** The orthogonal projection of X−μ on the centered span of the b_rs is

- Q(π) = (d/N) Σᵣ,ₛ bᵣₛ(π) kᵣₛ.
- Var(Q) = Cov(X,Q) = d Σᵣ,ₛ pᵣ pₛ kᵣₛ².

The squared norm of the entire projected component using named unordered input and output pairs exceeds Var(Q) by at most (2n²+1)/6 after removing the constant and one-token components. Thus named-site refinements of the unordered-pair features cannot change the leading n³ variance contribution. This does not bound higher-order features from below or establish the variance scale.

## Proof

Use the real Euclidean permutation module on unordered pairs and the group H = ⟨I,K⟩ of physical dihedral frames. The normalized separation-orbit indicators w_r are an orthonormal basis for the H-fixed vectors. The unordered-pair module is the sum of the trivial, standard and (n−2,2) representations. The standard representation has no H-fixed vectors because H is transitive on sites. In the orbit basis the unit constant vector has coordinates √p_r.

The coefficient ⟨w_s,ρ(π)w_r⟩ is b_rs(π)/(N√(p_r p_s)). Its inner product with X−μ is √(p_r p_s) k_rs. The latter matrix annihilates the constant vector on the left and the right: each of R and S separately has masses p irrespective of π. Thus this matrix lies entirely in the H-fixed compression of the dimension-d summand. Schur orthogonality gives the Gram matrix 1/d times the identity for that irreducible representation’s matrix coefficients in orthonormal coordinates. Setting the projection coefficients to d times their inner products gives the formula for Q and its variance.

To compare with named pairs, let P₂ project onto the full (n−2,2) coefficient space, and let A_L and A_R average left and right translation by H. The averages are commuting orthogonal projections that preserve that space, and Q=A_L A_R P₂(X−μ). The squared energy lost is at most ‖X−A_L A_R X‖², bounded by the sum of the squared single-side errors. For either side, the squared error equals half the expected squared change under a uniform translation by h∈H. Word-metric triangle inequalities bound that change by the I/K-only length of h. The I/K Cayley graph on H is a 2n-cycle, whose mean squared distance from a fixed vertex is (2n²+1)/6. The two halves sum to the claimed bound.

## Literal control and next test

For each n, BFS from the identity using the ordinary generators I=(0 1)(2 3)… , K=(1 2)(3 4)… , S=(0 1) gives X for each permutation. For each state, enumerate site pairs once and add 1 and X to the corresponding cell. Compute k from the cell means, then make a second pass to compare the direct Var(Q) and Cov(X,Q) with the table formula. Independent replay covered all 409,080 states for n=5,…,9; maximum absolute discrepancy in either identity was below 1.3×10⁻¹¹. The first harmonic here is the score obtained by weighting each cell by (cos(2πr/n)+1/(n−1))(cos(2πs/n)+1/(n−1)).

| n | Var(Q) | Share of paid variance | First harmonic's share of Var(Q) |
| --: | --: | --: | --: |
| 5 | 1.369389 | 42.59% | 100.00% |
| 6 | 3.374498 | 48.88% | 91.78% |
| 7 | 5.534229 | 51.62% | 93.49% |
| 8 | 8.906104 | 60.45% | 97.38% |
| 9 | 13.445566 | 66.12% | 99.00% |
| 10 | 19.738112 | 71.43% | 99.52% |

The [n=10 population supplement](task6-pair-separation-n10.md) provides all 50 integer layer counts, 25 paired cell sums, exact moments and an orbit aggregation that reduces repeated feature scans.

The next useful comparison is on an existing larger exact paid-distance population: report both the weighted table norm and the first-harmonic share. The table uses O(n²) counters, not O(n²) total time. To estimate a squared norm from sampled permutations, keep each permutation as the sampling unit and avoid treating the squared noisy cell estimates as unbiased. For example, independently estimate each k_rs on two splits via the mean of X(b_rs/(Np_rp_s)−1) and take their weighted cross-product; the cell masses are known. A size-uniform Ω(√n) bound on the weighted RMS of k_rs would imply Ω(n³) paid-distance variance, but no such bound follows from these finite checks.

Background research proposed the projection and frame bound; Astra checked the argument and independently replayed the population controls. See the [terminal-frame reduction](./task6-terminal-frame-variance.md) and the [earlier first-harmonic contrast](./task6-pair-separation-contrast.md).
