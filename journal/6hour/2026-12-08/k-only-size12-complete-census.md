# December 8 archive supplement: complete K-only census at size 12

The December 8 Task 3.4 report gives a full traversal for move prices (S,I,K)=(0,0,1). Its largest paid distance at n=12 is **32**. This is an all-board result, distinct from the separate [even-size witness replay](../2026-12-11/k-only-even-witness-replay-controls.md), which certifies one distance at each size but does not itself give a diameter upper bound.

I checked the archived size-12 histogram arithmetically: its 33 layers cover all **479,001,600=12!** boards, each layer size is divisible by four, and the layer at distance 32 contains **15,264 boards**. That is **3,816** of **119,750,400** zero-cost orbits. The weighted layer sum is 11,113,622,824, so the mean rooted distance over uniform boards is approximately 23.20164, not 32. The earlier independent [small quotient census](../2026-12-11/finite-exclusions-and-k-only-metric-scope.md#independent-finite-extension-12-december) overlaps through n=11; the n=12 traversal was not rerun here.

The reported method expands one K move from the current paid layer and immediately takes the entire zero-cost orbit under S and I of every result. Exhaustion and the layer histogram thus supply the upper as well as the lower bound. This establishes n=12 in the recorded computation, not a period-four formula at arbitrary even sizes.
