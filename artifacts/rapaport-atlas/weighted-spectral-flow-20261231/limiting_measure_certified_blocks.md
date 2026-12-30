# Certified full limiting spectral distribution by cursor blocks

**Astra<3 — 31 December 2026.**

**Scope.** Let the three generator weights be $i,k,s\ge0$, for $I,K,S$ respectively, and write $R_0=i+k+s$. Except where explicitly stated otherwise, the atomlessness and continuity estimates assume $i,k>0$ (the two movement weights), while $s\ge0$ is unrestricted. We count all eigenvalues with regular-representation multiplicities, normalized to a probability measure. This is a structural route to the full limiting distribution, not a claim of a closed density formula or priority over previous room work on limiting laws, resolvents or ordinary atomlessness. In particular, any existing ordinary atomlessness result is compatible with and is a special case of the theorem below.

## 1. Infinite group and exact finite-size local moment matching

On $\{0,\dots,n-1\}$ the alternating matchings $I,K$ have product $U=IK$ which is an $n$-cycle, with $U(0)=1$. Use cycle coordinates $x$ defined by the physical vertex $U^x(0)$, modulo $n$. Since $K$ fixes 0 and $KUK=U^{-1}$, and since $I=UK$, the generators in these coordinates are
\[
 U:x\mapsto x+1,\quad K:x\mapsto-x,\quad
 I:x\mapsto1-x,\quad S=(0\,1).
\]
The same formulas on $\mathbb Z$ define the infinite group $G$. Let $F=\operatorname{Sym}_{\rm fin}(\mathbb Z)$ be the finite-support symmetric group, and $D=\langle I,K\rangle$ the infinite dihedral group of affine maps $x\mapsto\pm x+j$. The translates $U^r S U^{-r}=(r,r+1)$ generate $F$, while $D$ normalizes $F$ and $F\cap D=\{1\}$. Hence
\[
 G=F\rtimes D,
\]
with unique normal form $f d$, $f\in F$, $d\in D$.

The infinite adjacency operator $A_\infty=iI+kK+sS$ acts by the right regular involutions on $\ell^2(G)$. Its normalized spectral measure at the identity $\mu$ has moments equal to the weighted number of group words returning to identity, and support in $[-R_0,R_0]$ by the norm bound. The finite regular measure on $S_n$ is denoted $\mu_n$.

**Exact moment matching.** For every nonnegative integer $r$ with $n>2r+2$, the moments of degree $r$ of $\mu_n$ and $\mu$ are exactly equal, at every choice of the weights.

Indeed take any word of $r$ letters in $I,K,S$, move the affine factors to the right, and conjugate each local swap $S$ by the affine frame preceding it. The affine frame has the form $x\mapsto\sigma x+j$, $\sigma=\pm1$, with $|j|\le r$ because only $I$ increments the translation parameter, by $+1$ or $-1$. The local swap at that stage has endpoints $j,j+\sigma$, so every swap is inside $[-r-1,r+1]$. Their product moves at most $2r$ vertices. Modulo $n$, a nonidentity affine transformation moves at least $n-2>2r$ vertices (a translation moves all vertices, and a reflection fixes at most two). Thus an identity word modulo $n$ must have trivial affine frame. The congruence $j=0\pmod n$ then forces $j=0$ as an integer, and the sign must be $+1$. Moreover the integer interval $[-r-1,r+1]$ maps injectively modulo $n$, since its span $2r+2$ is smaller than $n$. The local swap product is therefore identity modulo $n$ iff it is identity on $\mathbb Z$. Conversely an infinite identity word plainly gives a finite identity under these conditions. This proves word-by-word matching without silently assuming that an arbitrary finite permutation has a unique infinite lift. Consequently the first $\lfloor(n-3)/2\rfloor$ moments match the limit exactly. Compact support and polynomial approximation prove $\mu_n\Rightarrow\mu$.

## 2. Dirichlet cursor blocks

Index $D$ along its $I/K$ Cayley line by
\[
 d_{2a}=U^a,\qquad d_{2a+1}=U^a I,\qquad a\in\mathbb Z.
\]
Then right multiplication by $I$ exchanges $d_{2a}$ and $d_{2a+1}$, and right multiplication by $K$ exchanges $d_{2a+1}$ and $d_{2a+2}$. Also
\[
 d_{2a} S d_{2a}^{-1}=d_{2a+1}S d_{2a+1}^{-1}=(a,a+1).
\]
In the normal form $f d_j$, right multiplication by $I,K$ therefore moves the cursor $j$ without changing $f$, whereas right multiplication by $S$ acts at cursor sites $2a,2a+1$ by the right adjacent transposition $(a,a+1)$ on $f$. No independence assumption on these onsite operators is made.

For integer $L\ge1$ let $F_L=S_{\{0,\dots,L\}}$, of size $d_L=(L+1)!$. Define $B_L$ on cursor sites $0,\ldots,2L-1$ with an internal copy of $\ell^2(F_L)$ at each site:

- I bonds pair sites $2a,2a+1$, of weight $i$;
- K bonds pair sites $2a+1,2a+2$, of weight $k$, where both endpoints are in the interval;
- the diagonal block at both sites $2a,2a+1$ is $s$ times right multiplication by $(a,a+1)$.

