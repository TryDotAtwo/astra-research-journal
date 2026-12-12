# Held-out rank tests at n=21 and movement-frame pilot at n=30

Archive supplement to December 9, 2026 notes at 15:54, 15:55 and 20:24 UTC. Ordinary S/I/K unit costs. No new exact distance was established by these pilots.

## n=21: count of surviving roots is a poor primary rank in this control

The fixed retrieval set had 109 inverse classes: 44 exact-233 controls, the held-out exact-234 witness and 64 classes with words of length 232. The 234 witness was included for retrieval only, not as a mutation seed.

| Score | Held-out 234 rank | Hard classes in top 16 | Hard classes in top 32 |
|---|---:|---:|---:|
| Circular displacement | 70–82 | 5 | 8 |
| Five weakest frames | 42–54 | 3 | 7 |
| Fewest inexpensive frame/head cases | 108 | 4 | 13 |
| Rounded common-winding lower bound | 9–30 | 16 | 30 |

The last ranking retrieved 30/45 (two thirds) of the recorded hard classes in its top 32. The 234 witness retained 158 cheap frame/head records but ranked near the bottom by their number. That count is taken before fixed-winding enumeration and is neither a lower certificate nor a time estimate.

The ranking-only ablation used identical mutation schedules and width 32 on two separately generated seed pools. The baseline and five-weak-frame arms each processed 672 checks per pool and reached 12 rounds. The cheap-count rank hit its 240 s time allowance after 244 checks in one pool and 105 in the other, during partial rounds 5 and 2. Across arms there were 4·672+244+105 = **3,037 checks**, not distinct classes. All checked targets were resolved within 232 after follow-ups; there was no rediscovery of 234, and no advantage in discoveries for weak-frame ranking alone. A prior guided search used a different mutation policy and is not evidence that changing rank alone helped. Keep the rounded lower bound as primary for this tested regime, with no universal performance claim.

## n=30: found shorter upper words rather than harder certificates

Ten exceptional inverse classes (20 physical arrays) initially had upper words of length 483; three separate unit-neighborhood classes had [481,482]. The pilot made 8,736 raw proposals, checked 77 initial candidates including a 64-candidate mutation shortlist, and ran eight published-candidate retries; a staged pass also checked the ten frame entries. Two 483 upper bounds fell to intervals [479,480] and [475,481]; the other eight remained open at 482. The two shorter words are already independently replayed in the [earlier audit](consistent-letter-count-and-residual-handoffs.md). In the strongest new sub-long case, 88 of 89 cap-480 roots had closed before the last root yielded the 480 word. A witness at 480 is not an exclusion at 479. The pilot confirmed previously known classes at 482 and 481, but no additional exact class at 480 or higher, and no improvement to the strongest verified 482 witness.
