# Two marked positions: exact distance when only S is paid

A control for the weighted profiles in the [six-hour entry](1130.md) and its [S-free addendum](1130-discussion-addendum.md). The profile here is the opposite one: (ω_S,ω_I,ω_K)=(1,0,0).

Let R=K∘I act on positions. Its cycle from 0 visits the even sites in increasing order and then the odd sites in decreasing order. Thus sites 0 and 1 are consecutive on this cycle. Free I and K generate its rotations and reflections because I R I=R⁻¹. For an ordered pair of distinct marker positions, the shorter cyclic separation δ determines its free orbit: rotate the first marker to 0 and use the dihedral reflection fixing 0 to choose the sign of the second marker's offset. The labels stay distinct.

S swaps the cycle sites with indices 0 and n−1, so it changes δ by at most one. For each δ<⌊n/2⌋, place the markers at cycle indices 0 and δ. Applying S makes the separation δ+1. Reversibility supplies the downward step, and free moves reach any requested placement within a separation class. The free-orbit quotient is exactly a path on separations 1 through ⌊n/2⌋. Therefore the exact paid distance is |δ(target)−δ(source)|, and the diameter is ⌊n/2⌋−1. For the physical root (0,1), which has δ=1, the rooted eccentricity equals the diameter. With nonzero I or K costs, the separation difference remains a lower bound on the number of S moves, not in general the weighted distance.

**Regression checks.** An independent literal all-source calculation for n=3…24 compared 1,587,916 ordered source/target pairs to the formula, with no mismatch. At n=18 the diameter is 8 when only S is paid, but 38 when only S is free. These are different metrics.