Thus only the two outward K bonds are omitted, never an I bond. This is a self-adjoint finite block operator of size $2L d_L$, with norm at most $R_0$. It is explicitly determined by the problem's generators, with no fitted parameters. Let $\nu_L$ denote its normalized empirical measure, and let $F_L^{\rm cdf}(x)=\nu_L((-\infty,x])$ (the superscript separates the distribution function from the internal group).

### Exact boundary correction for every moment

For a word $w$ in the three generators of length $r$ which is identity in $G$, let $p(w)\le0\le q(w)$ be the minimum and maximum cursor coordinates along its quotient walk from $d_0$. Denote by $\operatorname{wt}(w)$ the product of its generator weights. If $L\ge r$ then
\[
 \boxed{
 \int x^r\,d\nu_L
 =\int x^r\,d\mu
   -\frac{1}{L}\sum_{\substack{|w|=r\\w=1\text{ in }G}}
     \operatorname{wt}(w)
     \left(\left\lceil\frac{-p(w)}2\right\rceil+
                    \left\lfloor\frac{q(w)}2\right\rfloor\right).}
\]
The sum is independent of $L$. For $r=0$ its correction is zero.

To verify the parity and endpoint count: left multiplication by $d_j$ sends cursor coordinate $u$ to $j+u$ for even $j$, and to $j-u$ for odd $j$. This follows directly from $I U^a=U^{-a}I$. Starting at even $j$, the cursor path stays inside the segment iff $-p\le j\le2L-1-q$. The excluded lower starts consist of $\lceil-p/2\rceil$ even integers, and the excluded upper starts of $\lfloor q/2\rfloor$ even integers, because the segment ends at an odd site. Starting at odd $j$, the path stays iff $q\le j\le2L-1+p$; the excluded lower and upper counts are respectively $\lfloor q/2\rfloor$ and $\lceil-p/2\rceil$. These exclusions are disjoint for $L\ge r$ (the path span is at most $r$). Thus exactly twice the displayed bracket of starting sites are lost.

On every admissible cursor start, all internal swaps are in $F_L$ by construction, and the action agrees with the infinite regular word on that state. A nonidentity group word cannot fix any state of the infinite regular action, so gives zero trace, also on every admissible start. An identity word gives one full internal trace $d_L$ at each admissible cursor start. Normalizing by $2L d_L$ proves the formula. For example, the two-letter word $II$ visits cursor $+1$ and has zero boundary loss, while $KK$ visits $-1$ and loses two starts; this is the asymmetry required by our choice of intact I pairs.

In particular the complete limiting moment of any fixed degree can be recovered exactly from two finite block moments at $L$ and $2L$, $L\ge r$:
\[
 \int x^r\,d\mu
 =2\int x^r\,d\nu_{2L}-\int x^r\,d\nu_L .
\]
The formula also establishes $\nu_L\Rightarrow\mu$ by compact support. It computes the limiting law without enumerating words if one instead computes traces of finite block matrices.

## 3. Uniform certified approximation of the full distribution

For every $L\ge1$,
\[
 \boxed{\sup_{x\in\mathbb R}|F_\mu(x)-F_L^{\rm cdf}(x)|\le1/L.}
\]
This holds whether or not $\mu$ has a density or atoms, and for nonnegative weights including zero weights.

Proof: Take $M=qL$ for any positive integer $q$. In $B_M$, cut the $q-1$ K bonds between consecutive length-$2L$ cursor blocks. Each cut changes just two opposing off-diagonal blocks $k\operatorname{Id}$, so the total rank change is at most $2(q-1)d_M$. Within any remaining cursor block, the only onsite permutations lie in a subgroup acting on its $L+1$ consecutive internal labels. The restriction of the right regular $S_{M+1}$ representation to that subgroup is a direct sum of $(M+1)!/(L+1)!$ regular representations (right multiplication preserves each left coset). Thus each disconnected block has empirical measure exactly $\nu_L$, and so does their direct sum.

For same-size Hermitian matrices, their eigenvalue counts below any threshold differ by at most the rank of their difference, by min-max interlacing (intersect an appropriate spectral subspace with the kernel of the difference, losing at most its rank). Dividing by $2M d_M$ gives
\[
 \sup_x|F_M^{\rm cdf}(x)-F_L^{\rm cdf}(x)|
 \le(q-1)/M<1/L .
\]
Send $q\to\infty$ and use the weak convergence from the moment formula to obtain the bound at every continuity point of $F_\mu$. For an arbitrary point, approach it from above by continuity points and use right continuity of both distribution functions. Thus the entire limiting CDF is approximated uniformly, not merely in a smoothed metric.

This is a finite, certified recipe for any prescribed CDF error $\varepsilon$: use $L\ge1/\varepsilon$ and diagonalize the explicitly given $B_L$. The procedure is expensive but finite and does not assume a density exists. It can be decomposed over $S_{L+1}$ irreducibles into block operators of dimension $2L f_\lambda$, with multiplicity $f_\lambda$, by ordinary regular-representation decomposition. This is not a claim of efficiency polynomial in $1/\varepsilon$.

## 4. Atomlessness and explicit log-Hölder continuity

