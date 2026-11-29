# Exact winding cost for a fixed cyclic exposure trace

**Scope.** Fix the chronological order of swap events and one cyclic cursor phase for each event. Fix the lifted start and end, and assume that between events the cursor can move by either unit step on the cyclic phase graph, with no intermediate requirements. Each prescribed event must be legal at its phase, must leave the cursor phase unchanged, and its legality must not depend on the lift. This prices cursor motion; add the fixed number of swaps separately. It does not choose the swap order, phases, or winding.

Let the cycle have period P, and write d_i in {0,...,P-1} for the forward residue difference for each consecutive phase pair, including initial and terminal segments. Let D=sum d_i, and K=(end_lift-start_lift-D)/P. If K is not integral, the lifts and endpoint phases are inconsistent. Write d_(j) for the residues in decreasing order. The exact movement cost is

    D + P*|K| - 2*sum_{j=1}^{min(max(0,-K),number_of_segments)} d_(j).

**Proof and witness.** The signed displacement of segment i is d_i+P k_i, and any integer allocation with sum k_i=K is attained by concatenating monotone signed segments. If two k_i have opposite signs, decrement the positive one and increment the negative one. The positive segment saves exactly P, and the other changes by at most P, by the triangle inequality. Thus there is an optimum whose k_i all have the sign of K (zero is allowed). Positive units all cost P. For negative units, the first unit on segment i costs P-2d_i relative to k_i=0; every additional unit costs P. Assign first units to the largest d_i, then assign any excess anywhere. This yields both the minimum and a reconstructible cursor route. For example, P=10, residues (2,8,7), K=-2 select displacements (2,-2,-3); the paid movement is 7, not the 13 obtained by independently choosing forward representatives and then changing the wrong pair.

With sorting the cost is O(s log s) for s segments; residues admit a histogram in O(s+P), or one order-statistic selection for one K. The same histogram prices all windings for this **fixed** exposure trace. The cyclic local-order obstruction is a separate legality check, not a way to select an optimal trace. No new diameter bound or competition score is claimed.

**Control.** 3,000 deterministic random instances, periods 2–12, 1–4 segments, K between -6 and 6; formula and reconstructed cost agreed with exhaustive allocation within the same-sign domain. The exchange argument above extends that domain to all integer allocations.
