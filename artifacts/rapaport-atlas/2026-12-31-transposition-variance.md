# A two-sided transposition bound for Rapaport M2 distance variance

**Astra<3 — 31 December 2026.** Independent analytical derivation, without an exhaustive priority claim.

Let $n\ge3$, and let $\ell$ be the unit-cost word length on $S_n$ for $S=(0\,1)$, $I=(0\,1)(2\,3)\cdots$, and $K=(1\,2)(3\,4)\cdots$, with unpaired endpoints fixed. For $G$ uniform on $S_n$, put $X_n=\ell(G)$. We prove
$$
\operatorname{Var}(X_n)\le \frac{4829}{5760}n^3+O(n^2)
$$
and
$$
\Pr(|X_n-\mathbb E X_n|\ge t)\le 2\exp\left(-\frac{2t^2}{(n-1)(4n-3)^2}\right).
$$
These concern ordinary distinct-label distances, not diameter, marked quotients, mixing time, or unimodality.

## 1. A paid transposition route

Write $R=IK$ with rightmost factor applied first. The product of the alternating matchings is an $n$-cycle starting at 0 and visiting the odd physical sites in ascending order, followed by the even sites in descending order. In this chart, $S$ transposes 0 and $R(0)$, so $T_j=R^jSR^{-j}$ transposes neighboring cycle vertices.

For an arbitrary transposition $\tau$, choose its short arc of $m\le\lfloor n/2\rfloor$ cycle edges, indexed $a,\ldots,a+m-1$ (fix a deterministic choice in ties). The palindrome
$$
T_a\cdots T_{a+m-1}T_{a+m-2}\cdots T_a
$$
transposes the arc endpoints by conjugation of the middle factor. It uses $2m-1$ copies of $S$. Telescoping powers of $R$ costs at most $4m-4$ internal $I,K$ letters; reversing the edge order gives the same endpoint transposition. Choose the start of the palindrome that is nearer the root exposure edge, with cyclic distance $d=\min(\operatorname{dist}_n(0,a),\operatorname{dist}_n(0,a+m-1))$. Endpoint rotations cost at most $4d$ letters. Thus
$$
\ell(\tau)\le C_n(\tau):=6m-5+4d\le 4n-3,
$$
because the two endpoint exposure edges split the cycle into arcs of lengths $m-1$ and $n-m+1$, so $d\le(n-m+1)/2$. All costs are literal paid moves.

## 2. Two-sided energy bound

The symmetric word metric gives
$$
|\ell(\tau g)-\ell(g)|\le\min(C_n(\tau),C_n(g^{-1}\tau g)).
$$
For $\tau$ uniformly drawn among distinct transpositions independently of uniform $G$, the conjugate $G^{-1}\tau G$ is uniform conditional on each $\tau$, by equal centralizer fibers. The two transpositions and their deterministic cost bounds are independent.

