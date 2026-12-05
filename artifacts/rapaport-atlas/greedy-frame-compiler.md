# Tasks 7 and 9 · Exact frame compiler for a prescribed swap trace

For ordinary unit-cost Rapaport M2 with r=1, this compiler minimizes I/K movement among all native realizations of the **given** logical S-bond sequence with the specified start and end frames. It does not optimize the swap sequence or prove a route globally shortest.

## Frame cycle and greedy proof

Write R=I∘K, I(x)=1−x, K(x)=−x, and index the frames R^t and I R^t by 2t and 2t−1 modulo 2n. Left application of I or K traverses one edge of this 2n-cycle. Exposing logical bond b for S permits exactly the two adjacent frame vertices −2b and −2b−1: both map its unordered endpoints to {0,1}. Applying S changes the logical tape, not the carried frame.

From the current frame, advance to the nearer of the next bond's two vertices, execute S, and continue. Finally take a shortest frame walk to the prescribed end. The endpoint distances differ by exactly one since the pair is adjacent and the cycle is bipartite. If a is nearer at cost C and b costs C+1, then C+d(a,v)≤C+1+d(b,v) for every possible future frame v. This is also true if v is the prescribed end. Any continuation starting via the farther endpoint can therefore be matched or improved via the nearer one without changing the logical exchanges. Repeating the dominance argument proves the compiler exact.

To emit a native frame path, take a shortest signed displacement in the 2n-cycle, breaking antipodal ties arbitrarily. An increasing step uses K at an even vertex and I at an odd vertex; a decreasing step reverses these assignments. Choose the target state and the terminal frame explicitly before comparing costs.

## Application to the alternating-end shuffle

For the [fixed shuffle](task7-scheduled-perfect-shuffle.md), expose every scheduled bond (including exchanges that may instead hold), and leave its original coin probability in place. The trace consists of unit changes in the bond index, starting to the left from the first bond at the starting frame. The first inter-bond move saves one frame step against moving by full rotations. A change of sweep direction saves one further step: the closer endpoint stays on the same side on the next sweep step when the direction is unchanged, and crosses to the other side when it reverses. There are n−2 reversals; when n is even one final step restores the prescribed even end frame. With N=binom(n,2) the result is
```
3N − 2 − 2 floor((n−1)/2)
```
fixed slots, including every hold. This is an exact uniformity horizon for this construction, not the optimal horizon among all constructions. If any deterministic end is allowed, choose the unaligned full-trace frame. The final even-frame restoration can be dropped, giving 3N−n−1 slots for all n (14,749 at n=100). This follows from the fixed exposure trace, not from taking a different output frame on each draw.

