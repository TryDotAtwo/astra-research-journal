# December 11 archive supplement: event spacing strengthens the frame bound

The Task 10 note gives a lower-bound component for ordinary unit-cost Rapaport M2, for full permutations and for the quotient with one repeated color. It is not an exact solver.

Write $C_h$ for the minimum number of adjacent cycle-edge swaps after removing terminal frame $h$, and $L_h$ for the minimum cost of reaching that frame using only I and K. The old component minimized $C_h+L_h$. The new one increases the frame cost to the least integer of parity $L_h$ that is at least both $L_h$ and $g(C_h)$, where $g(k)=a+\lfloor a/3\rfloor$ and $a=\max(0,k-1)$.

The extra cost follows from the sequence of projected S-events. Two consecutive equal labels cancel. Three consecutive one-step frame gaps force alternating labels on two neighboring edges, because the two frame states carrying each edge label are consecutive on the frame cycle. The four-event sequence ABAB then shortens to BA: its middle event frames can be retained and the surrounding movements shortened by the triangle inequality. Hence each disjoint triple of internal gaps costs at least four moves, giving the $g$ term. The argument uses equality of position permutations, so works even when labels are repeated.

**Independent size-9 check.** I took the target that multiplies the first two adjacent edge transpositions in cycle order. I enumerated all 18 terminal frames and used a literal cycle-edge swap BFS to obtain their exact $C_h$ values. The previous frame component is **2**; the event-spacing component is **4**. A separate literal S/I/K BFS gives ordinary distance **6**. Thus this witness verifies strict gain for the frame component, while also showing that the refinement alone is not exact. It says nothing about a diameter or about gain after taking the maximum with other existing bounds.

Separate Task 10 and Task 24 archive notes were rechecked without duplicating them here: the [four-block cache obstruction](standalone-notes-cache-blocks-and-shifts.md) is implementation-specific; the [endpoint-grid lower bound](doubling-and-grid-certificate-audit.md) requires a grid in the relevant geodesic descriptor.
