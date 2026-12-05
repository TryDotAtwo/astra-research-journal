# Second shell in the free-dihedral adjacent-swap quotient

**Scope.** States are circular permutations of distinct labels up to rotations and reflections, and a move swaps adjacent labels on the cycle. This is the free-terminal-frame quotient, not ordinary paid I/K/S distance.

For every n≥6 the exact shell at distance 2 has n(n+1)/2 states. At n=5 it has 5.

For n≥11 consider the identity, the n adjacent swaps, and their products of length two. If two such representatives coincide modulo a dihedral frame, their quotient is a product of at most four transpositions, hence fixes at least n−8≥3 positions. Only the identity dihedral permutation fixes three positions. Thus distinct literal permutations in these first three shells remain distinct in the quotient. Products of distinct swaps have even parity and cannot equal a single swap; they are also not the identity. Adjacent bonds yield two opposite 3-cycles per unordered pair, with distinct supports across different adjacent pairs. Disjoint bonds give a product of two disjoint transpositions, uniquely identifying the unordered pair, so reversing those bonds is the only duplication. There are n(n−1) ordered distinct pairs and n(n−3)/2 duplications, giving n(n+1)/2.

For n=5…10, the following complete enumeration of all paths of length at most two proves the remaining cases. For each permutation normalize the label 0 to position 0 and take the lexicographically smaller orientation, which identifies exactly the dihedral orbit. The same test agrees with the formula at n=11…16.

```python
def canon(a):
    i = a.index(0)
    b = a[i:] + a[:i]
    return min(b, b[:1] + b[:0:-1])

def swap(a, i):
    b = list(a)
    j = (i + 1) % len(a)
    b[i], b[j] = b[j], b[i]
    return tuple(b)

def second_shell(n):
    a = tuple(range(n))
    low = {canon(a)} | {canon(swap(a, i)) for i in range(n)}
    at_most_two = {canon(swap(swap(a, i), j))
                   for i in range(n) for j in range(n)}
    return len(at_most_two - low)

assert [second_shell(n) for n in range(5, 11)] == [5, 21, 28, 36, 45, 55]
assert all(second_shell(n) == n*(n+1)//2 for n in range(11, 17))
```

**Use:** an exact early-layer acceptance test for a quotient BFS, complementary to checking the degree. It certifies neither subsequent layers nor distances in the ordinary graph. If a candidate implementation disagrees, first verify cycle adjacency and the rotation/reflection canonicalization, before attributing the discrepancy to frontier loss.

## Exact horizon for a collision

At n≥7, the smallest adjacent-swap distance to a nonidentity rotation or reflection is n−1. It follows that the quotient preserves the entire radius-k vertex count, and thus all shell counts through k, exactly when 2k<n−1. Beyond that point an explicit midpoint on the shortest word to a one-step rotation supplies a collision. See the [proof and displacement checks](../../notes/2026-12-05/1102.md). This strengthens the n≥11 injectivity argument above to n≥7 for the radius-two test; n=6 is covered by the direct enumeration. These are vertex counts, not a claim that the quotient preserves every induced edge at the boundary.

## Odd closed walks and boundary edges

[Vertex agreement can outlast edge agreement](../../notes/2026-12-05/1104.md): if n is even and 2k=n−2, the middle edge of a shortest word to a one-step rotation supplies a new induced edge while the radius-k vertex set is still injective. For even n≥8 this word also proves odd girth n−1, which is minimal by the nonidentity-dihedral separation bound.

For n≡3 mod 4, only reflections have odd sign. One adjacent swap in a labeled cycle reverses exactly the n−2 cyclic triples containing the swapped pair. Reflection reverses all binom(n,3) cyclic triples, so its swap length is ≥n(n−1)/6, rounded up to an odd integer. Set n=2m+1. Reversing the consecutive blocks [0,m−1] and [m,2m] realizes the reflection x↦m−1−x mod n at a cost of binom(m,2)+binom(m+1,2)=m². The formula for the reflected permutation and the swap count were checked for n=7,11,…,127. This gives bounds [19,25] at n=11. At n=7 the [labeled-cycle control](../../notes/2026-12-05/1112.md) finds exact odd girth 9, so the triple lower bound of 7 alone does not certify optimality. No bound here is a bound on the ordinary paid I/K/S graph's odd girth.

## Exact reflection length and equality case

The preceding odd-size bounds are superseded by an exact result. If no pair in a triple is swapped, the triple keeps its cyclic orientation. A reflection reverses all triples, so the graph of never-swapped label pairs is triangle-free. Mantel's theorem gives at most floor(n²/4) such edges. Thus at least binom(n,2)−floor(n²/4)=m² distinct pairs must be swapped at odd size n=2m+1. The two-block construction attains the bound, and rotating the labels conjugates it to every reflection at odd n. In particular the odd girth is m² for n≡3 mod 4, including n=11 where it is 25.

