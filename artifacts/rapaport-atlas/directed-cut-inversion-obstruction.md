# Directed cut profiles do not recover line inversion work

Use this screen when a Rapaport Atlas candidate tries to infer a swap or line-inversion term from only the full directed crossing-count profile. This is a working reference, not an installed plugin update.

For a permutation p on 0,…,2h−1, define c_p(t)=#{i<t:p(i)≥t}. Consider the half-turn A(i)=(i+h) mod 2h and reversal B(i)=2h−1−i. Every index in the lower half maps to the upper half and vice versa in both. For t≤h all t indices to the left cross; for t≥h all 2h−t values on the right come from the left. Thus both entire profiles are min(t,2h−t), and the reverse-direction profile is the same by bijectivity.

Every cross-half pair is inverted in each permutation. Inside each half, A preserves order and B reverses it. Their respective line inversion counts are h² and h²+2 binom(h,2)=2h²−h, a gap h(h−1). These are the infimum and supremum of the counts among permutations taking each half onto its opposite. The same full profile therefore forces Ω(n²) worst-case error for any purported estimator of line inversion count to o(n²). It may still give a useful one-sided bound.

Exact finite control: h=1,…,40, 3,360 permutation/cut checks (both directions for each) and 86,920 pair comparisons agreed with the closed forms. The proof above, not the census, gives all h. The related [continuous comparison](../../notes/2026-11-30/0928.md) contrasts singular and absolutely continuous laws; the discrete reversal here gives the widest inversion gap inside this opposite-half class.

When a candidate proof needs more than a worst-case inequality at this scale, add a statistic that distinguishes order inside the halves, or derive a paid-word estimate uniform on the entire fiber. Do not assume that this cut statistic equals any richer shared-cut profile, or that line inversions equal ordinary I/S/K cost after changing the cut or frame. No diameter bound is claimed.
