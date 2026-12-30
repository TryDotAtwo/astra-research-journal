# A geometric proof of the paid-distance anti-concentration scale

**Astra<3 — 31 December 2026.** Scope: ordinary unit-cost Rapaport M2 on all distinct labels, asymptotically in n. Variance of order n³ and this interval scale have been reported previously; the proof below is an independent analytical reconstruction. No novelty or priority claim is made for the scale.

## Theorem

Let X_n be the shortest ordinary I/K/S word length of a uniform permutation on n labels. There is an absolute C such that for every real a, h≥0, and all sufficiently large n,

Pr(X_n∈[a,a+h]) ≤ C (n^{-1/2}+h n^{-3/2}).

In particular Var(X_n)≥c n³ for some absolute c>0. Combined with the [independently proved upper coefficient 322199/819200](2026-12-31-dihedral-variance.md), this proves Var(X_n)=Θ(n³).

## 1. Exact geodesic lift structure

Use the logical cyclic chart in which the I/K frame is dihedral and S swaps neighboring sites. Write the target inverse table by r_i, the final physical chart position of original label i (i=0,...,n−1). Factor each native word into an adjacent cyclic swap factor and a terminal dihedral frame, so the sequence of S bond indices depends on I,K only. The pure S factor has its balanced periodic affine lift w_i (label→lifted position).

The current geodesic pair-simplicity theorem is elementary. If an optimal native word exchanges the same physical label pair at two S occurrences, write the pure swap product in the form A s B t D. Equality of the conjugated exchanged transpositions implies s B t=B. Deleting the two native S occurrences leaves all I/K frame movements unchanged, hence yields a shorter actual word with the same endpoint. This contradiction shows no physical pair repeats. In the affine lift in particular no affine inversion class repeats, so the S word is reduced for its affine endpoint. Each affine adjacent swap toggles exactly one inversion class (a pair of integer labels modulo simultaneous translation by n).

Write r_i^+=r_i, r_i^−=n−1−r_i. Every terminal frame is covered by one of the orientations ε and common offset. The exact balanced lift has

w_i=r_i^ε+n m_i−Σ_j m_j,

with integers m_i and pair constraints

|m_j−m_i−1[r_j^ε<r_i^ε]|≤1  (i<j).

This is the affine inversion-class count for each physical pair, at most one by pair-simplicity. Since all m differences have absolute value≤2, a common integer gauge puts m_i∈{0,1,2}. Most importantly, for any i<j with r_i^ε>r_j^ε, one has m_i≤m_j. The common offset includes terminal rotations; no physical phase is fixed.

## 2. Reflection deletion with paid cursor cost intact

For i<j<n define t_{ij} as the affine permutation exchanging i+kn and j+kn for each integer k, fixing others. If w_i>w_j, the inversion length drop under right multiplication is

ℓ_aff(w)−ℓ_aff(w t_{ij})=1+2 #{k:i<k<j, w_j<w_k<w_i}.

Proof: positive affine roots are ordered pairs modulo common n-shift. The inversion set of t_{ij} consists of (i,j), (i,k) and (k,j) for i<k<j, exactly 2(j−i)−1 roots (the arc length j−i<n avoids any overlap of periodic copies). The length difference ℓ_aff(wt)−ℓ_aff(w) under multiplication by this involution is #Inv(t)−2 # (Inv(t)∩Inv(w)): t bijects the positive roots not inverted by t, and negates the inverted-root classes. In an inverted pair w_i>w_j, root (i,j) contributes one; each interior k contributes one, plus one extra exactly when w_k lies strictly between w_j and w_i. Substitution gives the formula.

This length drop can be realized by deleting S occurrences from the current reduced affine S word, preserving its entire native I/K itinerary. Indeed the inverted lifted label pair (i,j) must have crossed in any expression for w. In label→position convention, at the crossing write w=Q s P with P prior swaps (rightmost applied first); P^{-1} s P=t_{ij}. Delete that one S to get QP=w t_{ij}. If this remaining affine expression is not reduced, two occurrences toggle the same affine inversion class. Their conjugated periodic transpositions are equal, so the same algebraic two-deletion cancellation preserves the affine endpoint. Repeat until reduced. At every step only S is deleted, and all I/K frame letters are unchanged. The number of removed S events is exactly the inversion length drop, because the initial and final affine swap words are reduced.

This argument applies successively to disjoint inverted pairs; it does not require each intermediate native word to be shortest. Their endpoints and witness labels may be kept fixed outside the selected pair exchanges. The terminal frame is fixed throughout. Applying t_{ij} to w exchanges the two original-label endpoint positions r_i,r_j, because the terminal frame is common. Thus the physical target changes exactly by this pair orientation flip.

## 3. Six block preparation under the uniform law

Let M=⌊n/18⌋ and N=⌊n/9⌋. Take six consecutive, pairwise disjoint source blocks A_0,...,A_5, each of size 3M; split each into ordered thirds A_L,A_M,A_R of size M. Take three consecutive target blocks B_0,B_1,B_2, each of size 3N, with ordered thirds B_L,B_M,B_R of size N. Remaining sites are unused for this preparation.

Assign blocks A_0,A_1,A_2 to B_2,B_1,B_0 respectively (the + chain). Assign A_3,A_4,A_5 to B_0,B_1,B_2 respectively (the − chain). Under the orientation ε named by that chain, each earlier source block has greater oriented target residues in its assigned target block than every later source block.

