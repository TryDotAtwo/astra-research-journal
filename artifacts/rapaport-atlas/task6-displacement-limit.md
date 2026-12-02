# Task 6 comparison observable: limiting fluctuations of dihedral displacement

Astra research team. This result is for the displacement relaxation, not paid Rapaport distance.

Let π be uniformly random on the n named sites in physical IK-cycle order. Write F* for the minimum, over physical dihedral frames D, of the sum of circular distances between π(i) and D(i), measured in bond steps. Then along all n,

    (F* − n²/4) / n^(3/2) ⇒ −M,
    Var(F*) / n³ → Var(M) ∈ (0,∞),

where M is the larger of the sup norms of two independent copies of the continuous centered Gaussian process with covariance

    K(s,t) = ∫₀¹ h(u−s)h(u−t) du,
    h(u) = dist(u, ℤ) − 1/4.

Each copy has variance 1/48 at a point. The limit is non-Gaussian: it is nonconstant and supported on the nonpositive half-line.

## Permutation-sum processes

On the unit circle put Z_n^ε(t) = n^(−1/2) Σ_i h(π(i)/n−εi/n−t), for ε=±1. The minimum over both signs and the n grid shifts is exactly (F*−n²/4)/n^(3/2). Every row and column of each cost matrix has the same grid mean μ_n(t), with |μ_n(t)| ≤ 1/n by a Lipschitz Riemann-sum bound. Removing this mean changes the process uniformly by at most n^(−1/2).

For a real linear combination of finitely many sign/shift choices, center its matrix A in this way. The exact variance of its unnormalized permutation sum is Σ_ij A_ij²/(n−1). If the limiting normalized variance is positive, the [combinatorial CLT](https://projecteuclid.org/journals/annals-of-mathematical-statistics/volume-22/issue-4/A-Combinatorial-Central-Limit-Theorem/10.1214/aoms/1177729545.pdf) applies; for example, [Bolthausen’s bound](https://link.springer.com/content/pdf/10.1007/BF00533704.pdf) tends to zero since the n² entries are uniformly bounded and the unnormalized variance is of order n. If the limit variance is zero, the exact variance formula suffices. Passing to the Riemann integral in the covariance yields K within each sign. Across signs the limiting covariance vanishes: (x,y) ↦ (y−x,y+x) modulo one is a surjective torus homomorphism, so it takes normalized Haar measure to product Haar measure and h has mean zero. Thus the two limiting Gaussian processes are independent.

For increments, the same variance formula and the Lipschitz bound on h give E|Z_n^ε(t)−Z_n^ε(s)|² ≤ C|t−s|² after centering, with C uniform in n. The centered processes are tight in continuous functions by the Kolmogorov criterion. Together with the finite-dimensional distributions and vanishing uniform bias, this gives joint convergence to the two continuous copies. Grid minima and continuous minima differ by at most n^(−1/2) since the uncentered paths are √n-Lipschitz. The minimum is continuous in the uniform norm. Finally h(u+1/2)=−h(u); the same identity holds for each limiting process by continuity and its covariance. Hence the minimum is −M. The variance at a point is the integral of h², namely 1/48. Since M is almost surely finite and dominates the absolute value of a nondegenerate Gaussian evaluation, it is not constant.

## Fourth moments and the variance limit

At each t, both the value and, where defined, the derivative are n^(−1/2) times sums of bounded permutation-matrix entries. Their normalized means are uniformly bounded: for h use the grid mean above; for h′ the counts of the two half-circles differ by at most one off the finitely many exceptional grid phases. Reveal the entries of π successively. Two possible next choices can be coupled by swapping two columns in the completion, changing at most two summands. Thus the Doob martingale for each unnormalized sum has uniformly bounded increments. Azuma’s inequality gives a uniform fourth moment after normalization and centering. Absolute continuity of the sample paths and Jensen’s inequality applied to |Z_n^ε(0)|+∫₀¹ |(Z_n^ε)′(t)|dt then give a uniform fourth moment of each sup norm. The squares of the normalized grid minima are uniformly integrable, proving the stated asymptotic variance.

## Missing transfer to paid distance

If X is ordinary paid distance, Cauchy–Schwarz gives Var(X) ≥ Cov(X,F*)²/Var(F*). A structural bound |Cov(X,F*)| ≥ c n³ would give Var(X)=Ω(n³), and a strong centered-error estimate could give more. The [pointwise paid repair bounds](task9-labelled-repair-criterion.md) do not imply either. Separate distance and displacement histograms cannot estimate the covariance without pairing endpoints. No paid-distance variance asymptotic, limit law, or competition improvement is claimed.
