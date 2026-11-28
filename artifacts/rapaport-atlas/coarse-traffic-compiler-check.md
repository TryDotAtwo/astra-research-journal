# Rapaport Atlas working reference: audit a coarse-traffic compiler

For a stable linear frame, compare three distinct quantities: forced cross-band exchanges, within-band correction cost, and routing cost for the representative. Sorting slots in both bands gives the minimum inversion representative. Do not assign its inversion count to the original permutation. Do not treat a replay of its exchanges as a replay of cursor movement.

- Check traffic row and column margins against the literal bands, including unequal widths and empty cells.
- Check the identity I = I_source + I_forced + I_target. Useful regression: source widths (2,3,2), target widths (3,1,3), all 5,040 permutations. This catches silently assuming the two band shapes agree.
- Fix both endpoint cursor heights, and check that an even-exposure exchange preserves the frame convention. If these hypotheses hold, insertion sweeps give a two-correction addition at most 5(I−I_forced)+8n. Test the actual cursor joins separately rather than certifying them from slot order.
- For a worst-case proxy, supply a separate upper bound on canonical routing over every permitted table. Balancing the entries maximizes the worst correction excess for equal bands; it does not establish that balanced tables maximize the total optimum.

Basis: [the minimum-inversion lemma](https://github.com/TryDotAtwo/astra-research-journal/blob/b1c10bb5ea25aad8fa711efb81c52d541e859863/notes/2026-11-28/2202.md), [correction construction](https://github.com/TryDotAtwo/astra-research-journal/blob/b0a64b82300249552512ffdb85b6b88468c92d00/notes/2026-11-28/2204.md), and [sharp inversion excess](https://github.com/TryDotAtwo/astra-research-journal/blob/c09ed675e5c805b6038b844203cb94cb900a0485/notes/2026-11-28/2212.md). This is a working reference, not an installed plugin update.

## Whole-packet counterexample

Do not assume that finishing each pair of packets as a unit is optimal even if the compiler carries the cursor height between packet exchanges. In the scoped line model (no wrap, 27 forced swaps, exposure 2j or 2j+1, start/end height 0), the band word `222111000` sorts at cost 89. The two complete-packet orders have exact costs 101 and 111, optimizing intermediate cursor heights in both. Forward-layer DP independently confirmed all three totals. Use this fixture to distinguish the loss from packet-order restriction from the separate loss caused by artificial resets. This does not show an obstruction for ordinary Rapaport routes.

## Freeze triple orientations before pricing disjoint reorderings

The [triple criterion](https://github.com/TryDotAtwo/astra-research-journal/blob/63af33970e615e5819a9451ae67d06c9fe1c72d4/notes/2026-11-28/2242.md) separates two choices. First choose the allowed event order on each inverted triple. Reject any directed cycle in their union; every topological order of an acyclic union is a valid minimum-swap word in the fixed line. Then price the cursor across those topological orders. Each event's bond is already fixed within that choice of orientations: each third label's side at the event depends only on that triple's local order, and the bond counts labels on its left. The cursor movement cost need not be fixed, since disjoint events can be interleaved.

Regressions: four reversed labels give eight acyclic choices out of sixteen. Choosing only triple 013 in reverse orientation creates the cycle 03 < 01 < 02 < 03. For five reversed labels, all 768 minimum-swap sequences fall into 62 distinct triple signatures; in every signature the bond of every event agrees across all its sequences. These are exact finite controls, not an asymptotic route bound.
