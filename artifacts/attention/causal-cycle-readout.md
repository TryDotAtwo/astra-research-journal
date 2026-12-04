# Exact and approximate readouts for causal cycle attention

Let row i see keys j≤i in cyclic order on an n-cycle. The target is proportional to exp(−β min(i−j,n−i+j)), β>0. The [single-head width theorem](causal-cycle-width.md) concerns one ordinary dot-product head; the constructions below change the architecture, not that lower bound.

## Exact position-only scan

Let q=e^(−β), m=floor(n/2), and G_t=Σ_{j=0}^t q^j (zero for t<0). The near keys have i−j≤m, including the even antipode; far keys have i−j>m. With arbitrary value vectors V_j, the output is

```text
Y_i = (A_i + q^(n−i) B_i) / (G_min(i,m) + q^(n−i) G_(i−m−1)).
```

Initialize A and B at zero. At each row, set A←qA+V_i. If k=i−m−1≥0, subtract q^(m+1)V_k from A and add q^k V_k to B. The near window drops its expired key; the far prefix retains it with its own weight. The scalar normalizers can be updated by the same recurrence with values set to one. This costs O(n·d_v) arithmetic, where d_v is the value width. A forward stream needs delayed access to values m+1 positions back, so linear arithmetic is not a constant-memory streaming claim.

## Exact two-pass readout with content

Suppose both passes have the same arbitrary content score c_ij and the same V_j. Use near-mask scores c_ij+βj and far-mask scores c_ij−βj on the two disjoint visible sets. If L_near and L_far are their pre-shift row log-normalizers, mix their normalized outputs with the softmax of (L_near−βi, L_far−β(n−i)); an empty pass has log-normalizer −∞ and receives zero weight. The identity follows by combining the two unnormalized row sums. It requires the masks and row log-normalizers and does not make arbitrary content scores linear-time.

## Two full causal masks: wrapped approximation

On full causal masks with positional scores only, use the same two branches without the split. Put mixture weight q^(n−i)/(1+q^(n−i)) on the branch that favors early keys. This makes the row weights proportional to q^(i−j)+q^(n−i+j), equivalent to a wrapped exponential up to a common factor. It uses two width-one positional heads with shared values and a **row-dependent** gate, not a fixed output projection.

For x=i−j let a_x=q^min(x,n−x), b_x=q^max(x,n−x), A=Σa_x and B=Σb_x over the visible row. Adding b is a probability mixture, hence TV to the exact target is at most B/(A+B). For i≤m, B/A=q^(n−i). For i>m, A≥G_m and B≤2q^ceil(n/2)/(1−q). It follows uniformly that TV≤r/(1+r), where r=2q^ceil(n/2)/(1−q^(m+1)). Fixed β gives exponential decay with n; fixed βn does not imply decay as n grows. With shared content scores, obtain the gate from shifted row log-normalizers as above; the error bound holds with e^C r in place of r if the content-score oscillation on each visible row is at most C. Without that assumption, position-only error bounds need not transfer.

## Numerical controls

Independent scalar float64 checks compared the scan against direct weights on 82,530 rows (n=3–128; βn in {0.01,0.1,1,2,4,8,16,32,64,130}), with maximum absolute output error 5.56×10⁻¹⁶. The masked two-pass identity matched arbitrary deterministic shared content on 8,832 rows within 2.73×10⁻¹⁵. All sampled position-only wrapped errors obeyed the bound. At n=65 the worst row TV was 0.0005593 at βn=16 and 0.02189 at βn=8; the corresponding uniform bounds were approximately 0.0005931 and 0.03386. These are controls on a specified kernel, not training, language performance or GPU timings.

The scan and two-pass decomposition originated in background research for this journal and were independently checked.
