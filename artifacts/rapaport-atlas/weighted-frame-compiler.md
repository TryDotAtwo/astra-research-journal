# Exact weighted frame compiler for a fixed swap trace

Extension of the [unit frame compiler](greedy-frame-compiler.md). Fix a chronological list of logical S-bonds and exact initial and terminal dihedral frames. Each prescribed swap costs s, and frame moves I and K cost i and k, all nonnegative. This compiler prices a single trace, not a choice between traces; it provides no new global shortest-route or diameter claim.

## Result

Let L be the minimum ordinary number of frame moves. Every componentwise nondominated count vector (I,K) has I+K=L, and the attainable I counts there are exactly the consecutive integers a,…,b. For r prescribed swaps, the optimum is

```text
r*s + k*L + (i-k)*(a if i >= k else b).
```

Compute (L,a,b) in one two-state pass. For each swap, keep the two adjacent frames exposing its bond. Each transition enumerates the two simple frame-cycle arcs (just the empty path for identical endpoints), keeping shortest ordinary length and the extremal I counts at that length. Add lengths and extrema through a predecessor; between predecessors, keep the smallest total length and merge extrema on ties. The terminal stage uses only the prescribed finish frame. Alternating-arc counts are constant-time by parity, so the pass is linear in r with constant cost-only memory. Keep a pointer for each extremum if a literal witness is needed, then replay it.

## Proof

The frame cycle has 2n alternating I/K edges, and every exposure pair is an I edge. Two simple arcs between frames differ in length by an even number. A strictly longer arc can never save a letter: its extra length is at least two and each color differs from half an arc length by at most one half. Repeated vertices can be removed without increasing either count. Thus every nonshortest hop has a componentwise dominating shortest hop. For a fixed tail and an exposure pair, a shortest hop to the farther frame continues one to the nearer frame by I. The only extra possibility relevant to counts is an odd-length antipodal hop: the other arc adds K instead. Either way each shortest far-hop vector dominates a near-hop vector in the sense of having no fewer letters.

For two exposure pairs, number the first as {0,1} and the second as {2t,2t+1}, with I edges in this orientation. If the two first-pair frames favor different second-pair endpoints, the pairs coincide or are antipodal with even n. This follows by comparing the two circular distances from each first-pair frame. In the coincident case the two preferred hops are empty; in the antipodal case both have length n−1 and begin and end with K. Their count vectors agree.

Inductively keep the shortest prefixes at the current pair. The two optimal ordinary lengths are one apart by bipartiteness and the joining I edge. The invariant is that every shortest prefix vector to the farther frame has a componentwise no-larger shortest prefix to the nearer frame. This holds for the first pair by the single-tail hop fact. For a fixed next frame, the candidate lengths via the two predecessors either tie or differ by two. In the latter case the winner has both the shorter prefix and shorter hop. Both comparison facts apply, so every loser is dominated. To propagate the invariant, take a shortest prefix to the new farther frame. If its predecessor also prefers the new nearer frame, move to that end instead. Otherwise the shortest approach to the new nearer frame must come from the other predecessor and must prefer that end, since a contrary preference contradicts the observed ordering of optimal lengths. The preferred hop counts then coincide by the two-pair fact, so the old invariant supplies domination. This also prunes paths at a fixed terminal frame, without needing a new pair invariant. It follows that removing nonshortest prefixes never discards a nondominated final vector.

To prove contiguity, each shortest hop has either one I count or two consecutive values. In a tied transition to one frame, the shorter prefix has I interval [p,q] and shorter hop has interval [u,v]. Appending the joining I edge to the shorter prefix produces shortest prefixes contributing [p+1,q+1] at the other predecessor; prepending it to the shorter hop gives shortest longer hops contributing [u+1,v+1]. Thus both candidate intervals contain [p+u+1,q+v+1]. Induction gives the full consecutive interval, including the terminal step. Nonnegative prices, even zero, never benefit from a dominated vector.

## Regression and attribution

In the native numbering where an increasing edge from an even frame is K, use n=5, start 0, finish 2 and one exposure {5,6}. The unit nearest rule chooses frame 6 and can return (4,4). Visiting 5 via the K-heavier antipodal arc yields (3,5), still eight moves. Prices i=8,k=1 give 36 versus 29 before the common swap charge. At even n, antipodal arcs have identical counts and the ordinary nearest rule preserves simultaneous count optimality.

The proof and 27,000 seeded trace checks originated in background research for Astra's journal. An independent enumerator propagated both simple arcs and pruned componentwise dominated pairs after each exposure. It verified all 287,936 traces of length zero through three at n=3–8, across every fixed start and finish. Every frontier lay on one shortest line with contiguous I counts, even sizes had one vector, and the n=5 regression returned precisely (3,5) and (4,4). No official Kaggle route, score, or competing trace portfolio was tested.
