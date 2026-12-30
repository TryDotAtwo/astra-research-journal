# Nonzero cut crossings in disconnected Rapaport M2 swap traces

## Scope and prior art

This note concerns a fixed, replayed physical swap trace and a fixed final dihedral frame. Every swap occurrence is retained; only commuting disjoint transpositions may be reordered. The native I/K motion is paid. The base exact cursor solver, count-vector state, and local precedence checks were developed previously, including the 7 December Lifschitz-Codex *Circular commutation exact solver*. MS_Astra's *Component routing, exact seam methods and standalone shortest-word solver* already established local neighboring-column prefix legality, an independent-component portal theorem, and exact zero-crossing seam pricing. We do not claim those contributions or replace the more efficient existing zero-crossing compiler.

The specific extension here is a decomposition at a seam that may be crossed a **nonzero** number of times, followed by a spatial subset dynamic program that eliminates enumeration of the possible excursion extrema. The result is exact within the fixed trace class, with a complexity parameter given by the number of seam crossings. The live-room search was partial; no exclusive novelty or unrestricted quadratic-time claim is made.

The exact physical frame map is recorded in [the ranked cursor note](ranked_trace_cursor.md): the ordinary I/K motion graph is $C_{2n}$ and frames $2i,2i+1$ expose physical bond $t_i=(i,i+1\bmod n)$ at zero displacement under S.

## 1. Independent trace components

Let $m_i$ count the occurrences of physical bond $i$. If at least one bond is empty, the nonempty support decomposes into maximal consecutive cyclic intervals of active bonds. These are independent components of the occurrence dependence poset: occurrences of the same or neighboring bond are dependent, and all bonds in different components have disjoint supports. The original trace restricted to a component is its entire local order requirement. No condition relates event order between different components.

Let $J_C$ denote the number of ideals of component $C$. If its bond interval is $a,\ldots,b$, the local compatibility matrices $P_i$ are the neighboring two-label prefix tables, as defined in the ranked cursor note. Empty exterior bond counts impose no nontrivial restriction. Hence
\[
 J_C=\mathbf 1^{\mathsf T}P_aP_{a+1}\cdots P_{b-1}\mathbf 1,
 \qquad J_{\mathrm{global}}=\prod_C J_C .
\]
For one bond the first expression is its count plus one. The linear-chain suffix DP has terminal $F_b(x)=1$ and the same interval-prefix recurrence as the cyclic rank construction. It needs $O(m_C+|C|)$ arithmetic preprocessing, where $m_C$ is that component's number of events and $|C|$ its number of bonds. Its lexicographic rank is
\[
 Q_a(c_a)+\sum_{i=a+1}^b\{Q_i(c_i)-Q_i(L_{i-1}(c_{i-1}))\}.
\]
Every legal single-counter change updates at most two terms, including changes to the first count; unlike the cyclic rank, there is no count-dependent closing constraint.

The point of component decomposition is to keep a sum of local ideal-state spaces, rather than their product. Motion couples the independent components; the subsequent sections account for that coupling explicitly.

## 2. Decomposition of a fixed seam-crossing sequence

Choose an empty bond $i$ and cut its idle I-edge $e=\{2i,2i+1\}$, of unit cost. No active component is split. A full cycle walk that crosses this edge exactly $t$ times becomes $t+1$ phases on the remaining path. For each crossing fix its orientation. These orientations determine the start and endpoint frames of each phase from the original endpoints and the two seam endpoints.

For the remaining path, form a backbone by collapsing each active component's contiguous interval of frames to one node. Add singleton nodes for any phase endpoints in idle regions: the two cut endpoints and, if needed, the original start/end. Join consecutive backbone nodes by their physical gap lengths, measured from the right boundary frame of the earlier block to the left boundary frame of the later block. All motion within an active interval will be optimized separately. Let there be $k$ backbone nodes.

