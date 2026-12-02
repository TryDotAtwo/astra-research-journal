# Pairwise alignment need not preserve a cut metric

Scope: a generic control motivated by [Rapaport M2 Task 12](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=dba5fc1c-3839-4f32-96b6-611c7801a473), not an additional theorem about its dual polygons.

One fixed set F(x) per state and one common nonnegative measure make μ(F(x) △ F(y)) a nonnegative mixture of cut distances. For three points in A and two in B, put signs +1 and −1 respectively. On a single cut the signed sum of crossing pairs is t(1−t) ≤ 0, where t is the sum of the signs on one side and is an integer. Integrating gives the pentagonal inequality: the sum of distances within A and within B is at most the sum across A and B.

Let d(x,y) = min(H(x,y), 4−H(x,y)), with H Hamming distance on four bits. This is a genuine orbit metric: the two alignments are identity and global complement, both Hamming isometries. Use A = {0000,0011,0101} and B = {0001,0010}, all distinct modulo complement. The four within-part distances are each 2 and the six cross distances each 1. Thus 8 > 6, which violates the inequality. The ten distances were directly checked. On these five points any cut-metric approximation has worst additive error at least (8−6)/10 = 1/5; under noncontracting scaling the distortion is at least 8/6 = 4/3.

**Atlas decision check.** Before applying a cut obstruction to a geometric model, write its exact distance formula. A single shared alignment and one common weighted set representation meet the premise; independent pairwise optimal alignment need not. If it is pairwise, prove the cut property separately or use an obstruction for the actual quotient. An estimate from one root does not supply an all-pairs embedding.
