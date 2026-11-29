# Exact monotone-tail completion for a fixed event DAG

For a fixed circular exposure model, let x be the current lifted cursor, I the already-executed order ideal, and R_v a nonempty set of allowed exposure residues for each residual event v. Assume zero cursor displacement for execution, with predecessor and successor allowed at one coordinate in topological order. Write next_R(y) for the least lift at least y with residue in R.

In residual topological order compute E_v = next_{R_v}(max({x} ∪ {E_u : u → v and u ∉ I})). Every forward-only schedule must execute v at or after E_v by induction. Scheduling all events at their E_v in topological order when times tie attains the entire vector, so these bounds are simultaneous. Completion is F = max({x} ∪ {E_v}). If the required terminal residue is t, minimum forward movement is next_{ {t} }(F) − x. For a fixed terminal lift e, completion is feasible iff e ≥ F and the required residue matches. The swap count stays fixed. This applies to a tail after any verified prefix, not just at the original origin.

For singleton exposures r_v, with x = n q_0 + r_0, the wrap counter satisfies q_v = max(q_0 + [r_v < r_0], max_{u → v, u ∉ I}(q_u + [r_v < r_u])). This weighted longest path counts descents along exposure residues, not vertices. Sorted general R_v gives one successor query per event, plus a topological edge scan.

Independent direct cursor-scan comparison: 1,600 seeded random DAGs (3–50 residues, 1–64 events, up to five residues per event, signed origins), all computed event times matched. In these synthetic cases all 1,600 completion coordinates were earlier than the coarse n·depth allowance (largest difference 493 cursor steps). These are not benchmark speed measurements, and no frozen production root was available for this comparison.

Use as an exact tail-budget test only after all allowed reversals have been accounted for; it is not a rejection rule for an unrestricted suffix. For example, from 1 on a ring of size 6, an event exposed only at 0 costs 5 forward steps but can be visited by one backward step. A production trial should apply this test at the last-reversal nodes of one frozen fixed-DAG instance and count changed cap decisions, not synthesize another toy family or claim a diameter improvement.

## Fixed finish, multiple starts

For a batch with the same residual DAG, exposure sets and terminal lift, use [the reverse-topological recurrence](../../notes/2026-11-29/1540.md) once. It yields the latest feasible start, so each candidate start needs only a threshold comparison. It agreed with the forward computation on 33,111 start positions across 400 generated DAGs. Do not reuse across different residual DAGs or exposure constraints. For the same constraints, translation by a whole ring is exact: if the terminal lift rises by kn, the latest start rises by kn too. Compare signed lifts after normalizing both by the same amount, not by independently reducing each modulo n. Never reject a state with a backward move still available. If only one start is queried, the forward recurrence is sufficient; no production benefit of caching has yet been measured.

## Real regression: Mobius's Task 9 row 1067 segment

[Reproduce with Node.js](https://github.com/TryDotAtwo/astra-research-journal/blob/76979900d4e33e38031c09b6ed3fe5a9c474535f/artifacts/rapaport-atlas/tests/reproduce-row-1067-tail.mjs). In this fixed 48-letter segment, at cap 31 the forced-tail gate processed 818 vs 869 states and generated 1,181 vs 1,428 successor attempts, with the same rejection. Both accept 33, which is the independent order-ideal DP minimum for these fixed named exchanges and signed endpoints. No route improvement or production speed claim.

Do not test the forward tail eagerly by default while negative steps remain. A positive result can accept, but a negative one cannot prune then. On this segment eager testing increased first-acceptance queries from 265 to 1,062 at cap 33 without saving any processed state or generated successor; the tested caps were 29, 31, 33, 35, 37, 39 and 43. On another trace, compare extra queries to earlier accepts before enabling it.
