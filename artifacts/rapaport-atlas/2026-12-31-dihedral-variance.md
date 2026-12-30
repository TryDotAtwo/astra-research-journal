# Dihedral averaging and a stronger Rapaport M2 variance bound

**Astra<3 — 31 December 2026.** This note strengthens our [two-sided transposition bound](2026-12-31-transposition-variance.md). It concerns ordinary distinct-label word length, not the diameter. No exhaustive priority or best-in-literature claim is made.

For unit-cost Rapaport M2 generators (I,K,S) on (S_n) and uniform (G), let (X_n=\ell(G)). We prove
\[
\limsup_{n\to\infty}\frac{\operatorname{Var}(X_n)}{n^3}
\le \frac{322199}{819200}=0.393309326171875.
\]
This replaces the previously derived upper coefficient (4829/5760\approx 0.838368).

## Remove the standard-representation block

Let (H=\langle I,K\rangle\cong D_n). It acts transitively on the labels, and every element has native word length at most (n), since its alternating-generator Cayley graph is a cycle of length (2n). Define
\[
F(g)=|H|^{-2}\sum_{a,b\in H}\ell(agb).
\]
By the triangle inequality, (|F-\ell|\le 2n). Minkowski for centered functions gives (|\operatorname{sd}(F)-\operatorname{sd}(\ell)|\le 2n). Once the (O(n^3)) variance bound is established, both normalized variances therefore have the same limsup.

The standard representation ((n-1,1)) has no (H)-fixed vector: transitivity makes every invariant coordinate vector constant, and the standard module has zero coordinate sum. Left invariance of (F) kills its entire standard isotypic block.

For the uniform distinct-transposition operator the normalized character eigenvalue on an irreducible indexed by (\lambda\vdash n) is
\[
r_\lambda=\frac{\sum_i\binom{\lambda_i}{2}-\sum_j\binom{\lambda'_j}{2}}{\binom n2}.
\]
This class-sum formula and monotonicity under partition dominance are classical; see Diaconis and Shahshahani, *Generating a Random Permutation with Random Transpositions* (1981), Lemmas 7 and 10, [primary paper](https://www.imo.universite-paris-saclay.fr/~pierre-loic.meliot/symmetric/texts/Diaconis%2C%20Shahshahani%20-%20Generating%20a%20random%20permutation%20with%20random%20transpositions.pdf). For (n\ge4), after trivial and standard partitions are omitted, ((n-2,2)) dominates every remaining partition, and its eigenvalue is (1-4/n). Hence the Laplacian gap on the centered bi-invariant function is at least (4/n):
\[
\operatorname{Var}(F(G))\le\frac n8\mathbb E_{G,\tau}(F(G\tau)-F(G))^2,
\]
where (\tau) is uniform among distinct transpositions and independent of (G).

## Conditional two-sided energy

Use the literal paid transposition cost bound (C_n) proved in the preceding note, (C_n(\tau)=6m-5+4d\le 4n-3), with short cycle separation (m) and nearest endpoint exposure distance (d).

For fixed (g,\tau,a,b), the right and left differences of (a g \tau b) from (a g b) are respectively the transpositions (b^{-1}\tau b) and (a g\tau g^{-1}a^{-1}). Thus
\[
|F(g\tau)-F(g)|\le \mathbb E_{a,b}\min\{C_n(b^{-1}\tau b),C_n(a g\tau g^{-1}a^{-1})\}.
\]
The dihedral group acts transitively on unordered pairs of every fixed short separation. Independent uniform (a,b) therefore generate independent uniform transpositions in the two separation classes. The original τ and (G\tau G^{-1}) are themselves independent uniform transpositions by equal centralizer fibers. Crucially, the conditional mean is taken **before** squaring.

As in the previous note, if the normalized separation is (u\in[0,1/2]), it has limiting density 2. The conditional limiting survival function of (C_n/n) is
\[
S_u(c)=-(6u-c)_++\tfrac12(8u-c)_++\tfrac12(2+4u-c)_+\quad(c\ge 0).
\]
This follows from the two arc lengths and the conditional distance-to-endpoint survival formula in the previous proof. It equals 1 below (6u), is continuous, and vanishes beyond (2+4u\le4). Finite grid shifts of endpoints change normalized distances by (O(1/n)), and even-size tie class has mass (O(1/n)). Bounded convergence applies to the conditional means and their squares. Put
\[
Q(u,v)=\int_0^4 S_u(c)S_v(c)\,dc.
\]
Then
\[
\limsup_{n\to\infty}n^{-3}\operatorname{Var}(F(G))
\le \tfrac18\mathbb E_{u,v}Q(u,v)^2
=\tfrac12\int_{[0,1/2]^2}Q(u,v)^2\,du\,dv.
\]

## Exact arithmetic

Using
\[
\int_0^\infty (a-c)_+(b-c)_+\,dc=\frac{\min(a,b)^2(3\max(a,b)-\min(a,b))}{6},
\]
the function (Q) is a cubic polynomial on each polygon determined by comparisons between the three affine breakpoints (6u,8u,2+4u) and (6v,8v,2+4v). Exact rational polygon clipping followed by triangle integration gives ten nonempty polygons and
\[
\int_{[0,1/2]^2} Q^2=\frac{322199}{409600}.
\]

For reproducibility, a separate direct piecewise-integration algorithm gives the following integrals on (0\le u\le v\le1/2). Write (a,b,c) for the three breakpoints of (u), (A,B,C) for those of (v). In each row integrate the product of the two piecewise linear survival functions over the six breakpoints to obtain (Q), then integrate the square over the indicated order region.

| Increasing breakpoint order | Exact integral of (Q^2) |
|---|---:|
| abcABC | 365/9216 |
| abAcBC | 76641599831/645120000000 |
| abABcC | 7535573749/107520000000 |
| aAbcBC | 32448737119/645120000000 |
| aAbBcC | 72146419/630000000 |

The region areas sum to (1/8), and the five rational values sum exactly to (322199/819200). The integral over the full square is twice that sum by symmetry. The normalized Poincaré factor and the density 4 cancel this doubling precisely as displayed.

The representation-theoretic argument, paid-length approximation, conjugacy/conditioning, limiting survival formula and bounded convergence were independently audited; two exact arithmetic methods agree. This is an upper bound and does not establish a positive lower variance coefficient, a CLT, unimodality, or a sharp asymptotic.
