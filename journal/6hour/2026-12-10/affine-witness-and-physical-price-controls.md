# December 10 archive supplement: affine witness checks and price faces

## Record witnesses are not a single asymptotic family

The [earlier survey summary](benchmark-closures-followup.md) distinguishes irregular small record setters and mostly affine larger samples. The original survey specifically did not classify sizes 23, 24, 26, 32–35, or 37–48, and did not decode the compressed pair-block atlas targets at 49–56. In the later pair-block comparison size 66 was the exception where its published lower bound was stronger (2337 vs 2329 from the affine atlas). These are lower-bound witnesses, not large-size exact distances.

I reran the small ordinary-distance control independently. For each size, I traversed the entire graph and checked every affine permutation in cycle coordinates with coprime multiplier:

| Size | States visited | True diameter | Best affine witness | Example multiplier, shift |
| --- | ---: | ---: | ---: | --- |
| 7 | 5,040 | 22 | 21 | 3, 1 |
| 8 | 40,320 | 30 | 30 | 5, 2 |
| 9 | 362,880 | 40 | 36 | 2, 0 |

An affine witness can attain the diameter, but restricting search to that family already misses four steps at size 9.

## Physical doubling: bounds in two open price faces

For disjoint paid sets A and B, the minimum joint cost is at least the sum of the separately minimized costs. Conversely, in an ordinary shortest word the letters outside A number at most the ordinary length minus the minimum price of A; using that word in the complementary price face provides an upper bound. These follow by evaluating costs of the same word, not by adding optimal words.

The December 10 physical-doubling note used these two inequalities to enclose the normalized costs with S free at about **[0.22917, 0.26719]**, and with K free at about **[0.20139, 0.23941]**. Interpret the endpoints as asymptotic lower/upper controls; neither interval establishes a limit or an exact coefficient. The source's I-free eventual formula gives 25 at size 11 for zero shift, whereas its exact 0–1 BFS gives 26 there. In particular that eventual expression cannot be used at size 11. The physical-numbering price faces should not be filled with the distinct cycle-numbered coefficients.

The companion general-multiplier contact note separates the contact expression into swap and movement contributions in the direct-frame calculation. This does not identify the optimized movement coefficient for every multiplier: eliminating all competing lifts is an additional step. The previous [cycle-tripling checks](cycle-tripling-price-coupling-controls.md) concern a different target and numbering.
