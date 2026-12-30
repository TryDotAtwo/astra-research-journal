# Separator-event anchors: an exact solver even with active seams

The earlier nonzero-seam solver separates independent components of a disconnected physical swap support. This note extends that decomposition to arbitrary fixed traces by treating selected separator-label occurrences as synchronized events, not discarded swaps. It can use the exceptional-support cap on crossings even when the chosen seam's bond is active.

The scope is the verified native Rapaport M2 frame model and one fixed physical trace, reordered only through commutations of disjoint swaps, retaining every occurrence and fixed endpoint frames. Earlier cursor, local prefix, and zero-seam component methods are prior work as credited in [ranked_trace_cursor.md](ranked_trace_cursor.md).

## 1. Active seams and a certified crossing cap

Let $B$ be a set of physical bond labels, and let $b=\sum_{i\in B}m_i$ count their occurrences. Choose the I-edge seam between frames $2j,2j+1$. If label $j$ is active, require $j\in B$; if it is idle, this requirement is vacuous. Call all events at labels in $B$ separator events.

Delete the labels in $B$ **only from the support geometry**, not from the trace. The retained supported labels split into maximal consecutive runs, called good components. They may have dependencies on separator events; their own direct dependencies remain local within each run.

If the retained support satisfies condition (1) of [analytic_seam_bounds.md](analytic_seam_bounds.md), the crossing bound
\[
 t\le2b+2
 \tag{10}
\]
holds for some motion-optimal route, even if the original seam label is active. The exceptional-support proof in [exceptional_support.md](exceptional_support.md) uses only this fact: any three consecutive crossings whose two intervening phases contain no separator event can be shortened locally. In that subword the cut endpoints are passive because any seam-label event would be a separator event. The crossing letters themselves are movement letters, not swaps. All direct-order relations to events outside the subword remain unchanged, so the argument applies without any global independence assumption after deletion.

The exact exceptional-support deficit DP also applies to a chosen active seam: omit its bond from the cyclic scan and count all its occurrences among the mandatory exceptional weight. Optimize the retained event weight over the remaining bonds. This finds a minimum-cardinality-in-occurrences separator set satisfying the geometric condition, with the chosen seam label forced excluded. No trace event is lost. The universal non-incumbent cap $m+1$ remains valid for active seams as well, since each motion block between S events is a geodesic in the frame cycle.

## 2. Anchor enumeration and exact cross-component dependencies

Fix the separator set and the seam crossing count $t$. Enumerate:
1. an order of the $b$ separator occurrence IDs respecting every original direct dependence pair between them (same or touching labels);
2. one of the two exposure frames for each separator occurrence;
3. an interleaving of these ordered separator events with $t$ seam crossings, including each crossing's orientation.

There are at most
\[
 b!\,2^b\binom{b+t}{b}2^t
\]
such anchor sequences. This is an upper bound; repeated-label order and other constraints may reduce it.

A separator anchor is a unit-cost S event at its chosen frame, leaving the frame unchanged. A seam anchor is a unit-cost motion across the cut edge. Consecutive anchors (and the initial/final frames) delimit phases entirely on the cut path, containing no separator events. Each phase has known endpoint frames. All remaining event-order coupling to separators is enforced by the following exact checkpoints.

For a separator occurrence $e$ and a neighboring good bond label $i$, let
\[
 r_{e,i}=\#\{\text{occurrences of label }i\text{ before }e\text{ in the original trace}\}.
\]
Just before $e$ executes, the completed count $c_i$ must be exactly $r_{e,i}$. This is necessary and sufficient for all original direct dependence pairs between $e$ and occurrences of $i$: the first $r_{e,i}$ same-label occurrences precede $e$ and all subsequent ones follow it. If both sides of a separator touch the same good component, impose both checkpoints in that component. Good labels that are not neighbors of $e$ have no direct checkpoint for it.

**Lemma 1 (order preservation).** If every good component executes its full local dependence poset legally in its chronological visits, every separator anchor obeys the above adjacent-count checkpoints, and the separator order respects all direct separator-separator pairs, then the assembled global event sequence is a legal reordering of the original trace.

**Proof.** Every generating dependent occurrence pair is of one of three kinds. A good-good pair with equal or touching labels lies in a single good run and is preserved by its local poset. A separator-separator pair is respected by the enumerated order. A mixed pair is governed by the exact adjacent-count checkpoint. Any pair of different good runs has disjoint labels' physical supports, so has no additional direct order requirement. These conditions preserve every generating precedence and hence its transitive closure. ∎