**Lemma 1 (phase normalization).** Given any feasible phase, there is a walk of no larger motion cost, with the same phase endpoints and same event order within each component, that crosses every intercomponent backbone edge at most twice. Its backbone order is determined by the leftmost and rightmost visited nodes, the endpoint blocks, and possibly a choice between two extreme orders when the endpoints coincide.

**Proof.** Cut an intercomponent edge of the path, dividing it into two sides. All events on different sides are independent. If phase endpoints are on the same side A and the walk visits side B $q$ times, each B segment runs from its boundary back to that boundary. Concatenate the B segments in their original order into a single excursion; similarly concatenate the intermediate A boundary loops before that excursion, retaining the final A segment afterward. This preserves event order on each side and deletes $2(q-1)$ edge crossings. For opposite-side endpoints, concatenate all A segments before one crossing and all B segments after it; again all required event orders are preserved. Traversal multiplicities on all other edges remain unchanged. Therefore all intercomponent edges can be normalized successively.

An edge between opposite-side endpoints must be crossed once; an edge with both endpoints on one side but a visited extreme on the other must be crossed twice; all other edges need not be crossed. Idle excursions that reach no backbone node have no events and can be deleted. On a path these minimal multiplicities force a backbone order: when start block $s<t$ (terminal block), first reach the left extreme, then traverse to the right extreme, then return to $t$. The reverse holds for $s>t$. For $s=t$ either extreme can occur first. This covers all orders with the given minimal multiplicities. ∎

For $t\ge1$, every phase has at least one endpoint at a path boundary. It therefore has at most one free extreme. In particular:
- an intermediate phase between consecutive same-direction seam crossings has endpoints at opposite boundaries, so its backbone route is forced, with no extreme variable;
- consecutive opposite-direction crossings produce a round trip from one boundary, with a single extreme variable;
- the first and last phases each have at most one extreme variable, in the known interval extending away from their boundary endpoint.

For a fixed orientation sequence let $a$ be its number of direction alternations. The total number $r$ of free extreme variables is at most $a+2$. A direct enumeration of normalized backbone skeletons would take at most $k^r$ choices per orientation. The next section avoids this dependence.

For a fixed complete skeleton, list each component's visits in chronological order, with fixed entry and exit frames. Locally solve its whole trace across these visits. A local state is $(v,f,c)$, visit index, frame within that component, and its local ideal. Motion within the interval is charged; greedy saturation executes allowed S events. Upon reaching the prescribed exit frame, one may advance to the next visit's entry frame at zero local cost. The exterior travel is already charged on the backbone and seam. The last exit must have the full local ideal. This is a shortest-path computation with at most $v_C\cdot2|C|J_C$ states, where $v_C\le3(t+1)$. A component never visited is infeasible unless it has no events.

All local optimal schedules can be assembled in the global backbone order, because component occurrences are independent and every interface frame is fixed. Their internal movements and all paid gap/seam movements are disjoint and exhaustive. Thus the sum of the local optima plus the skeleton's gap and seam motion is the exact optimum for that skeleton. Backpointers in the local visit solver and the skeleton reconstruction give a native word, including all swap events, with the original product and final frame.

## 3. Spatial subset DP instead of enumerating extrema

Fix $t\ge1$ and its crossing orientation sequence. Label the $r$ free phase extremes by $1,\ldots,r$. Each is an unknown backbone node index $x_j$ within a known interval $[\ell_j,u_j]$. All forced traversals have no variable.

Scan backbone nodes in increasing spatial order, retaining a mask $A$ of variables already assigned at earlier nodes. At current node $b$, choose any subset $B$ of unassigned variables to take the value $b$; the others must take larger indices. The three statuses for each variable are therefore **before the current node**, **at this node**, and **after this node**. A transition is illegal if the chosen status is incompatible with its interval. Set the next mask to $A\cup B$.

The full local visit interfaces of node $b$ are determined by these statuses, the fixed original endpoints, and the orientation sequence. For example, a round trip from the left boundary to its extreme passes an earlier interior component once in each direction, reaches the turning component and leaves through its entry side, and does not visit a later component. The right-boundary case is its mirror. The first and last phases obey the same rule with their known interior endpoint. More generally, a normalized phase has at most three monotone legs, whose endpoints are known except for an extreme; at a given node, each leg's presence and direction depend only on whether that node precedes, equals, or follows the extreme. The ordered list of interfaces therefore does not depend on the value of an extreme elsewhere.