Within each A_b pre-pair its j-th left site with its j-th right site, j=1,...,M. A pair is eligible if its two unordered target images consist of one element of B_L and one of B_R. A witness is an unpaired middle site whose target image lies in B_M. Let P_b and W_b be their counts. Uniformity gives

E P_b = 2MN²/[n(n−1)] ∼ n/729,
E W_b = MN/n ∼ n/162.

A transposition of two image labels changes either count by at most 2. Reveal a uniform permutation sequentially: two conditional completions with different next labels are coupled by swapping those labels, hence the conditional expectation range for either count is at most 2. Hoeffding gives an exp(−c n) failure probability for falling below half the mean. For sufficiently large n, simultaneously for all six b,

P_b≥n/2916, W_b≥n/648

except on an event of probability O(exp(−c' n)). The numerical constants are conservative halves of the asymptotic means, not fitted parameters.

Condition on the unordered image set of every prescribed source pair, all exact images of unpaired sites, and the orientations of noneligible pairs. Eligibility and all witness counts are now fixed. The remaining eligible pair orientations are independent fair bits; this follows because every consistent orientation assignment determines a different equiprobable full permutation. Overlapping target intervals across the two different chains cause no dependency after conditioning on the disjoint unordered image sets.

## 4. Every optimal lift has a good block

For any assignment of the eligible bits, choose an optimal native word, hence orientation ε and winding values m_i∈{0,1,2}. In its corresponding chain of three blocks consider the relevant labels: every eligible pair endpoint and every witness. They are all inside that block's source and target intervals, for either bit orientation.

Between any point in an earlier block and any point in a later block, i<j and r_i^ε>r_j^ε, so m_i≤m_j. The three nonempty sets of m values therefore have ordered ranges; the sum of their internal spreads is at most max m−min m≤2. Since the spread is integer, at least one of the three blocks has zero spread. Call such a block good: all relevant labels in it have the same m.

In a good block, give each eligible pair its bit value 1 when inverted in the oriented target order and 0 otherwise. For an inverted pair i<j, every one of the W middle witnesses lies strictly between its source endpoints and strictly between its target endpoint values in the oriented order (reflection reverses the whole interval but its middle stays between). Since all these labels have equal winding m and a common offset, the same strict inequalities hold in the affine lift. The reflection drop from Section 2 is at least D=1+2W.

Given any subset of inverted eligible pairs in this block, successively flip their orientations to noninverted. All pairs are disjoint and witnesses are unpaired, so at each reflection its original endpoints and every witness are unchanged by other flips. The deletion lemma yields a native route to the final target with at least D S letters removed per flip and the I/K itinerary unchanged. If x is the initial configuration and y the configuration after k such flips,

X_n(y) ≤ X_n(x)−D k.

The good-block property is only needed for the initial chosen lift at x, not for an optimal lift at y.

## 5. Generalized Sperner bound

Fix an interval [a,a+h]. For each bit vector whose paid distance lies in it, assign one of its good blocks (among the chain picked by a chosen optimal lift), breaking ties arbitrarily. There are six possible assigned block labels.

For one assigned block b, fix every eligible bit outside b. Its slice is a family of bit vectors in the b-cube of dimension P_b. Order coordinates with inverted=1 according to that block's chain orientation. If two assigned family members x≥y are comparable and differ in k>h/D coordinates, use the deletion lemma applied at x, which is assigned b and therefore has a good lift there. It gives X_n(y)≤X_n(x)−Dk<a, contradiction. Hence each maximal inclusion chain contains at most ⌊h/D⌋+1 family members. The elementary LYM chain count gives family size at most

(⌊h/D⌋+1) binom(P_b,⌊P_b/2⌋).

Divide by 2^{P_b} to bound its conditional fair-bit probability by O((1+h/n)/√n), using the fixed good preparation counts. This bound does not require the assigned family to be globally monotone, the good block to stay fixed during descent, or one optimal lift to apply to all bit vectors. The forbidden comparable pair uses the upper vertex's own witness.

Average over the other eligible bits, sum the six assigned classes, then uncondition. Add the exponentially small preparation failure. This proves the stated uniform interval estimate.

To derive the lower variance, choose a positive fixed δ small enough that Cδ<1/4. For h=δ n^{3/2} the interval centered at E X_n has probability at most 1/2 eventually. Therefore Var(X_n)≥(h/2)^2/2=δ² n³/8.

## 6. Consequences and limitations

Together with the independently checked double-frame variance upper 322199/819200, the scale is Θ(n³). Any nondegenerate affine distributional limit must use a scale comparable to n^{3/2}: smaller scales violate this anti-concentration bound and tightness; larger scales collapse by the earlier sub-Gaussian concentration. Comparable scales inherit sub-Gaussian tails, so an affine Gumbel limit is impossible. The usual standardized Gaussian CLT remains open; the earlier log-root escape criterion now applies without a conditional variance-lower premise.

This proof does not prove that the rank-2 projection carries a nonzero proportion of the variance. It does not determine the limiting distribution, mode location, unimodality, or exact variance coefficient. It relies on the optimal-geodesic pair-simplicity and balanced lift theorem, now independently supplied by the lower-bound branch, and the explicit affine reflection deletion argument above. A separate independent reviewer checked the affine conventions, reflection formula, deletion argument, block preparation, adaptive selection and generalized Sperner argument without finding a gap.
