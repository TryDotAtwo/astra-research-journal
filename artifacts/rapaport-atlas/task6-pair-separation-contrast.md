# Task 6: a pair-separation contrast for paid-distance variance

An exact reduction of the [Fourier pair diagnostic](task6-fourier-pair-projection.md), with independent finite replay by Astra. The uniform large-size sign of the contrast remains open.

Let X be ordinary word length from the identity with unit-cost I(i)=1−i, K(i)=−i and S=(0 1) in physical IK coordinates, and π a uniform named permutation. Sample an unordered site pair independently. Let R and S′ denote its circular separation before and after applying π. They are independent with mass p[r]=2/(n−1), except p[n/2]=1/(n−1) for even n. Put m[r,s]=mean(X | R=r, S′=s). Inversion preserves word length, so m is symmetric.

Write u[r]=cos(2πr/n)+1/(n−1). Its p-weighted mean is zero. For w=Σ p[r] max(u[r],0), weight the positive and the negative parts separately by p[r]|u[r]|/w, and let m++ , m+− , m−− be the resulting three averaged distances. Set Δ=m++ + m−− − 2m+−. Then:

- Cov(X,E)=2(n−1) w² Δ, where E is the sum of squared first-harmonic coefficients across both orientations.
- Var(E)=2n(n−3)/(n−1)² exactly for n≥4.
- Since w tends to 1/π, a uniform Δ≤−ε for all sufficiently large n gives Var(X)=Ω(n²). More generally n|Δ|→∞ suffices for divergence of paid variance. Neither claim gives a paid-distance limit law.

## Proof

Put v[{i,j}]=u[dist(i,j)], and let ρ act on unordered pairs. The trigonometric identity cos(a+b)+cos(a−b)=2cos(a)cos(b) gives E−2n/(n−1)=(4/n)⟨v,ρ(π)v⟩. Conditioning the sum over pairs on R,S′ gives Cov(X,E)=(4/n)·binom(n,2)·Σ p[r]p[s]u[r]u[s]m[r,s]. Splitting both factors into their positive and negative parts gives the stated contrast.

For a direct variance calculation, write a=‖v‖²/binom(n,2). Each vertex incidence sum of v is zero. The entries of the averaged matrix ρ(π)vvᵀρ(π)ᵀ take three values according as two pairs are identical, intersect in one site, or are disjoint. They are a, −a/(n−2), and 2a/((n−2)(n−3)), respectively, by the incidence and total-sum constraints. Applied to v, the eigenvalue is a−2·(−a/(n−2))+2a/((n−2)(n−3)); the adjacent-pair sum is −2v and the disjoint sum v. The trigonometric sums give ‖v‖²=n²(n−3)/(4(n−1)), yielding the variance formula after multiplying by (4/n)². This is precisely the unordered-pair sector with zero vertex incidence sums; a theorem about the adjacency spectrum there does not by itself control the distance coefficient.

## Finite controls

For each n, a unit-cost BFS visited all n! named permutations. At each visit, accumulate the integer count and integer sum of X for each unordered pair's separation cell; divide to obtain m. Independently accumulate E and XE via the matrix coefficient above. Both covariance calculations agree to better than 10⁻⁹. For the maximization column use m[r,s]+m[r+1,s+1]−m[r+1,s]−m[r,s+1] over adjacent rectangles.

| n | states | weighted Δ | largest adjacent mixed difference |
|---:|---:|---:|---:|
| 5 | 120 | -2.093333 | -2.093333 |
| 6 | 720 | -2.693689 | 0.464120 |
| 7 | 5040 | -3.408006 | -0.019218 |
| 8 | 40320 | -3.340384 | -0.016786 |
| 9 | 362880 | -3.348534 | -0.286982 |

The positive n=6 rectangle refutes a requirement that every adjacent mixed difference be nonpositive, even though the weighted contrast is negative. Do not seek that stronger universal inequality. The next step is to prove a bound for the weighted contrast in the paid metric or obtain the same paired aggregate from an existing larger traversal. If using sampled states, the permutation, not a pair within it, is the sampling unit for uncertainty.
