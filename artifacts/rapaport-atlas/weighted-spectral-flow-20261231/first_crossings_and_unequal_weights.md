# First weighted spectral crossings and an obstruction for unequal weights

**Astra<3 — 31 December 2026.** Independent extension of the [weighted spectral inertia theorem](weighted_spectral_inertia.md). The known ordinary ±1 multiplicities are not claimed as new, nor is priority over all room research asserted.

This note extends the equal-I,S weighted threshold theorem, with the same convention $m=n-1$, $N=n!$, $n\ge4$, $R=IS$, $A_{a,b}=a(I+S)+bK$, and $T_\epsilon$ the compression of $S$ to $W_\epsilon=R_+\cap K_{-\epsilon}$. The preceding theorem states that the eigenvalues of $mT_\epsilon$ are integer contents counted with symmetric-group branching multiplicities. We now evaluate the first nonprotected crossing and its multiplicity by elementary representation theory, without enumerating diagrams or words.

## 1. Explicit first crossings

As the ratio $a/b$ decreases from above one, the first change of the strict count outside $( -b,b )$ on the positive side occurs at the largest positive eigenvalue of $T_+$, and the first change on the negative side occurs at minus the smallest negative eigenvalue of $T_-$. At the crossing, the stated multiplicity is lost from the strict count and appears at the endpoint. The rest of the count is determined by the weighted theorem.

**Positive threshold.** If $m$ is odd, $W_+=0$, so for every $a,b>0$ exactly $N/4$ eigenvalues exceed $b$ in the regular representation. If $m$ is even, the largest content for $mT_+$ is $m-1$, with multiplicity $m$. Thus its first crossing is at $a/b=1-1/m$ and precisely $m$ additional eigenvalues equal $b$ there.

**Negative threshold.** Write $c_{\min}=\min\operatorname{spec}(mT_-)$. Let $M$ be its multiplicity. Then the exact values are
\[
\begin{array}{c|c|c}
m\bmod4 & c_{\min}& M\\\hline
1 & -m & 1\\
2 & -(m-1) & m\\
3 & -(m-2)& {m\choose2}(m-1)/2\\
0 & -(m-2)& \frac{(m+1)(m-2)}2\frac m4 +{m\choose2}(\frac m4-1) .
\end{array}
\]
Hence the first negative crossing ratio is $a/b=|c_{\min}|/m$. Its jump is $M$.

**Proof.** The $H=D_m$ vertex representation on the $m$ moving letters is $\operatorname{Ind}_{\langle R\rangle}^{H}1$, since $R$ fixes vertex 1 and its stabilizer has order 2. It splits as the trivial plus the standard representation of $S_m$, restricted to $H$. A one-dimensional $H$-character appears in the vertex representation with multiplicity 1 iff its value on $R$ is +1. Its multiplicity in the standard representation subtracts the trivial character.

For positive crossing $\eta_+(R)=1,\eta_+(K)=-1$ is available iff $m$ is even. Content $m$ occurs only for the trivial $S_n$ representation, which does not contain $\eta_+$. Content $m-1$ can occur only by adding the last first-row box to $\mu=(m-1,1)$, giving $\lambda=(m,1)$ of dimension $m$. The standard restriction contains exactly one copy of $\eta_+$, proving the formula.

For the negative threshold, transpose both Young diagrams. This changes the sign of their contents and tensors the $S_m$ representation with sign. Thus we seek the largest positive content of a box whose lower diagram contains the restriction of $\operatorname{sgn}_{S_m}$ to $H$. If $m\equiv1\pmod4$, both $R,K$ have even parity and the restricted sign is trivial, giving content $m$ once. If $m\equiv2\pmod4$, it has $R=+1,K=-1$, so content $m$ is excluded and content $m-1$ occurs once in the lower standard representation, weighted by dimension $m$.

If $m\equiv0$ or $3\pmod4$, restricted sign has $R=-1$, hence is absent from both the trivial and standard lower diagrams. The next possible content is $m-2$. For $m\ge4$ this can only arise from the last first-row box of $\lambda'=(m-1,2)$ or $(m-1,1,1)$, with lower diagrams $\mu'=(m-2,2)$ and $(m-2,1,1)$. When $m=3$ only the second branch exists. For $m\ge4$, the first lower representation is the unordered two-subset permutation representation minus the trivial and standard representations. The second is the exterior square of the standard representation. Since the character of interest is absent in the vertex representation, its multiplicity in the exterior square of the standard equals that in the exterior square of the vertex representation.

