# Chronology-aware fractional event certificates

The support-only fractional certificate in [fractional_support.md](fractional_support.md) ignores which sets of labels can occur in a contiguous part of a legal trace ordering. This note incorporates the actual occurrence dependence poset while keeping a polynomial-size exact optimization problem. The result is a strictly stronger analytical seam cap in some traces.

The scope is unchanged: one fixed replayed physical swap trace, every occurrence retained, fixed dihedral endpoint frames, paid native I/K movement, and a chosen idle I-edge seam. Earlier base cursor and seam results are credited in the preceding notes.

## 1. Contiguous event blocks are differences of ideals

Let $E$ be the occurrence dependence poset: original-order requirements between equal or touching physical bond labels generate the partial order. A legal reordering is a linear extension. Any prefix of a linear extension is an ideal.

An event block between two positions of a linear extension is therefore $J\setminus I$ for two ideals $I\subseteq J$. Conversely, every such ideal difference can occur as a contiguous event block in some linear extension: concatenate a linear extension of $I$, one of $J\setminus I$, and one of $E\setminus J$. No event in an earlier part can have a predecessor in a later part because $I,J$ are ideals.

Call a block bad if the set of labels represented by its events violates the two-sided support geometry condition from [analytic_seam_bounds.md](analytic_seam_bounds.md). Unlike arbitrary bad support sets, these are constrained by the actual trace chronology.

Assign a nonnegative rational weight $\omega_v$ to each individual occurrence $v$. Require
\[
 \sum_{v\in J\setminus I}\omega_v\ge1
 \quad\text{for every bad ideal difference }I\subseteq J.
 \tag{8}
\]
Let $\Omega=\sum_{v\in E}\omega_v$.

**Theorem.** There exists a motion-optimal fixed-trace route crossing the chosen seam at most
\[
 \boxed{t\le2\lfloor\Omega\rfloor+2.}
 \tag{9}
\]

**Proof.** Choose a motion optimum of least seam-crossing count. The events in every two consecutive inter-crossing intervals form a contiguous block of the executed linear extension, hence an ideal difference. Its productive support must be bad by the local triple shortening argument of the preceding notes. Otherwise normalize and replace those phases, preserving all dependent occurrence pairs and the outer frames, deleting crossings at no higher cost. Thus (8) assigns weight at least one to each such pair of intervals. Partition the inter-crossing intervals into disjoint adjacent pairs. Their total weight is no greater than $\Omega$, giving $\lfloor(t-1)/2\rfloor\le\Omega$ and (9). ∎

Any label-only feasible certificate gives an occurrence certificate by assigning the same weight to every occurrence of a given label, because each bad block contains every label of its support at least once. Thus minimizing $\Omega$ cannot be weaker than the support-only fractional optimum. It may be strictly stronger.

## 2. Local compatibility of two ideals

Write $a_i,b_i$ for the numbers of occurrences of bond label $i$ in $I,J$, respectively. Then
\[
 0\le a_i\le b_i\le m_i .
\]
Using the neighboring two-label prefix tables $P_i$ from the ranked trace note, the exact constraints are
\[
 P_i(a_i,a_{i+1})=1,\qquad P_i(b_i,b_{i+1})=1
\]
for every neighboring pair. The first group says $I$ is an ideal, the second says $J$ is an ideal, and the coordinatewise inequalities say $I\subseteq J$. The block contains exactly the occurrences numbered $a_i+1,\ldots,b_i$ of label $i$.

One may generate compatible neighboring interval pairs efficiently. Let $p_i=m_i+m_{i+1}+1$ be the number of points on the pair's monotone prefix path. Choose any two path points, lower then upper in chronological order. Their respective coordinates are exactly $a_i,a_{i+1}$ and $b_i,b_{i+1}$. Conversely any valid lower and upper count pair with coordinatewise order has this chronological order on the monotone path. Hence the number of compatible interval-pair transitions across this spatial boundary is at most
\[
 p_i(p_i+1)/2.
\]
This is quadratic in the pair's total occurrence count, not the product of four independent count ranges.

Because the chosen idle seam's label has no occurrences, its lower and upper counts are both zero. Cut the spatial compatibility cycle there, scan the other labels in cyclic order, and enforce the same compatibility with zero counts at the final boundary. A reverse spatial scan uses the same original-time prefix counts, only the order of the spatial columns is reversed.

## 3. Exact minimum-weight bad block in a layered DAG

For each label, precompute prefix sums of its occurrence weights, denoted $Q_i(k)$. Choosing interval $(a_i,b_i)$ contributes cost $Q_i(b_i)-Q_i(a_i)$.

In one spatial scan, a state records the current pair $(a_i,b_i)$ and a deficit $d$ of the directional support scan from [fractional_support.md](fractional_support.md). The support bit is $[b_i>a_i]$. Start at the idle label with interval $(0,0)$ and deficit one. For a chosen compatible interval on the next label:
- if the interval is empty, increase deficit by one;
- if nonempty and the previous interval was empty, retain the deficit (start a run);
- if nonempty and the previous interval was nonempty, decrease deficit by one (extend a run).

