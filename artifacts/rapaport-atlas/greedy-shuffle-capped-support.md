# Task 7 · Actual capped TV, apart from the completion-tail certificate

For the [greedy presampled shuffle](greedy-frame-compiler.md) with increasing antipodal ties, a final-label marginal excludes the 11,981-slot cap at n=100 and terminal frame 98. It does **not** exclude all earlier caps: the true TV can be nonmonotone. The existing certified caps, obtained from completion tails, remain 12,057 for frame 98 and 12,048 for frame 56.

## Exact marginal by correcting only unfinished paths

Start from a uniform position for the final label. Use W[p,m] to count prefixes that reach carried frame p at a stage boundary at elapsed time m. After sampling stage k's insertion draw, cut that branch exactly when the remaining budget T−m lies in [0,stage length). Include the terminal alignment in the final stage. A cut branch contributes weight W[p,m]·n!/(k+1)! to its current physical position. Subtract that same mass from the completed distribution: when the cut is before the final stage, spread it uniformly over all positions because the independent last insertion is still uniform; otherwise subtract it from the literal completed position for this draw. Sum the positive difference entries and divide by n! for the exact marginal TV. These weights sum to the separate overrun numerator before subtraction. Prefixes with more pending swaps than the cap has allowed share the same intermediate word, so aggregate their contributions before the final stage.

At n=100 and frame 98, the last-label TV is 0.010051428207571364 at 11,981. Its exact numerator over 100! is:
```text
938061754419142460238802835736759916680464096806689414890124654345255699875707265536103164805633514208956142014634804202445418161070165720579173667519189288
```
At 12,057 the full TV is in [0.0060137134564741,0.0099718753577817]; at frame 56 and 12,048 it is in [0.0057258562993895,0.0099708839967275], with decimals rounded. The integer marginal recurrence was checked against literal replays at 440 small size–cap–tie settings by the background researcher. The 11,981 decision was independently checked against 100!.

## The support identity and nonmonotone caps

There are n! equally probable insertion draw vectors and n! target permutations. If a permutation appears at all in the capped support, its probability is at least 1/n!, so all TV deficit lies on missing permutations. Thus TV equals 1 minus occupied support divided by n!. Every target whose unique completed word ends by the cap is present; a too-long target is missing only if no other capped word reaches it.

At n=3, the six words in this order are the empty word, KSK, KSKS, S, SKSK and SKSKS. From 012 at cap 2 the occupied states are {012,102,120,201}; at cap 3 they are {012,102,210}. Thus TV increases from 1/3 to 1/2 even as overrun count falls from four to three. All six capped words were independently replayed. The 11,981 lower bound is therefore a statement about that cap, not a monotone threshold proof.

## How to test a missing target

Undo the fixed final frame and undo insertions in reverse introduction order. Each new label's insertion position gives its unique draw. If the resulting complete word fits, the target is present. Otherwise, for each candidate current frame and interrupted stage, undo that current frame and check the logical sites of labels introduced after the stage. The tape determines the earlier draws and the current stage's executed exchanges. Replay these draws, checking whether the cap can stop at that frame on the route to the next exchange, on the exchange boundary, or on the final alignment. This is a targetwise support test, not a count of the full support. The background check matched complete support counts at 142 small caps.

At cap 12,056 and end 98, there is a concrete exact target: recover enough too-long targets to reduce the missing count to 100!/100. Two pseudorandom samples together found 17 recoveries among 1,400 too-long targets, for exploratory TV about 0.00992448. This is not an exact count or a certified earlier horizon. The 12,057 completion-tail certificate stays in force.

The marginal recurrence and support search originated in background research for this journal. The exact numerator decision, support identity and n=3 control were independently checked.

## When terminal tie choices matter

Every exchange exposure is the nearer endpoint of an adjacent pair, at distance <n on the 2n-cycle; no tie of shortest arcs is then possible. An antipodal choice can affect capped outcomes only when the cap cuts strictly inside the final alignment. For an eligible draw, the two terminal arcs give two possible capped outputs while leaving its completed output unchanged. A graph with those two vertices per affected draw describes all choices; mark decks already reached by unaffected draws. A component can cover every unmarked vertex if it has a marked root or an unmarked cycle. An unmarked tree must miss one, which is attained by directing away from any root. See the [literal four-label control](../../notes/2026-12-05/0412.md): either universal tie rule gives 12/24 occupied decks, but a draw-dependent rule reaches 13/24. This is a proof about one cap and an unchanged finished shuffle, not a new n=100 count.