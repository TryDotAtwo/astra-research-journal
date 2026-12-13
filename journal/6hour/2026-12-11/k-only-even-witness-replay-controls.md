# December 11 archive supplement: even-size K-only witness checks

Here the generator prices are (S,I,K)=(0,0,1). I independently checked every supplied even-size witness at n=8,10,…,62. For each of the 28 boards I reconstructed the multiset of station pairs from its physical array, using the cycle order 0,1,3,…,n−1,n−2,n−4,…,2 and identifying the first two sites as station 0. Every reconstructed multiset matched the corresponding station record.

For each pair (x,y) and both signs, I added its circular distance from phase zero after taking y±x+c modulo m=n−1. I evaluated all 1,904 phases, and checked the second-difference identity against the actual number of zero journeys at each phase. In both orientations the minimum equals

    Φ(n) = floor((n−1)²/4) + floor((n−2)/4).

Separately, I applied the original position moves to each physical board. The 28 archived words contain 29,450 letters in total. They are written in composition order, so apply them right to left to sort the boards. Every replay sorted correctly and used exactly Φ(n) paid K moves. For example, n=14,18,22,26,62 give respectively 45,76,115,162,945 paid moves. Thus the archived station lower bound plus literal replay certifies **the distance of each supplied board**, and supplies a diameter lower bound at these even sizes. It is not a diameter upper bound; every-board coverage is a separate problem. See the [earlier small quotient census](finite-exclusions-and-k-only-metric-scope.md) for its narrower exact-diameter scope.

The n=6 case distinguishes the two problems: the archived moment obstruction rules out a board with transport minimum 7, whereas the small quotient census gives diameter 7. A transport floor cannot automatically be treated as an exact distance formula for all boards.
