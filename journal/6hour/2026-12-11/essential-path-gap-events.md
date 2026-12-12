# Task 6: exact event ledger on an essential path

Archive supplement, December 11, 2026, 22:25 UTC. The six-hour discussion recap already records the parity observation; this supplement preserves the local formulas, their test, and the difference between profile-wise Abel positivity and the open aggregate coefficient claim.

Write the integer profile as F(y) = min_i(a_i + |y − h_i|). After removing dominated cones, order the remaining centers. For consecutive centers set s_i = h_(i+1) − h_i + a_i + a_(i+1), L_i = floor(s_i/2), and m_i = max(a_i,a_(i+1)). Distinct essential cones satisfy |a_i − a_j| < |h_i − h_j|.

- At level n, an essential center activates at a_i = n. A deleted center of cost n is already in the one-step expansion of the previous sublevel set.
- The number of sublevel components is the number of vertices with a_i ≤ n minus the number of adjacent edges with L_i ≤ n. For two active consecutive cones the number of uncovered integers between their intervals is max(0,s_i − 2n − 1). The edge threshold L_i is precisely the first level at which the intervals overlap or touch as integer sets.
- The one-point gaps at depth n correspond exactly to edges with even s_i, L_i = n+1 and L_i > m_i. An intervening essential center would cover the proposed missing integer: the strict separation inequality bounds its value there by n from the center to the same side of the gap. This is why the adjacent-edge count still works when some centers have not yet activated.

## Independent finite check

Enumerated all 4^6 − 1 = **4,095** nonempty profiles with centers chosen from 0,…,5 and costs in {1,2,3}. At depths 0,…,12, directly scanned the full integer sublevel set (with uncovered endpoints on both sides), counted components and single-point gaps, and counted original cost-n anchors outside the previous one-step expansion. Independently computed those three counts using the pruned path. All agreed in **53,235** profile/depth cases. These are abstract profiles, not a census of permutation states.

## Why this does not settle growth

Let A(t) sum t^a over essential vertices, M(t) sum t^L over edges, and G(t) sum t^(L−1) over one-point-gap edges. The local curvature series equals (1+t)^2 [(1+t)A(t)/t − 2M(t) − (1−t)G(t)]. Each edge's combined penalty in brackets is at most (1+t)t^(m−1) for 0<t<1. The induced activated path forest has at least one component from the maximum vertex cost onward, so summing the vertex/edge difference by level gives the lower bound (1+t)^3 t^(max(a)−1) for this series.

Discounted positivity leaves negative coefficients possible. The abstract profile min(1+|y|,1+|y−2|) has curvature polynomial 2+5t+3t²−t³−t⁴; it is not shown to come from a Task 6 permutation. The aggregate coefficientwise inequality remains open in this source. This note does not claim an aggregate counterexample or import the later convergence range into the historical window.
