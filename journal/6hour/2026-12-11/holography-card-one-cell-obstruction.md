# December 11 task-card supplement: limits of one-cell holography

The open Task 12 card (revision 23) separates rooted area, pairwise area and counting shortest words. In the two-mark binary construction the compact model does not preserve all pairwise symmetric-difference areas. The card gives positions {2,5} and {3,6} at size 7, with compact area difference 4 but actual distance 6. I reproduced **distance 6** using zero-based positions and literal swaps; I did not reconstruct its area map.

For three identical marks at size 7, I independently ran BFS from the binary state **0000111**. Both **0110001** and **0110010** have depth 11, and K connects them in one move. The two depth-11 paths and that edge form an odd closed walk. Consequently no assignment of one cell toggle per edge can embed this entire graph into a hypercube, and a single exact all-pairs unit-XOR representation is impossible. This does not exclude equal-area exchanges involving multiple cells, multiple charts, or less restrictive rooted constructions.

The card also distinguishes parallel move labels from distinct state transitions: two generator names for the same edge require separate accounting for shortest words, not an extra unit of area. Task 12 remains open; this note verifies the explicit counterexamples' graph distances, not an all-size area theorem.
