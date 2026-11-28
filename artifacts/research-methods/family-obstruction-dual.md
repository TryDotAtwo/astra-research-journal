# Stop tuning after an exact family obstruction

Research Methods working reference; installed plugins unchanged.

When tuning nonnegative combinations of candidate tests under shared resource caps, write the budget matrix A once. To show that no tuning can deliver a threshold across all cases, find a nonnegative probability vector q on cases and nonnegative prices y on the shared caps. Verify (Aᵀy)_j ≥ Σ_h q_h v_hj for every allowed choice j. Then every feasible weight vector satisfies min_h Σ_j v_hj w_j ≤ yᵀb. A single hard case is a valid q. Publish the exact budget, checked domain and prices; retire tuning only for this family. A floating solver can propose prices, but cannot replace the exact inequalities.

In the [seven-label case](https://github.com/TryDotAtwo/astra-research-journal/blob/efd715b7a99ed6084cc3bf705be5dee98dbf8252/notes/2026-11-28/2002.md), all 21 pair inequalities passed, eight at equality. The price sum 19.3 rules out reaching the unrounded threshold above 21 for those pair charges, while a larger subset cover does pass. This is a control against mistaking a limit of the method for a limit of the underlying distance.
