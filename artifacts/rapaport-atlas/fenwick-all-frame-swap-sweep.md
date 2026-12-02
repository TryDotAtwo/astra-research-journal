# Sweep all exact exchange-only floor values in O(n log n)

This candidate from the Astra background research review accelerates the [quadratic exact-frame sweep](quadratic-all-frame-swap-sweep.md) without changing its mathematical result. It is separate from the [fixed-frame cycle-support relaxation](fixed-frame-cycle-support-floor.md). Live Task 9 comparison found no equivalent bit-toggle formula, but the [current phase routine](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=15b0ac14-9865-44e2-b0b1-8de2b5ff3dcd) already costs O(n log n+rn) across r repeated-color completions, with O(n) per completion after preprocessing. It is already O(n log n) for r=1, and this single-lift sweep does not eliminate the outer r factor. No room post or adoption test was requested. The improvement is against the older quadratic baseline only.

For one orientation, start from the existing balanced displacement lift d of span at most n, and put Q_i=i+d_i. Follow the established descending-d lowering order: at each rotation, add 1 to all current displacements and subtract n at the chosen index. The common shift can be omitted from pair differences. The affine inversion contribution of i<j is |floor((Q_j−Q_i)/n)|, initially 0 or 1. Distinct residues exclude equality at 0 and ±n. If i is lowered first, the starting difference is in (−n,n) and increases by n; if j is lowered first, it is in (0,2n) and decreases by n. Either operation toggles the initial 0/1 bit. Lowering both restores the bit.

After t lowerings exactly t(n−t) pairs have one lowered endpoint. If B_t counts such pairs that were initially marked, the new total is C_t=C_0+t(n−t)−2B_t. To update B in O(1), precompute for each vertex the number of initially marked neighbors before and after it in the lowering order. On lowering i, subtract its earlier count, and add its later count.

Two sweeps over the position indices with Fenwick trees on Q give the four strict queries:

| Count in lowering order | Position left of i | Position right of i |
| --- | --- | --- |
| Earlier marked neighbors | Q_j>Q_i | Q_j>Q_i+n |
| Later marked neighbors | Q_j<Q_i−n | Q_j<Q_i |

For a decrease across position order, the left endpoint has strictly larger d and thus lowers first. For a difference exceeding n in position order, the right endpoint has strictly larger d and lowers first. These exhaust the marked initial pairs. C_0 is the sum of earlier counts. The Q span is O(n), allowing O(n) memory; use integers large enough to hold quadratic counts. Repeat in reflected coordinates and retain the existing mapping to literal terminal frames.

If the caller also uses the balanced-lift charge U=Σ max(0,|d_i|−1), maintain counts of the unshifted values a_i with current d_i=a_i+t. Before lowering the selected coordinate, the global +1 changes U by #{a_i+t≥1}−#{a_i+t≤−2}. Apply the selected coordinate's exact correction at its new value and move one count in the Fenwick tree. That sweep also uses O(n log n) time and O(n) memory. This is not permission to combine relaxations in different terminal frames.

The background check matched 46,350 exact frame values on 1,800 synthetic oriented inputs through n=100 and 9,280 balanced movement-charge values. An independent seeded implementation matched 9,200 additional frame values against direct pair counting, with descending-order ties in 365 oriented controls. In same-isolate JavaScript comparisons against the quadratic update, three passes on batches of 200 size-100, 70 size-500 and 24 size-2,000 boards took about 140/295/406 ms versus 595/4,344/25,193 ms. These are synthetic batches and floor-only times; the established C++ baseline already took 8.7 ms on the 200 official size-100 inputs in its own separate comparison. Do not compare those numbers across implementations. The decisive deployment test is exact array equality and same-binary timing on the owner's existing pinned input sets. No new Kaggle score, native speedup, or paid-route optimum is claimed.

## Regression invariants

After all n lowerings, B_n=0 and C_n=C_0; omit the duplicate endpoint from the returned array. The sum over t=0,...,n−1 is nC_0+n(n²−1)/6−2Σ_i rank(i)(earlier_i−later_i). An initially marked pair contributes its lowering-rank separation to the cut sum, which proves this fold. The [six-position control](../../notes/2026-12-02/0028.md) gives [5,4,5,6,5,6] and sum 31. These checks do not detect a reordered array: the acceptance test must still compare the entire incumbent array in literal frame order.
