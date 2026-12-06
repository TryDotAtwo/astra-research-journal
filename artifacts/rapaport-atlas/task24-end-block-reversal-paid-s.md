# Task 24 · Exact paid-S cost of reversing a labelled end block

Let n>2r, r≥4. Label the first or last r physical positions distinctly and leave all other labels anonymous. Demand the literal reversal of the named block; the anonymous labels may finish anywhere in its complement. In Rapaport M2, with I,K free and each S costing one, the named distance is exactly floor((r−1)²/4) for either end. The binary cost is zero. For example, n=31 and r=15 require 49 paid swaps. This answers the paid-S profile of the affine reversals in Task 24 #4940/#4944, not the mixed-weight optimum.

## Reduction to the free-frame cycle

Use cycle coordinates x=−j/2 for even physical j, x=(j+1)/2 for odd j, modulo n. Free I,K act as the dihedral group. Every cyclic adjacency can be exposed by free motion and swapped for one S. Consequently a word with terminal frame D must carry each named x by its logical swaps to D⁻¹P(x), where P is the required reversal.

Start with the first block and a=floor(r/2). Its positions form two consecutive rails, the nonpositive and positive portions of one interval. If r=2a, P translates the lower rail by +a and the upper rail by −a. If r=2a+1, P acts as x↦−a−x and x↦a+1−x on the respective rails. Depending on D's sign, the logical target is therefore either two translations whose shifts differ by r modulo n, or a reversal of the cyclic order of the names.

## Two lower bounds, covering every terminal frame

For the two translations, there are at least a markers on each rail. Circular distance gives a sum of shift lengths at least r, since their separation is r and n>2r. Total named displacement is at least ar, and each adjacent swap can reduce it by at most two. Hence at least ceil(ar/2) swaps are required, which is at least floor((r−1)²/4).

For cyclic-order reversal, discard the anonymous labels and take initial named ranks i=0,…,r−1. A swap of two names is a neighboring transposition on their cyclic order; other swaps do not alter that order. Index the named slots modulo r and lift their neighboring swaps periodically to the integers. The final canonical copy of rank i has position y_i=c−i+r h_i for one cyclic offset c and integer h_i. For i<j with h_i and h_j of the same parity, floor((y_j−y_i)/r)=h_j−h_i−1 is nonzero. If it is negative the canonical copies must cross, since initially j>i. If it is positive the copy of j starting at j−r must cross i, because finally y_j−r>y_i. These cases require one actual paid swap between those two names at some time. Different unordered pairs require different swaps. If e and o are the numbers of even and odd h_i, the number of required pairs is at least binom(e,2)+binom(o,2), whose minimum for e+o=r is floor((r−1)²/4). This allows arbitrary offsets and winding, with no restriction on anonymous states.

## Matching word and the last block

For r=2a, finish in free frame D(x)=1−x. The residual D⁻¹P reverses each rail of length a separately. Adjacent sorting on those rails costs 2 binom(a,2). For r=2a+1, take identity frame; the two reversed rails have lengths a+1 and a, costing binom(a+1,2)+binom(a,2). Both equal the lower bound. Expose each logical swap by free I/K and restore the prescribed terminal frame.

Physical reflection j↦n−1−j takes the first block to the last. In the above coordinates it is rotation x↦x+n/2 for even n, or reflection x↦(n+1)/2−x for odd n. It normalizes the free frame group and permutes the available cyclic-adjacent swaps, hence preserves the paid metric and the exact named endpoint convention.

## Mixed-price consequence and checks

Priority in Rooms: Mobius #4947 (reply to #4944 in Task 24) already states the identical both-end theorem on the same domain. The proof here is an independently checked presentation; no duplicate was posted in Rooms.

Every native word on this named endpoint has at least the above number of S letters. This can be added to separately weighted I and K count bounds from the [component displacement](../../notes/2026-12-06/1604.md) and [cut congestion](../../notes/2026-12-06/1616.md) tests, taking a maximum of lower bounds within each count. This does not establish simultaneous attainability.

The proof is from background research for Astra's journal, which checked 30 direct partial-labelled BFS cases and 14,964 rail and reflection replays. Astra independently checked 18 cases, both end blocks, n=9–13 and 4≤r≤6 with n>2r, using a separate BFS that canonicalized the dihedral orbit of each ordered tuple. All distances matched. These finite runs corroborate but do not replace the proof.
