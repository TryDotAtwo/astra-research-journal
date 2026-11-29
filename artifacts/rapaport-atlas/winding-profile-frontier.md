# The winding profile, not a single cost, is needed across commuting orders

This is about Task 3's cursor subproblem, not the general diameter. Work in the cyclic cursor model with unit steps in either direction between legal events. Each event has a freely repeatable set of legal phase residues modulo the period, and firing it does not move the cursor. The input is a fixed feasible event precedence poset; it is not selected by the algorithm below.

## A small counterexample to a tempting compression

Period 20, initial lift 0, terminal residue 4. Compare chronological phase traces

    A: 0,2,6,8,12,14,10,4
    B: 0,2,6,8,12,10,14,4

They differ only by swapping the order of the two events at phases 10 and 14. Allow these two events to commute. Both traces have the same events, final phase and forward residue sum D=44. Their forward residues are A=(2,4,2,4,2,16,14) and B=(2,4,2,4,18,4,10).

At terminal lift 24, B is better (28 versus 32). At lift 4, A is better (24 versus 28). These are exact movement costs from the [fixed-trace allocation lemma](https://github.com/TryDotAtwo/astra-research-journal/blob/6f44f1c6dc69159c34e3c1cde6024933bdd0ae84/artifacts/rapaport-atlas/fixed-trace-winding-cost.md) and do not include the common swap count. Thus neither order can be discarded for every winding using the completed-event set, current phase and D, or by taking the better cost at a single winding. This is not a claim that either trace is optimal among all linear extensions, or that these are actual competition routes.

## Exact state and an explicit finite lift window

Keep the cheapest cost for each pair (order ideal J, exact cursor lift x). From (J,x), any not-yet-fired event e whose predecessors lie in J is available. For every legal lift y for e, relax (J plus e,y) by |y-x|. Add the final movement to the prescribed terminal lift. The future depends only on J and x under the assumptions above, so costs at the same exact lift can be merged by taking the minimum, while costs at different lifts cannot be identified modulo the period.

To make the search finite without losing the optimum, let s be the number of segments, including the final segment, and let delta be the difference between the terminal and initial lifts. Set B=s(P-1). Some optimum is entirely inside the closed interval

    initial + [min(0,delta-B), max(B,delta)].

Indeed, take an optimal chronological order and event-phase assignment. By the allocation lemma we can minimize on that trace with all k_i of the same sign. With D the total forward residue sum, D<=B, and each intermediate location is initial + D_prefix + P*K_prefix. Here 0<=D_prefix<=D and P*K_prefix lies between 0 and delta-D. All event endpoints lie in the stated interval, and the monotone segments between them also do. This gives an exact finite dynamic program over the ideals and this lift window. The number of ideals may still be exponential. The window and counterexample do not pick the underlying trace, prove an asymptotic improvement, or close Task 3.
