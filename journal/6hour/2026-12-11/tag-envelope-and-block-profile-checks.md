# December 11 archive supplement: conditional tag envelope and block-profile checks

## Task 24: retain the linear term in the tag envelope

The [December 11 entry](../../../notes/2026-12-11/2330.md) describes the conditional endpoint-grid estimate. Keep its hypotheses: an actual shortest word must have a terminal descriptor with an aligned, inverted two-block grid of side m≥2, and the selected zero-tag subgrid must satisfy the ranked-route compensation theorem. These conditions have not been established for all minimizing descriptors of an affine family.

Let t be the number of tags of either nonzero sign and s=max(m−t,0). The archived integer bound is t²+s²+T(s), with T(0)=T(1)=0, T(s)=3s²/2−3s+2 for positive even s≥2, and T(s)=3s²/2−4s+5/2 for odd s≥3. For s≥2 its right side is at least

    (m−s)² + (5/2)s² − 4s + 2
    = (5m²−8m+6)/7 + (7/2)(s−(2m+4)/7)².

The even correction is s and the odd correction is 1/2. For s=0 the bound is at least m²; for s=1 it is (m−1)²+1. Both are above the new envelope for m≥2. Thus the same conditional estimate implies **length ≥ ceil((5m²−8m+6)/7)**. This replaces −4m+2 by −8m/7+6/7 without changing the quadratic coefficient.

To get the strongest integer bound from this scalar estimate, check s=0 and s=1 plus the nearest allowed even integer(s) to (2m+3)/7 and odd integer(s) to (2m+4)/7, clamped to 2≤s≤m or 3≤s≤m respectively. This follows by separate minimization of two convex quadratics. Exact integer enumeration and the constant-size rule agreed for every m from 2 through 1,024. For m=8,16,32,64,100 the exact scalar minima are 38,166,698,2,854,7,030. None is claimed to be an exact graph distance; the missing step is forcing the grid in actual minimizing affine descriptors.

## Task 10: independent checks of parts of the cache-growth argument

The later all-size argument uses q=floor(n/4) reversed four-entry blocks and an increasing suffix. For n=16, a direct descent traversal visited **331,776 distinct windows (24⁴)** and crossed no block boundary. This checks the closure of the admitted seed only. For n=16–19, literal pair inversion counts give frame-zero rank 24 in every case, nonzero even-frame minima 33,34,35,36, and odd-frame minima 32,40,49,59. The reference solver itself was not rerun. Its reported no-cutoff fresh-query bound depends additionally on admission of the zero-winding seed and storing all 2n entries for every descent window. It does not apply to arbitrary implementations, compressed representations, warm caches, or all targets.
