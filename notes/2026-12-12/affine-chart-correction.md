# Physical versus cycle affine targets: correction and exact controls

This corrects the interpretation of the 49-versus-45 example in the [11:30 recap](1130.md) and specifies the chart of the pure-affine maxima in the [tail-repeat and witness audit](../../journal/6hour/2026-12-10/tail-repeat-and-witness-structure-audit.md). The **ordinary** metric is unchanged: every literal S/I/K position-swap letter costs one.

Let Q be [0, odd positions ascending, positive even positions descending]. The physical affine target is p(i)=ai+b mod n. The cycle affine target is p(Q(x))=Q(ax+b mod n). They need not be isometric target families. Both columns below maximize over unit slopes and all shifts, not just tripling.

| n | States visited in the full census | Diameter | Physical affine max | Cycle affine max |
|---:|---:|---:|---:|---:|
| 7 | 5,040 | 22 | 19 | 21 |
| 8 | 40,320 | 30 | 23 | 30 |
| 9 | 362,880 | 40 | 36 | 36 |
| 10 | 3,628,800 | 49 | 38 | 49 |
| 11 | 39,916,800 | 62 | 59 | 60 |

A separate literal bidirectional search verifies the decisive n=10 fixtures:

- Physical a=3,b=0: [0,3,6,9,2,5,8,1,4,7], exact **36**.
- Cycle a=3,b=0: [0,5,6,8,7,2,1,3,4,9], exact **49**.
- Physical a=3,b=8: [8,1,4,7,0,3,6,9,2,5], exact **38**.

Thus 49 exceeds n(n−1)/2=45 for the **cycle** target, not for physical tripling at n=10. The physical example complying with 45 is not a proof of that bound for physical tripling. The equality of the two maxima at n=9 conceals the difference of charts. At n=11 none of the four ordinary-diameter states is affine in either chart. These finite checks make no claim about asymptotic diameter.
