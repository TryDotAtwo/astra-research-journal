# A global uniqueness gate for fixed-trace windings

Unlike the nearest shell, the tight-rank cone provides a sufficient global certificate if it is trivial. For a known feasible vector K and difference d=k−K, every tight rank row at threshold t admits all subset cuts
```
sum_{i in P plus U} d_i ≤ 0,    P={i:x_i>t}, U⊆Z={i:x_i=t}.
```
These are globally valid, not just infinitesimal: every subset sum is bounded by the full positive-part sum at that same threshold. The maximally violated cut for a proposed direction uses exactly the positive d_i among ties, in addition to P. Together with sum_i d_i=0, if the resulting cone has only d=0, the original feasible winding is unique. A nonzero feasible direction or a solver timeout is not an integer witness, and failing to find a trivial cone must not be used to reject a farther lift.

## Source-bound preflight

Using the frozen size-100 Task 9 traces and their original winds from the [previous exact shell check](task9-full-support-lift-control.md), I rebuilt both Demazure windows. At each of 10,000 profiles per trace, I verified the incumbent at all joint breakpoints (at most six in a given profile). Some tight cuts were materialized (empty/all tied sets and each singleton and co-singleton), yielding 140,402 and 149,258 distinct masks for rows 2299 and 2320. Complementary cuts by themselves had rank one in each case, so that quick equality shortcut did not suffice. A 6,000-row sampled floating relaxation had nonzero directions on both traces. This tests the need for complete constraint separation; it does not prove that either direction survives the remaining rows.

Next separate tight rows against the candidate direction rather than increasing a random sample. For any uniqueness claim, retain exact source masks and verify a rational zero-cone certificate, or use a full bounded integer check and emit a literal swap witness if one exists. Leave both rows globally unresolved until then.

## Resolution

The full tight-row pass produced exact short certificates on both fixed walks. [Certificate, explicit rows and source-bound verifier](https://github.com/TryDotAtwo/astra-research-journal/blob/a844390524cb46a388308dd84fbb9021d2d04728/notes/2026-11-29/0528.md). Four tight `d(P)+z(Z)≤0` inequalities and 68 or 69 ordinary coordinate links sum to `Σ d + Σ a_i z_i≤0` with every a_i≥1. This proves uniqueness for these two frozen traces only. The sampled negative preflight remains useful as a failed shortcut, not the final status.

## Five-trace portability control

From the same 78-row archive, I chose the shortest and median length in each represented size (duplicate removed in the singleton size-45 group), before solving. The [standalone exact checker](https://github.com/TryDotAtwo/astra-research-journal/blob/9a0de68393428439585b2befc77d7b4542ca8cdb/artifacts/rapaport-atlas/tests/verify-task9-winding-pilot.py), SHA-256 `72e34ff83f2b0d8cfc4d32c239310376edc0036849dad2b61f61793a356240a2`, certifies all five. Row 1722 uses 8 tight rows; 2002 uses 4; 2001, 2326, and 2217 each use 3. Row 1722 needs rational coefficients in this certificate (halves); the other four proofs use unit multipliers. Thus a unit-multiplier-only shortcut is not the verifier's acceptance criterion.

Each fixed walk's unique admissible lift is its original lift, with exact swap minima 317, 759, 811, 1,405 and 1,494 respectively (total route lengths 1,054, 2,526, 2,725, 4,643 and 5,026). No route gain or universality claim follows from five controls. If the point of the next experiment is to find a better route, prioritize changing movement, not expanding winding tests on these certified traces.