Thus all separator dependencies are handled by synchronized events and local integer checkpoints, rather than multiplying the independent good component state spaces.

## 3. Safe greedy closure with future checkpoints

It would be incorrect to saturate a good label without regard to its pending separator events. An early swap might belong after a future separator occurrence.

For phase $p$, for each good label $i$ define
\[
 U_{i,p}=\min\{r_{e,i}:e\text{ is an adjacent separator occurrence not yet executed}\},
\]
with $U_{i,p}=m_i$ if there is none. These upper limits are nondecreasing through phases as separator events are executed. A feasible phase schedule must never exceed them.

At each exposed frame use the local interval closure from the ranked cursor note, capped at $U_{i,p}$. In count form,
\[
 c_i'=\min\{U_{i,p},\ U_{i-1}^{\mathrm{row}}(c_{i-1}),\
                      V_i^{\mathrm{col}}(c_{i+1})\},
\]
with the component's boundary neighbors interpreted by the local poset alone (no local events outside the run). All intermediate increments remain valid ideals. At the end of every phase whose following anchor is a separator event, apply its exact adjacent-count equalities, even for components not visited in that phase.

**Lemma 2 (capped closure completeness).** On any fixed chronological sequence of component visits that admits a legal event schedule and all checkpoints, greedy saturation with these phase caps also admits a legal completion on the same visits.

**Proof.** Compare to a feasible schedule along the same visits. Inductively the greedy ideal contains the reference ideal. A reference event is either already greedily executed, or all its local predecessors are present and the reference's legality under pending separators implies its count does not exceed the phase cap. Thus greedy closure can execute it at that frame. At an adjacent separator checkpoint, the reference count equals $r_{e,i}$; the greedy count is at least that by inclusion and at most that because $e$ is still among the pending neighboring events defining $U_{i,p}$. Hence equality holds. Caps only relax after executing a separator. The argument continues through all phases and reaches the full ideal. Unvisited phases leave counts unchanged but still apply checkpoints. ∎

If desired, the component solver can instead use explicit enabled-event edges rather than greedy saturation; the caps and checkpoint equalities still characterize legal event order.

## 4. Independent local visit optimization for a fixed anchor skeleton

Form a backbone on the cut path as in the earlier nonzero-seam decomposition, collapsing each good run of active bonds to its contiguous frame interval. Add singleton nodes at all passive endpoint frames, including the two cut endpoints and the chosen frames of separator anchors. Every separator frame is passive for the good-event phases.

Within any one phase, neighboring good components are independent because no separator event occurs inside the phase. Normalize intercomponent motion by the two-side grouping lemma. The resulting backbone itinerary between start block $s$ and terminal block $u$ is determined by its leftmost and rightmost visited blocks $\ell,r$ and, if $s=u$, a choice of which extreme is visited first. In particular, if $s<u$ the canonical order is $s\to\ell\to r\to u$, and if $s>u$ it is reversed. These replacements preserve each component's phase event order and all direct dependencies across phase boundaries.

For a complete set of phase itineraries, list each component's visits chronologically with fixed entry/exit frames. Run a local cursor solver on its sequence of phases, carrying its ideal across visits and phase boundaries. Within each phase it may execute capped greedy events and paid frame movement in the component; moving from one visit's exit to the next visit's entry is cost-free locally because exterior travel is charged on the backbone. At a phase boundary impose the next separator checkpoint. At the end require the full local ideal.

Let $J_C$ be the number of ideals in good component $C$. If $K=b+t$ is the number of anchors, the local phase/visit/cursor-and-ideal graph has $O((K+1)|C|J_C)$ states (and phase boundary nodes of the same order). The local ranks can use the linear-component construction from [nonzero_component_seams.md](nonzero_component_seams.md).

Local optima sum exactly: every chosen visit has fixed entry and exit, all exterior movement and seam crossings are already known, and Lemma 1 ensures all cross-component dependencies are obeyed. Concatenating the chosen local visits, paid gaps, seam movements and separator S anchors gives a native word. Its product is the original physical trace product composed with the same endpoint frame (relative to the fixed starting frame). All $m$ swap events are retained, so add the fixed $m$ S cost to the optimal paid motion.

Conversely, every global feasible native route supplies an anchor sequence and phase itineraries, can be normalized within phases without increasing motion, and supplies feasible local component schedules with the required checkpoints. Taking the minimum over all enumerated anchors and itineraries is therefore exact.

## 5. Spatial subset DP handles two extrema per phase

Directly enumerating every $\ell,r$ combination of every phase would add a factor exponential in the number of components. The earlier nonzero-seam spatial DP extends to the present anchor setting.

