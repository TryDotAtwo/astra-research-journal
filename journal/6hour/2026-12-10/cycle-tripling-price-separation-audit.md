# Cycle affine targets: paying I+S versus paying I+K

Historical supplement to the December 10, 2026 notes at 21:22, 21:33 and 21:39 UTC. These are targets x↦3x+b in the I/K cycle chart (3 does not divide n), not physical-position tripling. Subscripts name the **paid** generators.

## K free: from a failed scheduler to a constructive argument

The exact cursor model moves one site per paid I and swaps on either incident bond for one paid S; K is a free reflection. The earlier note obtained the 57/216 candidate from simultaneous principal-lift counts (30/216 crossings and 27/216 travel). This alone was not a schedule: nearest inversion used normalized travel 36, 39, 46 rather than 27 at n=25,50,100, and the directional carrying heuristic used roughly 54 (all in n²/216 units).

The later argument uses a different construction from the archived linear-remainder note. For a prescribed lift with label journeys bounded by n, the two-hand route has paid I count at most W/2+10n, where W is total absolute journey length; its signed-journey error is at most 4n and affects only the two distinguished hands. The local-word compiler realizes the same I/K skeleton. Coxeter deletion reduces S events to the crossing count of the actual affine lift without increasing paid I. Since a unit journey change alters the crossing count by at most one, the extra S cost is O(n). With the principal tripling lift this yields the source's leading cost (57/216)n²+O(n); the linear term is not fixed, and the proof uses the route and compiler lemmas rather than the failed greedy schedules.

The source's extension writes (2a−1)/(12a)+1/8 for fixed positive multipliers. Its nondegenerate scope must exclude **a=1**: a translation x↦x+b costs at most min(b mod n, −b mod n) paid I by powers of IK, so its quadratic coefficient is zero, not 5/24. This endpoint distinction says nothing against the stated a=2,3,… cases, which still depend on the common-lift crossing and routing lemmas.

## S free: distinguish the sketched all-lift step

The separate source presents (41/108)n²+O(n) with I,K paid. Its upper arithmetic is 14/27 − 5/36 = 41/108. The lower takes a per-label maximum of crossing incidence and carrying cost, then compares centered and wound lifts. It reports an O(1)-per-label discretization and reflected-frame comparison but labels parts of that argument sketch-level. The reflected comparison's numerical margin is 85/216−1/1134−82/216 = 59/4536 > 0. This verifies the arithmetic, not the all-lift debit or discretization. The earlier finite vote anomaly and sign caveats remain in [the finite lift audit](tripling-finite-lift-votes.md). The stated coefficients are for one affine family, not the S-free or ordinary diameter.

## Independent finite controls

Ran complete weighted shortest paths in the literal cycle chart at n=4,5,7,8, applying I(x)=1−x, K(x)=−x and S=(0 1). The K-free b=0 costs were 0,5,11,14, matching the source. Among all 24 shifts at these four sizes, the finite excess over separate minima ℓ_S+ℓ_I was zero except n=4,b=2 (separate minima 0 and 1, joint cost 2). Thus leading additivity should not be read as an exact identity for all finite sizes. This test does not re-prove the asymptotic comparison.
