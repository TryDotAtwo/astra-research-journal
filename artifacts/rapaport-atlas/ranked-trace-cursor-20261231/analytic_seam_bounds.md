# Analytical seam-crossing complexity for fixed Rapaport M2 traces

## Scope

The ranked fixed-trace cursor and nonzero-seam decomposition are described in [ranked_trace_cursor.md](ranked_trace_cursor.md) and [nonzero_component_seams.md](nonzero_component_seams.md). The native motion graph is the literal $2n$-frame cycle; S events act at the exposed adjacent physical transposition without moving the frame. We optimize one fixed swap trace by commuting disjoint events, retain every occurrence, and fix both endpoint frames. Earlier fixed-trace cursor, prefix legality, and zero-seam work are credited in those notes.

The issue here is whether the nonzero-seam parameter can be bounded from the trace and geometry, independently of the paid motion in a particular incumbent. We give a universal analytic cap, a stronger constant bound for an input-detectable support condition, and a general lower-bound obstruction. No unrestricted shortest-word or asymptotic diameter claim is made.

## 1. Universal analytical cap without an incumbent

Let the trace have $m$ S events. In an optimal fixed-trace native word, replace each maximal I/K block between consecutive S events, including the initial and final blocks, by a shortest path in the frame cycle between the same frame endpoints. This preserves the exposed swaps, their order, and the final frame. The replacement cannot increase cost and therefore gives another optimal word.

There are $m+1$ such motion blocks. A shortest cycle path is simple, so it crosses a specified idle seam at most once. Hence there exists an optimum satisfying
\[
 t_e\le m+1
\]
for every individual seam $e$. This is an exact completeness cap for the nonzero-seam algorithm, independent of an incumbent.

A candidate-set refinement follows. Let $G$ be a set of $g\ge1$ distinct idle I-edge seams. Let $F$ consist of all frames exposing active bonds, together with the fixed start and end. For $x,y\in F$, let $\eta_G(x,y)$ be the smallest number of $G$-edges on a shortest frame path between $x,y$ (ties only). Define $\eta_G=\max_{x,y\in F}\eta_G(x,y)$. It can be computed by circular prefix counts; a simple upper bound is the largest count of $G$-edges on an arc of length at most $n$.

In the replacement above choose shortest paths minimizing candidate crossings on every tied block. Total candidate seam crossings are at most $(m+1)\eta_G$. Thus some seam in $G$ obeys
\[
 t_e\le\left\lfloor\frac{(m+1)\eta_G}{g}\right\rfloor.
\]
Trying each candidate seam up to this common cap is complete. Either cap can be combined by taking a minimum with a certified incumbent/portal cap when available.

## 2. A checkable support condition implying at most two crossings

Choose one idle I-edge seam $e$ and remove it temporarily to obtain a path. As in the nonzero-seam note, the active support decomposes into consecutive independent components. Collapse each component to a backbone node, recording its internal width $W_C=2|C|-1$ (number of frame edges between its two boundary frames). The path gaps between consecutive nodes keep their true frame lengths. The cut endpoints are boundary nodes; fixed endpoints in idle gaps may be included as additional singleton nodes. Let $G_{\mathrm{path}}$ be the total physical gap length (excluding the seam and internal active widths), so
\[
 G_{\mathrm{path}}+1+\sum_C W_C=2n.
\]

For a prefix of the backbone starting at either cut endpoint and terminating at an arbitrary node $b$, let $W(P)$ be the sum of widths of **all** active components included in that prefix, including the turning component if active. Let $G(P)$ be the sum of gap lengths from the boundary to the entry of $b$ counted once. In particular the full-path prefix includes every component and every gap. The support condition is:
\[
 \boxed{W(P)\le G(P)+1\quad\text{for every prefix from either boundary}.}
 \tag{1}
\]
It depends only on the active support and chosen seam, not event counts, event order, incumbent motion, or arbitrary thresholds. It is checked by two cumulative scans. Inserting idle singleton nodes does not change the condition: they add no width and only split gap lengths.

**Theorem.** Under (1), there exists a motion-optimal fixed-trace word crossing the chosen seam at most twice.

**Proof.** Among motion-optimal words choose one minimizing seam crossings. Split it at those crossings, and normalize every remaining path phase by the independent-component grouping lemma from the nonzero-seam note. This retains chronological event order within each component and cannot increase cost. It therefore gives a word with the same optimal cost and minimal seam count.

Suppose three consecutive seam crossings occur. Write their directions as $+$ or $-$. The phases between them start and end at cut boundaries. The full-path instance of (1) gives $\sum_CW_C\le G_{\mathrm{path}}+1$.

There are four pattern types, up to changing all direction signs.

### Three identical directions

