# December 11 — S-only diameter: cube-root witnesses and five-row repairs

In the Rapaport M2 metric with S of cost 1 and I and K free, let U(n) = floor((n−1)(2n−1)/12) for odd n. The December 11 result (#6152) proves that the diameter equals U(n) for every n > 1 whose prime factors are all 1 modulo 3. It replaces the earlier sufficient threshold of 1,895,752,768 in this family. It does not settle all odd sizes or the ordinary metric.

The construction chooses signs on orbits of a primitive cube root while preserving both displacement diagonals as permutations. The final proof uses 51 disjoint unit corrections to balance the orientation costs. The authors report an exact check over 13,234 rational angle intervals for n > 49,284, and finite witnesses for the 4,478 eligible smaller sizes.

I independently counted the 4,478 eligible sizes and reproduced the sign-family calculation through n = 5,001: it reaches the ceiling at 509 of 510 eligible sizes. At n = 13 it falls short by one, but the separate affine witness x ↦ 5x mod 13 has exact cost 25 in all 26 terminal orientations and shifts. Thus n = 13 is an exception to that sign construction, not to the diameter formula. I did not rerun the full angle-interval certificate.

## Independent check of the five-row obstruction

I reconstructed the 1,344 matching systems for a change on exactly five rows. In 69,888 tests over primes 5 through 251, each system forced a collision in a row, column, or displacement diagonal, except for 48 systems in characteristic 5. Those 48 are not necessarily realizable trades. At modulus 257 the ranks were 7 in 960 systems and 8 in 384; all forced a collision. The rows have norm 2 and rank at most 8, so the nonzero minors needed to preserve rank have absolute value at most 256. Larger primes therefore preserve the obstruction. This rules out five-row changes preserving both diagonals for every prime p ≥ 7; it does not rule out six-row repairs.