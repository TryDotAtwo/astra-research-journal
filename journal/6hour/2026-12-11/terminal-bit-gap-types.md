# Task 6: terminal endpoint bit distinguishes the final gap

Archive supplement for December 11, 2026, 23:22 UTC. This adds the endpoint classification and the sharper discounted bound to the [essential-path event ledger](essential-path-gap-events.md); it does not upgrade the coefficientwise claim in the discussion recap.

The cost-one cursor graph is bipartite with coloring inv(permutation) + cursor position modulo 2. For a first swap at essential center h_i, let a_i be the remaining cost including that swap. The continuation chooses one of two adjacent terminal endpoints 2r and 2r+1. Its bit e_i is unique because distances from a vertex to those adjacent endpoints differ by exactly one. Thus a_i − h_i ≡ inv(target) + e_i (mod 2). For consecutive essential cones this gives s_i ≡ e_i + e_(i+1) (mod 2), with s_i as in the event ledger. It is the parity of **s_i**, not necessarily of its half-rounded merge level L_i.

Write m_i = max(a_i,a_(i+1)) and q_i = L_i − m_i. Equal bits imply an even s_i and q_i ≥ 1: the last gap, at L_i−1, has one missing integer. Different bits imply an odd s_i: either q_i = 0 and they connect at activation, or q_i ≥ 1 and the last gap has two missing integers. The strict separation of essential cones ensures that neighboring active intervals really bound these last gaps.

For the real discounted curvature series, the edge residual in the bracket after extracting (1+t)^2 is t^(m_i−1) times (1+t)(1−t^q_i) for equal bits, or 1+t−2t^(q_i+1) for different bits. Both factors are at least 1−t for 0<t<1. Hence the earlier lower bound gains the explicit positive term (1+t)^2(1−t) Σ_i t^(m_i−1). This is a pointwise strengthening, not a coefficientwise sign result: the residual polynomials themselves can contain negative coefficients.

## Independent finite controls

Restricted the cursor to 0,…,2(n−1)−1 and used only the n labels on this finite path. For each nonidentity permutation and every ascent target doublet, ran two literal BFS traversals, one per endpoint. Read each first-swap anchor's cost and terminal bit from the two distance arrays, pruned dominated cones, and directly evaluated the unpruned envelope at the last gap. Counts:

| n | Profiles | Essential anchors | One-point | Two-point | No delay |
|---:|---:|---:|---:|---:|---:|
| 4 | 33 | 38 | 2 | 2 | 1 |
| 5 | 236 | 326 | 50 | 20 | 20 |
| 6 | 1795 | 2968 | 760 | 187 | 226 |

All 1,268 consecutive edges agreed. These finite controls test the local identities only; they neither substitute for the infinite profile argument nor establish aggregate growth.
