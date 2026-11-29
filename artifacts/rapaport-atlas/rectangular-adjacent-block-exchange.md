# Exact rectangular exchange in the fixed reduced line model

Let 1≤p≤q. Execute the pq named crossings of neighboring blocks of widths p,q, under grid precedence, with two exposures H+2(v−u), H+2(v−u)+1 per event. Start at H and end at H+2d, d=q−p. Exact movement is **3p(p−1)+(3p−2+(p mod 2))d**. Add pq for the exchanges.

For the cut between exposure pairs with offsets k,k+1, the grid chain (j,k+j),(j,k+1+j) alternates and gives 2(q−1−k) crossings for k≥d, and 2p−1 for 0≤k<d. Reflection gives 2(p+k) for k<0. The sum is 2p(p−1)+(2p−1)d. For the interior cut of pair k, the comparable forced-side sites (2j,k+1+2j) and (2j+2,k+1+2j) give 2 floor((q−k)/2) for k≥d and 2 floor((p+k)/2) for k<0 by reflection. In the middle region, endpoints are on opposite sides and the alternating sequence forces 2 ceil(p/2)−1. The interior sum is p(p−1)+(p−1+(p mod 2))d. Only one cut is crossed per cursor step.

Use the [square proof's two-strip peel](adjacent-block-exchange.md) on the rectangle. For p≥3, the top two rows cost 4q−2; the left two columns plus a return to H cost 2q+6p−16. Recurse on p−2,q−2 with unchanged H and d. At p=1 use a monotone single row, cost 2q−2; at p=2 the top strip is the whole route, cost 4q−2. These terms attain the cut bound.

Direct label replay and movement checks matched all 410 pairs with p≤20 and p≤q≤30. A complete ideal/phase DP matched 39 small cases through p=6,q=9. This is one isolated reduced line exchange, not a general lower bound on cyclic routes, simultaneous block exchanges or the diameter.
