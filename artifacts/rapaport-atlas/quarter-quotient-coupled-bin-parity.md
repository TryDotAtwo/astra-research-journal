# Fixed-S coupled bins: the bipartite count is exact

For (n\equiv3\pmod4), I and K are each products of an odd number of transpositions, and S is odd, so every path from identity to (x) has the parity of (x). Members (x,xI) have opposite parity and distances differing by at most one. Therefore every right-I pair has distance difference exactly one. In this class the count from [conjugacy](../../notes/2026-12-07/2232.md) is exact for edge-bearing split bins; excluding the identity bin yields (2^{\lfloor n/2\rfloor}\lfloor n/2\rfloor!-1) for (n\ge7). Outside this class, a native edge may have tied distances; parity alone gives no exact count.

Independent ordinary left-action census. Pair lexicographically with the image under right-I, check native adjacency, then compare distances from identity. The split column excludes the target bin; edge and tied columns include the entire graph.

| n | Adjacent pair bins | Tied distances among them | Non-target split bins |
|---:|---:|---:|---:|
| 5 | 8 | 2 | 5 |
| 6 | 24 | 0 | 23 |
| 7 | 48 | 0 | 47 |
| 8 | 192 | 16 | 175 |
| 9 | 384 | 21 | 362 |

n=6 happens to have no ties at these edges; this is a finite observation, not a proof of bipartiteness or a rule at even n. Use the exact parity class to skip the split-distance test only there. The edge test and correction remain limited to the fixed-S decoder audit.