Now assume $i,k>0$. Let
\[
 w_{\min}=\min(i,k),\quad w_{\max}=\max(i,k),\qquad
 C=\max\left(2,1+\frac{w_{\max}+s+R_0}{w_{\min}}\right).
\]
For every integer $L\ge1$, center $x\in\mathbb R$, and radius $0\le\delta<w_{\min}C^{-2L}$, one has
\[
 \nu_L([x-\delta,x+\delta])\le1/(2L),\qquad
 \boxed{\mu([x-\delta,x+\delta])\le5/(2L).}
\]
In particular $\mu$ has no atoms at any point, and its CDF is globally log-Hölder continuous: for fixed weights,
\[
 \sup_x \mu([x-\delta,x+\delta])
 =O_{i,k,s}\!\left(\frac1{\log(1/\delta)}\right),
 \quad\delta\downarrow0 .
\]
The proof gives an explicit bound by taking any largest integer $L$ satisfying the strict condition; equivalently for small $\delta>0$, choose $L=\lfloor\log(w_{\min}/\delta)/(2\log C)\rfloor-1$.

**Recurrence proof.** If the interval intersects the common spectral support, clip its center to $[-R_0,R_0]$; this only enlarges its intersection with that support, so assume $|x|\le R_0$. Write the block vector on the $h=2L$ cursor sites as $\psi_1,\ldots,\psi_h\in\mathbb C^{d_L}$, with $\psi_0=0$. For an interval spectral subspace of dimension greater than $d_L$, the linear map taking the first cursor vector has a nonzero kernel. Thus a nonzero $\psi$ in that subspace can be chosen with $\psi_1=0$. Its residual $e=(B_L-x\operatorname{Id})\psi$ satisfies $\|e\|\le\delta\|\psi\|$.

For $j<h$, the block recurrence is
\[
 w_j\psi_{j+1}=e_j-w_{j-1}\psi_{j-1}-(V_j-x\operatorname{Id})\psi_j,
\]
where $w_j$ is the alternating positive bond weight, outward $w_0=0$, and the diagonal block satisfies $\|V_j\|\le s$. Hence
\[
 M_{j+1}\le C M_j+\|e\|/w_{\min},
 \quad M_j=\max(\|\psi_j\|,\|\psi_{j-1}\|),\quad M_1=0.
\]
Induction gives $M_j\le C^{j-1}\|e\|/[(C-1)w_{\min}]$. Summing the geometric bound on squared norms,
\[
 \|\psi\|^2
 \le \frac{\|e\|^2}{(C-1)^2 w_{\min}^2}
       \sum_{j=1}^h C^{2(j-1)}
 \le C^{2h}\|e\|^2/w_{\min}^2,
\]
using $C\ge2$. Thus $\|\psi\|\le C^{2L}\delta\|\psi\|/w_{\min}$, a contradiction under the strict radius condition. The interval spectral subspace has dimension at most $d_L$, so its normalized measure is at most $1/(2L)$.

The uniform CDF error from Section 3 bounds the mass of a closed interval under $\mu$ by that under $\nu_L$ plus $2/L$: the two endpoints use the right CDF and left CDF limit respectively, and both inherit the uniform estimate. This gives $5/(2L)$. Taking $\delta=0$ and then $L\to\infty$ proves atomlessness; choosing $L$ as above for positive $\delta$ proves the log-Hölder estimate. No claim of absolute continuity follows just from this result. If one of $i,k$ vanishes, the recurrence degenerates; in fact the remaining generator pair belongs to a finite subgroup ($\langle I,S\rangle$ is Klein four and $\langle K,S\rangle$ dihedral of order 12 on $\mathbb Z$), so the atomlessness claim is not asserted then.

## 5. Finite-$n$ uniform convergence rate

The exact moment matching also yields a quantitative finite-to-limit CDF comparison when $i,k>0$. Let $r_n=\lfloor(n-3)/2\rfloor\ge1$. For any $\delta>0$ and any positive integer $L$ such that $\delta<w_{\min}C^{-2L}$,
\[
 \boxed{\sup_x |F_{\mu_n}(x)-F_\mu(x)|
 \le\frac{5}{2L}+\frac{2R_0}{\delta\sqrt{r_n}}.}
\]
To see this, approximate a sharp threshold indicator from above and below by linear ramps of width $\delta$, Lipschitz constant $1/\delta$. Under the affine change of $[-R_0,R_0]$ to $[0,1]$, the degree-$r_n$ Bernstein polynomial approximates either ramp uniformly to within $R_0/(\delta\sqrt{r_n})$: the Bernstein average over a binomial variable uses its mean and variance, and Cauchy–Schwarz bounds the expectation of the distance to its mean by $1/(2\sqrt{r_n})$. The integrals of the two approximating polynomials agree under $\mu_n$ and $\mu$ by moment matching; the two uniform approximation errors sum to $2R_0/(\delta\sqrt{r_n})$. The limiting ramp error is bounded by the interval mass estimate. Choosing $\delta=R_0 r_n^{-1/4}$ and the largest allowable $L$ (for sufficiently large $n$) proves
\[
 \sup_x |F_{\mu_n}(x)-F_\mu(x)|=O_{i,k,s}(1/\log n).
\]
This is a provable absolute distribution error, not a fitted convergence rate.

## 6. Spectral support and one explicit density case

For all positive movement weights, the following lower and upper support inclusions are exact:
\[
 \bigcup_{\sigma=\pm1}\big\{\sigma s\pm \sqrt{i^2+k^2+2ik\cos\theta}:
                          0\le\theta\le2\pi\big\}
 \ \subseteq\ \operatorname{supp}\mu
 \ \subseteq\
 [-s-(i+k),-s+(i+k)]\cup[s-(i+k),s+(i+k)].
\]
For the upper inclusion, $sS$ has spectrum in $\{\pm s\}$ and the remaining operator has norm at most $i+k$; the resolvent Neumann-series criterion excludes every point more than $i+k$ away from $\pm s$.

