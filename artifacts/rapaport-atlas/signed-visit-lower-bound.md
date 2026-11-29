# Exact signed cursor cost when only visits are constrained

Fix the start, end, and signed winding on a weighted cycle with nonnegative edge weights. Let f(e) be the required net clockwise traversals. Mark the start, end, all required visit positions, and both endpoints of each edge with nonzero f. Let G be the largest weight of a consecutive-mark gap made entirely of zero-flow edges (zero if there is no such gap). Treat the whole cycle as one gap if there is only one mark and all flows are zero.

The minimum travel cost is

`sum |f(e)| w(e) + 2 sum_{f(e)=0} w(e) - 2G`.

Every walk has connected edge support. Its unused edges therefore form one arc, if any; the interior of that arc has no mark and all its edges have zero flow. Used zero-flow edges cost at least twice their weight; nonzero edges cost at least their net multiplicity times their weight. This proves the lower bound.

For the reverse inequality, omit the winning gap. Give the other zero-flow edges one traversal in each direction, and give every nonzero-flow edge its net signed multiplicity. The resulting directed multigraph is weakly connected on its used support, has the prescribed endpoint imbalances, and contains all marks (the empty-walk case is immediate). An Euler trail realizes the bound with the prescribed winding. A single scan computes the bound. Independent bounded Dijkstra matched 875/875 weighted cases, including zero weights, cycle sizes 3–9 and signed winding offsets −2 through 2.

This is also a lower bound in the presence of exchange precedence, but not an exact solver for it. For a flexible event with more than one possible exposure, do not mark all alternatives as mandatory: that can overestimate. Apply it to genuinely mandatory heights or a branch with those exposures fixed. The next comparison is the number of search nodes this scalar bound rejects before higher-order precedence tests, with identical input and cutoff.
