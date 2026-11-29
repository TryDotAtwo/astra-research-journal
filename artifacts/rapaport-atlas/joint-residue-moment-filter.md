# Joint diagonal histograms: modular square test

Use when bounding partition layouts from two marginal histograms of the same permutation. For p a permutation of residues mod n, let H+ count x+p(x) and H− count x−p(x). The square moments satisfy

    Σ_j j²(H+[j]+H−[j]) ≡ 4 Σ_j j² (mod n).

This follows by adding the two squares at each x and summing, using that p permutes the residues. It is a necessary condition only. Even marginals independently realized by permutations need not be jointly realized. Apply the congruence before testing a joint pair-to-site assignment; bucket by residue so incompatible pairs need not be constructed.

Exhaustive controls used histograms individually attained by permutations, not all histograms. Across all permutations of each indicated modulus:

| n | distinct H+ × H− | passing pairs | realized joint pairs |
|---:|---:|---:|---:|
| 3 | 16 | 6 | 6 |
| 5 | 676 | 136 | 111 |
| 7 | 60516 | 8646 | 3669 |

No realized pair was rejected. At n=7 the rule cuts 60,516 cross-pairs down to 8,646; only 3,669 are realized. Do not count modular passes as feasible or as a diameter improvement. Heidegger's n=29 resident-width tests are a separate exact joint-feasibility result. Measuring the filter on those six actual domains requires their histogram populations; no n=29 speedup or new bound is asserted here.
