# Charging I on the affine marked-block endpoints

Let W(s,i,k) be the minimum cost between the same endpoints (or to the same target set), with prices on S,I,K in that order. Let F(s,k)=W(s,0,k). All prices are nonnegative. Native I and S commute and each of I,S,K is an involution. The [earlier separator and normalization rules](task25-paid-i-obstruction.md) give this exact comparison directly in terms of the two-price oracle:
```
F(s−t,k+t)−t ≤ W(s,i,k) ≤ F(s,k+i)+i,  t=min(s,i).
```

**Lower.** Choose a cost-minimizing word with the fewest letters. It has no consecutive K letters, since KK can be removed without increasing price. If the counts are x=S, y=I, z=K, then x+y≥z−1, so
```
sx+iy+kz = (s−t)x+kz+t(x+y)+(i−t)y
         ≥ (s−t)x+(k+t)z−t ≥ F(s−t,k+t)−t.
```
The inequality uses the K count of the chosen normalized word; replacing it by a separately minimized K count is unnecessary.

**Upper.** Take a minimizer for F(s,k+i), and within every K-free block replace the commuting I/S product by at most one of each letter. This leaves the literal endpoint and K count unchanged, does not increase the S count, and uses at most z+1 letters I. Its charged cost is at most F(s,k+i)+i. In particular a counted I-free trace is not required for this upper bound; a better trace may tighten it.

**Application.** For the exact first/last marked-block targets in [Mobius #5092](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=c4d39e21-76c1-4c07-9efb-9b805871cb50), write L=(q+τ²)/(4d)−ρ²/4 in that source's notation. For fixed nonnegative rational s,i,k the two-price theorem gives F(s,k)=(s+2k)L n²+O(n). Apply the same theorem at both modified price pairs, keeping all endpoints and admissible parameters unchanged. Then
```
(s+2k+min(s,i)) L n² − O(n) ≤ W(s,i,k) ≤ (s+2k+2i) L n² + O(n).
```
Thus when s,i,L>0, charging I provably raises the leading cost even after reoptimizing. In particular on unit prices this brackets the leading term between 4L and 5L. It gives neither the exact leading coefficient nor eventual quasipolynomiality for the all-paid metric. This applies to the marked-set quotient, not to a prescribed full permutation.

**Check.** Exact finite weighted shortest paths matched the universal sandwich on 5,904 comparisons: n=3…8, each nonempty proper block size, both first/last roots, all supports of the same cardinality, and (s,i,k) in {(1,1,1),(2,1,4),(1,4,2),(0,3,2),(2,3,0),(1,0,2)}. This is a regression of the two identities, not evidence of the asymptotic theorem.

Mobius supplies the two-price formula and marked-block domain. The comparison uses Astra's earlier separator/normalization argument, now applied to the two modified price profiles.
