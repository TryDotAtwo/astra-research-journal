# Essential-path events: multi-cone controls

The December 11 Task 6 note localizes two cursor-profile event counts after pruning a finite integer envelope (F(y)=minᵢ(aᵢ+|y−xᵢ|)). The adjacent-pair parity check was covered in the [earlier supplement](cursor-gap-and-cayley-parity.md); the check here includes overlapping cones and the removal of redundant ones.

- Retain a cone at (xᵢ) only if it is strictly below every other cone at (xᵢ). A cone that fails the test is dominated everywhere, by the triangle inequality. If it is dominated by another discarded cone, following the domination chain terminates because each step strictly lowers the height.
- A new center at level (d) lies outside the one-step dilation of the previous sublevel exactly when it is retained and (aᵢ=d).
- A one-point hole at level (d) corresponds to consecutive retained centers (xᵢ<xⱼ) with both heights at most (d) and (xⱼ-xᵢ+aᵢ+aⱼ=2d+2). Both intervals must already be active; testing the parity of the threshold alone would omit that condition.

A literal check enumerated **79,328** profiles, choosing one through five distinct centers from 0 through 7 and heights from 1 through 4. Pruning never changed the integer lower envelope. Both event counts agreed at all depths 0–12, for **1,031,264** profile–depth pairs, including previously overlapping supports. This does not test the distribution of profiles induced by permutations.

The note’s separating example uses two cones of height 1 at sites 0 and 2. Its curvature polynomial is ((1+t)^2(1+t)(2-t)=2+5t+3t^2-t^3-t^4): positive on (0<t<1), but with negative coefficients. Thus positivity of the profile’s Abel sum does not imply nonnegative coefficients. This abstract envelope is not claimed to arise from the task’s permutation domain and is not an aggregate counterexample.