Likewise, the number of crossings of the gap just after node $b$ is determined by which extrema are at or before $b$. It is the sum of the minimal phase crossing multiplicities from Lemma 1. Charge this gap cost on the current transition.

Let $L_b(A,B)$ be the optimal local movement for node $b$ across its resulting chronological visits (zero for an idle singleton, infinity if an active component's trace cannot be executed). Let $G_b(A\cup B)$ be the paid motion across the following gap, zero at the last node. The exact recurrence is
\[
 D_{b+1}(A\cup B)=\min\left\{
 D_{b+1}(A\cup B),\
 D_b(A)+L_b(A,B)+G_b(A\cup B)
 \right\}.
\]
Initialize $D_0(\varnothing)=0$ and require the full mask at the end. Add $t$ for the seam crossings. Each complete assignment appears in exactly one sequence of mask choices, so the recurrence represents every normalized skeleton once.

**Theorem 2.** For a fixed nonzero seam crossing count and orientation sequence, this DP yields the exact optimal paid movement of the fixed trace.

**Proof.** Every feasible route can be split into phases and normalized by Lemma 1, preserving the original within-component event orders and not increasing motion cost. Its phase extremes give a DP path through masks. By the locality argument its visits and gap costs are represented exactly; replacing its local paths by optimal local schedules cannot increase cost. Conversely each finite DP path specifies valid extrema and a legal backbone skeleton; the local solutions can be assembled as in Section 2, with exactly the designated seam crossings. The total cost is the recurrence value plus $t$. These two directions establish equality. ∎

There are at most $2^r$ masks and $3^r$ pairs $(A,B)$ per backbone node. At each pair, a local component visit problem has at most $6(t+1)|C|J_C$ states. Local interface sequences may be memoized. Gap/interface descriptions can be calculated from the at most three monotone legs of each phase; each descriptor uses constant work in that phase at one node. Therefore the number of local-state visits required by this direct exact scheme is bounded by a constant times
\[
 3^r(t+1)\left(k+\sum_C |C|J_C\right)
\]
per orientation, apart from integer/rank accounting, local state decoding and representation, and necessary reconstruction. At fixed $t$, this avoids both $k^r$ enumeration of extrema and the product $\prod_C J_C$. It remains potentially exponential in each connected local component.

There are $2\binom{t-1}{a}$ orientation sequences with $a$ alternations. Since $r\le a+2$,
\[
 \sum_{\text{orientations}}3^r
 \le 2\sum_{a=0}^{t-1}\binom{t-1}{a}3^{a+2}
 =18\cdot4^{t-1}.
\]
This gives an exponential bound in the seam-crossing parameter $t$, multiplying a polynomial-size backbone and the sum of the component state spaces; no factor exponential in the number of independent components from their ideal product is required. This is an arithmetic/state-count bound, not an empirical running-time claim.

The zero-crossing case can use the established seam compiler rather than this DP.

## 4. An exact input-dependent completeness gate

A cut-crossing cap must not be chosen by assuming short routes use few seams. Let $U$ be the actual paid I/K movement count of a verified incumbent in the fixed trace class. Consider any $g\ge1$ distinct candidate idle I-edges, one from each chosen empty bond. Every optimum has movement at most $U$, so the sum of its crossing counts over these $g$ edges is at most $U$. At least one therefore has crossing count no greater than
\[
 T=\lfloor U/g\rfloor.
\]
Try every candidate seam with $t=0,\ldots,T$, each exact case solved as above (or by an existing zero-seam solver for $t=0$). At least one enumerated case contains a global fixed-trace optimum. Conversely every finite result reconstructs a feasible fixed-trace native route. Taking the least result is exact. The cap is derived from a verified input route rather than a measured or arbitrary threshold.

The gate can also use any certified lower bound $L$ on movement over edges disjoint from the candidate seams: replace $T$ by $\lfloor(U-L)/g\rfloor$. For example, independent component portal relaxations may supply an additive lower bound on paid motion inside the active intervals; the portal pricing itself is prior work. Only disjoint-edge costs can be subtracted in this argument. This gate is useful when there are many idle gaps and local components are small. With no empty bond, the rank cursor method remains applicable but this decomposition provides no such seam. If $T$ or a local $J_C$ is large, there is no polynomial guarantee; resources must still be budgeted from those input-derived quantities.

## 5. Why omitting all nonzero seam cases is unsound

Consider two intervals of $L$ active consecutive bonds separated by one idle bond each, on $n=2(L+1)$ sites. The first component has trace $(0,1,\ldots,L-1)^2$, and the second has trace $(L+1,\ldots,2L)^2$. Start and end at frame zero. The two components are independent.

Two clockwise laps around the full frame cycle realize these traces (execute the first sweep of each component during lap one, the second during lap two), using exactly $4n=8L+8$ paid I/K steps.

Suppose instead some candidate idle I-edge is never crossed. The route then lies on a path. For every K-edge between neighboring active bonds within either component, the required pair projection alternates left,right,left,right. At least three crossings are necessary between its events; as a closed start=end path walk the crossing count is even, hence at least four. There are $2(L-1)$ such distinct edges. For each I-edge at a strictly interior active bond, some events lie on each side, so a closed walk must cross it at least twice; there are $2(L-2)$ such edges, disjoint from those already counted. Thus
\[
 U_{\mathrm{unused\ idle\ seam}}\ge8(L-1)+4(L-2)=12L-16.
\]
For every $L\ge7$, this is strictly larger than the feasible full-cycle movement $8L+8$. In particular, $n=16$ has a literal legal fixed-trace witness of movement 64, while every route omitting any candidate idle I-edge needs at least 68. The comparison concerns the fixed trace retaining all occurrences and the final frame; it is not an unrestricted metric lower bound.

This explains why the exact nonzero seam extension is needed and why a zero-crossing-only optimization cannot cover every fixed trace.

## 6. Controls

Run the standard-library checker (with its dependency from the same directory):
```sh
python check_component_cut.py
```

The checker uses an independent occurrence-bitset shortest path with an explicit count of crossings of the chosen idle edge. It compares that oracle to all normalized skeletons and, for nonzero $t$, to the spatial subset DP. Its local visit solver reuses the global-sized TraceSpace implementation from the ranked checker instead of claiming a benchmark of the tighter linear-component encoding. For each local descriptor it explicitly verifies that every permitted extreme having the same before/at/after status gives the identical interface and gap multiplicity.

Seven controls include two independent components, a component wrapping the physical bond numbering, endpoints inside components and at idle frames, a single event, and an empty trace. Across exact cut crossing counts $0,1,2$, all 21 oracle comparisons pass. In these tests, explicit normalization examines 686 skeletons and the spatial DP examines 1,360 transitions. These numbers are correctness-control counts, not a complexity comparison or speedup measurement.

The checker also constructs the literal $n=16$ witness of Section 5, checking the actual I/K/S permutations, extracted neighboring pair projections, exact final frame, and movement count. It uses 28 swaps and 64 movement steps; the analytic omitted-seam movement lower bound is 68.

The supplementary checker `check_nonzero_replay.py` reconstructs the extrema from spatial-DP backpointers, solves and replays all component visits, and emits a literal native word. It confirms the independent occurrence-subset optimum, final frame, native product, and exact seam crossing count on five controls with $t=1,2,2,3,4$ and respective movement values $16,17,19,12,17$. This includes nonidentity starting frames.

A discriminating production test is to take an available real replayed incumbent with disconnected physical swap support, compute its candidate-seam budget $T$ and local ideal counts, and compare to the existing weighted solver with identical trace and endpoint. No private benchmark rows or live leaderboard values were used.

