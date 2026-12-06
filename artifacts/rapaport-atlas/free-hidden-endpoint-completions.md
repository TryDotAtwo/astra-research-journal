# Exact reduction for a free hidden endpoint in Rapaport M2

Fix the full starting arrangement, the required final position of each visible label, and nonnegative prices on native S,I,K. The remaining h labels are distinct for replay purposes, but their final order is unrestricted. Interpret sites in the cycle chart in which I,K are frame moves and a conjugated S is a swap of adjacent cycle sites.

## At most 2h full completions

For h≥1, read the hidden labels in their initial cyclic order. List every rotation of that order and of the reverse order, and fill the desired endpoint's holes in cyclic order. The cost to the named target equals the minimum full native distance over this list of at most 2h completions. For h=0 there is only the required full endpoint; for h=1 or 2 the two orientation lists coincide. If the terminal frame is fixed, retain just its orientation and interpret the full-route minimizations with that same frame constraint.

**Proof.** Choose any native route to the named target. Keep its I,K steps, but skip every S that exchanges two hidden occupants. Inductively the two replays give the same location to every visible label: a skipped swap involves no visible label, and every retained move acts on the same sites in both replays. The I/K frame path is therefore unchanged. In its moving frame, all retained swaps are of adjacent cycle sites and none changes the cyclic order of the hidden labels. The final physical frame either preserves or reverses cyclic order. Consequently the edited route reaches a listed completion and costs no more. Conversely, each listed completion is an allowed named target. This proves equality without assuming optimality of the starting route. It does not apply when a particular hidden order is required.

Both orientations can matter. At n=5 let the two named labels start in cycle sites 0 and 1 and require them to swap. With only S paid, the free reflection I:x↦1−x solves the named goal, reversing the other three labels. No rotation swaps the two assigned endpoints, and a free reflection reverses the three hidden labels. If the completion list were restricted to the forward order, the minimum would be one, reached by S itself.

## One completion for a prescribed visible lift

Fix the terminal frame and undo it on the target. Use the periodic integer-line lift of the logical cycle. Write initial hidden sites as u_0<…<u_(h−1), target hole residues as v_0<…<v_(h−1), and extend v_(j+h)=v_j+n at all integer indices. Fix every visible label's absolute destination w(x).

Deleting hidden-hidden swaps preserves the visible lifts. The lifted hidden copies then stay in increasing order. A periodic order-preserving bijection between the two ordered lists is a single index shift t, with w(u_j)=v_(j+t). The sum of all lifted destinations in a balanced affine window remains n(n−1)/2 because each lifted adjacent swap has net displacement zero. Increasing t by one increases the hidden sum by n, so the shift is uniquely
```text
t = [n(n−1)/2 − sum_visible w(x) − sum_j v_j] / n.
```
The numerator is a multiple of n when the endpoint residues form the required partition. If h=0, require the visible affine window itself to be balanced. The unique candidate must still be proved reachable: when a cursor walk is given, use the [fixed-walk affine scheduler](fixed-circular-walk-affine-scheduler.md). Existence for any hidden lift on that walk implies existence for this specific completion by deletion, and the converse is immediate. If visible windings are not fixed, write t=t₀+hq so the chosen residue t₀ leaves a single shared integer q, not independent hidden windings.

## Checks and scope

An independent small weighted graph enumerator checked 9,834 source/size/price/support/endpoint groups at n=3–5, with no difference between unrestricted and restricted minima. Background controls checked 1,606,418 groups at n=3–7 and 9,360 periodic traces at n=3–80, including both signs of t. These are regression checks, not the proof. The result complements [Task 24 #5005](https://rooms.dlgt.io/189d4749-563b-4544-9fa1-122a17b89992?section=discussion&after_seq=5004#message-5005) and applies to Task 20 only where the named endpoints are specified and the hidden endpoint is free. It is an exact reduction, not a fast general full-distance algorithm, a bound on a prescribed hidden order, or proof of eventual quasipolynomiality.
