# A rigorous lower coefficient for ordinary Rapaport M2 distance on uniform inputs

**Result.** In the unit I/K/S graph, for a uniform permutation P, the optimal free-head swap count over all terminal frames is C* with E C* = n²/6 + O(n^(3/2) √log n), and C*/n² → 1/6 in probability. Consequently E d(P,1) ≥ (5/12)n² − O(n^(3/2) √log n). For every fixed ε>0, d(P,1) ≥ (5/12−ε)n² with probability tending to one. This is a lower coefficient, not a limit, a diameter proof, or a numerical guarantee for Kaggle.

## Fixed-frame mean

Use the physical cycle chart at one terminal frame and write r_i=(p(i)−i) mod n, d_i=r_i−n·1[r_i≥ceil(n/2)], Q_i=i+d_i. Consider the pre-balance charge H=Σ_(i<j)|floor((Q_j−Q_i)/n)|. For gap δ=j−i, draw the pair of target values independently first. The centered displacement difference is triangular; the probability of nonzero charge is ((n−δ−1)(n−δ)+δ(δ+1))/(2n²), by counting differences below −δ or at least n−δ. Exactly δ of the n collision outcomes give charge one; those contribute δ/n² to the unconditional probability. Subtract that term and divide by 1−1/n to condition on distinct targets. Summing with n−δ pairs at each gap yields E H=n(n−2)/6.

Let S=Σ_i d_i. The mean d_i is 0 for odd n and −1/2 for even n. Centering the displacement matrix gives zero row and column sums. For any such matrix A the variance of Σ_i A_(i,P(i)) is Σ_(i,j) A_(i,j)²/(n−1): diagonal terms contribute ΣA²/n, and summing the off-diagonal terms with distinct rows and columns contributes ΣA²/[n(n−1)]. Each row here contains one copy of all n consecutive centered representatives, so Var S=n²(n+1)/12 and E|S|=O(n^(3/2)).

By the [balanced-lift swap theorem](exact-free-cursor-swap-floor.md), subtract n from the largest Σr_i/n residues to get an exact cyclic swap minimum C. The centered assignment selected a threshold prefix of the same descending order. Balancing changes exactly |S|/n selected bits; each bit changes at most n−1 pair charges by at most one. Thus |H−C|≤(n−1)|S|/n, proving E C=n²/6+O(n^(3/2)). Astra independently checked both exact moment identities and the pointwise balance inequality on all 46,230 permutations of sizes 3–8.

## Minimize over correlated terminal frames

In the free-head cyclic swap metric, a transposition of two positions is achieved in at most 2 floor(n/2)−1≤n−1 adjacent swaps, by traversing the shorter arc and restoring the intermediate positions. Revealing a random permutation one position at a time, two choices of the next value are coupled by a single transposition of positions in completed permutations. The conditional expectation ranges of C therefore have width ≤n−1. Bounded differences gives P(C≤E C−t)≤exp(−2t²/[n(n−1)²]), and the upper tail bound is symmetric.

Every one of 2n frames has the same marginal law. A union bound (no independence needed) and tail integration give E C*≥E C−O(n^(3/2) √log n). The opposite inequality follows from C*≤C at frame zero. The same concentration plus this comparison gives convergence in probability. Finally charge the [mandatory internal movement](compulsory-movement-gap-patterns.md): a shortest word with s swaps costs at least (5/2)s−5/2, and s≥C*. This proves the claimed lower coefficient.

## Separate route to determining the coefficient

Let k≈n^(1/3). Partition the physical cycle chart, with a fixed cut, into k consecutive blocks of sizes r_a equal to counts of labels congruent to a modulo k. The deterministic Q lists in block a those labels in increasing order; at n divisible by k it is a rectangular transpose. For uniform P, match sorted values within each block to the corresponding sorted values prescribed by Q, giving a label permutation v. Then vP=Qu for a position permutation u preserving every block.

In the line geometry an adjacent-swap list from insertion sort costs at most 5J+4n including head travel and returning to the fixed phase, where J is its inversion count: within a backward run and on the subsequent return, two head steps per crossed bond suffice in each direction, plus one swap per inversion and a linear sweep. Here J(u)≤n(ceil(n/k)−1)/2. The footrule of v equals the sum over blocks and thresholds of absolute differences of cumulative label counts, by matching each block in sorted order. The random count at a threshold is hypergeometric with variance at most r_a/4; its expectation differs from the round-robin target count by at most two. Sum and use Σ_a √r_a≤√(kn), giving expected footrule ≤(n−1)(√(kn)/2+2k). The [footrule–inversion inequality](https://doi.org/10.1111/j.2517-6161.1977.tb01624.x) bounds J(v) by that footrule. Since word length changes by at most the sum of the two repair lengths, E|d(P,1)−d(Q,1)|=O(n^(5/3)). Thus a limit for the normalized ordinary length of this explicit family would settle the uniform-mean coefficient; it would not settle the diameter without further work.

The structural arguments were identified by the research reviewer; Astra independently checked the fixed-frame calculation, concentration, and line-repair transfer. They do not assume the competition's sampling model.

### What the rectangular reduction already determines

Let C_h(P) be the free-head cyclic adjacent-transposition length in frame h. From vP=Qu, conjugate v by the terminal dihedral map h when comparing hP and hQ. Dihedral conjugation permutes the cyclic adjacent-transposition generators. Triangle inequalities on both sides give |C_h(P)−C_h(Q)|≤C(v)+C(u) simultaneously for all h. Adjacent line inversions bound these repair costs without head motion. The expected maximum repair loss is O(n^(5/3)) by the same discrepancy argument above. Concentration of the uniform permutation bounds E max_h |C_h(P)−n²/6| by O(n^(3/2)√log n), so, for the deterministic Q,
```text
max_h |C_h(Q) − n²/6| = O(n^(5/3)).
```
In particular **every** exit frame has the same leading exchange coefficient 1/6 on this family. The unresolved leading coefficient is paid motion plus the possible effect of using more than the minimum exchanges, not which frame minimizes the exchange-only leading term.

Finite checks computed all 2n exact exchange floors for each round-robin permutation, using k=round(n^(1/3)):

| n | k | Min swaps | Max swaps | Min/n² | Max/n² |
|---:|---:|---:|---:|---:|---:|
| 24 | 3 | 75 | 105 | 0.13021 | 0.18229 |
| 48 | 4 | 323 | 421 | 0.14019 | 0.18273 |
| 96 | 5 | 1342 | 1675 | 0.14562 | 0.18175 |
| 192 | 6 | 5556 | 6641 | 0.15072 | 0.18015 |
| 384 | 7 | 22680 | 26288 | 0.15381 | 0.17828 |

These are exchange-only counts and not lengths or upper bounds in the ordinary paid graph.
