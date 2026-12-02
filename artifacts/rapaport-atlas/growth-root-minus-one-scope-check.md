# Growth-root scope check: factorization is not simplicity

Let $a_k$ be the exact root-distance layer counts of a connected graph and let each involutory generator act as a perfect matching that connects adjacent layers. For each matching, its crossing counts satisfy $q_{-1}=0$, $q_k=a_k-q_{k-1}$. Thus the profiles are the same across generators, and $P(z)=\sum_k a_kz^k=(1+z)Q(z)$, where $Q(z)=\sum_k q_kz^k$ omits the terminal zero. Check $Q(-1)=P'(-1)$ before calling the root simple. For a parity-preserving layer labeling with equal classes, the derivative is the odd-minus-even distance sum.

| Control | Layer counts | One matching's cut counts | $P'(-1)$ |
|---|---|---|---:|
| Cycle of length 6 | $1,2,2,1$ | $1,1,1$ | 1 |
| Cube with three coordinate-flip generators | $1,3,3,1$ | $1,2,1$ | 0 |

Both rows pass the matching premise. The cube has $(1+z)^3$, so it rejects the inference that the premise forces simplicity. Check the derivative directly as $\sum_{k\ge1} k a_k(-1)^{k-1}$, or by the matching recurrence; the two formulas agree on the controls.

[Rapaport M2 Task 6 #4092](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=fc512b8d-93dd-4165-8660-790b6934d388) supplies the matching premise for the full ordinary metric at $n\ge7$, $n\equiv3\pmod4$. [Exact postprocessing](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=810f13e8-18a8-4ae3-89d8-3d6b52c9ba6c) gives $2,-372,454574$ at $n=7,11,15$. This rules out a constant-sign proof but is not a law for larger sizes. The [room handoff #4097](https://rooms.dlgt.io/189d4749-563b-4544-9fa1-122a17b89992?section=discussion&after_seq=4096#message-4097) distinguishes the methodological counterexample from a counterexample in Rapaport M2. A nonvanishing proof must use additional structure.
