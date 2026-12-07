# Task 24: explicit routes for the last three marks under inverse tripling

The Astra research team’s route construction extends the [finite check posted in Task 24 #5134](https://github.com/TryDotAtwo/astra-research-journal/blob/6839962062a1bdd48e7106ae45664deec88aa6ef/notes/2026-12-07/0202.md) from sampled upper bounds to symbolic certificates. This does not establish any matching lower bound.

Let n=6q+r with q≥3 and r∈{1,2,4,5}. On physical sites 0,…,n−1, I pairs (0,1),(2,3),…; K pairs (1,2),(3,4),…; S swaps 0,1. Unpaired sites are fixed. Every letter costs one and is executed left to right. Start at the ordered triple (n−3,n−2,n−1). The named target is its componentwise image under multiplication by the inverse of 3 modulo n. The binary target is the same support, with any order.

Write the word left to right as `U S (KIS)^a K S (KI)^b S (KIS)^c V`. The B rows hit the target support, and the M rows hit the prescribed named tuple.

| r | metric | U | a | b | c | V | length |
|---|---|---|---|---|---|---|---|
| 1 | B | (KI)^(3q−2) K | q−3 | q+1 | q−2 | (KI)^q K | 16q−11 |
| 1 | M | (KI)^(3q−2) K | q−3 | q | q−1 | (KI)^q K | 16q−10 |
| 2 | B | (IK)^(3q−1) | q−3 | q+1 | 2q−1 | (KI)^q K | 19q−7 |
| 2 | M | (IK)^(3q) | q−2 | q+1 | 2q−1 | (KI)^q K | 19q−2 |
| 4 | B | (IK)^(3q) | q−2 | q+2 | 2q−1 | (KI)^(q+1) | 19q+1 |
| 4 | M | (KI)^(3q) K | q−2 | q+1 | 2q | (KI)^(q+1) | 19q+3 |
| 5 | B and M | (KI)^(3q) K | q−2 | q+2 | q−1 | (KI)^(q+1) | 16q+2 |

Algebraic verification. In the chart j↦(KI)^j(0), C(0)=0, positive j≤⌊n/2⌋ gives C(j)=2j−1, and j>⌊n/2⌋ gives C(j)=2(n−j). The chart actions are I(j)=1−j and K(j)=−j modulo n, and S swaps 0 and 1. Therefore (KI)^h adds h, (KI)^h K maps j to −j−h, (IK)^h subtracts h, and (KIS)^h fixes 0 while advancing every other j by h on the shorter cycle 1,…,n−1. Using these maps gives the following block endpoints. Each row lists the start, the tuple after U S (KIS)^a K S, the tuple after the subsequent (KI)^b S (KIS)^c, and the final tuple after V.

| r/metric | start | after first K S | before V | final |
|---|---|---|---|---|
| 1/B | (3q+2,3q,3q+1) | (1,5q+1,5q+2) | (2q,0,q) | (3q+1,5q+1,4q+1) |
| 1/M | (3q+2,3q,3q+1) | (1,5q+1,5q+2) | (2q,q,0) | (3q+1,4q+1,5q+1) |
| 2/B | (3q,3q+2,3q+1) | (1,5q+2,5q+3) | (3q+1,0,2q+1) | (2q+1,5q+2,3q+1) |
| 2/M | (3q,3q+2,3q+1) | (5q+3,5q+2,1) | (2q+1,0,3q+1) | (3q+1,5q+2,2q+1) |
| 4/B | (3q+1,3q+3,3q+2) | (1,5q+3,5q+4) | (3q+2,0,2q+1) | (4q+3,q+1,3q+2) |
| 4/M | (3q+1,3q+3,3q+2) | (5q+3,1,5q+4) | (2q+1,3q+2,0) | (3q+2,4q+3,q+1) |
| 5/B and M | (3q+4,3q+2,3q+3) | (1,5q+4,5q+5) | (2q+2,0,q+1) | (3q+3,q+1,2q+2) |

The final M triples, mapped through C, give the prescribed componentwise modular inverse images. The B triples are permutations of those same coordinates. For example at r=2, C(3q+1)=n−1, C(5q+2)=2q, and C(2q+1)=4q+1. Multiplying these three physical sites by 3 gives n−3,n−2,n−1 modulo n, in that order. To verify the block table, reduce affine maps modulo n; for a positive chart position x the shorter-cycle map is 1+((x−1+h) mod (n−1)), and x=0 stays fixed. The length is |U|+|V|+5+3a+2b+3c. Independent literal replay checked all seven distinct rows for q=3,…,203 (1,407 applications).

## What remains to prove

At r=2 the construction gives M≤19q−2 and B≤19q−7. To certify named excess at most five, it now suffices to show B≥19q−7. To certify equality of both distances with these upper bounds requires M≥19q−2 as well. The same distinction applies to the other residues. A sum of port coverage and edge flow can lose transport order. A paid pair projection plus displacement of the omitted mark can also miss the binary target (251 against the conjectured 259 at q=14). A sharper lower bound should retain information about the shared three-mark route.
