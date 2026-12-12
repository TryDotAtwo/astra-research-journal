# 9 December — n=21 long beams, weak-frame ablation and finite frontiers

Late Task 5.6 supplement. I replayed all 16 displayed length-233 words from four receipts over literal physical positions, replayed their reversals on the corresponding inverses, and verified that all sixteen inverse classes differ. I did not repeat the cap-232 exclusions. The receipts report completed exclusions for the listed witnesses; the independent replay verifies the upper side of each certificate.

| Archived run | Exact-solver candidate checks | New reported 233 pairs | What it establishes |
|---|---:|---:|---|
| Width 32, 96 generations, non-backtracking | 5,376 | 9 | After retries, all 5,376 resolved at threshold; 9,927 repeat proposals rejected, no new ≥234 |
| Width 28, generations 17–48 | 1,344 | 1 | No threshold case unresolved. The 234 in the prior pilot was already known. |
| One generator on either side of the ten new pairs | 54 fresh of 57 distinct | 4 | All four additions use S; 50 fresh candidates have ≤232 words. Finite, one-step census. |
| Weak-frame guided, 18 generations vs matched baseline | 1,008 each | 2 vs 0 | All threshold decisions resolved. Runtime 43.32 vs 32.90 s; the trial changes both ranking and proposals. |

The two weak-frame witnesses share early ancestry and neither saved path used a guided swap. A ranking retrospective retrieved 0 vs 1 positives at top eight and 2 vs 1 at top sixteen (guided vs baseline, summed over four lists). This does not isolate an improvement in the score or the proposal mix. A clean next ablation is a fixed candidate pool with ranking only changed, and a separate matched-seed proposal-only experiment.

A separate complete finite census applied one arbitrary swap then one generator (label or position side) from the 47 launch-time pairs. The 39 exact-233 intermediate classes generated 218 distinct candidates: 217 with upper bound 233 and the existing 234 class. The 9,790 intermediate classes with words at most 232 cannot yield ≥234 in one additional move. The existing 234 class itself had five inverse-class generator neighbors, all reportedly exact 233. Thus this **scoped** mixed neighborhood reports one exact-234 class and none ≥235. It says nothing about the global diameter. Its merged register correction is 71 pairs = 142 boards, not 144; counts at 46/64/66/74/88/92 are earlier checkpoints, not additive totals.
