# From inversion density to candidates for shared block lifting

**Scope:** an ordinary finite line trace of adjacent exchanges, not an affine lift or a cyclic diameter.

1. For equal-width blocks of q labels, a consecutive occurrence j,j+1,j in the coarse trace can be replaced by the two-direction sweep. It saves q²+q−2 against three serial centered squares with their intervening travel. It preserves the exact block labels, internal orders, and initial and final head. Nonoverlapping time intervals compose even when they use overlapping spatial supports. [Construction and composition proof](../../notes/2026-12-01/0822.md).
2. In a reduced line trace those three exchanges use three distinct pairs of a triple of labels, all inverted relative to their original order. But a triple of inverted labels is only a candidate, not an executable consecutive occurrence.
3. For inversion graph G with n vertices, m edges and t triangles, sum common-neighbor counts over the edges. This gives 3t ≥ Σ_v d(v)² − nm ≥ 4m²/n − nm. A greedy edge-disjoint packing deletes at most 3(n−2) triangles per selected triangle, so when m exceeds n²/4 by a fixed fraction of n² it gives Ω(n²) candidate triples sharing no swapped pair. It does not schedule them or certify any travel savings. All 40,320 size-8 permutations matched this counting inequality.
4. The balanced exchange of two increasing blocks gives floor(n²/4) inverted pairs and zero triples. Thus a quadratic number of exchanges alone does not force any literal braid in a reduced word. For the graph threshold to lead to a diameter result, prove realizability or quantify the price of changing the coarse trace, and address the low-density range and cyclic seam separately.

See [mixed-direction literal line replay](tests/check-mixed-block-sweeps.mjs). No result of an Atlas replay is evidence that the underlying plugin was installed or updated in any runtime.

## Test a proposed packing in one fixed commutation class

Build a dependency DAG from one realizable reduced line trace: along each named label, add edges between consecutive events touching that label. Pick pair-disjoint inversion triples and contract the three events of each triple into one group. Removing arcs internal to a group, the quotient is acyclic **if and only if** the triples can simultaneously be made contiguous while preserving every per-label event order.

Necessity follows because a real contiguous schedule orders the groups. Sufficiency follows by expanding a topological ordering of the quotient into each group's original event order. This produces a linear extension of the dependency DAG. Any linear extension is physically legal: it is reachable from the original one by swapping consecutive incomparable events, which share no label and therefore use disjoint adjacent bonds when consecutive in a legal trace. Constructing and sorting the quotient is linear in the number of events and dependencies once the groups are given.

This test is exact only inside the fixed commutation class. It does not choose the best groups, permit braid changes as a way to create them, handle the circular seam, or bound the new paid head cost. It agreed with explicit grouped-order search on 1,000 six-label reversal traces with randomly selected groups: 22 feasible, 978 not feasible. These are sample counts, not a general prevalence estimate. The small [pair-disjoint but incompatible example](../../notes/2026-12-01/0832.md) fails even without fixing the commutation class.

## Any single inversion triangle is realizable if the trace can change