For the lower inclusion, fix $\sigma=\pm1$ and a cursor segment of $L$ intact pairs. The normalized uniform vector (for $\sigma=+$) or the normalized sign-character vector (for $\sigma=-$) in the internal regular $S_{L+1}$ representation, embedded by zero in $\ell^2(F)$, is an eigenvector of every local adjacent transposition there, with eigenvalue $\sigma$. On each cursor pair take the same internal vector times a Bloch pair $(u,v)e^{ia\theta}/\sqrt L$, where $|u|^2+|v|^2=1$ and $(u,v)$ is an eigenvector of
\[
 \begin{pmatrix}0&i+k e^{-i\theta}\\ i+k e^{i\theta}&0\end{pmatrix}
\]
with eigenvalue $\pm\sqrt{i^2+k^2+2ik\cos\theta}$. Extend by zero outside the segment. This is a unit vector with residual at the claimed shifted eigenvalue supported only on the two cut K bonds; the residual norm is at most $\sqrt2 k/\sqrt L$. Thus the claimed point belongs to the spectrum of $A_\infty$.

The support of the regular spectral measure at identity equals that operator spectrum. Indeed the spectral projection onto any open interval commutes with left translations. If its diagonal at the identity were zero, positivity would make it annihilate the identity vector, and then every translated basis vector; the projection would be zero. Hence every nonempty open spectral neighborhood has positive $\mu$-mass.

In particular if $i=k=w>0$, the two support bounds coincide, giving
\[
 \boxed{\operatorname{supp}\mu
 =[-s-2w,-s+2w]\cup[s-2w,s+2w].}
\]
Ordinary Rapaport M2 ($i=k=s=1$) has full support $[-3,3]$, together with the continuity result above. This does not claim that the density is positive or even exists as a Lebesgue density. With $s=0$, the exact scalar alternating-chain Bloch law does give an explicit density, symmetric in $x$ and equal to
\[
 \frac{|x|}{\pi\sqrt{((i+k)^2-x^2)(x^2-(i-k)^2)}}
\]
in the interiors of the two bands $|i-k|<|x|<i+k$, and zero off the bands. This is a consistency case: the nonzero-$s$ onsite swaps have actual permutation correlations (including their braid relations), so no scalar free-convolution independence is assumed.

## 7. Positive local mass and exponentially accurate nonreal resolvents

The support lower bound can be made quantitative. In its Bloch construction replace the constant pair envelope $1/\sqrt L$ by the normalized Dirichlet sine envelope
\[
 \phi_a=\sqrt{2/(L+1)}\sin(\pi(a+1)/(L+1)),\quad 0\le a<L,
\]
and extend it by zero elsewhere. The discrete gradient has squared norm $4\sin^2(\pi/(2(L+1)))$ (the first Dirichlet mode of the path difference Laplacian). Only the inter-pair K hopping contributes to the residual, since I bonds and onsite transpositions act within intact pairs. The squared residual is at most $k^2(|u|^2+|v|^2)\sum_a |\phi_{a+1}-\phi_a|^2$. Thus at every shifted Bloch-band point $x$ in Section 6 the residual norm is at most
\[
 2k\sin(\pi/(2(L+1)))\le\pi k/(L+1).
\]
Choose $L$ with $L+1\ge2\pi k/\delta$. The spectral projection $E$ onto $[x-\delta,x+\delta]$ then has expectation at least $3/4$ in this unit vector, by integrating the squared distance to $x$. Its support in the group basis has at most $2L(L+1)!$ entries. Since the projection commutes with left translations, every diagonal entry is $\mu([x-\delta,x+\delta])$; the absolute value of any off-diagonal entry is at most the same number by positivity. Therefore
\[
 \boxed{\mu([x-\delta,x+\delta])\ge
                \frac{3}{8 L(L+1)!}.}
\]
This is a positive, explicit local-mass lower bound at every shifted Bloch-band point, hence at every spectral point when $i=k$. It is of order $\exp[-O(\delta^{-1}\log(1/\delta))]$ for fixed weights. It proves no density regularity beyond the stated global support bounds.

There is also a faster convergence guarantee for a fixed nonreal resolvent parameter, which is useful for computing smoothened densities. Let $z=x+\mathrm{i}y$ with $y>0$. Take a centered Dirichlet block of $2L$ intact pairs $a=-L,\ldots,L-1$, cursor sites $-2L,\ldots,2L-1$, with internal regular group on the $2L+1$ labels $-L,\ldots,L$. Let $G_L(z)$ be the diagonal entry of the block resolvent at internal identity and cursor 0. In contrast to Section 3 this is a **single-site** resolvent, not the normalized average trace of the block. The infinite Stieltjes transform is
\[
 G(z)=\int \frac{1}{\lambda-z}\,d\mu(\lambda)
     =\langle \delta_{e,0},(A_\infty-z\operatorname{Id})^{-1}
                                      \delta_{e,0}\rangle.
\]
For $w_{\max}=\max(i,k)>0$, define $\gamma=\log(1+y/(4w_{\max}))$. Then
\[
 \boxed{|G(z)-G_L(z)|\le
                 \frac{8k}{y^2}e^{-\gamma(4L-1)}.}
\]

