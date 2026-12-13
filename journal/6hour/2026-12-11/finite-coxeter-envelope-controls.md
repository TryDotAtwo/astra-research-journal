# December 11 archive supplement: finite Coxeter envelope checks

The [archived growth note](standalone-notes-coxeter-growth-metric.md) explains the surjection from $W(2,6,n)$ onto the ordinary unit-cost S/I/K group. A shortest quotient word lifts to a word of the same length upstairs: otherwise a shorter word upstairs would project to a shorter quotient word. Choosing one such lift per quotient vertex gives a sphere-by-sphere injection, not an equality of spheres.

Write $[m]_t=1+t+\cdots+t^{m-1}$, and $D(t)=1-t^2-t^3-t^4-t^5-t^6$. The archived finite-triangle calculation gives
$
P_n(t)=\frac{(1+t)^2[6]_t[n]_t}{D(t)[n]_t+t^n(1+t)[6]_t}.
$
The extra reciprocal-series term over the infinite-dihedral case is $t^n/((1+t)[n]_t)$. Its leading coefficient is 1, so $P_n(t)=P_\infty(t)-t^n+O(t^{n+1})$ as formal power series.

I expanded the two series and independently ran literal full BFS in the quotient at sizes 5–8. Here the last two columns compare the finite cover with the quotient at the first radius where they differ.

| Size | Quotient states | Finite/infinite cover counts at radius $n$ | First quotient gap at radius | Quotient / finite cover |
|---:|---:|---:|---:|---:|
| 5 | 120 | 20 / 21 | 6 | 26 / 29 |
| 6 | 720 | 32 / 33 | 8 | 64 / 71 |
| 7 | 5,040 | 50 / 51 | 8 | 74 / 76 |
| 8 | 40,320 | 79 / 80 | 8 | 77 / 79 |

Every checked quotient sphere obeyed the bound. The radius where the finite cover first improves the infinite envelope need not be the radius where the quotient first falls below the finite cover. Neither the series nor these checks proves unimodality.
