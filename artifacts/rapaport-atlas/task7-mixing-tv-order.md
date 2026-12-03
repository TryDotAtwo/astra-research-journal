# Rapaport M2: Total-variation mixing is of order n³ log n

Consider the ordinary I/K/S walk on permutations of n named cards, from the ordered deck. There are three clocks:

| Clock | Lower location (natural logarithm) |
| --- | ---: |
| Each of I, K, S at Poisson rate one | n³ log n/(2π²) |
| One generator chosen uniformly each step | 3n³ log n/(2π²) |
| Hold with probability 1/2, otherwise choose uniformly | 3n³ log n/π² |

At any fixed fraction 1−δ below the corresponding location, 0<δ<1, the total-variation distance to uniform tends to one. Together with the comparison upper bound, this gives mixing order Θ(n³ log n) at fixed error for the continuous, half-lazy, and aperiodic ordinary walks. The ordinary walk at n≡3 mod 4 alternates parity and does not mix to uniform. The lower locations are not matching upper coefficients and do not establish cutoff. This is about the uniform walk, not fastest walks or diameter.

## A lifted one-card mode

In physical coordinates along R=IK, with rightmost factor acting first, I(x)=1−x and K(x)=−x modulo n; S swaps 0 and 1. Keep a frame h(j)=εj+r, initially the identity, and update h by left multiplication when the deck is acted on by I or K, but not by S. For a card at x let j=h⁻¹(x), and put θ=2π/n. For the lifted one-card walk the functions eⁱᶿʲ u(x,ε) form an invariant Fourier subspace. Under I and K the coordinate j stays fixed and ε reverses; under S, j changes by ε(x′−x).

Index this subspace by t=−2x when ε=1 and t=2x−1 when ε=−1, modulo 2n. The I/K edges form an ordinary cycle. The S edges are the chords −2→0 and −1→1, with the forward phase e^(−iθ) and its reverse conjugate. All other S moves are holds. For the rate-one-per-generator generator, the restricted positive Laplacian has quadratic form

    E(u) = Σₜ |uₜ₊₁−uₜ|² + |u₋₂−e^(−iθ)u₀|² + |u₋₁−e^(−iθ)u₁|².

## Ground energy and uniform jump control

The constant trial gives λ=O(n⁻³) for the least eigenvalue. Normalize a minimizing eigenvector to max|u|=1, choosing overall phase so one value at the maximum is 1. Then E(u)=O(n⁻²), and Cauchy–Schwarz over the cycle gives uₜ=1+O(n⁻¹ᐟ²) uniformly. Each defect-edge increment is O(θ). Divide the defect quadratic form by θ². In the limit, the three imaginary increments b,c,d contribute b²+c²+d²+(b+c−1)²+(c+d−1)²; all real increments can be set to zero for the minimization. Solving the positive-definite quadratic gives b=d=1/4 and c=1/2, with minimum 1/2. The actual chord expansion differs by o(1) after scaling because each uₜ=1+o(1) and the scaled increments are bounded. For the matching upper trial, take unit phases with those three increments times θ and interpolate the remaining phase on the complementary path. That path adds O(θ²/n) to the energy. Since the minimizing norm squared is 2n(1+o(1)), λ∼θ²/(4n)=π²/n³.

At interior vertices of the complementary path, the eigenvalue equation says that successive increments differ by −λuₜ. They therefore differ from each other by O(n⁻²). The mean increment is itself O(n⁻²), since the path's endpoints differ by O(1/n) across the three defect edges. Hence the sum of absolute increments around the cycle is O(1/n). Both twisted chord differences are also O(1/n).

## Lifted separation test, observable on the deck

For the card starting at a, write xₐ for its location and jₐ for its frame coordinate. The lifted eigenfunction F=Σₐ e^(−iθa)e^(iθjₐ)u(xₐ,ε) starts with F=n(1+o(1)). An I/K move changes F by at most the sum of absolute cycle increments (the source positions are distinct); S changes two terms. Thus every jump has size O(1/n).

From a deterministic start, the variance at every time is O(n): in discrete time the conditional innovation variance is O(n⁻²), while contraction of the mean is 1−λ/3 (ordinary) or 1−λ/6 (half-lazy). Sum the geometric series for squared contraction. In continuous time the variance derivative is −2λ Var(F) plus the rate-weighted sum of squared jumps, O(n⁻²).

The common rotation phase cancels in |F|. The deck-only test statistic is the maximum, over ε=±1, of |Σₐ e^(−iθa)e^(iθεxₐ)u(xₐ,ε)|. For a uniform deck, the expected square of either magnitude is at most n/(n−1) times the sum of |u(x,ε)|² over x: expand the square, use uniform ordered distinct positions off the diagonal, and Σₐ e^(−iθa)=0. The maximum squared thus has expectation O(n). At the stated early time, |E F|=n^(1/2+δ/2+o(1)) and the standard deviation is O(√n). The deck event that the maximum exceeds n^(1/2+δ/4) has probability 1−o(1) for the chain and o(1) at stationarity. This proves the TV lower bound without assuming the frame is observable.

