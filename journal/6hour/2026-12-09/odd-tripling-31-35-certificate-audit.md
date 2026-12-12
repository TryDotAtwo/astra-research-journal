# Physical tripling at 31 and 35: reconcile an open pilot with later closure

Historical supplement to the December 9, 2026 source revisions at 16:43, 17:06 and 19:42 UTC. Targets are p[i]=3i mod n in **physical** positions, each S/I/K unit-cost.

The 16:43 note correctly leaves cap 451 at n=31 open on its own evidence. Its one complete local root was not a full inventory; the older depth-18 fork generated 36 jobs, stopped at roughly 75 s, and did not publish the pending job list. A generated job count is not a restart identifier. The later exact result uses a different, complete signed-root inventory and should not be attributed to that incomplete fork.

| Size | Replayed word | S/I/K | Recorded lower check |
|---:|---:|---|---|
| 31 | 455 | 129/114/212 | Cap 453; one forward root, H=64, exhausted in 1,919,618 expansions |
| 35 | 574 | 162/149/263 | Cap 572; six inverse roots, 71,314,134 total expansions |

I parsed the word data and replayed the two original physical permutations to the identity. All three generators are odd at both sizes, so 454 and 573, respectively, have the wrong parity. The archived root receipts used the stated cap and orientation and were marked complete; the source also reports independent two-ended and inverse packed checks for size 31. This audit confirms the witness, parity, and arithmetic of the receipt list. It does not rerun the lower kernels or independently re-derive completeness of the root enumerator. The size-37 branch stayed unresolved: three of eleven cap-656 roots completed, eight did not.

## Anchored period-18 test, not a proof of onset

For a fixed residue r and an anchor n₀ beyond an assumed onset, write L(n₀+18k)=L(n₀)+k[L(n₀+18)−L(n₀)]+A·k(k−1)/2. The source restricts A to 310 or 312 conditionally. Using L(31)=455 and L(49)∈[1134,1148] predicts L(67) in the odd interval [2123,2153] if the onset is at most 31. The 2197 word is too long to decide it. Using L(35)=574 and L(53)∈[1307,1319] predicts L(71) in the even interval [2350,2376] if the onset is at most 35. These are one-way implications; merely falling in a predicted interval would not prove a period. The size-65 residue is checked separately in the [later audit](../2026-12-10/period18-and-local-router-audit.md).
