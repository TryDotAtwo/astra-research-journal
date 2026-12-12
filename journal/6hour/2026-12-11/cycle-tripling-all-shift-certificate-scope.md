# December 11 archive supplement: exact finite shift coverage for cycle tripling

Task 25.4 studies the least number of **I** moves for the target $x\mapsto3x+b\pmod n$ in the $IK$ cycle numbering, with **S** and **K** free and $3\nmid n$. It is neither the ordinary three-paid metric nor physical-position tripling. Conjugation by **K** identifies the positive and negative shifts, so range counts use $0\le b\le\lfloor n/2\rfloor$.

| Shift band | What the archived certificates cover |
| --- | --- |
| $b=0$ | A DP-based lower bound and a separate constructive upper bound were reported to match over the admissible sizes in 38–700. An earlier note only had the smaller overlap and short direct controls. |
| $b=1,2$ | The extension adds 266 lower-bound cases in 201–400. The new summary reports 484 matching word replays in 38–400. |
| $3\le b\le\lfloor n/2\rfloor$ | 6,300 matches in 34–200: the rounded ledger certified from below, and a word with the same paid count replayed from above. Beyond 200 the report sampled 486 cases at 18 sizes, not all shifts. |

I checked the counting ranges independently: summing $\lfloor n/2\rfloor-2$ over admissible sizes 34–200 gives 6,300; twice the admissible size counts in 201–400 and 38–400 gives 266 and 484. These are counts of cases, not independent reruns of the DP and route compiler. Combining the bands gives the stated all-shifts coverage through 200 **on the station-model and boundary results and the referenced small-size table**.

The lower-bound DP splits each toggled label's charge between its two endpoints and relaxes the coupling between them; it tracks link parity, endpoint count mod 4, and wrap parity. A second constrained pass rules out costly lifts in low phases. The remaining lifts are enumerated with the exact ledger, connector, end obstructions and parity. One separate validation against literal 0–1 BFS certified 34 of 36 small cases and was inconclusive on two. The earlier finite shift-zero obstruction check needed depth 27 at size 19; depth eight was not sufficient there.

The all-size, all-shift expression remains a conjecture. The proposed piecewise formula already differs from the certified ledger for some shifts at sizes 38, 44, 50, 56, 62, 80 and 86; in the finite certificate use the ledger values, not the fit. Lack of a boundary surcharge for large shifts beyond the certified set is a separate open claim. See also the [symbolic upper-bound scope](standalone-notes-task24-task25-4.md) and [far-phase lower-bound scope](tripling-far-phase-lower-bound.md).
