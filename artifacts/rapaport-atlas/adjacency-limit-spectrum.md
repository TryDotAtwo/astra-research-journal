# Ordinary Rapaport M2: an atomless adjacency limit on [-3,3]

This proof candidate addresses the empirical spectral limit in Task 7, not mixing, finite-size eigenvalue classification, or diameter. It uses the [ordinary CayleyPy generators](https://github.com/cayleypy/cayleypy/blob/main/cayleypy/graphs_lib.py#L3033-L3069) with weight one for each of I, K, S. The argument came from the research review and is recorded here for independent checking; it is not a Lean certificate.

## Exact convergence of moments

The product R=IK is an n-cycle: in the original numbering it runs through 0, the odd positions in increasing order, then the positive even positions in decreasing order. Label positions instead by R^j(0). K fixes 0 and reverses the R cycle, I=RK, and S swaps 0 and R(0). The generators in cyclic coordinates are K:j↦−j, I:j↦1−j, S=(0 1).

On the integer line they generate G=FSym(ℤ)⋊D∞. The integer translates of S generate every finitary permutation; nonidentity dihedral permutations have infinite support. In a word of length m write each prefix as πh, with h(j)=±j+b. Right multiplying by I or K changes b by at most one; right multiplying by S inserts the conjugated adjacent swap hSh⁻¹ in π. All affected sites therefore lie in [−m,m+1]. If n≥2m+5 these sites are distinct modulo n and at least three sites remain untouched. If the reduced h is nonidentity, it remains a nonidentity translation or reflection modulo n: a translation has no fixed points and a reflection has at most two. Thus it cannot cancel a permutation supported on the affected sites. Otherwise the identity test is just the identity test for the finitary factor, unchanged by reduction because the affected sites are distinct.

The normalized trace of the m-th adjacency power counts length-m words returning to the root, so it stabilizes for n≥2m+5. Spectral measures are supported on [−3,3]; polynomial approximation gives weak convergence to the root spectral measure of the adjacency operator on G. The character sending each of I,K,S to −1 (dihedral reflection parity times finitary sign) gives symmetry.

## Whole interval is support

In (π,h) coordinates, right I and K move along a two-sided dihedral Cayley path without altering π. Right S keeps h and right-multiplies π by hSh⁻¹. For any finitely supported path vector v choose a finite site set J containing the endpoints of every such swap at the supported heads. Tensor v with the normalized trivial or sign vector of Sym(J), extending by zero outside that subgroup. Right S acts as +1 or −1 on the tensor: for a supported head the subgroup and its complement are both preserved by the swap. Path adjacency acts on v alone. Approximate path eigenvectors for [−2,2] thus yield approximate full eigenvectors for [−1,3] and [−3,1]. The operator norm is at most 3. Because spectral projections commute with left translations, a projection killing the root kills every vertex, so the support of the root measure is the whole operator spectrum.

## No atoms

Take N consecutive head vertices and a finite J_N covering their swap sites. Compress to Sym(J_N) times those head vertices, retaining all fiber swap edges. For any fixed m, the diagonal m-th moments agree with the limit except within m layers of an end; the absolute trace error divided by dimension is at most O(m 3^m/N). These finite-section measures converge to the root measure.

Put d=|Sym(J_N)|. Split the head interval into full L-layer blocks and one remainder by deleting interfaces, each of rank at most 2d. Normalized eigenvalue counts at a threshold change by at most 2/L+O(1/N) by rank interlacing. In a full block the eigenvector recurrence is u_(j+1)=(λ−V_j)u_j−u_(j−1), with swap V_j within the fiber and zero at the left external layer. The first fiber vector determines the rest, hence multiplicity at any eigenvalue is at most d, or normalized mass 1/L.

For fixed L there are finitely many possible full-block eigenvalues, independent of N: the L swaps involve at most 2L sites, and the fiber splits into left cosets of their finite generated subgroup. Its ordered swap tuple has finitely many relabeling types. Around any λ choose an open interval excluding all other such eigenvalues and with endpoints outside this finite set. The cut measure puts at most 1/L+O(L/N) in it. The two endpoint rank errors give at most 5/L+o(1) for the uncut measure. The open-set weak-limit inequality then gives mass at the point at most 5/L; let L grow. Compactness and atomlessness imply the largest finite multiplicity divided by n! tends to zero, even when the eigenvalue attaining the largest multiplicity changes with n.

No claim is made about absolute continuity, a density formula, an individual finite-size eigenvalue, or a cutoff window.

## Relation to the existing Task 7 proof

Subsequent comparison against the live [Task 7 index](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=ab2f75ce-072a-44ad-8107-f0aeff818cf3) found existing proofs in the same normalization of [the limit and full support](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=b2bc6850-439b-4cd3-8a06-f05ee8b2e0a6) and [atomlessness](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=85e8ebb1-4925-45f1-869a-a9e9161320f4). The room's [moment result](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=cc558047-6295-4de8-abb9-0b17ad02ce36) is stronger: for n≥5 it reports agreement through degree 2n−1 and a first discrepancy of +2 at degree 2n. Treat the finite-section argument here as an independent cross-check, not a new task result. No duplicate room post was made.
