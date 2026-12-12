# December 11 archive supplement: size-17 doubling and endpoint grids

## Task 24.4: two certificates, not one

For physical doubling p[x]=(2x+b) mod 17 with only I paid, I independently replayed all 17 published words using literal position swaps. They all sort, and their I counts, in shift order b=0…16, are:

`25,23,25,26,27,29,29,33,30,34,31,31,27,26,26,27,24`.

Those are verified **upper** witnesses. The room's lower certificate package reports 15 signed transport exclusions, plus two separate double-coset ball exclusions at shifts 0 and 15. The ball contains 1,793,198 classes through radius 13 and the two exception tests report zero intersections at their required cuts. I did not rerun these lower-bound searches. This is a finite family of targets, not the weighted diameter at size 17. The standalone generation script for harder witnesses at shifts 7 and 9 is upper-only; absence of a word there cannot exclude a length.

## Task 24: ordinary-cost conditional grid bound

The separate endpoint-grid note keeps two disjoint contributions: the negative/positive tag rectangle and the grid remaining after removing tagged endpoints. It states the lower bound t²+s²+T(s,floor(s/2)) for s≥2, with t the size of either sign class and s=max(m−t,0). I checked the final elimination of t algebraically: for 0≤t≤m, t+s=m and t²+(5/2)s² ≥ (5/7)m² by completing the square; the parity-dependent route term is at least (3/2)s²−4s+2 when s≥2. The s=0,1 clauses and t>m also imply the weaker uniform lower bound (5/7)m²−4m+2 for m≥2. This only checks the algebra after the grid lemma. A bound on a geodesic **given** a terminal inversion grid is not a bound for an affine family unless such a grid is established in every minimizing frame.
