# Size 17: rooted color-quotient certificates and ordinary upper-bound provenance

Two standalone revisions in the recovered period concern the ordinary S/I/K costs and identity-based coloring root. They are for different quotients of S₁₇ and report different kinds of upper certificate.

| Labels merged | Reported maximum distance from solved coloring | Upper evidence in the revision | Lower evidence in the revision |
|---|---:|---|---|
| {14,15,16}, Dec 10 07:40 UTC | 149 | Direct budget-149 campaign: 59,281,238,016,000 colorings assigned, 265,095 rank ranges, 11,440 masks; archive claims complete coverage | One orbit with all six labelings ruled out at cap 148 and a length-149 witness |
| {15,16}, Dec 11 05:25 UTC | 151 | Inherited from an ordinary budget-151 campaign said to cover all 17!, with 997,423 ranges and 24,310 masks; no separate pair campaign at 151 | Both labelings ruled out at cap 150; one length-151 witness |

The pair campaigns at budgets 149 and 150 stopped with counterexamples at reported coverages of 19.44% and 50.85%. In this use a counterexample suffices to refute the budget; those runs were not exhaustive upper certificates. The 151 exact pair claim hinges on the particular ordinary 151 coverage receipt, unlike the triple claim. The later [live-task interval](../../../notes/2026-12-12/1130.md) was [151,172]. The two sources must not be silently merged: reconciling the old ordinary 151 certificate with the live task needs the actual manifest, common generator/target conventions and an independent coverage audit. This entry did not rerun either exclusion or check all receipt ranges.

**Independent checks performed here.** Literal position swaps replay both archived words from the fully labeled identity to their specified mates in 149 and 151 moves respectively; the reversed words sort. These are upper witnesses for the named colorings only. Full BFS at n=7 additionally verifies that the rooted eccentricity depends on which labels are merged in the identity root: merging {0,1} gives 21 and merging {5,6} gives 20, each on 2,520 colorings. Do not equate any of these rooted values with an unrooted diameter or transfer them to a different root.
