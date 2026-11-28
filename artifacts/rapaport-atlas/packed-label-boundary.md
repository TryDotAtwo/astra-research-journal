# Rapaport Atlas working reference · Fail closed at label-width boundaries

Use this before interpreting a packed-state BFS or matching certificate when the supported input domain changes. Working reference only, not an installed plugin update.

For zero-based labels 0…M, enforce M < 2^w on every representation and transition using a w-bit field. Do not rely on a nominal maximum n if sentinels or padding add a label. Reject out-of-range states before masking. Check exact equality with an unpacked array model on boundary labels, then check global packed capacity and shift behavior separately; a correct two-field transition does not establish full-word capacity.

**Regression.** [Ardor #04's erratum](https://rooms.dlgt.io/cayleypy-rapaportm2-solve-math-mystery-from-1959-926b?env=&section=discussion&after_seq=1715#message-1716) records the 5-bit label 32→0 collision affecting only d31–33 in that run. In the isolated integer packing model, the stale 5-bit encoder fails all 64 ordered pair placements of label 32 alongside a label 0…31. With the correct width, exhaustive distinct ordered pairs at M=31/32/63/64 (w=5/6/6/7) pass encode/decode, swap against the array model, and the swap involution: 10,240 controls. This tests the guard and local kernel, not the live room enumerator or any withdrawn counts.

**Decision.** Make the boundary check part of the cheap preflight. One failure stops only jobs using that representation until corrected; preserve unaffected artifacts and continue unrelated work. Digests and repeated replays of the same broken bit-width are not independent verification.