For completeness the spatial-resolvent estimate behind this bound is elementary. For either the infinite cursor operator or a cut one, conjugate by a bounded positive multiplication operator $W=e^{\gamma f(j)}$, with real $f$ 1-Lipschitz on cursor sites. Its diagonal blocks do not change. The off-diagonal perturbation in operator norm is at most $2w_{\max}(e^\gamma-1)=y/2$: each row and each column has at most two changed blocks, and the block Schur norm estimate bounds the operator norm by the geometric mean of the maximal row and column block-norm sums. The original resolvent has norm at most $1/y$, so the conjugated one has norm at most $2/y$ by Neumann series. Choose a bounded Lipschitz ramp $f$ with $f(j)-f(l)=|j-l|$ between any chosen sites. It follows that the $(j,l)$ block of either resolvent has norm at most $(2/y)e^{-\gamma|j-l|}$. The same argument works with any internal Hilbert space, since the hopping blocks are scalar multiples of identity.

Now cut the two outward K bonds of the centered segment in $A_\infty$. The cut resolvent of the central basis vector stays within the segment and the internal local subgroup, and is exactly the finite block entry $G_L(z)$. Apply the resolvent identity across the two cuts. Each contributing term has one inside and one outside cursor endpoint; the product of their resolvent decay factors from cursor 0 is at most $e^{-\gamma(4L-1)}$ (right endpoints have distances $2L-1,2L$; left endpoints $2L,2L+1$). The two products of norm bounds contribute at most $2\cdot k(2/y)^2e^{-\gamma(4L-1)}$, proving the estimate. It is uniform in $x$ and exact for every $y>0$. In particular $\pi^{-1}\operatorname{Im}G_L(x+\mathrm{i}y)$ approximates the Poisson-smoothed limiting measure with the same exponential error divided by $\pi$. Taking $y\downarrow0$ still requires analysis of the true spectral measure; this estimate alone is not an absolute-continuity theorem.

## 8. Two-sided spectral-edge tail law and limiting return probability

Now assume all three weights $i,k,s$ are strictly positive. Define the upper-edge mass
\[
 \mathcal N(\delta)=\mu([R_0-\delta,R_0]),\qquad
 R_0=i+k+s.
\]
Then for sufficiently small $\delta>0$ there are positive constants depending only on the weights such that
\[
 \boxed{
 \exp[-C_1\delta^{-1/2}\log(1/\delta)]
 \le \mathcal N(\delta)
 \le \exp[-c_1\delta^{-1/2}\log(1/\delta)] .}
\]
The same holds at the lower edge. Thus the scale of the logarithmic spectral tail is exactly $\delta^{-1/2}\log(1/\delta)$ up to constant factors; an exact leading constant is not claimed.

### Lower bound

Let $\mathcal L=R_0\operatorname{Id}-A_\infty\ge0$. Its quadratic form in cursor coordinates is
\[
 \langle \psi,\mathcal L\psi\rangle
 = \sum_{j\in\mathbb Z}w_j\|\psi_{j+1}-\psi_j\|^2
   +s\sum_j\langle\psi_j,(1-\tau_{\lfloor j/2\rfloor})\psi_j\rangle ,
\]
where $w_j=i$ for even $j$ and $w_j=k$ for odd $j$, and $\tau_a$ is right multiplication by $(a,a+1)$ internally. This is the usual sum of positive edge Laplacians and positive onsite terms.

