# Exact exchange-only minima give larger paid-word lower bounds

For a fixed I/K exit frame, express the residual on the circular line. Write r_i=(p_i−i) mod n, choose k=(Σr_i)/n, and subtract n from the k greatest residues. The resulting displacements sum to zero and span at most n: every selected residue is at least every unselected one. This is not only a balanced displacement heuristic.

[Jerrum's cyclic adjacent transposition result](https://doi.org/10.1016/0304-3975(85)90047-7), also stated as Lemma 3 and Theorem 4 of [van Zuylen, Bieron, Schalekamp and Yu](https://arxiv.org/pdf/1402.4867), gives the exact unconstrained swap count for such a lift. To apply the theorem, take the periodic lift Q_i=i+d_i, and sort by adjacent inverted order of lifted target positions. Each adjacent swap removes one periodic inversion orbit, so this terminates at zero and no inversion orbit is restored. In a span-at-most-n lift, for i<j the term |floor((Q_j−Q_i)/n)| is at most one; each pair of token names therefore swaps at most once. The theorem gives optimality among **all** cyclic adjacent swap schedules, not merely this chosen lift. The sum of periodic inversions is the exact exchange-only minimum under the fixed frame. The 46,200 complete adjacent-cycle-swap BFS states at n=5–8 agree. The [previous circulation certificate](../../notes/2026-11-30/1512.md) was sufficient but not necessary; its failures do not prevent applying the theorem.

For every possible literal exit, plug this exact exchange-only minimum into the ["short gaps" movement bound](compulsory-movement-gap-patterns.md), also enforce direct phase distance and movement parity, and minimize the sum. The result is still a lower bound on the **paid** word, because optimal swaps may incur more cursor movement or be inaccessible in a cheaper order.

| n | Official rows | Mean lower bound | Mean accepted length | Max aggregate savings, as % of accepted length |
| ---: | ---: | ---: | ---: | ---: |
| 20 | 200 | 123.280 | 172.020 | 28.33% |
| 25 | 200 | 200.505 | 276.280 | 27.43% |
| 30 | 200 | 298.950 | 407.255 | 26.59% |
| 50 | 200 | 888.950 | 1194.410 | 25.57% |
| 75 | 200 | 2071.595 | 2777.035 | 25.40% |
| 100 | 200 | 3775.095 | 5053.985 | 25.30% |

No full official route at these sizes reaches its lower bound. At all twelve size strata n≥12 the new lower bound is at most the incumbent on all 2,400 official rows. The percentages bound the savings that could still exist; they are not predictions or constructive solutions. No new score and no general diameter conclusion.
