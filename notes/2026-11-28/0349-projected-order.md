# 03:49 UTC: projected comparison beyond individual pairs

At n=8 and δ=4/n², tested the fixed-orientation comparison on the full 20-dimensional tagged span. As coefficient-space pivots, remove the seven edges from label 0 and edge (1,2). The removed edges form a connected graph with one odd cycle, so their unsigned vertex-incidence matrix has full rank: a left-kernel vector would alternate around the triangle and hence vanish everywhere. Thus the remaining 20 f_ij form a basis modulo the vertex-star dependencies.

For each basis vector the full 40,320-state propagation produces a resolvent column. Let G be the Gram matrix of the basis, and D the symmetric part of its cross-form for R_adjacent − R_crossing. The smallest and largest computed generalized eigenvalues of (D,G) were **0.02862716** and **0.17570668** in uniform normalization, with smallest Gram eigenvalue 0.02716294. The sum, 1.67387453, agrees with the unnormalized trace difference implied by the all-pair test. Thus every tagged linear combination improves in this numerical n=8 comparison, not just the 28 named pairs.

The combined geometric tail has operator-norm bound 1.21×10⁻⁷ after 320 terms. Floating-point errors were not enclosed; a fixed-point matrix construction and verified positive-definiteness are the next certification steps. This finite comparison is neither an all-size operator inequality nor a worst-start mixing proof.

[Tagged-frame identity](0342.md) · [All-pair trace](0349.md).