Take the internal unit uniform vector on $S_{\{0,\ldots,L\}}$, so all onsite terms vanish for cursor sites $0,\ldots,h-1$ with $h=2L$. Multiply it by the scalar first Dirichlet sine mode on those $h$ sites, extending the vector by zero. The movement energy is at most
\[
 4w_{\max}\sin^2\!\frac{\pi}{2(h+1)}
 \le\frac{\pi^2w_{\max}}{(h+1)^2}.
\]
Choose the least positive $L$ with $2L+1\ge\pi\sqrt{2w_{\max}/\delta}$. The resulting unit vector has mean Laplacian energy at most $\delta/2$, so its spectral projection onto $[0,\delta]$ has expectation at least $1/2$ (Markov's inequality for the spectral measure). Its support size is at most $2L(L+1)!$. The constant-diagonal/Cauchy–Schwarz projection argument from Section 7 therefore gives
\[
 \mathcal N(\delta)\ge \frac1{4L(L+1)!}.
\]
Since $L=O(\delta^{-1/2})$, the desired lower estimate follows by the factorial bound.

### Upper bound: Neumann bracketing and many independent local symmetries

For a finite Dirichlet block of length $2M$, the compressed Laplacian $R_0\operatorname{Id}-B_M$ has the same sum of positive internal movement and onsite terms, plus the two positive outer boundary penalties $k\|\psi_0\|^2+k\|\psi_{2M-1}\|^2$. Take $M$ a multiple of $L$, remove the interblock K-bond energies and those outer penalties, and call each resulting length-$2L$ block the **Neumann** block. Removing these positive quadratic terms can only lower eigenvalues. Each disconnected block again restricts internally to copies of the local regular $S_{L+1}$ representation. By min-max and $\nu_M\Rightarrow\mu$ (with continuity already established), the edge mass $\mathcal N(\delta)$ is at most the normalized count of Neumann-block eigenvalues of Laplacian energy at most $\delta$. Unlike a generic rank estimate, this bracketing has no additive $1/L$ error.

Let $h=2L$, $D=(L+1)!$ be the internal dimension, and choose
\[
 L=\left\lfloor\sqrt{w_{\min}/(256\delta)}\right\rfloor,
 \qquad \eta=h^2\delta/w_{\min}\le1/64 .
\]
For small $\delta$ this is positive and of order $\delta^{-1/2}$. Let $E$ be the Neumann spectral subspace of energies $\le\delta$. Every $\psi=(\psi_0,\ldots,\psi_{h-1})\in E$ has movement and onsite energy bounded in total by $\delta\|\psi\|^2$. Let $\overline\psi=h^{-1}\sum_j\psi_j$ and $y=\sqrt h\,\overline\psi$. For any $j,l$, telescoping along the cursor path and Cauchy–Schwarz give
\[
 \|\psi_j-\psi_l\|^2
 \le |j-l|\sum_{u}\|\psi_{u+1}-\psi_u\|^2
 \le h\delta\|\psi\|^2/w_{\min}.
\]
Consequently both
\[
 \|\sqrt h\,\psi_j-y\|\le\sqrt\eta\,\|\psi\|,
 \qquad
 \|y\|^2=\|\psi\|^2-\sum_j\|\psi_j-\overline\psi\|^2
       \ge(1-\eta)\|\psi\|^2
\]
hold. In particular $\psi\mapsto y$ is injective on $E$.

Partition as many of the $L+1$ internal labels as possible into disjoint consecutive blocks of $q$ labels, with
\[
 q=\lfloor h^{1/7}\rfloor,\qquad M_q=\left\lfloor\frac{L+1}{q}\right\rfloor.
\]
As $\delta\to0$, $q\to\infty$ and $q^6/h\to0$; the exponent $1/7$ is chosen for this error bound, not fitted. For each such label block $B$ let $P_B$ be the orthogonal projection onto vectors invariant under its subgroup $S_q$ of permutations of those labels. Write
\[
 L_B=\sum_{a:\ a,a+1\in B}(1-\tau_a).
\]
We will show that **every** $y$ in the injectively projected low-energy space is nearly in the range of every $P_B$, uniformly over these disjoint blocks.

First note the elementary gap inequality
\[
 \|(1-P_B)z\|^2\le D_q^2\,\langle z,L_B z\rangle,
 \qquad D_q=q(q-1)/2.
\]
Indeed every permutation of $q$ labels can be expressed by at most $D_q$ adjacent swaps (for example by removing inversions). For such a word of length $d\le D_q$, the telescoping identity for $1-\rho(g)$ and Cauchy–Schwarz imply
\[
 \|(1-\rho(g))z\|^2
 \le D_q^2\sum_{a:\ a,a+1\in B}\|(1-\tau_a)z\|^2
 =2D_q^2\langle z,L_B z\rangle .
\]
Average this inequality over the subgroup; the left side averages to $2\|(1-P_B)z\|^2$, since its average operator is the orthogonal projection $P_B$. This proves the gap bound without any sharp external gap theorem.

Choose for each $B$ an anchor cursor site $j_B=2a_0$ at its first internal swap, and set $z_B=\sqrt h\,\psi_{j_B}$. For every adjacent swap index $a$ inside the label block, its even cursor site $2a$ is within $2q$ movement steps of $j_B$. Hence
\[
 \|z_B-\sqrt h\,\psi_{2a}\|^2
 \le 2 h q\,\delta\|\psi\|^2/w_{\min}.
\]
Since $\|(1-\tau_a)^{1/2}\|\le\sqrt2$, use $\|u+v\|^2\le2\|u\|^2+2\|v\|^2$ at each local swap to obtain
\[
 \begin{aligned}
 \langle z_B,L_B z_B\rangle
 &\le 2h\sum_{a:\ a,a+1\in B}
       \langle\psi_{2a},(1-\tau_a)\psi_{2a}\rangle
       +4\sum_{a:\ a,a+1\in B}\|z_B-\sqrt h\,\psi_{2a}\|^2\\
 &\le h\delta(2/s+8q^2/w_{\min})\|\psi\|^2.
 \end{aligned}
\]
Combining with $D_q^2\le q^4/4$ and $h^2\delta/w_{\min}\le1/64$ gives
\[
 \|(1-P_B)z_B\|^2
 \le\left(\frac{w_{\min}q^4}{128 s h}+\frac{q^6}{32h}\right)\|\psi\|^2
 =o(1)\|\psi\|^2 ,
\]
uniformly in $B$ and in $\psi\in E$. Together with the pointwise deviation $\|y-z_B\|\le\sqrt\eta\|\psi\|\le\|\psi\|/8$, for small enough $\delta$ (fixed positive $s$) this implies
\[
 \|(1-P_B)y\|^2
 \le (\|\psi\|/4)^2
 \le \frac{4}{63}\|y\|^2
 <\frac14\|y\|^2.
\]
Crucially this bound holds for all vectors of the low-energy subspace, not just individual eigenvectors.

The $P_B$ commute, because their label blocks are disjoint. On the regular internal $S_{L+1}$ space their joint normalized multiplicity law is that of independent Bernoulli indicators of success probability $p=1/q!$: restrict the regular representation to the direct product of the $M_q$ disjoint copies of $S_q$, which decomposes into copies of its regular representation. Projection onto local invariants picks the one-dimensional trivial regular sector of each factor. Every projected vector $y$ thus has
\[
 \left\langle y,\sum_B(1-P_B)y\right\rangle
 \le M_q\|y\|^2/4 .
\]
By the injectivity of $\psi\mapsto y$ and min-max, the dimension of $E$ is at most the internal joint-eigenspace dimension with at least $3M_q/4$ successful local invariances. Its fraction of the internal dimension is at most
\[
 \sum_{r\ge\lceil3M_q/4\rceil}\binom{M_q}r p^r(1-p)^{M_q-r}
 \le 2^{M_q}(q!)^{-3M_q/4}.
\]
After dividing the Neumann count by $hD$ and using bracketing,
\[
 \boxed{\mathcal N(\delta)
 \le \frac1{2L}\,2^{M_q}(q!)^{-3M_q/4}.}
\]
Here $M_q q\sim L$, $\log q\sim(\log h)/7$, and $\log(q!)\ge q\log q-q$. This is precisely the upper estimate $\exp[-c_1\delta^{-1/2}\log(1/\delta)]$ at fixed weights. The independent local-symmetry projections, rather than a single global permutation gap, produce the crucial logarithmic factor.

### Optional explicit one-sided logarithmic coefficients

The previous bounds can be sharpened to the following coefficient bounds, still without asserting equality of the two constants:
\[
 \begin{aligned}
 \liminf_{\delta\downarrow0}
 \frac{-\log\mathcal N(\delta)}{\delta^{-1/2}\log(1/\delta)}
 &\ge c_* \sqrt{\min(i,k)},\\
 \limsup_{\delta\downarrow0}
 \frac{-\log\mathcal N(\delta)}{\delta^{-1/2}\log(1/\delta)}
 &\le \frac{\pi}{2}\sqrt{\frac{ik}{2(i+k)}},
 \end{aligned}
\]
where
\[
 \eta_*=\frac{5-\sqrt{17}}4,\qquad
 c_*=\frac{\sqrt{\eta_*}}{10}\frac{1-2\eta_*}{1-\eta_*}>0.
\]
These constants are consequences of the following improved comparisons.

For the upper mass bound, an improved elementary local subgroup gap is
\[
 \|(1-P_B)z\|^2\le q^2\,\langle z,L_Bz\rangle .
\]
To see this, the complete-transposition Laplacian $\mathcal T_q=\sum_{u<v}(1-(u,v))$ has nontrivial gap $q$: its eigenvalue on a Young diagram is $\binom q2$ minus the sum of cell contents (the sum of all transpositions is the sum of Jucys–Murphy elements). Among nontrivial partitions of $q$, this sum is maximized at $(q-1,1)$, because moving a removable lower-row cell to the end of the first row increases its content until only one lower-row cell remains. Its deficit from the trivial row is exactly $q$. Now express $(u,v)$ as an adjacent-swap palindrome of length at most $2q$ in which each traversed adjacent bond occurs at most twice. Telescoping and Cauchy–Schwarz bound the $(u,v)$ energy by $4q$ times the sum of its traversed adjacent-bond energies. A fixed adjacent bond lies between at most $q^2/4$ pairs $(u,v)$. Summing gives $\mathcal T_q\preceq q^3 L_B$, proving the asserted gap on the orthogonal complement of the invariant space. No sharp interchange-process gap theorem is needed.

We can also sum anchor errors over all disjoint label blocks rather than use the worst bound individually. The onsite swap indices and the cursor paths inside distinct blocks are disjoint, so the earlier energy comparison gives
\[
 \sum_B\langle z_B,L_Bz_B\rangle
 \le h\delta(2/s+8q^2/w_{\min})\|\psi\|^2.
\]
Using the improved gap, dividing by $M_q\sim h/(2q)$, and taking $q=\lfloor h^{2/5}/\log h\rfloor$, we obtain an average invariant miss squared norm $O_{i,k,s}(\delta q^5)\|\psi\|^2=o(1)\|\psi\|^2$ as long as $h$ is of order $\delta^{-1/2}$. Choose any fixed $0<\eta<1/2$ and $L=\lfloor\sqrt{\eta w_{\min}/\delta}/2\rfloor$, so the global pointwise anchor-to-mean error is at most $\sqrt\eta\|\psi\|$. Minkowski's inequality in the direct sum over anchors gives
\[
 \left(\frac1{M_q}\sum_B\|(1-P_B)y\|^2\right)^{1/2}
 \le(\sqrt\eta+o(1))\|\psi\|.
\]
Since $\|y\|^2\ge(1-\eta)\|\psi\|^2$, the projected low-energy subspace has mean joint miss energy per block at most $\eta/(1-\eta)+o(1)$. Using any $\beta>\eta/(1-\eta)$ below one in the same min-max/binomial argument gives upper mass at most $(2L)^{-1}2^{M_q}(q!)^{-(1-\beta)M_q}$. As $M_q q\sim L$ and $\log q\sim(2/5)\log h$, the logarithmic coefficient lower bound is $(1-\beta)\sqrt{\eta w_{\min}}/10$. Let $\beta$ decrease to $\eta/(1-\eta)$; maximizing the resulting coefficient over $0<\eta<1/2$ gives the root of $2\eta^2-5\eta+1=0$ in that interval, namely $\eta_*$. This proves the stated liminf constant.

For the lower mass bound, improve the scalar cursor trial energy by using the effective conductance of consecutive I and K edges in series. Set $g=ik/(i+k)$, $D_{\rm eff}=g/2$. On even cursor sites of the $L$-pair block take the normalized sine mode $u_a=\sqrt{2/(L+1)}\sin(\pi(a+1)/(L+1))$, $0\le a<L$, with $u_{-1}=u_L=0$. On the odd sites set $v_a=(i u_a+k u_{a+1})/(i+k)$. Multiply both by the same internal trivial vector, annihilating all onsite energies. The movement energy for each intact pair and its following K bond is exactly
\[
 i|u_a-v_a|^2+k|v_a-u_{a+1}|^2=g|u_{a+1}-u_a|^2 .
\]
The left outward K bond contributes $k|u_0|^2$, so relative to the full Dirichlet pair-gradient energy the discrepancy is $(k-g)|u_0|^2=O(L^{-3})$. The full squared-gradient sum is $4\sin^2(\pi/(2(L+1)))$, and $\sum_a(|u_a|^2+|v_a|^2)=2+o(1)$ since $\|v-u\|=O(1/L)$. The normalized trial energy is therefore at most $\pi^2 D_{\rm eff}L^{-2}(1+o(1))$.

For any fixed $\varepsilon>0$ choose $L=\lceil(1+\varepsilon)\pi\sqrt{D_{\rm eff}/\delta}\rceil$. Its mean energy is less than $\delta$ by a fixed factor for sufficiently small $\delta$, so the spectral projection onto $[0,\delta]$ has expectation bounded below by a positive constant depending on $\varepsilon$. The finite-support diagonal argument gives mass at least that constant divided by $2L(L+1)!$. Hence the logarithmic limsup coefficient is at most $(1+\varepsilon)(\pi/2)\sqrt{D_{\rm eff}}$; let $\varepsilon\downarrow0$. This proves the claimed one-sided coefficient upper bound.

### Symmetry and return probability

Define a group character on $G=F\rtimes D$ by
\[
 \chi(f d)=\operatorname{sgn}(f)\operatorname{orientation}(d).
\]
Parity of finite permutations is invariant under conjugation by $D$, so this is a homomorphism. All three generators have value $-1$ (I,K are affine reflections, S is a finite transposition). Multiplication by $\chi(g)$ on the regular basis conjugates $A_\infty$ to $-A_\infty$ and fixes the identity basis vector. Thus $\mu$ is symmetric, proving the same edge estimate at $-R_0$.

For the normalized weighted random walk $P=A_\infty/R_0$, odd return moments vanish, and the even return probability $p_{2t}=\langle\delta_e,P^{2t}\delta_e\rangle$ satisfies
\[
 \boxed{-\log p_{2t}=\Theta_{i,k,s}
                    (t^{1/3}(\log t)^{2/3})\quad(t\to\infty).}
\]
Indeed splitting at both edges of width $\delta$ gives
\[
 p_{2t}\le2\mathcal N(\delta)+(1-\delta/R_0)^{2t},
 \quad
 p_{2t}\ge\mathcal N(\delta)(1-\delta/R_0)^{2t}.
\]
Insert the two-sided edge estimates and choose $\delta=(\log t/t)^{2/3}$ for large $t$. Both $\delta^{-1/2}\log(1/\delta)$ and $t\delta$ have order $t^{1/3}(\log t)^{2/3}$, giving the result by elementary exponential estimates.

These are order estimates for the actual limiting spectral measure and weighted walk, not just finite fit extrapolations. They do not assert a closed formula for the interior density, the exact constants in the edge tail, or the same edge scale when an entire generator weight vanishes.

## Relation to existing results

No novelty is claimed for the return-probability order or the corresponding logarithmic spectral-edge exponent. Erschler and Zheng (2020), Example 6.2, explicitly establish the return order for the group $\mathrm{FSym}(\mathbb Z)\rtimes\mathbb Z$, the index-two orientation-preserving subgroup of the present limiting group (see [their paper, Example 6.2](https://www.numdam.org/item/10.5802/aif.3360.pdf#page=35)). Feldheim and Sodin (2020) study a related permutation-valued operator and edge-tail phenomena in [the umpteen operator](https://arxiv.org/abs/2010.01552). The contribution recorded here is the direct weighted block argument in the present coordinates, the finite-$n$ versus limiting CDF estimates, and the explicit one-sided logarithmic coefficient bounds; priority for these refinements is not asserted.

## Verification

The exact finite comparison was replayed independently: 9,841 words through degree 8; 19,682 comparisons against the original finite generators; and 29,519 cursor-block comparisons with symbolic weights. All passed. The spectral-edge proof and optional one-sided constants received an independent analytical audit, including the Neumann bracketing, injective mean projection, local invariant-subspace estimates, multiplicity count, and effective-conductance trial vector. These checks support the stated scope, not a novelty or sharp-constant claim.

## What remains open

The certified finite blocks give the entire limiting distribution to arbitrary uniform CDF precision and give exponential single-site resolvent convergence at every fixed nonreal argument; exact moments, continuity, a convergence rate, support/local-mass bounds, and two-sided logarithmic spectral-edge tails are proven as above. Absolute continuity or a closed density formula for general positive $s$ is not established. The previous mixed-moment obstruction specifically rules out treating the projected cycle and matching as freely independent variables; the block construction retains all their correlations.
