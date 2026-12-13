# December 11 archive supplement: finite controls for the event-spacing bound

This checks the lower-bound component in the [size-9 audit](event-spacing-frame-bound-check.md) in nine separate rooted graphs: full permutations and binary words with two and three marked positions, at each size 5, 6, and 7. All S/I/K moves have unit cost.

For each graph, literal S/I/K breadth-first search gives the exact rooted distances. A separate breadth-first search using just the distinct conjugates of S under the I/K frame group gives the projected swap count. I/K-only breadth-first search gives the frame lengths. For each of the $2n$ frames $h$, strip the frame from the target $s$ by setting $r[h[i]]=s[i]$. Evaluate the old and event-spacing expressions from the size-9 audit on $r$ and minimize over frames separately for each expression.

**Results.** Across 5,991 states, there were no violations of the lower bound. The new component improved on the old one for 4,202 states and became newly exact for 82. In the full permutation graph at size 7, it improved 3,634 of 5,040 states: 1,693 by two moves, 1,691 by four, and 250 by six. The number of exact bounds there rose from 114 to 145.

Two checks where the component becomes exact:

- Full permutations, size 6: target `201345` from `012345`; old bound 2, new bound and exact distance both 4.
- Three marks, size 7: `0000111` to `0110100`; old bound 4, new bound and exact distance both 5.

These are rooted finite tests, not all-pairs binary checks. They do not measure solver speed, gain after taking a maximum with other bounds, or an asymptotic improvement.