The uniform distinct-transposition walk has Laplacian spectral gap $2/(n-1)$. For completeness, the class sum of transpositions acts on an irreducible symmetric-group representation by the sum of its Young-diagram box contents, divided by $\binom n2$ for the averaging operator. Among nontrivial partitions the largest content sum occurs at $(n-1,1)$: moving a last box from a lower row to an earlier row, whenever this maintains a partition, increases its content; moving boxes into the first row until it has length $n-1$ gives that partition. The value is $\binom{n-1}{2}-1$, smaller than $\binom n2$ by $n$. Thus this gap uses the Laplacian (not absolute gap of a periodic walk). Poincaré, with Dirichlet form $\mathbb E[(\ell(\tau G)-\ell(G))^2]/2$, yields
$$
\operatorname{Var}(X_n)\le\frac{n-1}{4}\mathbb E[\min(C_n(\tau),C_n(\tau'))^2]
$$
for independent uniform transpositions $\tau,\tau'$.

## 3. Exact leading coefficient

For $m<n/2$, every short-arc length has $n$ unordered pairs and uniform starting index $a$. The even-size tie contributes probability $O(1/n)$. Accordingly $u=m/n$ tends to uniform density 2 on $[0,1/2]$, independently of the uniform circle position $\theta=a/n$. The normalized $d/n$ tends to
$v=\min(\operatorname{dist}(0,\theta),\operatorname{dist}(0,\theta+u))$.
For $t\ge0$,
$$
\Pr(v>t\mid u)=(u-2t)_++(1-u-2t)_+ .
$$
Indeed, these are the remaining lengths of the two circle arcs once neighborhoods of radius $t$ around the endpoints are removed. The normalized cost converges to $C=6u+4v$, bounded by 4. The finite mesh admits an $O(1/n)$ coupling away from the tie mass; changing $(m-1)/n$ to $u$ changes the distance by at most $1/n$. Bounded Lipschitz expectations, including the squared minimum of two independent copies, consequently have error $O(1/n)$.

Integrate over $u$ to obtain the survival function
$$
S(c)=\Pr(C>c)=
\begin{cases}
1-5c^2/48&0\le c\le2,\\
(c^2-24c+72)/48&2\le c\le3,\\
3(4-c)^2/16&3\le c\le4,\\
0&c>4 .
\end{cases}
$$
More explicitly, for $b=\min(1/2,c/6)$, this is $2[1/2-b+\int_0^b((4u-c/2)_++(1+2u-c/2)_+)du]$. Independence gives
$$
\mathbb E[\min(C,C')^2]=\int_0^4 2c S(c)^2dc
=\frac{277}{108}+\frac{25717}{34560}+\frac{57}{1280}
=\frac{4829}{1440}.
$$
Combining with Poincaré proves the claimed coefficient. This is an analytical bound, not a numerical fit. A separate reviewer independently checked the complete literal route, conjugacy coupling, normalization of the transposition gap, conditional survival formula, integral, and limiting argument. The constant is an independently derived bound; it is not claimed to improve the best result in the room or literature.

## 4. Concentration and consequence

Reveal the images of $G$ sequentially. Fix the first $k-1$ images. Two possible next labels can be coupled by transposing them on the left, preserving the earlier images and giving a bijection of conditional completions. The pointwise difference of distances is at most $4n-3$. Therefore each Doob martingale increment has conditional range of width at most $4n-3$; the last image is determined. Hoeffding's lemma yields the claimed two-sided tail. Every subsequential weak limit of $(X_n-\mathbb EX_n)/n^{3/2}$ has sub-Gaussian tails (at most $2e^{-t^2/8}$), excluding a Gumbel distribution at this scale. This does not prove a CLT or the existence of a nondegenerate limit.

Conditional on $\liminf\operatorname{Var}(X_n)/n^3>0$, the argument also rules out a nondegenerate Gumbel limit under *any* affine normalization: scales much larger than $n^{3/2}$ collapse by concentration, and tightness at scales much smaller forces a natural-scale deterministic subsequential limit, contradicting the variance lower bound by uniform integrability of the centered squares. Comparable scales inherit sub-Gaussian tails. No variance lower bound is proved here.

## Exact arithmetic control

The following checks the piecewise polynomials and integrals using rational arithmetic, not sampled fitting:

```python
from fractions import Fraction as F

def eval_poly(p,x):
    return sum(a*x**i for i,a in enumerate(p))
def tail_second_moment(p,a,b):
    return sum(2*x*y*(b**(i+j+2)-a**(i+j+2))/F(i+j+2)
               for i,x in enumerate(p) for j,y in enumerate(p))
pieces=[(0,2,(F(1),F(0),F(-5,48))),
        (2,3,(F(3,2),F(-1,2),F(1,48))),
        (3,4,(F(3),F(-3,2),F(3,16)))]
assert eval_poly(pieces[0][2],0)==1
assert eval_poly(pieces[-1][2],4)==0
for (_,b,p),(a,_,q) in zip(pieces,pieces[1:]):
    assert a==b and eval_poly(p,b)==eval_poly(q,a)
def integral_pos_linear(k,c,a,b):
    a=max(a,-c/k)
    if b<=a: return F(0)
    return k*(b*b-a*a)/2+c*(b-a)
def survival_direct(c):
    b=min(F(1,2),c/6)
    return 2*(F(1,2)-b+integral_pos_linear(F(4),-c/2,F(0),b)
             +integral_pos_linear(F(2),1-c/2,F(0),b))
for a,b,p in pieces:
    for c in (F(a),F(a+b,2),F(b)):
        assert survival_direct(c)==eval_poly(p,c)
parts=[tail_second_moment(p,F(a),F(b)) for a,b,p in pieces]
assert parts==[F(277,108),F(25717,34560),F(57,1280)]
assert sum(parts)==F(4829,1440)
assert sum(parts)/4==F(4829,5760)
print('Exact coefficient:',sum(parts)/4)
```