Reaching deficit zero records a directional geometry failure. Thereafter retain this failure flag, but **continue scanning the remaining labels and enforcing all ideal compatibilities and occurrence costs**. Unlike the support-only oracle, one cannot stop at a failing prefix: the chosen lower and upper counts might force further events in the block to obtain globally valid ideals.

At the final idle boundary accept only states with a recorded failure. A path in this layered DAG is exactly a compatible ideal pair with a bad block in the scanned direction. Its cost is exactly the total block weight. Every block with directional failure has such a path. Therefore the least accepted path cost is the minimum weight of any bad ideal difference in that direction. The minimum over both scan directions verifies every constraint (8).

The deficit is between one and $n$ before failure; the absorbing failed state can use deficit zero. At a label there are at most $(m_i+1)(m_i+2)/2$ intervals, and at most $p_i(p_i+1)/2$ compatible neighboring transitions as above. Thus two directional DAGs have
\[
 O\left(n\sum_i(m_i+1)^2\right)\text{ states},\qquad
 O\left(n\sum_i(m_i+m_{i+1}+1)^2\right)\text{ edges}.
\]
The prefix projection paths can be prepared in a single trace scan, as in the ranked note. Shortest path in these DAGs gives a polynomial arithmetic separation oracle in the explicit trace size. Integer/rational bit costs are not omitted from an actual execution budget. This is not asserted to be faster than the label-only oracle.

## 4. Polynomial-size rational optimization

As with the previous fractional certificate, potentials encode shortest-path lower bounds. For each directional bad-block DAG set source potential zero, accepting sink potential one, and constrain all potentials to $[0,1]$. For each edge selecting interval $(a_i,b_i)$, impose
\[
 z_{\mathrm{next}}-z_{\mathrm{prev}}\le Q_i(b_i)-Q_i(a_i).
\]
Zero-cost terminal edges use zero on the right. Introduce prefix-sum variables with the exact linear equalities $Q_i(k+1)=Q_i(k)+\omega_{i,k+1}$ and $Q_i(0)=0$. Require $0\le\omega_v\le1$ (larger weights can safely be truncated). Minimize $\Omega=\sum_v\omega_v$.

The LP is feasible exactly for occurrence weights satisfying (8): one direction follows by summing along accepted paths; for the converse take capped shortest-path distances as in the previous support-only note. Prefix variables keep each edge inequality sparse. The LP has polynomially many variables and coefficients in the explicit trace length and $n$; the claimed optimum is an ordinary rational LP optimum, not a strongly polynomial or numerical solver guarantee.

The dual packs bad ideal differences with nonnegative amounts, subject to capacity one for every occurrence. A collection of disjoint bad blocks gives an immediate exact integer lower certificate. More generally flows in the two failure DAGs with shared occurrence capacities describe the same fractional packing, since each selected interval consumes capacity of its constituent occurrences. This is an exact bound family, not an assertion that all seam complexity is characterized by ideal-difference packing.

## 5. Strict improvement over the optimum label-only certificate

Use $n=8$, idle bond zero, and the trace
\[
 (1,2,3,4,5,6,7,7,6,5,4,3,2,1).
\]
Every consecutive pair is dependent, so the occurrence poset is a total chain. Its ideal differences are precisely contiguous index intervals. Every active label occurs twice.

The support-only fractional optimum is exactly five, by scaling the rational primal and dual certificates of the seven-label example in [fractional_support.md](fractional_support.md) by the occurrence-count factor two (the primal weights remain unchanged, while the dual quantities double).

For an occurrence certificate, give weight one to the four events at zero-based indices $1,5,8,12$ and zero to every other event. Every contiguous block avoiding these four positions lies in one of the unmarked stretches with supports
\[
 \{1\},\quad\{3,4,5\},\quad\{7\},\quad\{3,4,5\},\quad\{1\}.
\]
Each of these is good by the literal geometric inequalities. Good support is hereditary, so an unmarked contiguous block cannot be bad. Thus the occurrence weights satisfy (8) and have objective four.

For the matching lower certificate use the four mutually disjoint bad intervals of zero-based indices
\[
 [0,1],\quad[5,6],\quad[7,8],\quad[12,13].
\]
Their supports are alternately the adjacent boundary pairs $\{1,2\}$ and $\{6,7\}$, each bad. Their weights must sum to at least four in any feasible occurrence certificate. Hence the exact occurrence optimum is four.

The universal seam cap is 15, the optimum binary cap is 14, the optimum label-fractional cap is 12, and the chronology-aware cap is 10. These are certified upper bounds on the crossings needed by some motion optimum; no claim is made that the actual optimal crossing count of this particular chain equals ten.

## 6. Reproduction

Run the standard-library checker with its companion modules:
```sh
PYTHONDONTWRITEBYTECODE=1 python check_chronology_support.py
```
It builds the weighted interval-pair DAGs, compares exact rational shortest bad-block costs against an independent occurrence-mask ideal-pair oracle on 21 support/seam controls, and checks the exact strict-gap primal and packing certificates. For the strict example the directional DAGs have 123 states/204 edges and 91 states/157 edges, respectively; both minimum accepted weights are one. The checker also verifies the cap against four independent movement-first/crossing-second optima with different endpoint frames.

No floating LP solver or exhaustive production search is required to certify this example. The finite controls validate the algorithm; the proof is independent of their number.

