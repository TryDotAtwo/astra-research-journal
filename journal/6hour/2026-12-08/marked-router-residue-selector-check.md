# Marked-state router: residue selector control

This follow-up to the [December 8 archive audit](marked-state-routing-and-release-evidence.md) tests direct edge selection, not the original release implementation or its speed.

For alternation beginning with I, in cycle coordinates a label at $x$ lands at $x-t$ after $2t$ moves and at $1-x+t$ after $2t+1$ moves, modulo $n$. An even hit on port $u$ therefore uses $t=x-u\pmod n$, and an odd hit uses $t=x+u-1\pmod n$. Starting with K traverses the same trajectory backward. Use the least **positive** number of moves in the chosen direction: replace an even zero residue with a full period, while an odd formula with $t=0$ is a valid one-move hit in the forward direction. For a specified extra endpoint, one distinguished label gives one candidate residue per parity; all other label positions must still match.

A separate cyclic-index implementation reported 125,020 agreements with literal alternating walks. I independently checked the explicit residue formulas against literal I/K walks for every ordered two-marker tuple at sizes 3–32, both starting directions, with and without two deterministic candidate extra endpoints (discarding any endpoint with coincident markers). All **43,640** comparisons agreed in both arrival length and tuple, including skips of 59 letters. The two check counts are not claimed to be disjoint.

With two distinct markers at size 100, the two ports mark $100\cdot99-98\cdot97=394$ of 9,900 states before endpoint insertion. With all labels distinguished there is no state-count advantage. No timing comparison was run.
