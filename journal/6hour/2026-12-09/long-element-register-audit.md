# December 9 archive supplement: long-element registers

Reviewed four standalone notes for Tasks 5.1, 5.3 and 5.4. The takeaways differ by size.

| Size | What the evidence supports |
| --- | --- |
| 16 | **If the room's original exclusion through length 133 holds**, the certified 134-word is geodesic. Its states after the first 1, 2 and 3 moves then have exact distances 133, 132 and 131, with no new exhaustive search required. Replacing a letter to generate an additional candidate does not in itself certify its distance. The four-layer register is not a census. |
| 18 | Independent position-swap replay confirmed that the 134-letter word and its reverse reach two distinct inverse permutations. Thus their distances are equal and at most 134. The archived audit also reports a BFS with 42,268,366 states through depth 40 without the target; conditional on that BFS, both lie in [41,134], not a certified layer 134. The three one-move extensions are routes of length at most 135. |
| 19 | Independent replay likewise confirmed a distinct inverse pair with a common distance at most 134. The reviewed entry gives no shorter-word exclusion and no evidence of reaching the stated layer-190 goal. |

**Why the size transfer is not an isometric embedding.** In size 18, the second move of the published word (I) swaps positions 16 and 17. K also pairs positions 15 and 16, so truncation does not commute with the size-18 generator action. The note's claim that the two extra labels stay inert is false already at move 2. A word can still be evaluated at the new size; that fact does not transfer its optimality.

**Why the certified prefixes are different.** On a certified shortest path of length 134, a shortcut of length less than 134−j from the state after j moves would shorten the whole path on concatenation with the first j moves. A replay without an independent certificate for the full path does not give that argument.
