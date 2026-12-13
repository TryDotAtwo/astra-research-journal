# Minimum repair support for affine cube-root placements

December 11 archive follow-up, independently checked on December 13. A strong placement on Z/nZ is a permutation y=P(x) for which x+y and x−y are also permutations. A repair replaces the columns on a specified support while preserving the sets of columns and both diagonal labels. This concerns the repair of a placement, **not** a Cayley graph distance or diameter.

## Four-row repairs in affine placements

Suppose gcd(n,6)=1 and a, a−1 and a+1 are units. For y=ax+b, a four-row repair exists **if and only if** gcd(n,a²+1)>1.

Translate to b=0 and x₃=0. On four changed rows the new values are a x_{π(i)} with π a derangement. Let α and β match the new plus and minus diagonal entries to the old ones. For each i, neither α(i) nor β(i) can be i or π(i), and they cannot equal each other: simultaneous equality of both diagonals would give equality of rows because 2 is a unit. This also excludes support two or three; support one cannot permute the column set.

Representatives for π are 1032 and 1230 (zero-based). The eight rows of the homogeneous system alternate xᵢ−x_{α(i)}+a(x_{π(i)}−x_{α(i)}) and xᵢ−x_{β(i)}−a(x_{π(i)}−x_{β(i)}). The table gives selected 3-by-3 minors in x₀,x₁,x₂, ignoring overall signs.

| π | α | β | Row indices: minors |
| --- | --- | --- | --- |
| 1032 | 2301 | 3210 | 024: 2a(1+a) |
| 1032 | 2310 | 3201 | 014: 1+a² |
| 1032 | 3201 | 2310 | 015: 1+a² |
| 1032 | 3210 | 2301 | 024: 2a(1+a) |
| 1230 | 2301 | 3012 | 012: 1+a+2a²; 135: 1−2a+2a² |
| 1230 | 3012 | 2301 | 013: 1−a+2a²; 024: 1+2a+2a² |

Adjugate multiplication makes every listed minor annihilate all three coordinates. The first and fourth rows have a unit minor, and the two normalized minors of each 4-cycle case differ by ±3a, also a unit. Thus only the middle two cases can work, and they require a nonzero kernel of multiplication by 1+a².

Conversely, take nonzero t with (1+a²)t=0. On H={±t,±at} replace ax by −ax. The four rows are distinct since 2 and a±1 are units. Column sets agree because a permutes H. The plus and minus sets are exchanged but equal: multiplying H by −a preserves H and −a(1+a)t=(1−a)t. The same relation holds on every element of H. This is valid for composite moduli; n=65, a=2, t=13 is one explicit check.

I independently enumerated the six matching cases and recomputed all eight minors. Literal matching checks also agreed for every admissible slope at n=7,11,13,17,19,25,31,35,41,65: 847,162 support/slope tests, stopping a slope at its first witness.

## The affine cube-root starting placement needs six rows

Suppose gcd(n,30)=1, n>1 and a²+a+1=0. Then a and a+1 are units, and (a−1)(a+2)=−3 shows a−1 is a unit. Since 1+a²=−a, four rows are impossible.

The earlier [five-row audit](s-only-cube-root-audit.md) gave the prime obstruction. For composite moduli, use the same zero-based matching conditions at support five with variables x,y, not the affine specialization. Normalize x₄=y₄=0. Up to simultaneous relabeling, the two types of column derangement are a 5-cycle (36 matching pairs) and a 3-cycle times a 2-cycle (24 pairs). I recomputed integer row-span certificates: in every system some collision linear form C (difference of two old row, column, plus or minus labels) satisfies dC equal to an integer linear combination of matching equations, with d in {1,2,3,5}. One choice of elimination gives counts 28, 4, 26, 2 by these respective d values across the 60 representatives. The certificates can be checked by generating candidate collision forms, eliminating them against the ten matching rows over the rationals, and clearing denominators in a rational solution. This rules out support five whenever gcd(n,30)=1; the factors are units even for composite n. This extension follows from the integer identities, not from testing primes.

For a matching six-row construction, choose a nonzero t and take H={±t,±at,±a²t}. The six rows are distinct: a−1 is a unit, 2 is a unit, and a³=1. Replace ax by a²x on H. Multiplication by a permutes H and hence preserves its column sets, 1+a=−a² and 1+a²=−a preserve the two plus sets, and (1−a²)=(1−a)(1+a) gives equality of the minus sets. So six is minimal for these starting placements. For other affine slopes a four-row repair can occur at the same n; for example a=5 at n=13.

Finally, the five-row obstruction is sharp as an existence statement across all strong placements with gcd(n,6)=1. If 5 divides n, take y=2x and add n/5 to y only on the subgroup of order five. Its column and two diagonal sets are unchanged there. This is not a construction for repairing an arbitrary supplied placement.
