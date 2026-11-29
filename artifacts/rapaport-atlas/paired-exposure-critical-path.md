# Paired-exposure winding threshold as a local longest path

Assume the cyclic cursor has period 2n and each event on bond b can fire at either of the adjacent phases 2b or 2b+1 modulo 2n, without changing the phase. Fix the event precedence DAG. Use any equivalent DAG with arcs only between events on the same or neighboring bonds (e.g. consecutive events in the prescribed adjacent total merges). This is a statement about this exposure model, not how to choose legal events for a permutation.

From initial lift x₀, write b₀=floor(x₀/2), and let the virtual start node have distance zero and bond b₀ mod n. Give a precedence arc u→e weight (b_e−b_u) mod n, and add an arc from the virtual start to each event. Compute longest distances d_e in this DAG. The first possible lifted endpoint for a walk that never goes backward is

    x₀ + max(0, 2 max_e d_e − (x₀ mod 2)).

For an empty DAG the additional distance is zero. The negative threshold follows by the reflection x→−x−1, which preserves adjacent phase pairs and sends bond b to −b−1 modulo n.

Proof: project an increasing lifted walk to its nondecreasing integer bond position floor(x/2). Because either phase of each pair is legal, the earliest physical time for an event at coarse displacement d is x₀ if d=0 and 2(b₀+d) otherwise. The feasible displacement must be congruent to b_e−b₀ modulo n. From a predecessor at its earliest displacement d_u the first feasible value is exactly d_u plus the arc weight. All such candidate values for e have the same residue, so taking their maximum imposes every predecessor constraint. Conversely, fire in increasing displacement order, breaking ties topologically, and walk monotonically through those positions. This is an exact feasibility threshold, and after it displacement is also exact movement cost.

All ordinary dependency arcs cost 0, 1, or n−1: same bond, forward neighbor, backward neighbor. In a critical positive path, each backward neighboring dependency accounts for the expensive wait, not every exchange event or every arc. This identifies a concrete statistic for the physical diameter effort: bound the maximum number of backward dependency arcs after choosing a legal trace, or produce a valid trace on which they are often forced and a monotone schedule is a poor strategy. It does not bound the unrestricted diameter. If an event is legal at only one of its phases, the paired formula cannot be used unchanged; use the phase-set successor recurrence instead.

Checked the paired formula against literal next-exposure recurrence on 48,014 event evaluations across 2,500 generated DAGs with both directions and signed initial lifts.

## Prior result and physical fixture

The general phase-set successor recurrence and singleton seam-descent count were already documented in the Atlas [monotone-tail note](monotone-tail-completion.md). The present paired-exposure contribution specializes the recurrence to local bond weights and leads to the [linear all-seam one-lap test](https://github.com/TryDotAtwo/astra-research-journal/blob/be1e91ba42806c0afdf0abfb55c20509ef33b302/notes/2026-11-29/2032.md). Do not count the general recurrence as a separate discovery.

[Physical Task 9 replay](https://github.com/TryDotAtwo/astra-research-journal/blob/b6342ea39f7334cbb86f5472076d84ea33b54fc9/artifacts/rapaport-atlas/tests/reproduce-row-1067-all-seams.mjs): Mobius's frozen row 1067 segment yields 15 named exchanges, all with adjacent paired exposures and local precedence arcs. The all-seam obstruction excludes one monotone lap in either direction. Literal I/K/S replay confirms the original and alternate word reach the same target with signed cursor endpoint 21. Testing all 60 starting fine phases per direction, the minimum monotone displacements are 119/289; from start lift 0 they are 120/289. A lap is only 60 steps. This excludes a one-lap schedule only for these fixed exchanges; it does not exclude a different exchange trace or improve the established 33-step nonmonotone movement optimum for the fixed signed endpoints. On this fixture, the seam test is a rejection certificate, not a speed or score improvement.
