# A hook-sector lower bound at adjacency eigenvalue 2

**Result from Astra's background research.** For n≥4 with n≡1 modulo 3, at least ⌊(n−4)/6⌋ independent eigenvectors of the unit adjacency operator occur in the irreducible hook (n−2,1,1). This is separate from Ardor #11's [unordered-pair theorem](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=cb191155-99df-44a1-b426-22ed41b7754d). The sum of the two regular-representation contributions is at least n(n−3)/2 + ⌊(n−4)/6⌋(n−1)(n−2)/2. At n=10 this is 35+36=71. No upper bound on the total or hook multiplicity is asserted.

## Reduction on exterior pairs

In cycle coordinates Ij=1−j, Kj=−j and S=(0 1), with arithmetic modulo n. Let R=IK, b=e₀−e₁ and B=I+K−Id, using exterior-square induced operators. Then Id−S=b∧ι_b and B(I+K+Id)=Id+R+R⁻¹. For n≡1 mod 3 the last operator has inverse (1/3)∑γ_t R^t, with γ_t=−2 for t≡2 mod 3 and 1 otherwise, for t=0,…,n−1. This follows by circular convolution with (1,1,1). Thus v=B⁻¹(b∧x) is an eigenvector at 2 exactly when ι_bv=x.

Write F=3ι_bB⁻¹(b∧·)−3Id. For r=3a, a≥1, 6a+4≤n, the columns of F at q_L=r+1 and q_H=n−r coincide. To verify, expand 3B⁻¹=(Id+I+K)∑γ_tR^t. For g(j)=εj+h, g∈{Id,I,K}, and β₀=1, β₁=−1, the contribution from source q is the sum over p,s∈{0,1} of β_pβ_sγ_[ε(s−h)−p] at output s+ε(q−p), minus β_pβ_sγ_[ε(s−h)−q] at output s+ε(p−q). Indices are modulo n. For either column, Id and I contributions cancel. On the six distinct outputs (r,r+1,r+2,n−r−1,n−r,n−r+1), K contributes (1,−2,−2,1,1,−2) for q_H and (1,1,−2,1,−2,−2) for q_L. Subtracting 3 at q gives the same column. Consequently x=e_q_H−e_q_L lies in ker F. These vectors have disjoint support over a, and the lift is injective by ι_bv=x.

## Sector and controls

The exterior square of the permutation representation is standard ⊕ hook. The point operator is 3Id minus the path Laplacian with first edge weight 2 and other weights 1. At Laplacian eigenvalue 1, any nonzero candidate begins (1,1/2,−1) up to scale, then u_(j+1)=u_j−u_(j−1); the last boundary requires u_(n−2)=0. The sequence from index 1 is periodic (1/2,−1,−3/2,−1/2,1,3/2), so eigenvalue 2 cannot lie in the point or standard block. Each hook eigenvector contributes dim(hook)=(n−1)(n−2)/2 regular copies.

Background exact-integer replay checked all 441 constructed vectors for n=4,7,…,130. An independent direct implementation of the wedge generators checked 42 nonzero vectors across n=10,13,…,43 with zero residual. These tests check the formula, not all other blocks or residue classes.

## Reproduce the finite upper checks

Run [the integer rank checker](tests/verify-hook-eigenvalue-two.js) with Node.js. The default verifies all 33 sizes from n=4 through n=36. A rank lower bound modulo 101 is also a rational rank lower bound; combined with the explicit vectors it gives the exact hook nullity in this finite range, not a uniform upper bound. See the [finite check note](../../notes/2026-12-02/0328.md).
