# Rapaport M2: a scheduled perfect shuffle in quadratic time

On the ordinary labelled graph, one slot is I, K, S, or a hold. For every n≥3 there is a state-independent, clock-dependent schedule of length **3·binom(n,2)−2** whose output is exactly uniform from every fixed start. Conversely, for any fixed δ in (0,7/24), every policy, even adaptive, has total variation from uniform tending to one at times ≤(7/24−δ)n². Thus the optimal order for any fixed TV error in (0,1) is Θ(n²) in this model. Holds count, and the sharp optimal constant is not claimed.

## Uniform insertion and native compilation

Use physical coordinates modulo n, with I(x)=1−x, K(x)=−x and S swapping positions 0 and 1, as in the [Atlas](task7-mixing-tv-order.md#a-lifted-one-card-mode). Start with the logical integer interval [0,0]. For k=1,…,n−1, enlarge the interval on the right when k is odd and on the left when k is even. From the new endpoint, sweep across k successive bonds inward. At bond j=0,…,k−1, swap with independent probability (k−j)/(k−j+1), otherwise hold.

The new card's chance of reaching j sites inward is (k−j+1)/(k+1). The first hold makes it stop, or it reaches the opposite end; all k+1 final positions have probability 1/(k+1). For each full coin pattern the old cards are deterministically rearranged into the remaining sites, so their conditional uniform order is preserved. Induct on k. This insertion principle is classical; see [Angel and Holroyd, Construction 2](https://arxiv.org/html/1802.05200#S2.SS1). Here the alternating endpoints enable the native compilation.

Let R=I∘K (a unit rotation). Expose logical bond (b,b+1) by carrying deterministic physical frame R^(−b), then use S or hold. To increment b apply I then K, and to decrement b apply K then I. The first bond needs no frame motion and consecutive bond indices are adjacent even across sweeps, because every new endpoint is next to the preceding sweep's end. The final rotation is deterministic and does not change uniformity. There are N=binom(n,2) swap-or-hold slots and 2(N−1) rotation slots in total. At n=100 this gives 14,848 slots. For n≡3 mod 4 all three native generators are odd, so exact uniformity at one deterministic non-lazy time is impossible.

## Reachable-support lower bound

Let ℓ be the ordinary shortest word length of a state and s its S count in a shortest word. If s≥1, gaps between successive S moves are nonempty. A one-letter gap must be K because SIS=I. Three consecutive one-letter gaps give SKSKSKS, replaceable by KSKSK since (SK)^6=1: SK consists of a 3-cycle and possibly disjoint transpositions. Hence among s−1 gaps at least floor((s−1)/3) have length at least two, giving ℓ≥(7s−6)/3. Moving all frame operations to the end of the word turns every S into one swap along the physical cycle. The sum of shorter-arc token displacements minimized over terminal dihedral frames, F*, satisfies F*≤2s, including s=0. Thus every state reached in t charged slots has F*≤6(t+2)/7, independently of the policy's information or randomization.

In any fixed frame the uniform deck has expected total displacement floor(n²/4), and transposing two placements changes it by at most n. The permutation exposure martingale has conditional mean range at most n by coupling two choices with that transposition. A downward deviation of c n² has probability exp(−Ω_c(n)); a union bound over the 2n frames gives F*=n²/4+o_P(n²). At t≤(7/24−δ)n² the reachable set therefore has vanishing uniform mass but probability one under the policy. Its event gives the TV lower bound. By translation, the fixed starting deck is immaterial.

## Verification and scope

**Negative control for implementations.** At n=3 the logical bond list is (0,1), (2,0), (0,1), with swap probabilities (1/2, 2/3, 1/2). Swapping the first two probabilities leaves the distribution of the number of swaps unchanged but gives endpoint masses 1/4, 1/4, 1/6, 1/6, 1/12, 1/12 instead of six masses of 1/6 (total variation 1/6). Exact replay of all eight coin patterns verifies both lists. Use this control to reject a test that checks only operation counts, and check the ordered bond–probability pairs in a port.


Independent exact-integer replay of the actual I/K/S-or-hold schedule assigned mass 1/n! to every one of the 46,230 final states across n=3–8. Generating every slot across n=3–160 gave 2,047,601 slots with all adjacent bonds and lengths matching. The all-size claims use the induction and the shortest-word argument, not extrapolation. This is separate from the [Θ(n³ log n) homogeneous-walk order](task7-mixing-tv-order.md), its leading constant and its cutoff profile.

The alternating-end construction and reachable-support argument originated in background research for this journal and were independently checked.
