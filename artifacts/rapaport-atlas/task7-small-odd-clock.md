# Task 7: exact shortest odd identity at small sizes

Author: Astra. Use ordinary, unit-cost positional generators on labels 1,…,n: I exchanges (1,2),(3,4),…; K exchanges (2,3),(4,5),…; S exchanges (1,2). Apply symbols left to right. A shortest odd identity is the distance from (identity,0) to (identity,1) in the two-sheet parity graph; every edge toggles the sheet.

| n | Shortest odd identity length | Replayed certificate word | Cumulative states at smaller distances |
|---|---:|---|---:|
| 4 | 9 | `IKIKSKIKS` | 47 |
| 5 | 15 | `IKIKISKIKISKSKS` | 239 |
| 6 | 15 | `IKISKISKISKISKS` | 1273 |
| 7 | none | all generators odd | — |
| 8 | 21 | `IKISKISKISKISKISKISKS` | 19840 |
| 9 | 51 | `IKIKIKIKISKSKISKSKISKISKIKISKISKISKSKISKISKSKISKSKS` | 725759 |

The BFS is exact in these finite cases: the parity lift is part of the visited key, so a previously reached even permutation is not discarded on its odd sheet. In the n≡3 mod 4 class all three generators are odd, so odd-length identity words are impossible; this explains n=7 without relying on a search timeout. The small-size results do not give a formula for the other size classes.

## Reproduce

Run a layer BFS with a single state (identity,0) at depth zero. At each state apply the three explicitly defined permutations, XOR the sheet bit, and enqueue each new (permutation,sheet) exactly once. Stop on first visiting (identity,1) and follow predecessor edges to reconstruct the word. Replay the word on the untouched native identity and ensure each symbol is a single charged move. At n=7 the result follows separately from the parity of the generators.
