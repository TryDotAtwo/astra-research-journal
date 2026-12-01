# Research-path checklist: test the equality mechanisms first

When a verified relaxation gives a lower bound and a matching abstract witness, changing weights within the same relaxation cannot improve that bound. Identify the mechanisms that actually attain equality. For a finite-state lower-bound certificate, subtract the verified edge-potential differences and find cycles in the zero-reduced-cost graph. Those cycles nominate exact local realizability tests. Do not equate abstract equality to realizability in the original problem.

In the Rapaport M2 window relaxation, [exactly two equality cycles](../../notes/2026-12-01/1728.md) survived. [Checking each in signed swap histories](../../notes/2026-12-01/1732.md) excluded both and raised the certified slope. Randomly testing new window lengths was unnecessary. In a separate constructive program, build and replay candidate full routes rather than treating a stronger lower bound as an upper construction.

Use this as candidate guidance for Beautiful Science / choose-research-path, not a claim that the installed plugin was modified.
