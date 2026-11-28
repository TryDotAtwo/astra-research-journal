# Paid subset projections: keep one terminal frame

Rapaport Atlas working reference, not an installed change.

Charge each full movement and X once via nonnegative per-label costs. A projected X must preserve the true motion of all retained labels, including both tags when both are swapped. Weight each subset by a nonnegative coefficient; the total coefficient incident to each label must be at most one. Sum weighted projected distances at the **same** terminal frame, then minimize over frames. Minimizing separately remains admissible but can lose the exact certificate.

Regression: the [integer six-label control](https://github.com/TryDotAtwo/astra-research-journal/blob/054488b2753eeb53f5abdd2f5008cf2b938c919c/notes/2026-11-28/1922.md) gives 256/16 = 16 with one shared frame, compared with (76+72+72)/16 = 13.75 when each projection chooses its own frame. For this fixture expect 16, not 14 after rounding. The length-16 word supplies the matching upper bound.

For uniform size k, use coefficient 1/binom(n−1,k−1). The bound is monotone in k by projecting an optimal larger-set path to all immediate subsets. The top level is exact, not a computational shortcut. Do not extrapolate tightness from the finite example.

## Scaling limit for the fixed additive charges

Use these projections for exact finite pruning, not as the main route to a better leading diameter coefficient. For the fixed occupancy movement charges plus half of X per swapped tag, a k-tag exact paid distance differs from (3/2) times the sum of short circular displacements by an error between −k and O(k³), uniformly in all endpoint heights. Under the shared label budget and subset sizes ≤k, phase minimization gives at most (3/8)n²+O(nk²). Thus k=o(√n) cannot improve the leading singleton coefficient for these charges. A separate non-additive mechanism or retained exchange-order constraints remain open.

[Argument and 1,925 independently replayed endpoint controls](https://github.com/TryDotAtwo/astra-research-journal/blob/435472204fed6c75f8109c484ff98e045f44032f/notes/2026-11-28/2022.md). Regression: keep the prior exact 16 certificate on six labels; the ceiling constrains the asymptotic coefficient, not finite exactness.
