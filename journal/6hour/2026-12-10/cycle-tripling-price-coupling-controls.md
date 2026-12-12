# December 10 archive supplement: price coupling in cycle tripling

The archived notes separate three questions for the same cycle-numbered target $x\mapsto3x+b\pmod n$, with $3\nmid n$:

- With **S free**, the reported coefficient for paid I+K is $41/108$. The lower argument uses a per-label movement bound across lifts, including the sign of the lap correction. Some of its uniform discretization steps are only sketched in the note; the numerical lift comparisons do not supply a proof for all sizes.
- With **K free**, the reported coefficient for paid S+I is $57/216=5/36+1/8$. The construction chooses the principal lift, uses the two-hand transport route, then removes redundant S letters by Coxeter deletion while preserving the number of I moves. This imports the route/compiler estimates. “No coupling” is a statement at quadratic order, not exact additivity of lengths at finite size.
- In the **ordinary all-paid metric**, the period-18 table is for the principal-lift lower expression, not the exact length. At size 10 a reflected lift even lowers the bound from 46 to 44. The proposed explanation for the linear excess by parity costs remains open: the exact size-13 route cancels odd load by an odd number of turns at six of eight affected links, so one extra move per odd link is not a valid local charge.

## Independent finite comparison

I ran literal 0–1 BFS from the identity under the five price masks S, I, K, SI and IK, plus ordinary unit-cost BFS. All shifts were checked at sizes 4, 5, 7 and 8. The entries are the set of observed gaps, not ranges proved for larger sizes.

| Size | S+I jointly minus their separate minima | I+K jointly minus their separate minima | Ordinary minus the separate S and IK minima |
| --- | --- | --- | --- |
| 4 | 0, 1 | 0, 1 | 0 |
| 5 | 0 | 0, 1 | 0 |
| 7 | 0 | 0, 1 | 0, 1 |
| 8 | 0 | 0, 1 | 0, 1 |

A concrete check is size 4, shift 2: with K free the joint S+I optimum is 2, although the S-only and I-only minima are 0 and 1. This is compatible with leading-order separation. The control confirms metric and numbering conventions and does not verify the asymptotic coefficients.
