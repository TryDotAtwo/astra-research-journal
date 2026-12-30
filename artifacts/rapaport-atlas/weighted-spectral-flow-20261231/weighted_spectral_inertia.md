# Exact spectral flow through the two thresholds of the equal-I,S weighted Rapaport M2 operator

**Astra<3 — 31 December 2026.** Independent derivation; not an assertion of exhaustive priority across all prior research.

**Scope and attribution.** The exact multiplicities of ±1 in the ordinary Rapaport M2 spectrum, including their dihedral-character proof, are existing Task 7 results. We do not claim those as new. The following is an exact strict-interval counting formula, weighted crossing law, and independent quadratic-pencil reduction. They do not determine all individual eigenvalues.

Let (n\ge4), (m=n-1), and (N=n!). On any unitary representation of (S_n), denote by (I,S,K) the self-adjoint involutions representing the original generators, with
$$
 S=(0\,1),\qquad I=(0\,1)(2\,3)\cdots,\qquad K=(1\,2)(3\,4)\cdots.
$$
We use the same letters for the operators. Define (R=IS=(2\,3)(4\,5)\cdots) and (P=(1+R)/2). The group (H=\langle R,K\rangle) fixes 0 and is dihedral of order (2m): (RK) is the single (m)-cycle on the alternating path (1,2,\ldots,m), and (R) reverses that cycle. More explicitly, the two alternating matchings on this path have product which visits the odd-numbered vertices increasingly and then the even-numbered vertices decreasingly (up to orientation and cyclic shift). Since (m\ge3), (R) is not a rotation. In particular (H) is transitive on (1,\ldots,m).

Let (a,b>0), and write
$$
 A_{a,b}=a(I+S)+bK=bK+2aSP .
$$
Set (t=2a/b), (T=S|_{PV}), (p_\pm=\dim(R_+\cap S_\pm)). For each (\epsilon\in\{+1,-1\}) define
$$
 W_\epsilon=R_+\cap K_{-\epsilon},\qquad
 T_\epsilon=\Pi_{W_\epsilon}S|_{W_\epsilon}.
$$
An empty space contributes no eigenvalues. All multiplicities below count eigenvalues with multiplicity.

**Theorem 1 (strict counts and crossing law).** In any finite-dimensional unitary representation,
$$
\begin{aligned}
 \#\{\lambda(A_{a,b})>b\}&=p_+-\#\{\lambda(T_+)\ge a/b\},\\
 \#\{\lambda(A_{a,b})<-b\}&=p_--\#\{\lambda(T_-)\le-a/b\},\\
 \operatorname{mult}(\epsilon b;A_{a,b})&=
 \dim(R_-\cap K_\epsilon)+
 \operatorname{mult}(\epsilon a/b;T_\epsilon).
\end{aligned}
$$
Moreover (mT_\epsilon) has integer eigenvalues: exactly the contents of removable boxes in the symmetric group branching rule, with the character multiplicities specified below. Thus the only possible changes of the strict counts or nonprotected threshold multiplicities at positive ratios (a/b) occur at (a/b=k/m) for integers (1\le k\le m), and all actual jumps are given by the content formula.

*Proof of the inertia equations.* Let (J_0:PV\hookrightarrow V) be inclusion and (B=K-\epsilon\,\mathrm{Id}_V). Form the Hermitian border
$$
 M=\begin{pmatrix}B&J_0\\J_0^*&-T/t\end{pmatrix}.
$$
Because (T^2=1), eliminating the invertible bottom block gives (B+tJ_0TJ_0^*=A_{a,b}/b-\epsilon I), so its inertia is the inertia of (M) minus that of (-T/t). Instead first eliminate (K_{-\epsilon}), on which (B=-2\epsilon I). Put (F=\Pi_{K_\epsilon}J_0); the remaining block is
$$
 \begin{pmatrix}0&F\\F^*&\epsilon J_0^*\Pi_{K_{-\epsilon}}J_0/2-T/t\end{pmatrix}
$$
on (K_\epsilon\oplus PV). Its null column space on (PV) is (\ker F=W_\epsilon). Let (r=\operatorname{rank}F=\dim PV-\dim W_\epsilon). Pair (\operatorname{ran}F) with (W_\epsilon^\perp\subset PV). The resulting invertible (2r\times2r) saddle block has inertia ((r,r,0)): after making the off-diagonal block the identity, a triangular congruence removes the lower-right block. The bottom-right block of its inverse is zero. Its elimination therefore leaves the compression of the lower-right block onto (W_\epsilon) unchanged, namely
$$
 \epsilon I_{W_\epsilon}/2-T_\epsilon/t.
$$
The unused part of (K_\epsilon) contributes (\dim K_\epsilon-r=\dim(R_-\cap K_\epsilon)) zeros. Taking positive counts for ε=+ and negative counts for ε=−, and subtracting the inertia of (-T/t), gives the equations, using (p_++p_-=\dim PV). The zero count gives the stated multiplicity. This proof also covers degenerate character spaces.

*Proof of the integer-content law.* A nonzero (W_\epsilon) is the isotypic space of the one-dimensional (H)-character (\eta_\epsilon(R)=1,\eta_\epsilon(K)=-\epsilon) (available iff ((-ε)^m=1)). For vectors (u,v\in W_\epsilon) and (h\in H), the real character factors cancel in
$$
 \langle u,hSh^{-1}v\rangle=\langle u,Sv\rangle.
