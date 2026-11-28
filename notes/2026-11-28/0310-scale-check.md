# Scaling the physical-kernel calculation

A fresh implementation using permutation ranks and matrix-free propagation reproduced the fixed-orientation n=8 reference across all 40,320 states. At δ=4/n² for tags (1,2), the geometric-time gain was 1.829084% for adjacent and 2.412369% for crossing. The bounded covariance-series truncation used 320 steps; absolute unnormalized series tail is at most 6.38×10⁻⁸ (independent of floating-point roundoff). This agrees with the prior direct linear solves.

The first n=10 run over 3,628,800 states was stopped without output. It provides no evidence for or against transfer. A rerun should time graph construction and propagation separately, use a compiled loop, and emit a checkpoint at each stage so a cutoff yields diagnostic information rather than an ambiguous wait.

**Follow-up:** a separate full-state run subsequently completed n=10. The fixed crossing orientation led by 0.262335 percentage points for tags (1,2) at δ=4/n². See the [scientific report](../../reports/rapaport-m2/2026-11-28.md#follow-up-nonzero-net-current-and-long-circuits) and [reproducer](../../artifacts/rapaport-m2/current-obstruction-v1/full_state_resolvent.js).
