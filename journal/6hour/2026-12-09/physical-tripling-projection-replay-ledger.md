# December 9 archive supplement: physical tripling projection replay

This is ordinary unit-cost S/I/K and physical target $p[i]=3i\bmod n$, not cycle tripling under reduced prices. These archived checks distinguish a solver result, a negative control and a limit stop.

## Size 76: where the residual came from

The initial census at length 1749 had 1,663 movement profiles. Scalar projections excluded 216. An early eleven-proposal continuation did not remove any of the 1,447 survivors; another 283 scalar-mask proposals likewise yielded no additional exclusion. The following three *joint* projections, by contrast, completed:

| Kept link groups (half-open) | Input profiles | Newly excluded | Remaining | Distinct excluded projected vectors independently rechecked |
| --- | ---: | ---: | ---: | ---: |
| [37,51) | 1,447 | 862 | 585 | 159 |
| [35,53) | 585 | 372 | 213 | 136 |
| [33,53) | 213 | 70 | 143 | 44 |

That is 1,304 newly excluded profiles, represented by 339 projected vectors checked by a second traversal. Adding the first 216 exclusions leaves 143, not 339, for the later search. The wider [27,53) projection stopped after 52M expansions with all 143 undecided; a relaxed completion is not an original sorting word. A separate bounded beam yielded a valid 1,841-move word, which did not improve the 1,751 upper bound. The **later** [completed size-76 audit](../2026-12-11/completed-task-audit.md) reports exact 1,751 via two residual searches sharing the inherited global reduction and census.

## Other sizes and a reusable check

- At size 37, the archived cap-656 runs had closed six of eleven canonical roots (5–10). The two latest closures took 86.9M and 114.5M expansions in the same kernel. Five open roots prevented a global exclusion. At size 31 one early receipt lacked completed job IDs; this did not prove anything about disjoint pending work and was subsequently superseded by the separate exact result at 455.
- At size 80 the supplied replay interface did not select unresolved branches. The later recovered route-local solver hit a timeout, a memo cap, or cancellation in its residual pilots. These do not resolve whether 1923 is feasible.
- The general solver review proposes comparing pruning at equal wall time with a frozen input set. A fixed exchange-order bound may prune only an order already forced by the branch. Without a verified disjoint cost partition, take the maximum of lower bounds rather than their sum. These were design proposals, not benchmark wins.
