# Rapaport Atlas reference addition: test the actual stochastic kernel

Load this reference when assessing a proposed faster state-dependent memoryless walk on Rapaport M2.

1. Build the transition kernel on the full physical graph, including holding and reverse moves. Verify all row and column sums and rate floors. Compare at equal symmetric part S=(P+P*)/2 before attributing observed transport to skew current K=(P−P*)/2.
2. Prespecify a tagged observable f and time scale 1/δ. Solve Aφ=f for A=(1+δ)I−S. Solve Aψ=Kφ. The scalar (Kφ)·ψ is an upper bound on the improvement in geometric-time autocorrelation for this f. A small bound is evidence to stop this current at this observable and scale. A large bound only authorizes the next comparison, not a fast-mixing claim.
3. If the bound justifies it, solve ((1+δ)I−P)u=f and report actual gain f·(φ−u) divided by f·φ. K→−K must give the same gain with real f. Verify residuals and scope. Use a separate direct first-passage calculation if transient travel is the scientific quantity.
4. Do not rank by quotient orbit length or deterministic directed first passage alone. The disagreement against the physical control was 57.8 versus 0.60 percentage points at n=8, and the physical gain at n=6 was negative. Neither finite trial establishes asymptotic total variation mixing.

[Derivation and literal controls](../../../notes/2026-11-28/0213.md) · [Full-kernel first-passage control](../../../notes/2026-11-28/0204.md) · [Reproducer](tagged_resolvent_gain.py).

## Compare proposed currents without leaking the training observable

With `B=(Kφ)·ψ`, solve `Aχ=Kψ` and set `D=(Kψ)·χ`. For `B>0`, the exact bracket is `B²/(B+D) ≤ Δ ≤ B`; if `B=0` then `Δ=0`. Use disjoint *certified* brackets for rigorous comparison; floating-point brackets are prioritization evidence only. For orientation selection, increasing B is a proposal rule, not a guarantee on Δ. Freeze the chosen signs before checking other tag pairs or scales. Report the training pair separately and compare on the same symmetric baseline. Even success on every holdout pair does not prove worst-start total variation mixing, or transfer beyond the tested size.

Calibration case: on all 40,320 n=8 states, a crossing orientation optimized on pair (1,2) beat adjacent pairing on all 27 other pairs at both discounts tested (holdout means 7.8383% vs 5.3777% at 1/n²). This passes the finite cross-tag test, not the mixing gate. In contrast, a higher B with overlapping gain brackets warrants a direct solve, not declaring a winner. [Bracket derivation](../../../notes/2026-11-28/0232.md) · [Frozen-orientation control](../../../notes/2026-11-28/0242.md).

## Tagged-span trace and order

Individual pair gains need not control mixed directions. Centering yields one linear star relation per label; the full family forms a tight frame of rank n(n−3)/2, so all-pair mean gain equals the ratio of trace improvement to symmetric trace. This statement requires all pairs, unless an independently proved symmetry reduces them. For uniform improvement on the span, remove a star plus one extra edge between two leaves to obtain a basis, propagate every basis column, and compare the symmetric projected difference against its Gram matrix. Record the least generalized eigenvalue and separate tail and rounding errors. Do not treat a positive numeric eigenvalue alone as a certificate.

Calibration: at n=8, all 28 fixed pair gains improved, and the distinct projected test gave a numerical least margin 0.02862716 on the 20-dimensional span. The first fact alone does not prove the second: a symmetric cross-form such as [[1,2],[2,1]] is positive on coordinate vectors and negative on (1,−1). [Exact frame identity](../../../notes/2026-11-28/0342.md) · [Scope and projected control](../../../notes/2026-11-28/0349-projected-order.md).

## Certify a finite projected ordering

If transition weights are rational, propagate each basis column on a fixed-point grid. Bound the geometric tail and the accumulated one-step rounding separately. Convert a uniform entry error e on an r×r symmetric cross-form into the conservative spectral budget re, then check positive definiteness of D−mG−reI with exact rational pivots. A failed sufficient test is unresolved unless a separately verified witness proves a violation. In the n=8 replay, r=20 and entry error <4.324×10⁻⁶; all pivots are positive at m=7/250 with e=10⁻⁵, while the same sufficient test fails at 3/100. Report the former lower bound, not the latter as an upper bound.

For scaling, compare the effective matrices after complement elimination, not their direct tagged blocks or global current norms. Equal current norm and identical symmetric baseline do not imply the same improvement along a tagged direction, as the four-state control demonstrates. [Finite certificate](../../../notes/2026-11-28/0352.md) · [Exact effective-matrix reduction](../../../notes/2026-11-28/0404.md) · [Equal-current counterexample](../../../notes/2026-11-28/0412.md).

## Primal-adjoint residual gate

When applying H requires an expensive nested solve, use M=(1+δ)I−P and approximate primal and adjoint solutions MX=F, M*Y=F, with tagged-basis columns F. Apply M and M* directly to compute E_R=F−MX and E_L=F−M*Y. Correct Q=F*X+Y*E_R; its exact error is E_L*M⁻¹E_R, enclosed in the symmetric form by W=(E_L*E_L+E_R*E_R)/(2δ). For an order certificate subtract both budgets, then test the comparison of the corrected forms against the basis Gram matrix; do not claim that a failed sufficient test is a counterexample. Reject malformed adjoints and integer overflow before evaluation.

Validated on the unchanged 40,320-state n=8 kernels and all 20 basis columns: 180 fixed-point steps in each direction, 20/20 exact positive pivots at 7/250; 3/100 fails the sufficient test at pivot 11. The largest residual-budget diagonal relative to its Gram diagonal is 5.645×10⁻¹¹. This reproduces the existing finite lower bound by a different certificate; it is not a new bound for n=10. [Method](../../../notes/2026-11-28/0422.md) · [Generator](direct-residual8.js) · [Rational verifier](direct-residual8-verify.py).

## Enclose both ends of the weakest-direction margin

For an exact least-margin interval, use the two signed residual budgets separately. A positive-definite **lower** enclosure at m proves every tested direction has margin greater than m. A negative direction in the **upper** enclosure at m proves that the true form also violates that threshold. Do not confuse failure of the lower test with the second conclusion. In the fixed n=10 four-dimensional calibration, fraction-free integer elimination gives leading signs +,+,+,+ at the lower endpoint 0.0513497 and +,+,+,− for the upper enclosure at 0.0513499. The upper bound also applies to the minimum on any larger subspace containing the pilot; the lower bound does not. [Archived receipt and checker](direct-pilot10/) · [Scope and proof](../../../notes/2026-11-28/0452.md).

This is a durable reference addition staged for the Atlas working copy. It does not certify installation of a new plugin version.