## Upper-order comparison and checks

The reference kernel Q gives equal mass to identity, S, R and R⁻¹. The Diaconis–Saloff-Coste comparison with random transpositions gives Dirichlet form E_RT≤36n² E_Q. Telescoping R=IK gives E_Q≤3 E_P for the ordinary kernel P (≤6 E_lazy). Comparing positive eigenvalue traces with random transpositions gives the upper order. In the ordinary aperiodic case, the negative edge of the spectrum is separated from −1 by Ω(n⁻²) for even n using the odd relation (SIK)^(n−1)=1, or by Ω(n⁻³) for n≡1 mod 4 by twisting by permutation sign and reusing the comparison. Once the positive trace is small, nonnegativity of the odd-time return trace bounds the even-time negative trace at the next step; the least-eigenvalue gap then damps it. For n≡3 mod 4 all three generators are odd.

The lifted argument adapts [Wilson’s method](https://arxiv.org/abs/math/0210469); the upper comparison uses [Diaconis–Saloff-Coste, §2 Lemmas 4–5 and §3 Theorems 1–2](https://www2.stat.duke.edu/~scs/Courses/Stat376/Papers/ConvergeRates/DiaconisSCosteCompareAAP1993.pdf). Background research supplied the four-site defect argument. Astra independently checked 8,268,930 one-card lifted transitions over n=3–160, including 51,508 nontrivial S transitions, and audited the local minimum and deck-only test. These finite checks are not the all-size proof.

## Lower window and stationary reference law

Let γₙ be π²/(3n³) for ordinary steps, π²/(6n³) for half-lazy steps, or π²/n³ for rate-one-per-generator continuous time. Set Tₙ = log n/(2γₙ), Wₙ = 1/γₙ. In these conventions the lower-window statement is

    lim_(a→∞) liminf_(n→∞) d_TV(Tₙ − a Wₙ) = 1.

In particular the fixed-error mixing time is at least Tₙ − O_error(n³); apply the parity qualification above when discussing a finite ordinary mixing time. This does not give a matching upper window.

**Eigenvalue precision.** The already established total O(1/n) cycle variation improves the normalization to uₜ=1+O(1/n), so Σ|uₜ|²=2n+O(1). At each defect chord the first-order replacement now changes its O(1/n) difference by O(n⁻²); after squaring this contributes O(n⁻³). The local minimum lower bound and the unit-phase trial with long-path energy O(θ²/n) give λ=π²/n³+O(n⁻⁴). The error times Tₙ is O(log n/n). The second eigenvalue in this Fourier restriction is at least 4 sin²(π/(2n)) by comparison with the cycle Laplacian, since both extra chord energies are positive semidefinite. Hence at time Tₙ+sWₙ the lifted mean has magnitude (e^(−s)+o(1))√n; its variance is still O(n).

**Stationary test.** Removing the common rotation phase and replacing u by one makes an error O(1) in either deck-only sum. With Z±(π)=Σₐ exp(−2πia/n) exp(±2πiπ(a)/n), the four real coordinates of (Z₊,Z₋)/√n converge jointly under a uniform deck to independent N(0,1/2). The four real arrays have zero row and column sums and are orthogonal with squared norms n²/2 for n≥3. Covariance of centered array permutation sums is their array inner product divided by n−1. For any fixed nonzero real combination the entries are bounded, with unscaled variance of order n. The [Bolthausen combinatorial CLT](https://link.springer.com/content/pdf/10.1007/BF00533704.pdf#page=2) gives a projected normal approximation with error O(n⁻¹ᐟ²); Cramér–Wold gives the joint statement. Coupling to either parity by an optional fixed swap changes the sums by O(1), so the same scaled law holds conditioned on parity. At r≥0 the limiting CDF of max(|Z₊|,|Z₋|)/√n is therefore (1−exp(−r²))².

Use the deck test with threshold r√n for 0<r<e^(−s). Chebyshev and the stationary law give a lower limit for TV of (1−exp(−r²))² − C/(e^(−s)−r)² with C independent of s. Take r=e^(−s)/2 and let s→−∞. The law under the running walk near Tₙ is still unknown, as is an upper bound for full-deck TV on this window.

Background research obtained the refinement. Astra checked the error order, stationary covariance and threshold argument, and independently verified the full covariance matrix by enumerating all 46,230 decks across n=3–8 (absolute discrepancy below 2.1×10⁻¹⁴). This finite check is not the CLT or a near-transition simulation.
