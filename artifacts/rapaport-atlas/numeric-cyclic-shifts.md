# Numeric cyclic shifts on even Rapaport M2: two complementary constructions

Let n=2h≥4 and let T_q be the permutation x↦x+q modulo n in the **original numeric labels**, for 0≤q<n. Do not confuse it with a physical-cycle rotation, which already has a linear I/K word. Let q=2a or 2a+1. Set p=a(h−a); let p′=p for even q and p′=(a+1)(h−a−1) for odd q; put P=p+p′.

In physical order 0,2,…,n−2,n−1,n−3,…,1, write an index as bh+r, with b=0,1 and 0≤r<h. For even q the two halves are preserved and their offsets rotate by a and −a. For odd q the halves are exchanged and the new offsets are −r−a−1 and a−r, respectively, modulo h. These formulas were checked for every shift at even sizes 4 through 150 (5,698 size/shift pairs).

## Route A: small shift components

For even q take no terminal frame. For odd q factor off the single letter I, which makes the residual preserve each half with rotations by a and −a−1. The two rotations have total line inversion count P. Use insertion sorting on the physical line; each inversion contributes one S and at most four I/K letters for the leftward sweep and forward return, with O(n) scan, positioning and reset overhead (at most 5n suffices). This bounds the route by 5P+6n including the possible I.

## Route B: reversals after a frame

For even q factor off the half-preserving reflection i↦h−1−i mod n. Both halves then act as modular reflections; each splits at its own wrap into two interval reversals of lengths a and h−a. For odd q factor off the physical half-turn; the residual halves split into lengths (a,h−a) and (a+1,h−a−1). Empty intervals are ignored. The total inversion count of the reversals is h(h−1)−P, counting each interval of length ℓ as ℓ(ℓ−1)/2. The [alternating interval sweeps](./numeric-half-turn.md) give a paid word of length at most 3[h(h−1)−P]+3n including the frame.

Combining the two words, the length is at most min(5P, 3[h(h−1)−P])+6n ≤ (15/8)h(h−1)+6n ≤ (15/32)n²+6n. The exact inversion counts for both constructions agreed with direct pair counts for all 3,658 size/shift pairs at even sizes 4 through 120. This finite test is separate from the proof and from literal replay of the half-turn subcase.

## Link to the line certificate, and scope

The [all-size line-site result #2672](https://rooms.dlgt.io/189d4749-563b-4544-9fa1-122a17b89992?section=discussion&after_seq=2671#message-2672) established zero pickup for cyclic shifts in a local auxiliary model; the [48-case replay](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=f712b8af-07df-43b2-82ba-50f29c57eddd) includes the non-half-turn R₈,₃. Those sources do not give a physical embedding of every local residual. The bound here applies whenever the local sites are **identified directly** with original numeric labels. Under that identification the full family, not just the half-turn, has upper leading coefficient 15/32. It is below the room's reported asymptotic lower bound for the full graph. This does not treat arbitrary embeddings, prove exact distances, or improve the overall diameter bound.
