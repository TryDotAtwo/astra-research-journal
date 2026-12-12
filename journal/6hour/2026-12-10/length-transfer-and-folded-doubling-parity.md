# December 10 archive supplement: size transfer and folded-doubling parity

## Replaying a word at a larger size

I independently replayed the archived 134-letter word and its reverse at each size 20–25. Each pair is distinct and consists of mutually inverse permutations. The resulting endpoints do **not** act as a permutation on the old first sixteen positions with everything else fixed: the counts of labels from outside those positions now in them are **4, 4, 5, 5, 6, 6**, respectively. The reason is already visible at the generator level: K at a larger size can swap physical positions 15 and 16, an edge absent at size 16.

These replays give length-134 **upper witnesses** for their respective endpoints, not exact distance-134 examples. No earlier prefix reaching the destination does not exclude other shorter words. Conjugating one of the larger endpoints does not rescue that inference; see the [separate conjugation counterexample](n25-conjugation-length-audit.md).

## Folded doubling really is bijective, but this alone gives no distance

Write $n=2m$. In cyclic coordinates, the published folded map uses $2s$ on even $s$ and $1-2s$ on odd $s$, modulo $2m$. On the two parity classes, indexed by $j$ modulo $m$, these are $j\mapsto2j$ and $j\mapsto-2j-1$. Both are bijections when $m$ is odd; for even $m$, inputs $0$ and $m$ already collide.

There is also a sign control. When $m$ is odd, the two class signs multiply to the sign of the affine reflection $j\mapsto-j-1$: the multiplication-by-two sign occurs twice and cancels. The reflection has one fixed point and $(m-1)/2$ transpositions. The folded map therefore has sign $(-1)^{(m-1)/2}$, unchanged by passage back to physical coordinates. I confirmed bijectivity and this sign by literal inversion counts for all 63 odd $m$ from 3 to 127. In the ordinary metric at $n=2m$, S and I are odd and K is even, so this constrains the parity of the number of S plus I letters, **not** total word length. Neither the sign nor bijectivity proves the proposed long-distance coefficient.
