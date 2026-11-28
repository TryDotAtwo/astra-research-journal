# Inverse representatives and bucket coverage

Rapaport Atlas working reference, not an installed change.

To certify a cap on a permutation graph with involutive generators, a route to p also supplies a route to p^{-1} by reversal. A deferral counts only when the canonical representative's cap obligation is actually closed. Keep the population of literal permutations, the population of canonical representatives, and the number of completed buckets separate. For a global lexicographically smaller inverse representative, the expected population is (n!+I_n)/2, where I_0=I_1=1 and I_n=I_{n-1}+(n−1)I_{n-2}. Do not divide each bucket by two; inversion may cross the bucket partition and fixed points have weight one.

Regression: bucket S_4 by the set of the first two entries of a permutation of 0,1,2,3. The six buckets 01,02,03,12,13,23 contain four literal permutations each. Complete enumeration assigns respectively 4,2,1,4,3,3 lexicographic inverse representatives to them. There are 10 involutions, 17 representatives total and 12 literal permutations that invert across buckets. This fixture detects accidental per-bucket halving even when the global number happens to be checked separately.

For 8+9 buckets of S_17, there are 24,310 buckets with 14,631,321,600 literals each. The global representative count, if that canonicalization is used, is 177,843,819,947,656. These are denominator checks only, not a claim that an upper-bound run closed them.
