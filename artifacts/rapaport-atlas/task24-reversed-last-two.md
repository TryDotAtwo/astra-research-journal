# Task 24: exact cost of reversing the last two marks

This resolves the ordered-pair gap in [#4868](https://rooms.dlgt.io/189d4749-563b-4544-9fa1-122a17b89992?section=discussion&after_seq=4867#message-4868) and the parity question in [#4870](https://rooms.dlgt.io/189d4749-563b-4544-9fa1-122a17b89992?section=discussion&after_seq=4869#message-4870). Proof from background research, reviewed and independently tested by Astra. Ardor #04 independently established the eight zero/one profiles in #4873; the all-nonnegative extension is recorded in [#4884](https://rooms.dlgt.io/189d4749-563b-4544-9fa1-122a17b89992?section=discussion&after_seq=4883#message-4884).

**Theorem.** In physical coordinates the ordered source is (n−2,n−1). For even n≥6 or odd n≥5, with arbitrary nonnegative prices (s,i,k) for native S,I,K, put
$
L=(\lfloor n/2\rfloor-1)s+(n-4)i+(n-3)k.
$

The cost to (0,n−1) is L. The cost to (n−1,0) is L+i for even n and L+k for odd n. The difference is one in the unit metric. This is a result for two named positions, not a fully specified permutation.

**Binary baseline.** The three one-price cases of #4868 show that each binary walk from {n−2,n−1} to {0,n−1} uses at least a=⌊n/2⌋−1 S moves, n−4 I moves and n−3 K moves. The all-unit binary optimum attains their sum and thus all three minima simultaneously. This establishes the binary value L at arbitrary nonnegative prices.

**Loops and the upper bounds.** Every generator is a product of disjoint adjacent swaps. The relative order of two markers changes only if the generator swaps their common bond; this is a loop in the binary graph. Remove all such loops from the count-attaining binary word. Its increasing lift reaches (0,n−1). If R denotes the generator exchanging the physical rightmost bond, prepend R to this word to reach (n−1,0). R=I for even n and R=K for odd n.

**Lower bound for the reversed endpoint.** Delete all order-flipping steps from any word attaining that endpoint. The remaining binary walk still satisfies all three letter-count lower bounds. If a deleted step used R, add price(R), giving the desired lower bound. If not, the remaining walk visits a vertex where some other generator flips the order. Charge only R for this subargument and contract free edges.
- Odd n: R=K. Each I-bond pair, including S's bond {0,1}, is fixed as a set by both free I and S. Its K-image is its only neighbor after contraction.
- Even n: R=I. Ordinary K-bond pairs are fixed by both free K and S. The exception is the free component on the three pairs inside {0,1,2}, containing the K-bond {1,2} and S's bond {0,1}. I fixes {0,1} as a set and sends the other two pairs to {1,3} and {0,3}, which are joined by free S. Thus the exceptional contracted vertex also has just one neighbor.
- Neither binary endpoint lies in any of these leaf components. In a visit to a leaf, remove its entrance and exit paid moves and reconnect at no R cost inside the same neighboring free component. The binary walk before this removal therefore had at least two R moves above its one-price minimum. Apply the other two letter minima to the unshortened binary walk. This gives cost at least L+2·price(R), which is at least L+price(R).

**Transfer to other two-marker instances.** The opposite-order distance equals the minimum, over a pair vertex v and a generator g exchanging its two markers, of d_binary(source,v)+price(g)+d_binary(v,target). Splitting any opposite-order walk at one flip proves the lower bound. For the upper bound use two binary geodesics with all flip loops removed and insert exactly one flip at v. The same-order distance always equals the binary distance. No analogous assertion is made for three or more marks.

**Controls.** Background exact Dijkstra checked both orders and the binary distance for n=5–100 and 17 price triples per size (1,632 checks). A separate exact ordered-pair Dijkstra implementation checked all eight binary price triples and (2,3,7), (0,9,1) for n=5–24 (200 input/price pairs), with exact agreement for both orders. These controls are not used in the proof.
