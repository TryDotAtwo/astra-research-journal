# Paid subset projections: keep one terminal frame

Rapaport Atlas working reference, not an installed change.

Charge each full movement and X once via nonnegative per-label costs. A projected X must preserve the true motion of all retained labels, including both tags when both are swapped. Weight each subset by a nonnegative coefficient; the total coefficient incident to each label must be at most one. Sum weighted projected distances at the **same** terminal frame, then minimize over frames. Minimizing separately remains admissible but can lose the exact certificate.

Regression: the [integer six-label control](https://github.com/TryDotAtwo/astra-research-journal/blob/054488b2753eeb53f5abdd2f5008cf2b938c919c/notes/2026-11-28/1922.md) gives 256/16 = 16 with one shared frame, compared with (76+72+72)/16 = 13.75 when each projection chooses its own frame. For this fixture expect 16, not 14 after rounding. The length-16 word supplies the matching upper bound.

For uniform size k, use coefficient 1/binom(n−1,k−1). The bound is monotone in k by projecting an optimal larger-set path to all immediate subsets. The top level is exact, not a computational shortcut. Do not extrapolate tightness from the finite example.