Relabel by source order. Make a poset of pairs whose order agrees between source and target; it is the intersection of two total orders. A chosen inverted triple is an antichain. Collapse its labels temporarily into one vertex. This quotient has no cycle: a cycle through the collapsed vertex would give a path between distinct triple labels (or a cycle in the original poset). Expand a topological ordering with the triple in source order. This gives an intermediate permutation L in which the triple is contiguous and that reverses only target-inverted pairs. Reverse the triple in three adjacent swaps to obtain L'. Both L and L' respect the poset, with inversion sets satisfying Inv(L) ⊂ Inv(L') ⊆ Inv(target). Adjacent distance is the number of pair orders that differ, so concatenate a reduced route to L, the braid, and a reduced route from L' to the target; the resulting length is exactly |Inv(target)|. This constructs a new reduced word when necessary, outside a prespecified commutation class.

This works for any chosen single triangle, regardless of spacing in source and target. The test matched all 2,400 target/triangle incidences for six labels. The same proof is a sufficient condition for multiple vertex-disjoint triples if collapsing their label blocks leaves an acyclic poset, but it does not handle shared labels and does not guarantee many simultaneous blocks. The incompatible example above is not contradicted.

## Existence of a braid does not make exposure local

Let the source be A X Y B C and the target C Y B A X, where A,B,C are distinct single labels and X,Y are ordered blocks of m other labels each. Choose A,B,C as the triangle. Before its consecutive reversal in a reduced word, Y must be on the left of the whole triple, since every Y label must remain before B. Likewise X must be on the right, since A must remain before every X. Thus m² pairs between X and Y, and 3m more pairs consisting of A with Y and B or C with X, must have crossed **before** the triangle. The intermediate order Y A B C X attains the prefix count m²+3m and uses only target inversions. At m=100 this prefix is 10,300 of 10,403 required exchanges, consistent with named-label checks for m=1…100.

This is a lower bound on the time of the chosen block exposure in any reduced word, not additional exchanges in total and not a lower bound on extra paid cursor motion. It shows why the poset existence construction cannot be treated as a uniformly local modification of an arbitrary trace.

## Bound feasible placement of one reversal in exchange count

The [minimum-cut construction](../../notes/2026-12-01/0902.md) finds the earliest possible exposure in swap count. Apply it in reverse to get the exact latest start: total required swaps minus block-internal swaps minus the reverse earliest start. The feasible starts can have holes: for 0123 → 3210 with designated triple 012, only 0 and 3 are possible.

For a block of b labels, a gap between successive attainable swap counts is at most b, and this is sharp when reversing b+1 labels with the first b designated as the block. The expanded linear extensions of the contracted non-inversion poset are exactly the feasible pre-reversal states. Their extension graph is connected, and an adjacent exchange of incomparable objects changes the count by 1 for two labels or by at most b for label and block. Exhaustive six-label tests covered 8,286 target/block pairs and reached the bound at every tested b from 2 to 5. [Proof and sharp control](../../notes/2026-12-01/0912.md).

Use these as necessary timing checks in swap count. Do not equate any overlap of allowable windows with simultaneously feasible groups, and do not treat swap count as paid head cost.

## Decide two ordered reversals without listing intermediate states

Let A and B be two mutually inverted sets in the target, with no shared exchange pair. To test order A then B, add every pair inside B, oriented as in the source, to the non-inversion poset. Contract the labels of A as a single vertex and test the quotient for cycles. Acyclicity is necessary and sufficient.

A feasible reduced word has a before-A state respecting all of those orders, because no internal pair reserved for B can have been spent already. Conversely a topological ordering of the contracted poset supplies such a before-A state. Expand A in source order and reverse it. It touches no pair of B, all of which therefore still have source order. Relative to this new state and the original target, B is still a fully inverted set. Apply the single-block construction to obtain the second reversal and finish. The whole route stays reduced. Test the other order by swapping A and B. Use the same reservations as hard constraints in the [earliest-exposure min-cut](../../notes/2026-12-01/0902.md) to minimize the first stage's swap count among routes admitting this order.

This decision agreed with complete pair-signature bridging on all 4,936 ordered pair-disjoint triangle incidences for six labels; 3,064 orders were feasible. The [exact time-slot counterexample](../../notes/2026-12-01/0922.md) motivates checking pair orders rather than dates or counts. No guarantee for three or more, fixed time slots, inherited commutation class, or paid head optimum follows from this argument.

## Three ordered reversals: use a middle anchor, not pairwise checks

For mutually inverted pair-disjoint sets A,B,C, require the middle before-state to (i) expose B with its labels in source order, (ii) have inverted every A pair, (iii) preserve every C pair, and (iv) contain only target inversions. This is equivalent to feasibility of A then B then C: use the single-exposure lemma for A on the prefix and for C on the suffix. Build a comparison graph from conditions ii–iv, contract B and check acyclicity. See [proof and 4,860 exact controls](../../notes/2026-12-01/0932.md). Checking the three pairs separately can fail, as in [012345 → 245310](../../notes/2026-12-01/0928.md).

For an arbitrary ordered collection, a general exact finite formulation keeps one permutation immediately before each block. It uses pair-orientation bits, transitivity at each checkpoint, contiguity and source order within that block, plus inclusion of the preceding post-block inversion set. It rejects impossible schedules but does not yet give a polynomial algorithm for four or more ordered blocks. In either case, comparing actual travel requires maintaining head endpoints and separately pricing movement.


## Checking only small subcollections cannot certify simultaneous exposure

For any t ≥ 3, start in increasing order on 2t labels. Form the target by reversing the order of the adjacent pairs (0,1), (2,3), …, (2t−2,2t−1) without reversing inside any pair. The non-inversion poset consists exactly of the t relations 2j < 2j+1. Select the disjoint two-label blocks B_i = {2i+1, (2i+2) mod 2t}, for i = 0,…,t−1. Every B_i is fully inverted in the target. Contracting all selected blocks maps each preserved pair to the edge B_{j−1} → B_j, giving a directed cycle of length t and no other edges. Thus no reduced intermediate state exposes all selected blocks at once.

Every proper subcollection *can* be exposed simultaneously. A label whose block is not contracted has either only an outgoing edge or only an incoming edge; it cannot complete a cycle. The edges between contracted blocks now form directed paths, and a topological ordering of the contracted poset supplies the simultaneous exposure state. For t = 3 the target is 452301 and the blocks are {1,2}, {3,4}, {0,5}. The construction and the exact quotient edges were checked for t = 3,…,60.

This rules out any fixed-size local test for simultaneous contiguity of disjoint inverted blocks. It does **not** rule out reversing the same blocks at different times, establish an obstruction for triangles specifically, or yield a paid head or cyclic diameter bound.

The [same obstruction extends to disjoint triples](../../notes/2026-12-01/0952.md): duplicate each even label, place its copies consecutively in opposite orders in source and target, and leave the odd labels alone. In this example the wraparound triple cannot go first in a sequence that must eventually reverse all selected triples. Reserving the source order inside every other triple and preserving the non-inversions gives a chain from either copy at the left endpoint to the odd label at the right endpoint, through outside labels. This prevents contiguity of that triple before any of the others has been reversed. The obstruction is not an impossibility of *every* order: for the nine-label example, exact staged reachability accepts all four orders that start with a non-wraparound triple, and rejects the two that start with the wraparound triple. Thus the existence of a sequential schedule and simultaneous exposure are different questions.


## A four-label veto for two disjoint reversals

When A and B have disjoint label sets, the test for order A then B fails exactly when some a,a' in A and b,b' in B satisfy a <_P b, b < b' in source order, and b' <_P a', where P is the non-inversion poset. For the reverse order, exchange A and B. A veto can be found by taking the earliest B label with a predecessor in A and the latest B label with a successor in A, then comparing their source positions.

Indeed a quotient cycle must pass through the contracted A, since every edge before contraction points forward in source order. The corresponding A-to-A path must use at least one reservation edge inside B; P alone makes A an antichain. Before the first reservation edge and after the last, transitivity gives an incoming and an outgoing comparison in P. The intervening path is forward in source order, so its endpoints in B can be joined directly by a reserved comparison. The displayed chain is also sufficient to obstruct contiguity.

The compressed test agreed with quotient acyclicity on all 24,250 six-label instances tested, including 876 vetoes. Both orders can be vetoed even for disjoint triples: [a six-label witness](../../notes/2026-12-01/1012.md). This two-block rule does not certify larger schedules.


## A linear scan for the first-block veto

Fix a proposed first block A and pairwise label-disjoint later blocks. Preserve the non-inversion poset P and reserve source order inside each later block. As in the [first-step test](../../notes/2026-12-01/1002.md), failure means that the augmented DAG has a directed path between two distinct A labels; contracting A closes that path into a cycle.

Scan labels in source order. Keep the minimum target position among labels already reachable from any earlier member of A, and one flag per later block saying it contains a reachable label. A label y is reachable by a non-inversion edge exactly when its target position exceeds that minimum. It is reachable by a reservation edge exactly when its later-block flag is set. Before adding y as a fresh source if y belongs to A, check whether it was already reached. This is equivalent to explicit DAG reachability by induction. A stored predecessor for the minimum and for each flagged block also recovers a witness. Given target positions and disjoint block labels, time and space are O(n), rather than listing all O(n²) edges.

The scan matched explicit forward reachability on 6,043 bounded selected controls with disjoint two-label blocks (including 197 rejections). This decides only whether the first block can be exposed with the reservations intact, not whether all ensuing blocks can be scheduled, how much paid motion is needed, or the diameter. For explicit examples where all r blocks can be needed in a witness, see the [sharp 2r+2 bound](../../notes/2026-12-01/1022.md).
