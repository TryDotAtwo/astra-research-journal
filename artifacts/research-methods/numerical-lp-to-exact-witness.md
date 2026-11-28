# Research Methods working case: turn a numerical LP answer into a valid certificate

An optimization solver's reported optimum is not a certificate. Even entrywise conversion to nearby fractions can violate a coupled constraint. In the joint-pair screen a denominator-limited reconstruction overspent one cursor edge's unit budget by about 2.58×10⁻⁸; the exact verifier rejected it.

Use one-sided quantization and repair the complete coupled budget, not the objective. Round nonnegative edge allocations down on a fixed rational grid and divide each edge's allocation by max(1, its rational total). Recheck every unit constraint in rational arithmetic. Then discard the solver's potentials and recompute all projected shortest distances with exact weights before minimizing over all endpoint phases. The resulting number is a verified lower witness, not an exactly certified optimum; the latter still needs a verified dual or another rigorous upper argument. Do not enforce this particular normalization on LPs with affine equalities or non-monotone budget constraints.

Controls after repair: n=5 target (0,2,4,1,3), exact admissible 4.999974 vs baseline 29/6; n=6 target (0,3,5,1,4,2), exact admissible 6.999949 vs 33/5. Solver-only optima reported as 5 and 7. This working reference does not imply installation or change the science-path selection skill.