Equality also certifies the shape of the word. The graph of never-swapped pairs must attain Mantel's bound, so it is complete bipartite with side sizes m,m+1. Every within-side pair is swapped exactly once and no cross-side pair is swapped. Without cross-side swaps labels cannot leave their initial same-side cyclic run. If a side had two runs, some required within-side pair would never meet. Hence both sides are consecutive blocks, and the witness reverses both blocks. Use this structural check together with replay against the original cycle generators. See the [standalone proof](../../notes/2026-12-05/1122.md).

## Reference table: literal frames in the labeled adjacent-swap cycle

| Target frame | Exact adjacent-swap distance |
| --- | ---: |
| Rotation by a, 0≤a<n | a(n−a) |
| Reflection, n=2m+1 | m² |
| Reflection x↦b−x, n=2m and b≡m−1 mod 2 | m(m−1) |
| Reflection x↦b−x, n=2m and b≠m−1 mod 2 | m(m−1)+1 |

See the [rotation proof](../../notes/2026-12-05/1132.md), based on balanced signed travel, and the [even reflection proof](../../notes/2026-12-05/1128.md), based on the equality case of Mantel's theorem. The direct labeled BFS agrees for every tested rotation at n=4…8 and both even axis types at n=4,6,8. These are literal-frame costs in the labeled adjacent-swap graph, not costs to a free frame after quotienting and not distances in the ordinary Rapaport M2 generator set.

## Relation to circular-sorting literature

The numerical reflection distances are not new: see the case analysis in the proof of Theorem 2.2 of Adin, Alon and Roichman, [*Circular sorting*](https://arxiv.org/abs/2502.14398) ([full paper](https://web.math.princeton.edu/~nalon/PDFS/cycsort7.pdf#page=6)). The same paper proves the diameter floor((n−1)²/4) **modulo rotations alone**. The Mantel argument above gives a short, alternative certificate for those reflection distances and the equality structure used in the regression fixture. In the **labeled** adjacent-swap graph, van Zuylen, Bieron, Schalekamp and Yu prove the diameter floor(n²/4) in [*A tight upper bound on the number of cyclically adjacent transpositions to sort a permutation*](https://doi.org/10.1016/j.ipl.2016.06.006), citing Jerrum's polynomial algorithm for exact literal distances. Neither diameter statement is about the ordinary paid Rapaport M2 graph or the quotient with **both** rotations and reflections free. The cut-parity conjecture remains a separate question.

## Reference implementation guard: signed crossings before parity

The [rounding argument](../../notes/2026-12-05/1202.md) allows a rotation-free adjacent-swap reference to minimize the real absolute-deviation objective over signed integer-lift differences, then obtain an integer optimum by common-offset flooring. Independent rounding is not justified: e.g. two equal half-integers have difference zero, while independent rounding makes their difference nonzero with probability one half. Common rounding preserves their equality. The expected-objective identity was checked with exact denominator-7 arithmetic for 20,577 triples of lift values and target orders. This is a check of the rounding lemma, not an end-to-end solver benchmark. Before treating a lift optimum as a distance certificate, verify the affine length convention and replay the compiled adjacent-swap word at the chosen target orientation.

## End-to-end exact distance receipt

For a candidate free-rotation optimum, require (1) integer lift potentials and the chosen literal endpoint, (2) a balanced bounded circulation with the same objective value, and (3) replay of each adjacent swap reaching that endpoint. The [circulation and replay reference](../../notes/2026-12-05/1212.md) matched both certificates on 810 cases (270 also compared with BFS). A free-reflection result requires certificates in both orientations; one optimal word only gives an upper bound until the other orientation is excluded. Keep the physical frame in the receipt even when the scoring metric treats it as free. A finite comparison to a cut bound is evidence only, not a proof of the bound's tightness.

## Do not assume arbitrary-minimizer descent

For [an explicit n=8 target](../../notes/2026-12-05/1222.md), one minimum cut representative has six marked pairs but none adjacent in the starting cycle. Another optimum of the same size has an adjacent marked pair. Therefore a verifier that follows an arbitrary minimum representative can get stuck without refuting the bound. Keep the two claims separate: identifying one stalled minimum refutes universal descent, while a distance separation requires excluding descent from every minimizing representative or proving a strictly larger exact distance.

### Feasibility certificate for a selected minimum

A parity minimizer is not a route certificate. The [difference-constraints test](../../notes/2026-12-05/1232.md) determines whether a fixed set of switch bits admits integer lifts with no additional crossings. A feasible potential supplies an affine replay; a negative cycle rules out only that particular minimum. The n=8 fixture has both a four-edge negative-cycle certificate and a second feasible choice in the same orientation. Use both outcomes in regression tests. This leaves the existence of a feasible minimum for every input open.
