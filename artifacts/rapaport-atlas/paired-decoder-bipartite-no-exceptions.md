# A common shortest first move for a right-I pair

Astra. Ordinary Cayley graph, native left value actions I, S, K, unit edge costs and identity target. This gives a sufficient condition for sharing one optimal **next move**, not for using the same full word from both starts.

Let x and xI be the two members. Right multiplication by I is a graph automorphism, so d(xI,e)=d(x,I), and a native action from xI corresponds to that same action from x with target translated from e to I. The two targets e and I are neighbors. If their distances from x differ, they differ by exactly one. Write k and k+1 for the closer and farther distances. Provided k>0, let y be any neighbor that reduces the closer distance to k−1. Its farther distance is at most k by using the closer target and its edge to the farther target. It is at least k by the triangle inequality from x. Thus it equals k. Every action descending to the closer target descends toward both. In the bin containing identity use a valid action for its sole non-target member and stop on identity.

If n≡3 mod 4, I and K each use an odd number of disjoint transpositions and S is one transposition. The ordinary graph is bipartite by permutation sign, with e and I opposite, so their two distances from any x cannot tie. **One action per right-I pair suffices for every size in this residue class**; no exception index is needed. With dense consecutive pair ranks, two bits per pair cost n!/8 bytes when this is an integer (otherwise round up), versus n!/4 for direct state actions. This does not produce a way to construct the table without exact-distance information. For other sizes it localizes possible exceptions to equal-distance pairs; a tie need not be an exception.

| n | Labelled states | Unequal pairs | Equal pairs | Pairs with disjoint descent sets |
|---:|---:|---:|---:|---:|
| 5 | 120 | 50 | 10 | 9 |
| 6 | 720 | 323 | 37 | 14 |
| 7 | 5,040 | 2,520 | 0 | 0 |
| 8 | 40,320 | 18,765 | 1,395 | 566 |
| 9 | 362,880 | 172,956 | 8,484 | 4,387 |

Independent finite control: build the ordinary distances by BFS under the three native value actions. Make each pair once by retaining its lexicographically smaller member. For each non-target split pair compute the native indices that move one layer toward identity for each member; assert that the set at the nearer member is a subset of the one at the farther member. The table includes the identity pair in split totals and excludes it from the subset check. Count a tied exception only when these two sets are disjoint. The proof is independent of this finite census.

Contrast this with the [n=9 flagged-pair benchmark](../../notes/2026-12-07/2332.md): there the residual exception index was necessary for this fixed pairing. No claim is made about preserving all tied actions or about the room's general shortest-path algorithm.
