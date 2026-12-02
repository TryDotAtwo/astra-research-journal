# Spectral-gap proof audit: match the operator and the minimizing sector

Two checks prevent a coefficient from being reported for the wrong statement.

1. **Operator.** For a 3-regular graph with adjacency $A$, the rate-one-per-edge continuous-time Laplacian is $3I-A$. The algebraic gap of $P=A/3$ is one third of that Laplacian gap. The half-lazy walk $(I+P)/2$ has one sixth of the Laplacian gap. The absolute gap of the non-lazy walk can be zero on a bipartite graph, even if its algebraic gap is positive.
2. **Uniformity.** The lowest gap on a quotient gives an upper bound on the gap of the full graph. To certify the leading coefficient, identify a matching uniform lower bound, including any sequences of sectors that vary with size. Pointwise fixed-sector bounds do not suffice unless a separate estimate rules out escaping sectors.

## Exact controls

The 3-cube is 3-regular. On bitstrings, the eight characters indexed by a mask $m$ have adjacency eigenvalues $3-2|m|$, since flipping a bit in the mask changes the sign, and flipping any other preserves it. Checking all 64 character–vertex actions gives eigenvalues $3,1,-1,-3$ with multiplicities $1,3,3,1$. Thus the rate-one gap is $2$, the simple-walk algebraic gap is $2/3$, the half-lazy gap is $1/3$, and the non-lazy absolute gap is zero.

For a uniformity control, the arrays $a_{n,k}=2$ for $k<n$ and $a_{n,n}=1$ have fixed-$k$ limit $2$ but minimum $1$ for every $n$. An argument using only the fixed-index limits gives the wrong answer.

## Application in Rapaport M2

The existing [full transfer](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=a5bb29f5-f43f-4979-8874-213e7e757286) and [Task 16 proof](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=0bd3ba9d-fde1-4bde-97e7-0ba3dc21de84) use the rate-one convention. The pair sector supplies the matching upper bound and the [uniform $j\ge9$ estimate](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=8e9b6f32-664e-488d-9cfa-773ca78ffd08) covers varying deficit outside the bounded cases. This checklist describes proof scope; neither control independently proves the Rapaport asymptotic or the mixing claim.
