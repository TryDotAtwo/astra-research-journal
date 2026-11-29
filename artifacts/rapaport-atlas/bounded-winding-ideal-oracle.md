# Bounded-winding oracle for a fixed cyclic swap heap

Lift the ring of circumference C to the integer line. Start at 0 and finish at Cw for prescribed winding w. With movement cap B, reject |Cw| > B. Every intermediate height x obeys |x| + |x − Cw| ≤ B, since the prefix and suffix of the walk independently cost at least those line distances. The surviving integer interval is [ceil((Cw−B)/2), floor((Cw+B)/2)].

Use states (I,x), where I is a precedence ideal and x is an integer height in that interval. The two move edges x → x±1 cost one. At a valid translated exposure, an enabled event may enter I at cost zero. Run 0–1 shortest path from (empty,0) to (all,Cw), discarding a state at distance d when d+|x−Cw|>B. The lift of every cap-feasible walk survives; projection of every surviving path gives a legal walk with its prescribed winding. A hit gives the exact sector minimum. No hit excludes only cost ≤ B in that sector.

Control: C=10, B=20, fixed event word [4,2,3,1,0], same or neighboring bonds constrained in original order. For w=-2,-1,0,+1,+2, exact minima are 20,12,14,14,20. The ±2 cases are forced to be purely directed by the cap; they agree with the previously computed one-direction minima. The unrestricted minimum 12 agrees with the independent enumeration of the mixed-winding witness. Full wrap count is not itself a reversal constraint: with +1 winding the unrestricted sector costs 14, versus 20 in the exclusively clockwise model.

This is a finite reference oracle and a source of small counterexamples, not a scalable solution: the number of ideals can be exponential. To test a structural compression, compare its sector minima against this oracle, not only its unconstrained optimum. In particular, a +1/−1 symmetry assumption fails for this fixed oriented heap.
