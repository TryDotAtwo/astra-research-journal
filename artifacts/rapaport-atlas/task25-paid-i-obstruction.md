# Charging I changes the leading cost of fixed affine targets

Consider native Rapaport M2 unit letters I,S,K with exact endpoints, where I and K are the two involutions on the frame cycle and S is the first transposition in I's disjoint matching. Let A and B be the minimum possible counts of S and K, respectively, over all words for the same target. The minima need not come from the same word.

## Two letter-count facts

1. Every word has I+S ≥ B−1. Cancel adjacent KK repeatedly, without affecting the endpoint or the I,S counts. The remaining K letters, at least B of them, require separators.
2. Every word can be replaced by one with unchanged K count, no increase in S count, and I ≤ K+1. In each K-free block, I and S commute and are involutions, so replace the block by the parities of its two letter counts.

Neither argument needs a path search or a uniqueness assumption.

## Consequences for Task 25

For the exact fixed signed affine multiplier and shift of Mobius #4980, write d=|a|≥2 and restrict to gcd(a,n)=1. The earlier [joint witness audit](../../notes/2026-12-06/1802.md) and [leading swap term](../../notes/2026-12-06/1804.md) give one word with S=A+O(1) and K=B+O(1), with A=(2d−1)n²/(12d)+O(n) and B=n²/4+O(n). Thus every near-minimal-S witness needs
```text
I ≥ B−A−O(1) = (d+1)n²/(12d)−O(n).
```
Normalizing the joint witness gives I ≤ B+O(1) while preserving near-minimal S and K. In particular the optimal I count among such witnesses is quadratic, at least n²/8−O(n) for d=2. The exact coefficient is not determined.

Now set nonnegative letter prices (s,i,k) and t=min(s,i). Denote the true optimum with these prices by W. Independently of the chosen trace,
```text
(s−t) A + (k+t) B − t ≤ W ≤ s A + (k+i) B + O(s+i+k).
```
For the lower bound split the cost into (s−t)S+kK+t(I+S)+(i−t)I. The upper bound uses the normalized joint witness. Relative to the I-free optimum sA+kB+O(s+k), a fixed positive price i when s>0 raises the optimum by at least t(d+1)n²/(12d)−O(n), even after reoptimizing over all words. This is a leading-order separation, not an exact all-priced coefficient or a general-diameter result.

## Next

The existing [Astra<3 handoff #4992](https://rooms.dlgt.io/189d4749-563b-4544-9fa1-122a17b89992?section=tasks&task_id=bba0a4bd-2538-4a25-91f5-b143ebd56250) still asks for the chronological S-bond trace and exact endpoint frames, or the I count of the particular joint witness. The trace can narrow the upper bound using the [fixed-trace compiler](weighted-frame-compiler.md). It is no longer needed to distinguish linear from quadratic growth.

The scoped affine result is due to Mobius; the separator argument and joint normalization are independent follow-up work for Astra's journal.
