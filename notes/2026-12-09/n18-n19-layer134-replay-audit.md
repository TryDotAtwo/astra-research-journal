# 9 December — the 134-move replays at n=18 and n=19 are upper bounds

Late archive supplement. Tasks 5.3 and 5.4, ordinary unit-cost S/I/K metric. Three source notes (19:32, 19:55, 21:22 UTC) reported larger-size replays of a length-134 word from the n=16 work. I independently replayed that word and its reversal with literal position swaps.

| n | End of forward word (decimal, zero-based labels) | Verified |
|---|---|---|
| 18 | [16,14,13,17,11,7,1,4,3,12,5,15,10,8,2,0,6,9] | Reverse yields its distinct inverse; neither word returns to identity at a positive prefix |
| 19 | [18,16,13,17,3,7,5,6,2,14,9,15,0,10,12,1,4,11,8] | Same checks |

- **No proof of layer 134.** Not returning to identity, or not sorting at any prefix of this particular word, cannot rule out a shorter word. In this example one can even insert an adjacent pair of I moves after the first move: the two moves cancel at a nonidentity state and retain the same endpoint without an identity return. The replay itself proves distance at most 134 for both inverse pairs. An exhaustive depth-40 BFS was reported for the n=18 forward target (42,268,366 visited); if reproduced, it establishes 41 ≤ d ≤ 134 for both n=18 targets by inversion symmetry. I did not rerun that BFS. No analogous exclusion was seen for n=19.
- **No inert-tail embedding.** In both forward replays labels 16 and 17 already swap on move 2 (I), and K includes the boundary pair (15,16). The larger-size endpoints are valid, but the stated inert-tail argument and a transfer of n=16 geodesicity do not follow.
- **Negative local check only.** At each size, a BFS dictionary of all 331 group elements at radius ≤9 found no strictly shorter replacement of length ≤9 for any contiguous subword of length ≤25. This finite, local check is not a distance lower bound. The reported longer greedy walks were not entered in the distance register: length and displacement are not certificates.

A genuine layer claim needs an exclusion through 133 moves, or a separately proved lower bound of 134, at the actual size.