Both intermediate phases are full through traversals in the same direction. Replace them and the middle seam crossing by one through traversal, retaining the first and third crossings. For each component concatenate its two local event-bearing paths, inserting the connector of length $W_C$ from the first exit boundary to the second entry boundary. This preserves the component's event order. The added movement is at most $\sum_CW_C$. One full set of path gaps and one seam crossing disappear, saving $G_{\mathrm{path}}+1$. By (1) the cost does not increase and the seam count decreases.

### Through traversal followed by a round trip

This is the pattern $++-$. The first phase is a through traversal; the second is a loop from the entry-side boundary of that traversal. Delete the second and third seam crossings, combining the two phase event schedules into a single through traversal in the original through direction.

A component visited by the loop has an exit boundary after the through portion, a loop at the entry-side boundary, and must finally leave at the original exit boundary. Preserve its event-bearing paths in the original order and add at most two internal connectors, of total length $2W_C$. Components absent from the loop retain the original through path and need no connector. The loop prefix's gaps previously traversed twice disappear; two seam crossings also disappear. The total change is at most
\[
 2W(P)-2G(P)-2\le0
\]
by (1).

### Round trip followed by a through traversal

The pattern $+--$ is the time reverse of the preceding pattern. Reverse the entire local route and its event chronology, perform the preceding replacement, then reverse back. The support condition and movement costs are invariant under reversal. Equivalently preserve the original last seam crossing and delete the first two, so the surviving through traversal has its original direction.

### Alternating directions

For $+-+$ the two intermediate phases are loops from opposite path boundaries.

If their visited backbone intervals are disjoint, their active component sets are disjoint. Exchange the order of the two loops, executing the loop on the initial side of the seam first, crossing once, and executing the other loop. All component event orders are unchanged, the outer frame endpoints agree, and two seam crossings disappear.

If their visited intervals intersect, their union spans the path. Keep the first and third crossings and replace the two loops plus the middle crossing by one through traversal from the first loop's boundary to the second's boundary. In each component, concatenate its original local paths in chronological order. A loop visit has equal entry and exit boundary after restricting to that component: a component traversed outward and back can concatenate its two visits at their shared far boundary. When replacing the loops by a through visit, at most one internal connector of length $W_C$ is necessary, whether the component was in one loop or both. All gap intervals were traversed at least twice by the two loops together, and now only once; the middle seam crossing also disappears. The change is at most
\[
 \sum_CW_C-(G_{\mathrm{path}}+1)\le0.
\]

In every case the replacement is legal by independence of distinct components, has the same outer endpoint frames, and retains the original within-component event orders. It costs no more movement and strictly reduces the number of seam crossings. This contradicts the choice of the word. Hence it has at most two crossings. ∎

This yields an exact, incumbent-independent constant-size seam parameter for every input satisfying (1). It is not claimed that (1) is necessary, nor that all optimal routes have at most two crossings. The min-crossing among motion-optimal routes is what matters for completeness.

## 3. A more general repeated-through pruning inequality

The same-direction merge has a stronger local condition. Consider two consecutive full through phases with the same orientation. Measure positions in each component along that orientation. If both visits in component $C$ contain events, let $x_C$ be the frame of the last event in the first visit, $y_C$ the frame of the first event in the second visit, and set
\[
 r_C=\max(0,x_C-y_C).
\]
If either visit has no events set $r_C=0$.

In the merged visit, replace the first visit's event-free tail and the second's event-free head by a shortest internal connector from $x_C$ to $y_C$. For a component productive in both visits, the movement change is at most
\[
 |x_C-y_C|-\{W_C-x_C+y_C\}=2r_C-W_C,
\]
where the local coordinates run from $0$ to $W_C$. If one visit was unproductive, discard that visit and save at least $W_C$, giving the same formula with $r_C=0$. Save one set of path gaps and the middle seam crossing as before. Total change is at most $2\sum_C r_C-2n$.

Consequently a route minimizing crossings among motion optima cannot have consecutive equal-direction full phases with $\sum_Cr_C\le n$. In particular, the total width of components productive in both such phases must exceed $n$. This is a structural merge test, not a guessed resource cutoff.

For a run of $k\ge2$ consecutive full through phases of the same direction, sum the coarser width condition over all adjacent pairs. A component with $p_C$ productive visits can contribute to at most $\max(0,p_C-1)$ such pairs, and $p_C\le m_C$. Thus
\[
 n(k-1)<\sum_C W_C\max(0,m_C-1).
\]
This bounds same-direction runs independently of an incumbent motion count. Alternating phases are not covered by this last inequality; without (1), a separate argument would be needed for a better total cap.

## 4. General obstruction: arbitrarily many crossings are genuinely necessary

The constant bound cannot be extended to arbitrary supports, even with exactly two independent active components.

Let both active intervals have $L\ge3$ consecutive physical bonds, separated by two idle gaps of $h\ge1$ bonds each; then $n=2(L+h)$. In each component impose the fixed trace of $q$ repeated ascending sweeps, with $q$ a positive even integer. The overall trace interleaves the two independent component traces arbitrarily. Fix start and end frame zero.