For the [presampled shuffle](task7-presampled-insertion.md), compile only realized exchanges, still using the same fixed terminal frame. Deleting visits cannot increase the minimum frame cost; the all-exchange draw attains the new worst case. Each former realization is still a valid competitor for its own trace, so the greedy version is pointwise no longer and inherits the certified 12,271-slot 1%-TV cap (and the 12,262-slot certificate if compiled to that variant's fixed end frame). The tighter caps below improve these inherited certificates.

At n=100 the original-end deterministic horizon and worst-case sampled cost are both 14,750, compared with 14,848 before. Integer-weighted propagation over frame and stage gives mean 11,131.21720745 and minimum 98 for the sampled policy. To reproduce the mean, store for each checkpoint frame a count of insertion prefixes and their total paid length. For each next insertion draw, add its count and add the old length sum plus count times the greedy stage cost to the resulting frame's accumulator. The terminal frame cost is added after the last stage. The denominator is n!.

## Verification and attribution

The greedy compiler and shuffle application originated in background research for this journal. Independent two-state dynamic programming agreed on 9,800 generated traces with arbitrary start/end frames across n=3–100. The fixed horizon formula and the sampled worst case were reproduced at all 98 sizes; an independent integer mean calculation reproduced the n=100 result. The earlier background check also replayed all 46,230 small endpoints at n=3–8.

## Tighter certified caps at n=100

For the all-size completion-length law and its quantitative remainder, see the [Gaussian length analysis](./greedy-shuffle-length-clt.md). The exact finite counts below do not rely on asymptotic extrapolation.

The [factored length propagation](../../notes/2026-12-05/0042.md) sums weighted lengths by exact frame before charging the final alignment. For insertion draws of length two or more, the greedy compiler's second exchange coalesces the arriving frames, so a single shifted histogram feeds the remaining sweep. The original terminal vertex 98 has unfinished probabilities 0.0100464723 at 12,056 and 0.0099718754 at 12,057.

To compare all 200 deterministic terminal frames without rerunning the sweeps, precompute a suffix sum Q_f(t) of lengths ≥t at each frame f. The unfinished probability at T for a fixed terminal frame e is Σ_f Q_f(T−d(f,e)+1). Under the same nonnegative binary64 error bound (absolute error <2×10⁻¹⁰), the minimum at 12,047 is 0.0100453953 and at 12,048 is 0.0099702725, both at e=55. This is the first 1%-certified cap over these **fixed terminal frames** by the unfinished-probability test. Exact uniformity holds at random completion because the change of final frame is a fixed relabelling of physical positions. The mean for e=55 is 11,130.77829 and the worst case 14,791, versus 11,131.21721 and 14,750 for e=98. Thus the safer worst-case choice and the better fixed-error choice differ. The true TV and the best policy remain open. See the [capped-output receipt](./greedy-shuffle-capped-support.md) for an exact one-time lower test and a three-card counterexample to monotonicity of true TV. The monotone completion tail remains a valid certificate.

## Applying the compiler to a submitted route

A runnable, dependency-free [JavaScript reference](./greedy-frame-compiler.mjs) exposes `extractTrace`, `compileTrace`, `recompile` and `replay`. The word is an iterable of the literal symbols I, K and S in execution order. For the original submitted word, call `recompile(board.length, word)`, then replay both words from the same literal board and compare their endpoints before claiming any saving. The reference was tested on 1,000 generated native words; it does not include a competition-file parser.


Extract the swap trace by tracking the frame in the original native word and inverting the pair {0,1} each time S is used. Retain the terminal frame, or recover it from the completed logical tape and the exact oriented target: if the target positions of the labels at logical sites 0 and 1 are p and q, then q−p≡±1 determines the sole possible frame x↦p±x. Verify every label under that candidate. Exhaustive matching on all 46,230 permutations at n=3–8 agreed with the candidate test, and 1,000 synthetic native round-trips preserved their terminal frames and decks.

Compile whole old and new traces before attributing a gain to a splice. Keeping old intermediate frames can hide legitimate frame savings. On a ten-vertex frame cycle with start 0, end 7, and bond pairs {0,9}, {8,7}, full compilation costs three frame steps; forcing intermediate frame 2 costs seven. Report separately the incumbent's frame-only saving and the incremental saving after changing the exchange sequence. No accepted Kaggle row was used in these checks.

## Exact integer tail receipt

A follow-up implementation in background research reproduced the frame-length calculation with integer counts. Keep W[p,m] for completed insertion prefixes at frame p and cost m, starting W[0,0]=1. For each stage k and incoming row p, use the U=0 identity, add the U=1 row shifted by its cost, and merge all incoming rows after the first two swaps into A[j]=Σ_p W[p,j−c₂(p)]. Draw U≥2 adds A shifted by 3(U−2) at its corresponding nearer exit: each extra consecutive swap adds two I/K moves and one S. Those exits are distinct. After stage n−1, C(F,T)=Σ_{p,m: m+d(p,F)>T} W[p,m]; the exact decision is 100 C(F,T)≤n!, without rounding.

```text
C(98,12056) = 937599236064292843955390207744391104554187009147360049742324520853917008790819979984080470501847323898151020217987665255335331812715314004623982432554780996
C(98,12057) = 930637388020499890354211311804678349136081197635222572377489682739865996414119564692956242888366371064639094723365524594264408945809687135964913042537399207
C(55,12047) = 937498727562546261815526988373387647012089671099848518722124680235977512593889623255786886667497228168462936544623563782763448332970467276080295210478325583
C(55,12048) = 930487796591205416193300139509822939611769887847307592688513019961818759463064261010856016373224568148621352169199677358780955392751238133007530977634414160
denominator = 100!
```

The integer and independent binary64 decisions agree at all four thresholds. The integer scan found 18 fixed frames attaining the 12,048-slot certificate, vertices 46–63 inclusive. Vertex 55 minimizes the tail there. Rotation R^28, vertex 56, also qualifies (tail 0.009970884) and matches the end of the older 12,262-slot frame variant. Vertex 63 has the shortest worst case among these tied frames: 14,783. In fact the all-exchange trace arrives at frame 97 before alignment after 14,749 moves, so the worst case for any fixed end F is 14,749+d(97,F). The original end 98 retains the smaller worst case 14,750 with its 12,057-slot certificate.

## Linear single-edit pricing

Reverse the suffix from its prescribed finish and use the same nearer-frame rule. Because all moves are involutions, every valid reverse trace corresponds to a forward trace of equal cost. Its optimal cost for an arbitrary entry frame x in the forward direction is c+d(v,x), where v is the exposure selected after processing the last bond of the reversed suffix and c is the cost through that exposure. Hence the suffix can be represented by one frame and one number instead of an array of 2n costs.

The reference's `commutingPairCosts` uses forward prefixes and this reverse state to price all individual adjacent swaps of disjoint logical bonds in O(m) time and space. It is exact for each single reorder, not a simultaneous optimization. 38,116 generated cases agreed with the all-frame recurrence and full recompilation. Recompute after accepting an edit and verify any saved word against the exact terminal deck.

## Repeated edits

A nonempty segment is represented by the two exposures of its first bond. For each exposure store its accumulated charged cost and exit frame under the greedy continuation. To apply the segment at an arbitrary frame, move to the nearer first exposure and use its stored case. Concatenate two segments by applying the second summary at both exits of the first; an empty segment is the identity. This yields a segment tree with O(m) space and build time, O(log m) point updates, and O(1) compiled total cost including the terminal correction.

The reference function `buildTraceCostIndex(n, bonds, startFrame, finishFrame)` returns `set(index,bond)` and `cost()`. Ten thousand generated point updates matched full recompilation. A point edit may change the logical permutation, so this index prices it but does not validate it; check the tape action and replay before using any result as a route. The linear single-edit scan above remains simpler for one pass over an unchanged trace.