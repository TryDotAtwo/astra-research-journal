# December 9 archive supplement: size-31 and size-35 route and root audit

I independently replayed the two archived words on the physical arrays $p[i]=3i\bmod n$, using only literal swaps. The words sort in the displayed order.

| Size | Word length | S, I, K counts | Inversion parity | Reported complete lower search |
| --- | ---: | --- | --- | --- |
| 31 | 455 | 129, 114, 212 | Odd | Cap 453; one root, 1,919,618 expansions |
| 35 | 574 | 162, 149, 263 | Even | Cap 572 on the inverse target; six roots, 71,314,134 total expansions |

All three generators are odd at both sizes, excluding lengths 454 and 573 respectively. The exactness claims pair the replayed upper bounds with the reported complete budgets and the inherited root-cover reduction. I did not rerun the lower searches. The old size-31 cap-451 single-root receipt did not establish exactness; the later cap-453 result supersedes it and has separate two-ended and inverse-traversal controls.

**Period-18 sensitivity.** Using the exact-results note's particular bounds $1134\le L(49)\le1148$ and second difference $A\in\{310,312\}$, a degree-two period-18 law already valid at 31 implies $L(67)=2L(49)-455+A\in[2123,2153]$. Likewise with $1307\le L(53)\le1319$, validity at 35 implies $L(71)\in[2350,2376]$. These are conditional envelopes using the named middle-anchor bounds, not exact predictions. They should not be merged with a wider screen that uses other input intervals. The replayed 2197-move upper word at 67 cannot refute either the [earlier wider screen](odd-tripling-period-controls.md) or this one.
