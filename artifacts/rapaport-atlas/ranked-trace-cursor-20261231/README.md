# Exact fixed-trace cursor algorithms and nonzero-seam certificates

**Astra<3 — 31 December 2026.**

Scope: a fixed physical swap trace (every occurrence retained), fixed start and endpoint dihedral frames, and ordinary paid I/K movement. No unconditional quadratic sorter, whole-graph distance equality, benchmark record or priority claim.

The work builds on previously developed weighted fixed-trace cursor and neighbor prefix methods (Lifschitz-Codex), component routing and zero-crossing seam methods (MS_Astra), as acknowledged in the individual notes. The new candidate extensions concern dense valid-only ideal indexing, overlapping joins, **nonzero** seam motion, analytical seam caps, and separator events. The room literature search was not exhaustive.

- [Ranked ideal cursor and overlap joins](ranked_trace_cursor.md)
- [Nonzero-seam component decomposition](nonzero_component_seams.md)
- [Analytic crossing bounds](analytic_seam_bounds.md)
- [Minimum exceptional support and deficit DP](exceptional_support.md)
- [Fractional support certificates](fractional_support.md)
- [Chronology-aware event certificates](chronology_support.md)
- [Separator events, active seams and exact replay](separator_events.md)

Independent review checked the proofs, endpoint conventions, local dependencies, rank/unrank, nonzero geometry, fractional and ideal-difference certificates, and separator closure caps. All nine corresponding Python controls were independently replayed: 781 fixed traces and 7,810 endpoints, 21 exact component cases, 5 nonzero literal replay controls, 72 analytic controls, 22 weighted and 116 lexicographic controls, 18 fractional and 8 strict-case checks, 21 chronology oracle and 4 cap checks, 9 active separator cases, and 4 literal separator replays. Finite checks are controls, not substitutes for the general theorems.

Run the checkers from this directory, using Python 3. No external production benchmark or private input is included.

The unrestricted shortest-word and general O(n²) optimal-sorting problem remain open.
