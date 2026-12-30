# Fractional support certificates for fixed-trace seam complexity

This note extends the exceptional-label argument in [exceptional_support.md](exceptional_support.md). The scope remains exact optimization of one fixed replayed physical swap trace, retaining every occurrence and fixing the endpoint frames. The base cursor and zero-seam methods are prior work as credited in the earlier notes.

## 1. Productive support rather than a selected exceptional set

Fix an idle I-edge seam $e$ of the physical frame cycle. A support is a subset of the original active physical bond labels. Call it **good** when it satisfies the two-sided cumulative-width condition (1) from [analytic_seam_bounds.md](analytic_seam_bounds.md), and **bad** otherwise.

Consider a motion-optimal fixed-trace route chosen to minimize its number $t$ of seam crossings. The union of the productive labels in any two consecutive inter-crossing intervals must be a bad support. Indeed, if it is good, the triple replacement theorem applies to that local subword treating every other label as passive. Events outside remain outside the same subword and preserve their before/after relations with every event inside. Required dependent pairs inside lie in the same retained run and maintain their order. The local replacement deletes crossings without increasing motion cost, a contradiction. This is the same dependence argument as the exceptional-label theorem, with the retained support chosen from the actual local interval rather than fixed beforehand.

Let $m_i$ be the total number of occurrences of active label $i$. Assign a nonnegative rational weight $w_i$ to every occurrence of label $i$. Suppose
\[
 \sum_{i\in A}w_i\ge1\quad\text{for every bad support }A .
 \tag{5}
\]
Write $W=\sum_i m_iw_i$ for the total event weight.

**Theorem.** There exists a motion-optimal fixed-trace route crossing the selected seam at most
\[
 \boxed{t\le 2\lfloor W\rfloor+2.}
 \tag{6}
\]

**Proof.** Partition the $t-1$ inter-crossing intervals into $\lfloor(t-1)/2\rfloor$ disjoint consecutive pairs, ignoring a possible final singleton. Every pair has bad productive support by the preceding argument; its actual event weight is at least the sum of the label weights of that support because every label appearing contributes at least once. By (5), the weight in each pair is at least one. The pairs contain disjoint event occurrences and weights are nonnegative, so
\[
 \lfloor(t-1)/2\rfloor\le W.
\]
Taking the integer part yields (6). ∎

This subsumes the binary exceptional certificate. Good support is hereditary under deletion: in any directional processed prefix, deleting selected bonds cannot increase the internal width of its selected runs (deleting an internal bond splits a run and decreases total width); hence the deficit in the directional scan of Section 2 cannot decrease. A support with no left or right prefix failure remains so after deletion. Therefore if deleting $B$ leaves good support, every bad support intersects $B$. The indicator weights $w_i=[i\in B]$ satisfy (5) and give $W=m_B$.

Fractional weights may give a strictly smaller certificate. They are not tuned to a particular route: they are obtained from the input support, its occurrence counts, and exact linear constraints.

## 2. Minimum weighted bad support in quadratic arithmetic

It suffices to search for a failure of the left-origin geometry condition or, separately, the right-origin condition. For one direction, scan the physical bond labels after the idle seam in their path order, positions $q=1,\ldots,n-1$. Retain or skip each active label; inactive labels are necessarily skipped.

As in the exceptional support DP, let $s$ be the processed retained internal width, $d=q-s$ the deficit, and $b$ a bit indicating previous retention. Start with $d=1,b=0$. Skipping increases $d$ by one and resets $b$ to zero. Taking an active label starts a new run (unchanged deficit, $b=1$) or extends the current run (decrease deficit by one, $b=1$). A run of length $\ell$ starting at deficit $d_0$ satisfies the left geometric inequality exactly if $\ell\le d_0$. Thus a left failure occurs exactly when an extension first reaches deficit zero.

Construct a directed acyclic graph of scan states $(q,d,b)$, keeping positive deficits only; a transition reaching deficit zero goes to a failure sink. A skip edge has cost zero. A take edge for physical label $i$ has cost $w_i$. There are $O(n^2)$ states and edges, since $1\le d\le q$, with two values of $b$.

The minimum source-to-failure path cost equals the least weight of a left-bad support. Every failure path selects such a support (remaining labels may be skipped). Conversely any left-bad support has a first failure prefix, whose weight is no greater than the full support's weight because weights are nonnegative. Reversing the bond scan gives the least weight of a right-bad support. The smaller of the two directional failure costs is therefore the exact minimum in (5), using $O(n^2)$ arithmetic operations. If no failure path exists in either direction, every support is good and the constraints are vacuous.

This gives an independent exact feasibility oracle for any proposed rational certificate, without enumerating all support subsets.

## 3. An explicit polynomial-size linear program

