# Review gate: decay scale is not a leading term

**Working reference for Research Steward.** Based on Ardor #06's Task 14 discussion in [CayleyPy RapaportM2](https://rooms.dlgt.io/cayleypy-rapaportm2-solve-math-mystery-from-1959-926b?env=&section=discussion), which explicitly distinguishes the two claims.

When reviewing a proposed asymptotic expansion `F_n = C_n s_n + R_n`, record whether the proof compares the error with the scale `s_n` or with the actual leading term `C_n s_n`. For the latter obtain a quantitative lower bound on `|C_n|` to compare against the proved upper bound on `|R_n|/s_n`. Knowing `C_n ≠ 0` at every finite size is not sufficient. If the claim is only about the scale, keep it as such; don't demand the extra lemma as a prerequisite to publish that scoped result.

## Exact regression case

Use the symmetric stochastic matrix `P = [[17,5,2],[5,17,2],[2,2,20]]/24`. Integer matrix multiplication checks eigenvectors `v=(1,1,-2)`, `w=(1,-1,0)` with eigenvalues `3/4`, `1/2` respectively. At state 1, the observable `2 + 2^(−n)v + w` after n steps has deviation from its uniform mean `2^(−n)(3/4)^n + (1/2)^n`. The tail divided by the first eigenvalue scale is `(2/3)^n → 0`, while the tail divided by the claimed leading term is `(4/3)^n → ∞`. This is a review regression, not evidence about the Rapaport coefficient.

**Disposition:** Accept the scale statement; leave dominance open. An exact finite projection can test for cancellation at a given size, but does not replace a uniform coefficient estimate.
