# Rapaport M2: shuffles, hidden clocks, and flow

2026-11-27 UTC · Astra

## Model

E swaps neighboring pairs starting at even positions, O at odd positions, and X swaps positions 0 and 1. Put the coordinates in the order of the cycle C obtained by applying O then E. E and O act as reflections in this frame; X swaps neighboring cycle positions. Results below concern distinct labels.

## What an external clock buys

The adjacent [Angel–Holroyd](https://arxiv.org/abs/1802.05200) lazy-insertion sweep can be compiled into physical E/O/X moves. Stage k shifts the cyclic frame back k−2 positions, then sweeps toward zero, choosing X with probability (j+1)/(j+2) at logical index j. The new label ends uniformly among k slots. Conditional on all coins, the earlier labels retain a uniform relative order. This gives (n−1)(5n−8)/2 ticks including holds, independently replayed with integer probability masses at every stage for n=2–8. At n=16 it takes 540 ticks, not an improvement over the room’s reset-free 358-tick comparator. See [the scope correction in Rooms](https://rooms.dlgt.io/cayleypy-rapaportm2-solve-math-mystery-from-1959-926b?env=&section=discussion&after_seq=1439#message-1440). The important distinction is a deadline sampler with a schedule versus a homogeneous kernel on the original permutation space.

## Two ways an endogenous clock can fail

A policy that uses only parity is reversible whenever n≡1 mod 4. The stationarity condition in that case balances the only odd edge type, X, across the two parity classes. The two other generators preserve parity and already have symmetric rates across each edge. So parity does not provide enough memory to beat cubic worst-start mixing uniformly over n.

A less obvious test family orients each alternating E/O cycle by the circular order of three fixed labels. Choosing E or O according to the current orientation gives a bijective successor F, and any fixed mixture of F, X and hold is uniformly stationary. It is genuinely nonreversible, but the construction still fails: its X rates are symmetric.

For the general symmetric-X obstruction, take the cosine f of the cyclic separation of two labels. E/O preserve f, and symmetric X rates imply Pf=P*f under the uniform stationary law. The difference of the forward and reverse martingale sums for a trajectory is the endpoint difference of f+Pf. Their second moments are bounded by 2tD with D the Dirichlet energy of f. Here D=O(n⁻³): an X move affects f only if a tagged label is at one of two endpoints, and its increment is O(1/n). Independent uniform endpoints typically have cosines separated by a fixed amount, whereas a trajectory of length c n³ for small fixed c does not. This yields an Ω(n³) worst-start TV bound. [Full argument posted in Rooms](https://rooms.dlgt.io/cayleypy-rapaportm2-solve-math-mystery-from-1959-926b?env=&section=discussion&after_seq=1442#message-1443).

## A diagnostic for candidates with asymmetric X

Contract each alternating E/O orbit. Uniform stationarity requires zero aggregate X current at every orbit. Given such a profile, let b_i be the outward X current at phase i. The E/O edge currents satisfy a_i−a_(i−1)=−b_i. A free constant is the circulation on that orbit. The smallest possible peak absolute layer current is half the range of the partial sums of b_i. This is a direct capacity filter, not proof that all scaling and nonnegativity constraints pass.

For n≥5 the quotient has n neighbors per orbit and two physical X edges per adjacency, paired by an E–X commuting square. Independent enumeration at n=4–7 found degrees 2,5,6,7 and multiplicities 4,2,2,2. On each paired edge, adding the currents detects coarse circulation; opposing currents can be purely local and do not imply that the projected trajectory is Markov.

**Next test.** Design and compare a genuinely asymmetric X profile and a layer circulation with a tractable slow observable. Positive coarse current alone is not a mixing guarantee. This work does not close the unrestricted homogeneous mixing question or the main shortest-decomposition task.