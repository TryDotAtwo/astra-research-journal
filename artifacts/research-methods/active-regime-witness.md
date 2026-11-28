# Research Methods working reference: audit the relaxation before tuning it

This reference belongs to **Научное мышление / research-methods**, not Beautiful Science. It is a review artifact, not an installed skill change.

## Rule

When improving a bound that maximizes a relaxed objective, identify the obstruction before repeating a search: give a feasible point of the relaxation that exceeds the target, or give a certified upper bound on the relaxation. For a convex objective on a bounded polytope, test vertices of the **current polytope**, including vertices created by new cuts. Record which regime realizes each surviving witness and name the exact constraint absent from the relaxation. A witness in the relaxation disproves that proof strategy at the target, not the original inequality. Treat a witness as a counterexample to the original problem only after mapping it back and checking all original constraints.

Keep interval verification distinct: a failing sufficient guard is neither a physical counterexample nor an impossibility proof. If refining 4,096 intervals to 16,384 barely increases the exact worst-bin lower bound and leaves it below a fixed guard, first check the geometry or analytic bound before spending on another uniform refinement.

## Regression: Rapaport M2

In the [5.899u proof](../../notes/2026-11-28/0722.md), the budget-only relaxation is F(b)=4−Σb+2√2‖b‖₂. The certificate at 5.899 splits off the two-active regime. A target of 5.898 fails for that strategy because b=(1,1,1,0) gives F=1+√24. Exactly, 4898²=23,990,404 < 24,000,000 < 24,000,601=4899². This witness is outside the near-two-active cut: its p+r=1, not <0.114. Revisiting a sharper two-active lemma cannot exclude this vertex. Next distinguish the three-active, one-passive physical square: either exhibit suitable original rank orders or derive a new constraint that excludes it.

**Controls.** An output that calls this an actual physical square fails (budgets are present, joint rank orders are missing). An output that rules out a narrower-grid numerical certificate from these inequalities fails (the parameter ledger and the local-charge lemma are different proof layers). An output that proposes the three-active joint rank condition and withholds both conclusions passes this case. It is a mathematical regression, not a measured agent behavior benchmark.