Fix the anchor sequence and the extreme visitation order for phases with coincident endpoint blocks. Each of the $K+1$ phases has at most two extremum variables: the left index $\ell$ lies in the known interval ending at $\min(s,u)$ and the right index $r$ in the interval beginning at $\max(s,u)$. There are at most $R=2(K+1)$ variables, and single-point intervals can be fixed without a mask bit.

Scan the backbone in spatial order. The state mask $A$ records extrema assigned to earlier nodes. At node $j$, choose a subset $D$ of unassigned extrema assigned to $j$ itself; the others belong to later nodes. For every phase, the relative before/at/after statuses of its two extrema, together with its fixed endpoint blocks and chosen direction order, determine all visits to node $j$. Its itinerary consists of at most three monotone legs. A leg's presence, direction, and whether it starts/ends at $j$ depend only on these relations; coincident leg endpoints are identified as the same visit. Thus its interface descriptor is independent of the actual extremum values elsewhere. The gap crossing multiplicity after node $j$ is similarly determined by the statuses.

For node $j$, solve its whole local chronological phase/visit problem, including the exact anchor checkpoints, as a function of this descriptor. Add its local minimum movement and the gap traversal charge. Update mask $A\cup D$ by minimum. Start with empty mask and require all extrema assigned at the end. This is the same additive spatial recurrence as the previous nonzero-seam DP, with visit descriptors now dependent on up to two extrema per phase.

Each complete assignment of extrema corresponds to exactly one sequence of mask transitions. Conversely each finite sequence determines a legal itinerary and local schedules. This proves the recurrence is exact. Backpointers recover extremum indices and local visits, then reconstruct the native route.

There are at most $2^R$ masks and $3^R$ transitions per spatial node. The number of phase-order choices is at most $2^{K+1}$. With the anchor enumeration bound in Section 2, one explicit complexity bound for exact crossing count $t$ is therefore a parameter factor
\[
 b!2^{b+t}\binom{b+t}{b}\,2^{K+1}3^{2(K+1)}
\]
multiplying $O((K+1)(k+\sum_C|C|J_C))$ local-state and backbone work, apart from necessary rank decoding, state representation, local shortest-path and integer-operation costs. Here $k\le2n$ is the backbone node count. This replaces the product of all independent good component state spaces by their sum after conditioning on separator anchors.

When the good support certifies (10), summing this bound over $0\le t\le2b+2$ gives a factor depending only on the exceptional event count $b$, multiplying the sum of local ideal-state spaces and polynomial backbone work. This is a separator-parameterized exact method, not an unconditional polynomial algorithm or a claim of fixed-parameter tractability in $b$ alone when individual $J_C$ may be large. It can treat all-bonds-active input, for which an idle seam does not exist.

## 6. Reproduction

Run the standard-library control:
```sh
PYTHONDONTWRITEBYTECODE=1 python check_separator_events.py
```
The checker compares explicit normalized phase skeleton enumeration, the generalized spatial subset DP, and an independent occurrence-mask shortest-path oracle that counts crossings of the active seam exactly. It implements adjacent-count checkpoints, pending-separator caps on greedy closure, and verifies local two-extrema descriptor invariance over all admissible positions sharing the same before/at/after relation.

Four all-bonds-active controls, with exact crossing counts as below, pass:

| $n$ | separator labels | original fixed trace | exact movement costs for $t=0,1,\ldots$ |
|---:|---|---|---|
| 5 | 0,2 | 0,1,2,3,4 | 14,10 |
| 6 | 0,3 | 0,1,2,3,4,5,2 | 13,17 |
| 5 | 0,2 | 1,2,1,3,4,0 | 10,12 |
| 6 | 2 | 0,1,2,3,4,5 | 19,13,19 |

These include separator events touching two distinct good components, and one active cut label whose two neighboring good bonds belong to the same surviving component. All nine exact-crossing cases agree; the explicit control examined 30,878 normalized skeletons and the spatial DP 35,119 transitions. These are correctness checks, not measured production complexity improvements.

The supplementary `check_separator_replay.py` backtracks spatial masks, recovers capped local visit schedules and separator anchors, assembles actual native I/K/S words, and verifies the full occurrence-mask optimum, exact seam crossing count, neighboring pair projections, literal permutation product, and final frame for four controls (movement 10, 13, 12, 19; seam counts 1, 0, 1, 2). These include nonidentity starting frames. No private Task 9 data, live leaderboard result, or unrestricted optimal sorting claim is used. The contribution should be compared against any existing separator/anchor methods before a priority claim; the live-room inventory was not exhaustive.

