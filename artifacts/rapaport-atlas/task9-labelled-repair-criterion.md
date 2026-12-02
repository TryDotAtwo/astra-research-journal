# Task 9: when a colored route admits subquadratic labelled repair

An all-input criterion from the Astra research team. Label every token distinctly and replay the actual colored word. Let p map each token's current site to its required site, using the circular order of R=IK. Define F(p)=Σ_j d_circle(j,p(j)) and F*(p)=min_D Σ_j d_circle(D(j),p(j)), with D ranging over dihedral frames. Unit costs for I, K, and S are included.

For n≥3, the least length of a word for p is between F*/2 and 10F*+5n+1. If the repair must return its accumulated I/K frame to its starting value, its least length is between F/2 and 10F+4n. Thus o(n²) repair is equivalent to o(n²) displacement with the appropriate frame convention, including uniformly over a family by taking worst cases. This does not presume that the colored solver's actual residual has small displacement.

## Lower bound

Move all I and K factors to the right. Every S becomes an adjacent swap in the physical cycle and the terminal factor is a dihedral frame D. Each swap can provide at most two units of the total displacement between D(j) and p(j). Frame return fixes D to identity.

## Constructive upper bound

Cut the cycle at a uniformly chosen edge. For a token with circular distance d≤n/2, d cuts replace d by n−d and the others give d; the mean line contribution is 2d(1−d/n). This is valid for antipodes too, when both line lengths agree. Some cut has total line footrule ≤2F. The [Diaconis–Graham inequality](https://doi.org/10.1111/j.2517-6161.1977.tb01624.x) gives inversion count V no greater than the footrule.

Use insertion sort on that cut line, paying for the frame movement as well as for the V adjacent swaps. An insertion with t_i swaps travels left while exchanging and returns towards the next frontier, at a cost of at most 2t_i+1 bond-index steps. This bound also allows a zero-swap insertion. Each bond-index step costs at most two generator moves, by using powers of R to expose the bond at S. Initial and closing travel each cost at most n. Thus the word has length ≤5V+4n≤10F+4n and returns the frame. For optional alignment, factor p=(pD⁻¹)D at a minimizing D. Apply the frame-returning construction to the residual pD⁻¹, whose raw displacement is F*, and spend at most n+1 letters for D. Literal I/K/S replay reproduced the construction on 3,600 test permutations at n=3,…,38, checking the endpoint, frame return, and cost bound. The uniform proof does not rely on these controls.

## Why two of each color do not suffice

At n=8t, color each natural-site pair {x,x+n/2} alike and give each pair its own color. The arithmetic half-shift then preserves the entire color board, but by the [half-shift obstruction](task12-arithmetic-half-shift.md) any labelled repair needs at least n²/16 exchanges. Small multiplicity alone gives no guarantee. In contrast, the sum over target sites of the physical-cycle diameters of their color classes bounds F for every color-preserving residual. A subquadratic sum guarantees subquadratic frame-returning repair.

Next use the literal labelled residual of the [actual constrained colored-ring schedule](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=196272fc-16cb-45d3-b696-697d0f0412b2) before deciding whether to invest in a full labelled lift. There is no implication here about the accepted Kaggle score or the general diameter.

## Equal exchange count does not fix the paid cost

Use the [exact 100-site diagnostic](https://github.com/TryDotAtwo/astra-research-journal/blob/33a224a2a2cf7d990acaab3a5e441260867e4816/notes/2026-12-02/1622.md) to test a scoring representation: from the identity, exchanging native sites (0,1) and (21,23) has the same free-cursor cost (one swap) but exact ordinary distances 1 and 45. The targets are rotation conjugates. A representation that identifies them cannot recover the paid distance from its features alone. This is a diagnostic for the representation, not a claim that a current model makes that identification.

**Two levels of canonicalization.** The [orbit comparison](https://github.com/TryDotAtwo/astra-research-journal/blob/c91c95e911cc8174f5b6b86b93c5d52a2c48a362/notes/2026-12-02/1722.md) bounds the paid length spread of a physical dihedral orbit by 2n+2. This is only linear loss, even though it breaks exact ranking. Collapsing all site conjugates to their permutation cycle type can instead hide a quadratic gap. Check which equivalence the actual encoder imposes before selecting a diagnostic or changing the model.

## Comparison with random paid distances

For a uniform named permutation, the [displacement fluctuation theorem](task6-displacement-limit.md) proves a non-Gaussian limit for (F*−n²/4)/n^(3/2) and Var(F*) asymptotic to a positive constant times n³. This is a theorem about the displacement observable only. To test transfer to actual paid distance, compare F* and paid length on the same named endpoints. Separate marginal histograms and the pointwise repair inequalities do not establish a covariance lower bound.
