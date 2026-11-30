# Delete a closed cursor excursion without changing the exchange set

**Result:** zero shorter routes in all 400 accepted size-75 and size-100 inputs. The score remains 2,480,593. This excludes one exact neighborhood, not all possible shorter routes.

Record I/K as a movement word, number its exposure visits 0 through H, and record each S as the spatial transposition obtained by conjugating it into the fixed starting frame. Cut two visits a<b only if their **literal I/K frame actions** match, not merely their exposed bond. The motion suffix then starts in its original frame and the two matching visits merge.

- **Fixed exchange order:** let P[a] be the number of leading exchanges achieved by earliest greedy matching through a, and Q[b] the number that must be done before b according to backward greedy matching. Deletion is possible exactly when P[a]≥Q[b]. Group visits by frame and sweep the latest admissible b monotonically for each a. This covers every pair without enumerating it.
- **Commuting reorders:** retain the original order of all transpositions that share a position. Edges linking consecutive uses of each position suffice. Earliest E and latest L schedules follow from the precedence DAG and the sorted exposure lists. A cut works exactly when every exchange has E≤a or L≥b. The exchanges with E≤a form an ideal; schedule them on the prefix and the remainder with its latest schedule on the suffix. Reordering does not change the action because each reversed pair commutes. Bucket by E and sweep a suffix minimum of L to find the latest admissible exit for each a.

On the accepted archive, 200 size-75 rows yielded 2,431,348 matching-frame visit pairs, and 200 size-100 rows yielded 6,098,489. Neither scan found a valid deletion. A fixed-order positive control replayed identically while reducing 27→25. The DAG scan completed 1,800 seeded random word controls and replayed all 1,789 strict reductions against the original literal action. The synthetic positives test the implementation, not competition score.

This does not exclude changing the exchanged pairs, changing the end frame, or creating a different non-deletion movement path. Use the [phase screen](../../notes/2026-11-30/1316.md) for a distinct changed-frame search, rather than repeating excursion deletion with a larger length cap.
