# Task 7 · Presampled insertion with shorter frame motion

The [fixed alternating-end shuffle](task7-scheduled-perfect-shuffle.md) takes 3N−2 clock slots, N=binom(n,2). A state-independent random-length version has exact uniform output on completion and a deterministic 12,271-slot cap with total variation below 1% at n=100. It does not improve the worst-case exact horizon of this construction.

## Construction and cost

Keep the same logical intervals, alternating ends, and sweep checkpoint frames. In stage k, sample U_k uniformly in {0,…,k}, independently of all other stages and of the input deck. From the first sweep bond, execute the first U_k exchanges in order. From there move the physical frame to the originally scheduled last bond by the shorter cyclic route using I and K. If U_k=0, start that transfer at the first bond. Then proceed to the next sweep beginning exactly where the fixed schedule would start it.

The new label is thereby inserted into an independently uniform position. The frame-only tail leaves the logical tape fixed, ends at the same frame as the original sweep, and cannot alter insertion. Inducting on k yields a uniform permutation from every fixed input. The integer length is
```
N = n(n−1)/2
r_k = k−max(1,U_k)
M = 2(N−1) + sum_k [U_k − 2 max(0, 2r_k−n)].
```
Here r_k is the untraversed tail length in bond steps. Shortening it from r_k to min(r_k,n−r_k) saves two generator applications per saved bond step. The worst case, all U_k=k, is still 3N−2.

The mean has leading term ((3−ln 2)/2)n². The baseline frame term contributes n², exchanges contribute n²/4, and the shortcut saves asymptotically n² times 2∫_{1/2}^1 (x−1/2)^2/x dx = (ln 2)/2−1/4. The independent per-stage terms have ranges at most 3k, giving concentration on the n^(3/2) scale by Hoeffding.

## Exact finite replay and cap

Start an integer table W with W[2(N−1)]=1. For k=1,…,n−1, send each entry W[m] to m+u−2 max(0,2(k−max(1,u))−n) for every u=0,…,k, adding weights. The final denominator is n!. Truncate unfinished runs at time T and hold after an early completion. Coupling the truncated output to the full exact run bounds its total variation by the sum of weights at lengths >T, divided by n!. This bound is not an equality claim about TV.

At n=100 the mean is 11,415.99614286 moves; the minimum and maximum lengths are 5,194 and 14,848. The tail is 0.04983624 at T=12,038, 0.01006208 at 12,270, 0.00998174 at 12,271, and 0.00099274 at 12,516. The 1%-certified horizon is 17.36% below the earlier exact fixed horizon. This does not establish that 12,271 is optimal among policies.

Independent literal native replay over n=3–8 visited 6, 24, 120, 720, 5,040, and 40,320 distinct endpoints, once each; every realized length matched the formula. The shortcut and tail calculation originated in background research for this journal; the integer convolution and native replay were independently reproduced.

## Capped parity check

If n≡3 mod 4, all three generators are odd. Under the cap, every unfinished run has used T charged generators and therefore has parity T relative to its input, while its uncapped final parity equals M modulo 2. Completed runs are unaffected by the cap. Thus the difference of the parity-event probabilities between the capped and uncapped laws equals P(M>T, M not congruent to T modulo 2) in absolute value. Testing that one event gives a lower bound on the capped policy's total variation; P(M>T) remains its upper bound.

At n=99 and T=12,030 the exact length convolution gives the interval [0.0049799633, 0.0099194498] up to rounding. This observable does not apply unchanged to n=100 or give a lower bound on competing policies. See the [parity note](../../notes/2026-12-04/2322.md) for the T=12,000 comparison.

## Last-label check at even sizes

To observe the position of the last inserted label at the cap, let W_{k−1}[t] count insertion sequences that have finished stage k−1 by the cap at time t. At this checkpoint the original last label occupies its initial logical site under the unique checkpoint frame. For every draw u in stage k, replay that label only, through the literal native stage word. If t+len(word)>T, add W_{k−1}[t]·n!/(k+1)! to the position after T−t symbols. Otherwise advance the time table, or, in the final stage, add W_{k−1}[t] to the completed position. The total weight is n!. The observed total variation is half the sum of deviations from (n−1)! per position, divided by n!, and is a lower bound on TV of the entire output.

For n=100 this gives lower bounds 0.0340991 at T=12,000 and 0.00616219 at T=12,271. In the latter case the length-tail upper bound is 0.00998174. Full-deck replay and the one-label table agree exactly at all 160 tested horizons across n=3–7, including intermediate caps. This does not assert that 12,271 is the earliest cap whose true TV meets 1%.

## Alternative fixed end frames

Choose a different fixed cyclic alignment after the final sweep. This applies one deterministic rotation to every completed deck, so exact uniformity on completion is preserved. Native replay at n=3–6 with end-bond indices 0, floor(n/2), and n−2 visited every endpoint once for each tested frame. Merely omitting the alignment is different: at n=3 it gives last-label probabilities (1/3,2/3,0) because the frame now depends on the insertion draw.

At n=100, letting j=max(0,u−1) for final draw u, the last-stage cost with fixed end f is 2+2j+u+2·dist_cycle(j,f). Convolving with the prefix length through stage 98, 12,262 is the smallest 1%-certified deadline over the 100 cyclic frames tested (f=77, tail 0.009985960; at 12,261 the minimum is 0.010066905). It reduces the original certified 12,271 by nine slots, but increases the worst case to 14,890. Any distinct fixed rotation lengthens the draw taking every exchange, so preserving the old 14,848-slot worst case requires the old final frame within this family. The mean can change by at most 4/n because the distribution of j differs from uniform only by moving probability 1/n between adjacent sites. These are statements about this family of policies and the length-tail certificate, not the optimal TV or the optimal scheduler.