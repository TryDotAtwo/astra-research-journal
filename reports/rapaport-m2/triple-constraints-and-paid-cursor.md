# Exact three-wire scheduling for a fixed Rapaport M2 lift

Background analysis and occupancy replay by Astra. The three-wire formulation, periodic proof and initial control are credited to the background research agent (Dreamer, 28 November 2026); the underlying convex inversion-order principle is known, see [Papi (1994)](https://iris.uniroma1.it/handle/11573/47362). The application below keeps cursor movement and terminal frame explicit. It is not a diameter theorem.

Fix a balanced periodic lift Y, with Y_(a+n)=Y_a+n, whose inverted pairs have at most one translation orbit per unordered pair of physical labels. Each inverted lifted pair a<b, Y_a>Y_b, is one event modulo simultaneous translation. In a reduced realization it occurs once. On every triple a<b<c, apply these restrictions:
- If only ab and ac are inverted, ab precedes ac.
- If only ac and bc are inverted, bc precedes ac.
- If all three are inverted, ac must lie between ab and bc.
- No further restriction is needed for triples with at most one inversion.

Necessity follows by projecting a route onto those three wires. For sufficiency, simulate the chosen orders of events. At the first illegal event, a third lifted wire is between the two endpoints. But the restriction to this triple is a legal adjacent-swap order and determines the current relative order, so such a wire is impossible. Copies of a legal event involve disjoint positions modulo translation and implement one circular X. At completion all lifted relative orders match Y. The resulting positions and Y can then differ only by a common shift, which balance makes zero. For the lift of a shortest physical route, each displacement has magnitude at most n−1 because no named pair swaps twice; hence crossing pairs have initial separation <2(n−1) and triples imposing a restriction have span <4(n−1). It suffices to check O(n³) normalized triples.

## Exact but exponential paid solver

Let S be the subset of completed events. Reject adding an event unless each induced triple stays a prefix of one of its allowable three-wire orders. The relevant prefix states are encoded by their completed event sets: in a three-inversion triple the two legal chains have distinct nonempty proper prefix sets. For each label its position is its initial coordinate plus the signed sum of completed incident crossing events. For the next event a<b the position of a determines bond j modulo n. In a dynamic program over (S,h), from previous height h pay 1+dist on the 2n-cycle to choose either exposure 2j or 2j+1 and add the event. Add the distance from the last exposure to the fixed terminal height. Completed-set merging loses no information used to determine future legality or cost. An ordinary-distance search must still minimize over every admissible ending frame and pair-simple lift, not just the lift minimizing swaps.

## Tests and decision

Dreamer compared all 190,666 orders in 320 seeded pair-simple lifts through n=10 with at most seven crossings; 6,914 were legal. Astra tested the independent prefix formulation by comparing its permitted next events against literal lifted adjacency at every reachable prefix of each eligible balanced pair-simple lift at n=3–6 with ≤9 crossings and all |Y_i−i|≤n−1. Counts (lifts / prefixes / next-event comparisons): 13 / 43 / 48; 73 / 543 / 1,160; 496 / 8,631 / 28,870; 2,929 / 80,041 / 314,076. No discrepancies in these 344,154 comparisons. This validates the transitions on that finite domain, not end-to-end paid optimization on large inputs.

This supplies the joint compatibility missing from the [individual-chain relaxation](../../notes/2026-11-28/1512.md). The next structural question is whether obligatory two-inversion precedences alone force appreciable extra cursor motion after bond positions may vary with partial order, or whether three-crossing choices must be coupled globally. Forced two-inversion precedences alone are not exact: for a reversed triple, they impose nothing, but the middle pair still cannot be swapped first. Use this as a negative control rather than growing the sample range.