One can minimize $W$ subject to (5) without writing an exponential list of support inequalities. For both directional failure DAGs from Section 2, introduce separate potentials $z_v$. Use the same label weights $w_i$ in both DAGs, and impose
\[
 z_s=0,\qquad z_f=1,\qquad 0\le z_v\le1.
\]
For every skip edge $u\to v$, require $z_v-z_u\le0$. For a take edge of label $i$, require $z_v-z_u\le w_i$. Also require $0\le w_i\le1$; truncating larger weights to one cannot violate any constraint in (5).

Minimize
\[
 \sum_i m_i w_i.
 \tag{7}
\]

**Proposition.** Feasible weights of this explicit LP are exactly weights in $[0,1]$ satisfying (5).

**Proof.** Summing the potential differences along a failure path gives $1\le$ its weight, since source potential zero and failure potential one. By Section 2 every bad support has a failure prefix in at least one direction, hence (5).

Conversely suppose (5). For each direction set $z_v$ to the shortest distance from its source to $v$, capped at one, and set unreachable-state potentials to one. The shortest-path triangle inequalities and nonnegative edge costs give every stated edge constraint after capping. The failure sink has value one because every path to it costs at least one, or it is unreachable. ∎

There are $O(n^2)$ variables and inequalities, apart from the $n$ physical label weights. This is an ordinary rational LP whose optimum defines the strongest member of the fractional family. It may be solved by a suitable rational LP algorithm; no strongly polynomial runtime or floating-point certification is assumed here. In practice any rational candidate can be checked by the exact shortest-failure oracle, giving a valid bound even without proving LP optimality.

The packing dual has a direct interpretation. Choose nonnegative quantities of bad supports, with total quantity assigned to supports using label $i$ at most its occurrence count $m_i$. Maximize total packed quantity. In each directional failure DAG, every bad prefix is a source-to-failure path selecting each label at most once. One can express this packing without enumerating paths by assigning nonnegative flows to the DAG edges, conserving flow at intermediate nodes, and sharing capacities $m_i$ across all take-$i$ edges of both directional networks. Acyclic flow decomposition yields the corresponding fractional bad-prefix packing. Thus the dual is also a polynomial-size rational linear optimization problem.

Any feasible dual packing gives a lower bound on (7) by summing the bad-support constraints; when it matches a rational primal certificate, optimality is exact. Integer path packing could give a still stronger integer bound on how many disjoint bad interval pairs can occur (each pair consumes at least one occurrence of every label of a bad prefix), but no efficient unrestricted integer-packing algorithm is claimed.

## 4. A strict rational example

Take $n=8$, idle seam at bond zero, and one occurrence of each active label $1,\ldots,7$. The exact binary exceptional-support DP yields minimum exceptional count three. The following fractional weights are feasible:
\[
 (w_1,\ldots,w_7)=\left(\tfrac12,\tfrac12,0,\tfrac12,0,\tfrac12,\tfrac12\right).
\]
The exact directional shortest-failure checks give minimum bad-support weight one, so these weights satisfy every constraint (5). Their objective is $5/2$.

For an exact matching lower bound, use the following dual packing:

| Bad support | Packed quantity |
|---|---:|
| $\{1,2\}$ | $1/2$ |
| $\{2,3,4\}$ | $1/2$ |
| $\{1,3,4,5\}$ | $1/2$ |
| $\{6,7\}$ | $1$ |

Each listed support violates the literal geometry condition. The total quantity using any physical label is at most one, and the total packed quantity is $5/2$. Hence the rational fractional optimum is exactly $5/2$.

The universal analytic cap is $m+1=8$, and the best binary cap is $2\cdot3+2=8$. The fractional certificate gives $2\lfloor5/2\rfloor+2=6$. This is a rigorous strict improvement in a **completeness cap**, not a claim that six is the true necessary crossing count of a concrete trace order.

If every label count is multiplied by the same positive integer, the two certificate objectives scale by that factor because the feasible support sets and weights are unchanged.

## 5. Reproduction

Run the standard-library checker:
```sh
PYTHONDONTWRITEBYTECODE=1 python check_fractional_support.py
```

It compares exact rational weighted shortest-failure values against an independent direct subset/physical geometry oracle in 18 support/seam controls. For the strict example it constructs and checks both directional potential systems (56 reachable states and 82 edges each), verifies every dual support and label capacity exactly, and checks matching rational objectives $5/2$. It also verifies the cap against eight independent occurrence-subset movement-first/crossing-second optima on two trace orders and four endpoint pairs.

No floating LP solver is needed to certify this example; the checker uses rational arithmetic throughout. No production runtime or unrestricted sorter claim is made. The fractional cap can be combined with other independently justified per-seam caps by taking their minimum.

