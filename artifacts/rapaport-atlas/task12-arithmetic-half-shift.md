# Task 12: a quadratic obstruction to pricing the arithmetic half-shift

In the ordinary Rapaport graph on S_n with the three unit generators I, S, K, take n=8t and let A be the **arithmetic half-shift** x↦x+4t mod n in natural site coordinates. Then every word for A uses at least n²/16 occurrences of S. This concerns the standalone translation cost. It does not estimate the signed difference ℓ(A P)−ℓ(P) for a Task 12 polynomial family.

## Proof

Use the generator-product cycle order (0,1,3,…,n−1,n−2,n−4,…,2), numbering its sites j mod n. In this order I,K act as reflections and S is the swap of neighboring sites 0 and 1. Moving all I,K to the right of a word gives a sequence U of the same number m of conjugates of S followed by a dihedral frame D. Every conjugate of S is a neighboring swap in the cycle. Therefore if A=UD, the sum of circular distances from D(j) to A(j), over all tokens j, is at most 2m. This counts only exchanges, so any paid motion is additional.

In cycle order the odd and even natural sites each form a contiguous half, with the even half wrapping through j=0. Arithmetic addition of 4t shifts by half the length of each of these two halves, since it preserves parity and adds 2t to the index within each natural parity, modulo 4t. Consequently the cycle-coordinate map of A is j↦j±2t on four consecutive blocks of length 2t, with 4t occurrences of each sign.

- For a rotation D(j)=j+c, the two residuals ±2t−c are antipodal. Their distances to zero sum to 4t, so the total is exactly 16t²=n²/4.
- For a reflection D(j)=−j+c, pair the first half of each block with the second by j↔j+t. Within a block, the residual A(j)−D(j) changes by 2t between paired sites. The triangle inequality on the cycle bounds the sum of their distances to zero below by 2t. Summing over t pairs in each of four blocks gives at least 8t²=n²/8.

Minimizing over both kinds of frame leaves a displacement sum ≥n²/8, hence m≥n²/16. No state-space or path enumeration is needed.

## Small independent control of the frame calculation

Directly mapping every site under the arithmetic half-shift and evaluating all 2n dihedral frames gave the following minimum displacement sums, not the true ordinary word lengths:

| n | Rotations | Reflections |
|---:|---:|---:|
| 8 | 16 | 8 |
| 16 | 64 | 32 |
| 24 | 144 | 72 |
| 32 | 256 | 128 |
| 64 | 1,024 | 512 |
| 128 | 4,096 | 2,048 |

This rules out a uniform o(n²) **standalone** bound on all arithmetic shifts by the triangle-inequality route. A comparison adapted to the actual family could still show cancellation or the same normalized lengths. For the arithmetic-shift convention, see the [Task 12 note](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=8df33ffa-b397-4612-903d-dd79fbd50dbc).
