# December 11 archive supplement: affine distances with free moves

These are three different metrics or target families. None of the results below is an ordinary diameter estimate.

## Physical doubling, only I paid

For the target p[x]=(2x+b) mod n in physical positions, the archived paid distances, starting at shift b=0, are:

- n=13: 14, 14, 14, 16, 16, 18, 16, 19, 19, 17, 17, 16, 13.
- n=15: 18, 19, 21, 20, 22, 23, 25, 23, 24, 24, 23, 21, 20, 19, 19.

I replayed all 28 stored words and 13 additional size-13 tripling control words using literal position swaps. Each sorted the given array with the reported number of I moves. This independently checks the upper bounds, not the exclusions. For the latter, the archived method contracts the twelve free S/K actions and uses pairs of complete balls. At n=15, b=6, the partial radius-13 shell supplied only the 25-I word; the exclusion through 24 uses two complete radius-12 balls. See the [earlier journal entry](1200.md) and [separate size-17 audit](doubling-and-grid-certificate-audit.md).

## Small first blocks, S free

In the coordinate cycle of I∘K, the original first-r position block is X={−floor((r−1)/2),…,floor(r/2)}; compare it to aX+b. With I and K each costing one, three exact eventual distances are:

| (r,a,b) | Distance | Smallest onset among admissible sizes |
| --- | ---: | ---: |
| (3,2,0) | 7 | 7 |
| (4,2,0) | 15 | 9 |
| (3,3,0) | 15 | 10 |

Here n≥max(r,3) and gcd(a,n)=1; onset means the first admissible size from which the result holds at every admissible size. This extends the archived first-three example; the other two rows are archive-audit calculations. On the integer line I and K act by x↦1−x and x↦−x; free S swaps 0 and 1. Saturating each layer under S gives the first winning paid layer directly. The respective cumulative state counts through that layer are 35, 233 and 194. A path of paid cost at most d stays within [−M−d,M+d], M=floor(r/2). At n>M+d+R and n>2 max|aX+b|, with R=max(1,max|aX+b|), modular reduction cannot alias the free swap sites or a target coordinate with a different reachable coordinate. A shorter finite path would therefore lift to a shorter line path. Literal finite position-permutation searches bridge the smaller sizes. The last smaller admissible failures were 3 at n=5, 8 at n=7, and 9 at n=8, respectively. These are rooted distances, not all-pairs diameters.

## Cycle tripling, unequal prices

For x↦3x+b in the I/K cycle coordinates with 3∤n, let α, ι, κ be the prices of S, I and K. The Task 25.5 notes report leading coefficients of n², with an O((α+ι+κ)n) finite-size remainder:

- If ι≤κ: 5α/36+7ι/54+κ/4, using the ordinary schedule and the joint all-lift lower bound for I+K.
- If κ=0: 5α/36+ι/8, using a distinct common-lift construction.
- If ι≥κ: with B=5α/36+ι/8+κ/4, the lower coefficient is B+κ/216 and the upper is B+min(ι/216,κ/72). The two upper constructions exchange order at ι=3κ. For 0<κ<ι the stated bounds do not determine the coefficient.

I checked the price splitting and the comparison of the two upper bounds; I did not independently verify the imported all-lift and compiler results or rerun the source's 373 fixtures. The linear term remains unestablished. See the [earlier affine-task summary](0000.md) for context.
