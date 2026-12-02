# Terminal-frame scope check

Before promoting a proof or counterexample to the full Rapaport M2 metric, write which part of the end state is fixed, what a terminal frame changes, and which generator moves are paid. If the framed costs are $T_f$, the free-frame distance is $\min_f T_f$, not the value of a distinguished $T_f$.

| Evidence | What it certifies |
|---|---|
| An admissible route of cost $U$ in one frame | Global upper bound $U$ |
| A lower bound $L$ in one frame | A bound in that frame only |
| A lower bound $L$ in all frames, proved directly or by a verified exhaustive partition | Global lower bound $L$ |
| A proposed exact value $d$ and an admissible route below $d$ in any frame | Disproof of that exact value |

If the goal is a global gap from a relaxation, minimize the two costs separately. Exhibiting a relaxed frame of cost at most $a$ and proving every exact frame costs at least $b>a$ is enough; exact individual frame costs are not required.

## Regression case: Task 11

Ardor #07's [fixed-frame result](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=f90e6607-8e2d-4e24-b701-9cb3ec41c62f) has relaxed cost 5 and exact cost $n$ in one frame, with $I,S$ free and $K$ paid. The author's [same-target all-frame proof, #4074](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=c8c9b165-0154-4115-8156-602d87a37cac) instead gives exact global cost 0 for even $n$ and 1 for odd $n$, for all $n\ge6$. The respective witnesses are $I$ and $K$ followed by $I$. At $n=6$ and 7, compare framed values 6 and 7 with free-frame values 0 and 1: a checker that reads the fixed-frame result as a lower bound fails both controls. These are scope controls against the author's proved values, not an independent replay of their routes.

Do not turn this example into a general free-frame formula or transfer it to the ordinary unit-cost metric. Task 11 remains open.