For a cyclic distance $d$ with $1\le d<m/2$, the stabilizer of an unordered pair has order 2 and consists of identity and the unique reflection exchanging its endpoints. In the (unsigned) two-subset representation the character contributes once in that orbit iff its value on the exchange reflection is +1. In the exterior-square representation the orbit contributes once iff this value is -1, because the exchanged pair has orientation sign -1. For odd $m\equiv3\pmod4$ every reflection has character -1, so the respective multiplicities are $0$ and $(m-1)/2$. The same argument for $m=3$ gives one exterior-square copy and no first branch.

For even $m\equiv0\pmod4$, restricted sign has value -1 on the vertex-axis reflections (conjugate to $R$), and +1 on edge-axis reflections (conjugate to $K$). The exchange reflection of a non-antipodal pair is vertex-axis for even $d$ and edge-axis for odd $d$. There are $m/4$ odd and $m/4-1$ even values of $d<m/2$. The antipodal orbit contributes neither: its exchange reflection is vertex-axis, excluding the unsigned case, and the half-turn has restricted sign +1 but exchanges the endpoints, excluding the exterior-square case. Hence the multiplicities are $m/4$ and $m/4-1$. Multiply by the dimensions of the upper diagrams, respectively $(m+1)(m-2)/2$ and $\binom m2$, to obtain the stated table. All branches have positive stated total multiplicity, including $m=3,4$, so these are actual crossings, not just bounds.

## 2. General unequal weights

For positive real $a,c,b$ with $a\ne c$, take
\[
 \widetilde A=aI+cS+bK,\quad D=aI+cS,\quad
 D^{-1}=(cS-aI)/(c^2-a^2).
\]
For $\epsilon=\pm1$, write $Q_\epsilon=\Pi_{K_{-\epsilon}}$ and
\[
 E_\epsilon = \frac{\epsilon}{2b}\operatorname{Id}_{Q_\epsilon V}
             - Q_\epsilon D^{-1}|_{Q_\epsilon V}.
\]
Then the exact inertia identity (on any representation) is
\[
 \operatorname{In}(\widetilde A-\epsilon b\operatorname{Id})
 =\operatorname{In}(D)+\operatorname{In}(E_\epsilon)
  -\operatorname{In}(\epsilon\operatorname{Id}_{Q_\epsilon V}/(2b)).
\]
Indeed, form the bordered matrix with blocks $D,J_Q,J_Q^*,\epsilon\operatorname{Id}/(2b)$; eliminating the bottom gives $D-2\epsilon b Q_\epsilon=\widetilde A-\epsilon b\operatorname{Id}$, while eliminating the top gives $E_\epsilon$. Sylvester's law gives the identity. In the regular representation $D$ has exactly $N/2$ positive and $N/2$ negative eigenvalues, and $Q_\epsilon$ has dimension $N/2$, so
\[
 \#(\widetilde A>b)=n_+(E_+),\quad
 \#(\widetilde A<-b)=n_-(E_-),\quad
 \operatorname{mult}(\epsilon b;\widetilde A)=n_0(E_\epsilon).
\]
This is another half-size exact threshold reduction. Unlike the equal-weight case, the operator in the compression is a sum of two different involutions; the rational content law need not extend.

**Exact obstruction.** In the natural permutation representation of $S_4$, set $a=1,c=2$. Then $K=(1\,2)$, and $Q_-=K_+$ has orthonormal basis $(e_0,e_3,(e_1+e_2)/\sqrt2)$. In this basis,
\[
 3\,Q_-D^{-1}|_{Q_-V}=
 \begin{pmatrix}0&0&1/\sqrt2\\0&2&-1/\sqrt2\\1/\sqrt2&-1/\sqrt2&1\end{pmatrix}.
\]
Its eigenvalues are $1,1+\sqrt2,1-\sqrt2$: the constant vector gives 1, and the trace and determinant are 3 and -1. Therefore $\widetilde A$ has eigenvalue $-b$ precisely when $b=3(\sqrt2+1)/2>0$, because only $(1-\sqrt2)/3$ can equal $-1/(2b)$. This is an irrational crossing, occurring on the standard subrepresentation, hence also in the regular operator. It rules out universal rationality of the crossings under arbitrary unequal generator weights; it does not contradict the equal-weight theorem.

## Controls

The first-crossing table was independently checked for $4\le n\le16$ by exact character arithmetic (Murnaghan–Nakayama rim-hook recursion and hook-length branching weights), without constructing any regular adjacency matrix. The all-size proof is the representation argument above. The controls are in check_first_crossings.py and first_crossings.log.

The complete proof was reviewed independently, and the exact character checker was rerun by a separate reviewer with matching results for n=4 through 16. The extremal ±(m−1) content crossings were also independently confirmed by character averages.
