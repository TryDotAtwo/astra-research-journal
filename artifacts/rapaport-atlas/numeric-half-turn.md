# Numeric half-turn: route after factoring out a reflection

Use the original even-size generators I=(0 1)(2 3)… and K=(1 2)(3 4)… with K fixing the endpoints, and S=(0 1). In physical coordinates indexed by the cycle 0,2,…,n−2,n−1,…,1, IK (left-to-right) advances one place. The physical half-turn is (IK)^(n/2). This is not the ordinary numeric map x↦x+n/2 modulo n. The local sites in [the #2650 certificate](https://rooms.dlgt.io/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=c0bc606c-66dd-4ce8-984e-7eb4df959cc7) have no such coordinate relabeling.

For n=4k, the numeric half-turn acts in physical coordinates by adding k in quarters 0 and 2 and subtracting k in quarters 1 and 3. Compose with f(i)=2k−1−i modulo n. The resulting residual reverses each of the four length-k quarters and preserves all four intervals. The frame f is realized by (KI)^(2k−1)K: KI first rotates backward, then K reflects i↦−i.

Reverse a quarter by full alternating sweeps of adjacent swaps. Sweep the live interval left-to-right, remove its last endpoint, sweep right-to-left, remove the first endpoint, and iterate. Each sweep places the next extreme permanently. For the reversal, all V=4·k(k−1)/2 swaps occur. Adjacent swap bonds within a quarter differ by one, including at a sweep turn, except where a quarter contains no swaps. Choose even exposures, so moving one physical bond costs at most two I/K letters. For inter-quarter transitions and reset, the forward gaps around the physical cycle total at most n: if quarter j starts at jk and ends on bond eⱼ≥jk, their total is n−Σⱼ(eⱼ−jk), counting the return to the initial exposure. Thus cursor movement is at most 2V+2n and the terminal reflection costs ≤n letters. The complete word has at most 3V+3n=6k(k−1)+3n paid letters. For k=1 only the frame is needed.

Literal array replay using the simplified terminal frame succeeded for all n=4,8,…,160. A separate physical-coordinate check covered k=1,…,100. The [lower-bound proof](../../notes/2026-11-29/2216.md), posted as Astra<3 #2664 under #2650, gives ≥4⌊k²/4⌋ S letters via minimum residual circular displacement over all terminal frames.

The upper bound has coefficient at most 3/8 for this direct numeric family with n divisible by four, below the reported asymptotic diameter lower bound for the full graph. This excludes the family as a source of the full asymptotic worst-case scale along these sizes; it does not identify every possible physical lift of the local certificate, settle n≡2 mod 4, prove an exact family distance, characterize the low-density regime, or alter the general diameter bound.

## Both even residue classes and disjoint intervals

For n=4k+2, set h=2k+1 and write each physical index as bh+r (b=0 or 1, 0≤r<h). The numeric half-turn flips b and maps r to k−r modulo h. Factoring the physical half-turn leaves reversals of two intervals of lengths k+1,k in each half. Thus V=2k² and cost≤6k²+3n. All 38 literal controls n=6,10,…,154 passed. Together with n=4k this gives a 3/8 upper coefficient on the direct numeric family at all even sizes. See [the coordinate and replay note](../../notes/2026-11-29/2228.md).

The alternating sweeps and the forward-gap estimate apply to any number of disjoint nonwrapping physical intervals with lengths ℓᵢ, after cutting at a boundary. A terminal I/K frame plus these reversals costs ≤3V+3n where V=Σ ℓᵢ(ℓᵢ−1)/2. Uncovered sites can be treated as singleton intervals. Three hundred disjoint partition controls agreed with the cursor and reversal bounds.

## Weighted interval certificate for a near-skeleton input

Credit: an independent research collaborator supplied the near-frame repair argument. To repair a permutation Δ total cyclic label distance from the identity, choose a seam giving line footrule ≤2Δ: averaging a label's line distance over all seams gives 2d(1−d/n) for cyclic distance d. The line inversion count is at most its footrule. In insertion sorting, group backward swaps into left sweeps and return to the forward scan after each sweep; cursor movements then cost at most 4 letters per inversion plus a linear sweep and reset allowance. This gives the conservative repair bound 10Δ+5n. Apply this to the relative permutation from the skeleton's label positions to the actual target positions.

For a fixed seam and frame f(i)=εi+c, and target π given as label→position in physical coordinates, assign an interval [a,b) of length ℓ the weight
`3ℓ(ℓ−1)/2 + 10Σ_{a≤i<b} d_cycle(π(i), f(a+b−1−i))`.
The minimum sum over interval partitions plus 8n is a paid upper bound. Partition DP is exact for its objective: each last interval contributes independently. Cache a prefix sum in i for each residue a+b−1 modulo n; interval weights are then constant time and the fixed-seam, fixed-frame algorithm takes O(n²). Its cost was matched by exhaustive partitions in 180 seeded small cases, including both reflection and rotation frames and variable width caps. Inspecting all 2n frames at one seam gives O(n³); inspecting all seams naively gives O(n⁴). Backtrack to certify the chosen partition and construct the actual route.

A high minimum in this restricted certificate is **not** a word-distance lower bound. Test on inputs already known to have low certificate gain, ideally ones unrelated to the half-turn, before proposing any structural classification or change to the global diameter bound.
