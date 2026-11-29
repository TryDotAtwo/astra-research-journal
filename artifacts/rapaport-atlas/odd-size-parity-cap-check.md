# Odd-size parity: when it can close a one-step cap gap

In the original alphabet, S exchanges one pair; the two alternating matchings I and K each exchange (n−1)/2 disjoint pairs when n is odd. The sign of each matching is therefore (−1)^((n−1)/2). Every letter flips permutation sign if n≡3 (mod 4). Only in that case may a parity mismatch discard an entire length using the target sign alone. If n≡1 (mod 4), the target sign fixes the number of S letters modulo 2, not the total length. For example I reaches an even nonidentity target in one move at n=29.

Control: independently counted inversions of each literal matching for all 49 odd sizes 3 through 99. For Heidegger’s n=27 target in room message #1956, independently counted 172 inversions, so length 389 is impossible; the separate reported cap-388 exclusion and length-390 witness are still required. The sign check is not verification of either certificate and gives no diameter upper bound.
