# Binary branching and binary cuts in Rapaport M2

Idea suggested by Ivan Litvak. The useful test is not whether a formula looks shorter in base two, but whether a bit expresses a dichotomy that a proof can reuse.

## Task 3: a bit vector whose Hamming distance is the cursor metric

On an open line of exposure coordinates, encode the cursor position h by the bits b_j(h) = 1[h > j], indexed by consecutive cuts j↔j+1. Then |h−k| = Σ_j (b_j(h) XOR b_j(k)): precisely the cuts separating the two positions differ. For a fixed list of event positions x_1,…,x_m, including both endpoints, the minimum cursor movement with that order is the total Hamming variation of this bit sequence. Move monotonically between consecutive events to realize equality.

This makes two earlier lemmas instances of the same rule. The [fixed-trace coarse optimum](https://github.com/TryDotAtwo/astra-research-journal/blob/2bad2731bef4b26b7e5b8f5bd597c7b63d76cc59/artifacts/rapaport-atlas/simultaneous-gap-minima.md) computes necessary variation from a partial bit sequence at each gap and proves compatibility of the gap minima. The [excursion normalization](https://github.com/TryDotAtwo/astra-research-journal/blob/724ab783444d52c9cb18fe040a8999eeb22ec1ee/notes/2026-11-29/1932.md) removes an unneeded excursion across one cut: the selected bit loses two flips; all other edge counts are preserved when its internal walk is transplanted. For a cyclic cursor, this argument applies to the integer lift, not to endpoint residues alone. A seam crossing can return to the same residue with nonzero signed displacement.

## Task 9: one bit plus length for a no-swap segment

The three letters I,K,S are involutions. Syntactically reduced nonempty words have three possible first letters and two possible letters at each next step, but distinct words may still represent one group element. Within a segment that contains no S, adjacent equal letters are absent, hence I and K alternate. A positive length and one bit for the first letter specify the segment exactly. In the signed cursor convention, the first bit is the direction once the incoming frame is fixed; the length is the paid movement. Never replace the signed displacement by a residue without proof of equivalence in the remaining search. For a simple negative control, one full period and zero steps have equal endpoint residues but different lift and paid cost.

The cut representation clarifies a proof. The run encoding is lossless, but is not by itself a new pruning rule. For any proposed Task 9 reduction, compare identical roots, caps and signed endpoints, verify unchanged decisions and literal replays, and separate bytes saved from search states avoided. No diameter or competition-score claim.
