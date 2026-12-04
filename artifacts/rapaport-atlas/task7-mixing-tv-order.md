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

## All fixed state-independent weights

Let a,b,c be the probabilities of I,K,S, respectively, and hold with the remaining probability. They may depend on n. For a,b,c>0 put κ=(1/(2a)+1/b+1/(2c))⁻¹. The least eigenvalue of Id−P in the lifted first Fourier block is (2π²κ/n³)(1+O(1/n)), with an absolute relative-error constant. From identity, TV tends to one at any fixed fraction below T=n³ log n/(4π²κ), uniformly in the chosen weight sequence. There is also a one-sided window W=n³/(2π²κ): the successive lower limit at T−sW tends to one as s→∞.

**Energy.** The short ordinary path on sites −2,−1,0,1 has weights a,b,a, and both twisted chords have weight c. Its phase energy at angular scale θ=2π/n has minimum κθ²: symmetrizing the two exterior phase increments gives 2ax²+by²+2c(x+y−1)², minimized at x=κ/(2a), y=κ/b and 1−x−y=κ/(2c). Close the unit-phase trial along the long path using increments proportional to inverse weights. With m=min(a,b), the long path resistance R=(n−2)/a+(n−1)/b is Ω(n/m), and κ≤2m. Its energy is at most θ²(2x+y)²/R=O(κθ²/n). The trial norm squared is 2n.

**Uniform current estimate.** Normalize the minimizing vector by max|u|=1. The trial bounds its energy by O(κ/n²). The endpoints of the long path differ by at most O(√(κ/m)/n), by the three short ordinary edges. On the long path the current J_t=w_t(u_{t+1}−u_t) changes by at most λ at adjacent interior sites. Therefore the current diameter is O(κ/n²). Its resistance-weighted mean equals the endpoint difference divided by R and is O(√(κm)/n²). Every current is consequently O(√(κm)/n²), using κ≤2m. For each type w=a,b, the sum of long-path absolute increments is O(√(κm)/(wn)); the short edges contribute O(√(κ/w)/n). Thus w times the squared sum of increments of type w is O(κ/n²). The weighted square of the sum of the two chord differences obeys the same bound directly by the energy. The ordinary variation is O(1/n). After an overall rotation, u=1+O(1/n) uniformly. Writing u in polar form, each local edge energy is at least (1−O(1/n)) times its squared phase discrepancy, including the θ offsets of the chords. Minimizing those discrepancies gives the matching lower energy (1−O(1/n))κθ². Divide by the norm squared 2n+O(1).

**Deck test.** At a fixed orientation, an I or K move uses each matching edge once across the named cards; S uses the two changed terms. Hence the conditional squared innovation is O(κ/n²). The same geometric variance sum as above divides by 1−(1−λ)²=Θ(κ/n³), yielding O(n) uniformly even as a weight vanishes. The observable maximum over orientations and its stationary O(n) second moment are unchanged. The mean contracts by 1−λ from n+O(1); Chebyshev gives the lower claim and window. With a zero weight the remaining moves generate a proper subgroup for large n: I,K give the dihedral group of the cycle; I,S commute; (KS)² is the product of two transpositions sharing a site, so the subgroup generated by K,S has size at most 12. These cases do not mix to full uniform.

**What is optimized.** Among fixed state-independent choices the best possible mixing *order* remains Θ(n³ log n), since the equal-weight half-lazy walk attains that order. Cauchy–Schwarz minimizes this test's lower coefficient at (a,b,c)=(1,√2,1)/(2+√2) with no holding, giving (1+√2)²/(4π²)≈0.147636 instead of 0.151982 for the ordinary uniform choice. This optimizes the lower-bound test only; it does not identify the fastest actual walk, prove cutoff, or cover state-dependent or time-varying schedules. Periodic choices can fail to mix.

Background research supplied the weighted extension. Astra independently verified the cycle edge types on 51,496 transitions for n=4–160 and checked the local energy and long-path trial on relative weights spanning twelve orders of magnitude. The uniform estimates, not the finite checks, justify the vanishing-rate conclusion.

**Continuous-time corollary.** For independent Poisson clocks of rates a,b,c (normalized a+b+c≤1), the same eigenvalue and weighted squared jumps give the continuous-time lower bound: replace the discrete contraction by e^(−λt) and divide the variance forcing bound by 2λ. The weighted Dirichlet form dominates m=min(a,b,c) times the unit-rate form. Eigenvalue min-max and the transitive return-trace bound give O(n³ log n/m) at fixed error by the existing continuous-time comparison. Since m/2≤κ≤2m, the weighted continuous-time order is Θ(n³ log n/κ), with order constants uniform over positive weights. This does not give a matching leading constant. For discrete steps the possibility of negative eigenvalues means that this argument alone does not give the same upper bound.

**Discrete-time upper order and parity.** Write h=1−a−b−c and Q=(I+K+S)/3, where the three symbols in Q denote the transition operators. Let Id denote the identity operator. For eigenvalues μ∈(0,1) of P, μ^(2t)≤exp(−2t(1−μ)). By min-max for Id−P≥3m(Id−Q), their nonstationary sum is small once t=O(n³ log n/m), using the continuous-time bound above. For n not congruent to 3 mod 4, Id+P=2h Id + Σ_g p_g(Id+g)≥3m(Id+Q) by positive semidefiniteness of every summand. The uniform lower edge bound above gives 1+μ_min(P)=Ω(m/n³). At an odd return time after the positive trace is small, entrywise nonnegativity on the diagonal implies that the negative absolute trace is at most 1 plus the positive trace. The negative trace at the next even time is no larger, and an additional O(n³/m) steps damps it to the desired fixed error. This gives Θ(n³ log n/κ) at fixed error in these residue classes, since m and κ are comparable.

For n≡3 mod 4, multiplication by permutation sign instead conjugates P to 2h Id−P. Each negative μ pairs with the positive 2h−μ≥|μ|; the only negative eigenvalue paired with the stationary 1 is 2h−1, if h<1/2, by irreducibility. The return-trace bound is then at most twice the positive nonstationary bound plus (1−2h)^(2t) when h<1/2. For h≥1/2 there is no negative spectrum. The parity observable itself gives TV≥|1−2h|^t/2, so if h is small the additional time of order 1/h is necessary. For fixed error strictly below 1/2 the resulting order is Θ(n³ log n/κ + 1/h), uniformly for positive move weights and h>0; h=0 is periodic. These upper orders do not identify the leading constants or the fastest weights.

## Clock-dependent schedules

With charged holds and preset move choices, an [exact scheduled shuffle](task7-scheduled-perfect-shuffle.md) reaches uniformity in 3·binom(n,2)−2 slots. A reachable-support lower bound rules out o(n²) slots even for adaptive policies. This is a separate model from fixed probabilities and does not settle their cutoff.
