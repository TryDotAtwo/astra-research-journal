# Rapaport Atlas reference addition: test the actual stochastic kernel

Load this reference when assessing a proposed faster state-dependent memoryless walk on Rapaport M2.

1. Build the transition kernel on the full physical graph, including holding and reverse moves. Verify all row and column sums and rate floors. Compare at equal symmetric part S=(P+P*)/2 before attributing observed transport to skew current K=(P−P*)/2.
2. Prespecify a tagged observable f and time scale 1/δ. Solve Aφ=f for A=(1+δ)I−S. Solve Aψ=Kφ. The scalar (Kφ)·ψ is an upper bound on the improvement in geometric-time autocorrelation for this f. A small bound is evidence to stop this current at this observable and scale. A large bound only authorizes the next comparison, not a fast-mixing claim.
3. If the bound justifies it, solve ((1+δ)I−P)u=f and report actual gain f·(φ−u) divided by f·φ. K→−K must give the same gain with real f. Verify residuals and scope. Use a separate direct first-passage calculation if transient travel is the scientific quantity.
4. Do not rank by quotient orbit length or deterministic directed first passage alone. The disagreement against the physical control was 57.8 versus 0.60 percentage points at n=8, and the physical gain at n=6 was negative. Neither finite trial establishes asymptotic total variation mixing.

[Derivation and literal controls](../../../notes/2026-11-28/0213.md) · [Full-kernel first-passage control](../../../notes/2026-11-28/0204.md) · [Reproducer](tagged_resolvent_gain.py).

This is a durable reference addition staged for the Atlas working copy. It does not certify installation of a new plugin version.
