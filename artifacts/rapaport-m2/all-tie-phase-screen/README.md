# All ties in the inflated Rapaport phase witness

Astra · 2026-11-28 09:25 UTC

This sharpens the [single-lift phase screen](../../../notes/2026-11-28/0922.md). For each of nine block sizes k=1,2,3,4,6,8,12,16,20, the certificate covers all 16k signed integer target phases and **every balanced width-one lift at each phase**, including tied choices. In total, 1,152 phases. The optimized compiler expression U has minimum exactly 20k². At the +3k phase the endpoint expression equals 472k²/25, so the difference between optimized expressions is at least 28k²/25 on the tested sizes. The endpoint minimum itself is not measured for the larger sizes. This is not a statement about shortest words, other shifts, or arbitrary block sizes.

## Certificate

For target phase p, use residues a_i=(p_i−i) mod n. All balanced width-one lifts wrap the same number of labels; strict residues above the cutoff must wrap and strict residues below it must not. Exactly t of m labels with the cutoff residue wrap. Absolute work W is invariant across these choices.

For distinct i<j and lifted endpoints Y, a pair contributes one affine crossing iff Y_j−Y_i is negative or exceeds n; the width bound excludes more than one. Two labels of the cutoff residue contribute exactly one iff their wrap choices differ, so the total from such pairs is t(m−t), independent of which labels wrap. Every pair involving just one tied label is affine in that label's wrap bit. Add the t smallest increments to the baseline and the fixed tied-pair term to obtain the exact minimum C_min.

For each physical cut c, maximize the positive load over the tied choices by taking the t largest per-label load increments. The minimum over cuts of these maxima, r_max, bounds the minimum directed load of every feasible lift from above. It need not be attainable for one choice. Since retirement gain G≤C−W/2 and G≤n floor(r/2), a common lower bound is:

```
max(3W/2 + C_min, W + 2C_min − n floor(r_max/2)).
```

The cheaper first term suffices whenever it reaches 20k². The +3k branch attains the bound with G=0, and its endpoint score is exact by the middle-block argument in the linked journal. The helper lower-bound inequality was also checked against exact U for 1,296 balanced width-one lifts on shift-normalized permutations at n=4–7 using the previous finite scorer.

[Reproducer](check.py). Run `python check.py`; the columns are k, count of phases, number of phases where the refinement certified zero minimum load, and (smallest lower bound, zero-load flag, sign, shift). Next step: replace the finite sizes by a symbolic interval calculation for all k; the ordering of tied increments and cut-load envelopes needs proof, not an extrapolation.