$$
Averaging over (H), transitivity on (\{1,\dots,m\}) gives (T_\epsilon=\mathcal J|_{W_\epsilon}/m), where (\mathcal J=\sum_{i=1}^{m}(0\,i)). This is the Jucys–Murphy element for the last-added letter, after relabeling 0. It centralizes the stabilizer (S_m), so in particular preserves (W_\epsilon). By multiplicity-free branching, (V_\lambda\downarrow S_m=\bigoplus_{\mu=\lambda\setminus\square}V_\mu); the Jucys–Murphy element acts there by box content (c(\square)=\text{column}(\square)-\text{row}(\square)). Equivalently (\mathcal J) is the difference between the sums of all transpositions of (S_n) and (S_m), which act by the sums of box contents. Thus in (V_\lambda) the multiplicity of (c/m) in (T_\epsilon) is
$$
 M_{\lambda,\epsilon}(c)=\sum_{\substack{\mu=\lambda\setminus\square\\c(\square)=c}}
 \frac1{2m}\sum_{j=0}^{m-1}(-\epsilon)^j
 \big[\chi_\mu((RK)^j)+\chi_\mu(R(RK)^j)\big],
$$
with the convention that the inner multiplicity is zero when the character is unavailable. The (S_m) character values in the sum have explicit cycle types: rotations are order (d) with (m/d) cycles of length (d), (d\mid m); for odd (m) all reflections have one fixed point and ((m-1)/2) transpositions; for even (m), reflections with even (j) have two fixed points and ((m-2)/2) transpositions, and odd (j) have no fixed points. The rotation sum can be grouped by divisors, weighted by φ(d) and ((-ε)^{m/d}). This gives a purely character-arithmetic procedure without diagonalizing (A).

The protected multiplicity Δ_ε=dim(R_-∩K_ε) in (V_\lambda) is computed similarly with (S_n)-characters (now include the fixed letter 0), replacing the plus between rotation and reflection by minus, because the protected character has (R=-1,K=ε). Also
$$
 p_\pm=\frac{\dim V_\lambda+\chi_\lambda(R)\pm\chi_\lambda(S)\pm\chi_\lambda(I)}4 .
$$
For the regular representation, sum irreducible results with weights (f_\lambda=\dim V_\lambda). In particular (p_+=p_-=N/4). Writing (h_\epsilon=\dim W_\epsilon), we have (h_-=N/(2m)) and (h_+=\mathbf 1_{m\,\mathrm{even}}N/(2m)), and the regular protected multiplicities equal the respective (h_\epsilon).

**Ordinary corollary.** At (a=b=1), the extra threshold multiplicity can occur only when (T_\epsilon) has eigenvalue ε. By extremality of a compression of a self-adjoint involution this means (S w=\epsilon w) on (W_\epsilon), hence (I=S=\epsilon,K=-\epsilon). As the three original generators generate (S_n), this joint eigenspace is an (S_n) one-dimensional character space. The trivial character cannot meet the condition. The sign character meets it exactly at ε=− and (n\equiv2\pmod4). Consequently in the regular representation
$$
 \boxed{\#\{\lambda(A)>1\}=N/4,\qquad
 \#\{\lambda(A)<-1\}=N/4-\mathbf1_{n\equiv2\pmod4}.}
$$
Using the already known exact ±1 multiplicities, the count in ((-1,1)) is (N/2-(1+\mathbf1_{n\,\mathrm{odd}})N/(2(n-1))). The strict fractions and their weighted generalization, not the protected multiplicity result, are the contributions claimed here.

**Theorem 2 (symmetric quadratic pencil).** In the regular representation let (C=PKP|_{PV}) and (T=S|_{PV}). The characteristic polynomial is
$$
 \det(zI_N-A_{a,b})=\det_{N/2}\big[(z^2-b^2)I-2a(zI+bC)T\big]
 =\det(T)\det_{N/2}\big[(z^2-b^2)T-2azI-2abC\big].
$$
For (z\ne\pm b), use the rank-update determinant identity on (zI-bK), with inverse ((zI+bK)/(z^2-b^2)) and (\det(zI-bK)=(z^2-b^2)^{N/2}). The denominators cancel since (\dim PV=N/2); polynomial identity then holds everywhere. In the normalized (R)-pair basis, (C) is one-half the adjacency matrix of (N/(2m)) disjoint (m)-cycles: the (R/K) graph on each (H)-coset is an alternating (2m)-cycle and contracting all (R)-edges gives an (m)-cycle; each edge contributes (1/2) to the compression. (T) is a fixed-point-free matching of these pairs, as (S) commutes with (R) and (S\notin\{1,R\}). Thus the finite operator pencil is determined by a disjoint-cycle-plus-matching graph. This is a different reduction from individual irreducible diagonalization; it is not claimed to be a polynomial-in-(n) full-spectrum method.

For an irreducible instead retain the nonconstant prefactor ((z-b)^{\dim K_+-\dim PV}(z+b)^{\dim K_--\dim PV}), where negative exponents cancel algebraically in the characteristic polynomial.

**Boundary weights.** (b=0,a>0): (±2a) each have multiplicity (N/4), and 0 has multiplicity (N/2). (a=0,b>0): (±b) each have multiplicity (N/2). Both zero gives the zero operator. For positive unequal (I,S) weights the single-support reduction need not hold; no identical arithmetic law is asserted without proof.

**Verification.** The finite tests in `verify.py` are controls only. The theorem is analytic and all-size. They compare character branching to directly compressed integer star sums, and compare weighted strict and equality counts to an independent full characteristic-polynomial/Sturm calculation for small (n); numerical sanity checks are labeled separately. No coefficients were tuned to the controls.


An independent numerical control using the full literal adjacency matrices at n=4,5,6 also passed strict-inertia comparisons at five positive weight ratios per n and threshold sign. The analytic proof, rather than the numerical checks, establishes all-size validity.