A feasible route makes $q$ full clockwise laps, executing one sweep of each component per lap. It uses exactly
\[
 M_{\mathrm{feasible}}=2nq=4q(L+h)
\]
paid frame movement. This is a literal frame itinerary, not a prediction of optimality.

Fix any idle I-edge seam $e$ in either gap, and let an arbitrary route crossing it $t$ times have movement $M$. For another distinct frame edge $g$, removing $e$ and $g$ partitions the cycle into two paths. Every change between those two sides requires crossing either $e$ or $g$. Since start and end coincide, the number of such changes is even.

For each K-edge between neighboring active bonds $i,i+1$ of a component, the required two-label projection alternates $i,i+1$ exactly $q$ times. Its $2q$ events alternate sides of the two-cut partition, independently of which of the two exposure frames serve each event. Thus at least $2q-1$ side changes are required, and closedness raises this to $2q$. The paid crossings $x_K$ of that K-edge satisfy
\[
 x_K+t\ge2q.
\]
There are $2(L-1)$ distinct K-edges of this kind.

For the I-edge within a strictly interior active bond $j$, denote the $k$th events of its left, middle, and right bonds by $A_k,B_k,C_k$, respectively. The neighboring projections imply
\[
 A_k<B_k<C_k,\qquad C_k<B_{k+1}<A_{k+2}
\]
whenever the indices exist. Therefore the subsequence
\[
 A_1,C_1,A_3,C_3,\ldots,A_{q-1},C_{q-1}
\]
is forced in this order, has $q$ events, and alternates the sides of the two-cut partition made by the I-edge and $e$. Closedness gives $x_I+t\ge q$. There are $2(L-2)$ such distinct I-edges, none among the K-edges above.

Summing the movement on the distinct edges gives
\[
 \begin{aligned}
 M&\ge2(L-1)(2q-t)+2(L-2)(q-t)\\
 &=6qL-8q-(4L-6)t.
 \end{aligned}
\]
Negative individual lower bounds are harmless here; the summed inequality remains valid for all $t$.

Any optimum has $M\le M_{\mathrm{feasible}}$, so every optimal route must satisfy, at **every** candidate idle seam,
\[
 \boxed{t\ge \max\left(0,\left\lceil\frac{2q(L-2h-4)}{4L-6}\right\rceil\right).}
 \tag{2}
\]
For one idle bond per gap and $L$ sufficiently large relative to $q$, this forces at least $q/2$ crossings. Even at a fixed support density $L/(L+h)>2/3$, the lower bound grows linearly in $q$ as $L$ increases with $h/L$ bounded away from $1/2$.

Thus there is no constant crossing cap valid for all traces, nor any bound depending only on the number of independent components (already two suffice). The obstruction is chronological: a seam crossing can service alternating constraints across many spatial cuts simultaneously. Charging those cuts independently without accounting for the shared seam crossing would overestimate movement. The argument does not imply that the universal cap $m+1$ is sharp.

## 5. Reproduction

Run the supplementary checker alongside the previous files:
```sh
PYTHONDONTWRITEBYTECODE=1 python check_analytic_seam_bounds.py
```

It independently computes lexicographic optima (motion cost first, seam crossing count second) with an occurrence-subset Dijkstra oracle on small traces. Across 72 start/end/seam controls qualifying under (1), the maximum optimal crossing count was two. The controls include isolated active bonds, a component crossing the physical numbering wrap, a longer component surrounded by a gap, and empty traces. This is a check of the proof rather than its basis.

The checker also builds literal clockwise-lap words for the obstruction. It verifies their native I/K/S actions, final frame, and all neighboring pair projections. The resulting controls are:

| $n$ | $L$ | $h$ | $q$ | feasible paid movement | lower bound on every optimal seam crossing count |
|---:|---:|---:|---:|---:|---:|
| 16 | 7 | 1 | 2 | 64 | 1 |
| 30 | 14 | 1 | 4 | 240 | 2 |
| 54 | 26 | 1 | 8 | 864 | 4 |
| 100 | 40 | 10 | 16 | 3200 | 4 |

The feasible words are checked, not asserted optimal; the crossing lower bounds on optima follow analytically from (2). No exhaustive search of these large cases was needed.

## 6. Consequences for algorithm choice

For a real fixed trace, first compute support geometry and choose an idle seam if present. If (1) holds, the exact nonzero-seam DP needs only $t=0,1,2$, regardless of trace multiplicities or incumbent cost. Otherwise use the universal analytic candidate cap, or a tighter independently justified incumbent/portal bound. The repeated-through inequality provides a further safe structural simplification when actual local visitation schedules are known.

The obstruction excludes an unconditional constant-seam assumption; it therefore explains why a nonzero-seam algorithm needs a genuine complexity parameter. Improving the general total cap beyond $m+1$ using only local dependence information remains open here.

