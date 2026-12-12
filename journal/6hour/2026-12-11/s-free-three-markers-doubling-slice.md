# Task 25: three marked positions under cycle doubling, S free

Archive supplement for December 11, 2026, 22:48 UTC. The source establishes cost 7 on the integer line for the binary first-three-position quotient at multiplier 2, shift 0, with S free and I,K paid. It transfers this result to odd n≥367 via a general stabilization theorem. The specific slice admits the sharper cutoff **every odd n≥7**, as detailed below.

In the chart x↦(IK)^x(0), with K applied first, the root marks X={−1,0,1} and the affine target marks Y={−2,0,2}. The three actions are I:x↦1−x, K:x↦−x, S:swap 0 and 1, applied to all three marked coordinates. This is a binary quotient, not the distance of the entire affine permutation or an ordered three-token state.

## Source argument on the line

After moving I,K to the right in a word, the resulting dihedral frame maps X onto X+h. Each edge where the left-prefix count of X+h differs from that of Y needs at least one adjacent swap. Thus the frame walk must visit all the required swap edges, then reach the endpoint frame. Its best bound is 6, attained only as a travel lower bound for the endpoint translation h=−1. At that length the frame must walk from coordinate 0 to 2 and back to −2. The swaps act on X−1 in reverse walk order. The edge (−1,0) is offered before the first opportunity to move the mark away from 0, so it cannot clear −1. The source excludes cost 6 by order, not by travel alone. A cost-7 witness applied left to right is **I K S I K S K I K S** (seven paid letters).

## Independent exact-depth check and finite cutoff

Starting from X, take S-closure, then alternate one paid I/K step and S-closure, deduplicating by the sorted three-coordinate set. On the integer line the exact new layer counts at paid depths 0,…,7 are **1, 1, 2, 4, 4, 5, 7, 11**. Y first occurs at depth 7. The witness above replays exactly.

For any word of paid cost ≤6, replay it on the line from X. At every step the lifted coordinates stay in [−7,7]: each paid action increases the absolute coordinate by at most one, and S only exchanges 0 with 1. For n≥11, within [−7,7] the only integers congruent to 0 or 1 are 0 and 1. Reduction modulo n therefore commutes with every step of the lift. The only integers in the same interval congruent to the target residues −2, 0, 2 are the target coordinates themselves. Thus no cyclic word costing at most 6 can succeed without succeeding on the line. The explicit line witness visits only [−3,3] and reduces to a valid word at these sizes. This proves cost 7 for odd n≥11 without the general cutoff.

Direct cyclic searches fill the remaining cases: n=7 and n=9 both cost 7; n=5 costs 3 (application word I K I S). At n=3 all three sites are marked and the quotient distance is zero. As separate finite controls, every odd n from 7 to 51 and sizes 101, 367, 369, 1001 gave distance 7. Nothing here resolves other shifts, multipliers, widths, or the full Task 25.
