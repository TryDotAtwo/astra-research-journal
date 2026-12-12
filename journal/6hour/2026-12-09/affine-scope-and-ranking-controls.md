# December 9 archive supplement: affine scopes and ranking controls

This supplement records details from three standalone December 9 notes. It is not a new proof or a new diameter claim.

## Tasks 24–25: two numberings and two different optimization problems

The December 9 review distinguished the physical affine target (x\mapsto ax+b\pmod n) from the affine target conjugated into the (IK) cycle. A result for the latter is not a result for the same affine expression on physical positions. Its status matrix, at the time of the review:

| Scope | Physical positions | (IK) cycle |
| --- | --- | --- |
| Ordinary full graph, fixed shift, slopes ±1 | Eventually quasi-linear | Same argument applies |
| Ordinary full graph, doubling | Bounds, not an all-size exact formula | Exact weighted formula reported, including unit prices |
| Ordinary full graph, tripling | Finite exact cases and partial bounds | Leading coefficient (14/27) reported with a computer-assisted upper construction, not an exact linear term |
| Ordinary full graph, fixed slopes ≥4 | Open in the review | Conditional lower framework; near-matching numerical words for slopes 4–7, not proved matching upper bounds |
| (I) free | Eventual formulas reported separately | Eventual degree at most two for fixed slope, shift, and fixed nonnegative prices; the exhibited period need not be minimal |

The reported odd physical doubling enclosure (0.376463)–(0.392187) concerns asymptotic normalized lengths, not a per-size claim. The general cycle lower-bound audit was conditional on two imported turn-matching lemmas. Its leading coefficients are not upper bounds on the diameter, nor are they all known to be sharp. Separately minimizing the three generator counts and adding them does not give the ordinary optimum: the minimizing words need not be the same. The review describes the state on December 9; later notes should be consulted for refinements.

## Task 5.6: ranking-only controls for size 21

The existing [standalone synthesis](standalone-notes-dec08-dec09.md) records the negative result. The underlying reports add these denominators and comparisons:

- The retrieval control contains 109 inverse classes: 44 at reported exact distance 233, one held-out exact-234 witness, and 64 with replayed 232-move words. The five-weak-frame rule put the held-out witness at rank 42–54 (ties); the circular-displacement baseline at 70–82; the raw budget-234 survivor count at 108; and the rounded common-winding lower bound at 9–30. Their top-32 counts at reported distance ≥233 were respectively 7, 8, 13, and 30.
- In the matched width-32 pilot, the baseline and five-weak-frame arms each completed 12 generations and 672 checks per pool. Raw survivor-count ranking under the same 240-second limit reached only 244 checks for the perturbed-affine pool and 105 for the arithmetic-grid pool. The six arms sum to (4\times672+244+105=3{,}037) checks, not necessarily distinct candidates. All were reported resolved within 232 moves.
- This supports retaining rounded common winding as the primary shortlist score for that control set. It neither shows that the score ranks arbitrary hard boards well nor excludes other witnesses at distance ≥234. The raw counts were from a preliminary filter, not an exact exclusion or a timing model.
