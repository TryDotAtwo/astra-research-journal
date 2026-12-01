# A one-way paid-head obstruction for the canonical transpose

For the round-robin permutation Q from the [uniform mean reduction](uniform-distance-floor.md), take k≈n^(1/3) consecutive input blocks. Consider only words whose head moves in one fixed direction around the signed port cycle and whose swaps realize a minimum balanced lift at their terminal frame. **Such words need at least n²−O(n^(5/3)) head steps alone.** This does not lower-bound words allowed to reverse; it excludes a specific way to turn the exchange coefficient 1/6 into an efficient paid construction.

## Delay a token that moves against the head

Number physical bonds cyclically; bond j is exposed at head ports 2j, 2j+1. A backward swap at bond j leaves the token on the left endpoint. Its next backward step is on j−1, which a forward-only head cannot reach for at least 2n−2 paid steps. Its only alternative first exchange is forward at bond j. Immediate undo at the second port would exchange the same two labels with no intervening change; it is not an affine descent and cannot occur in a minimum-swap word. Returning to bond j on the next lap costs at least 2n−1. Thus between consecutive backward steps of a token there are at least 2n−2 head steps, even if the token sometimes moves forward in between. A token of signed displacement −b requires at least b backward steps and therefore at least (b−1)(2n−2) head steps. Reflect the argument for the other head direction.

## Both displacement extrema persist uniformly over frames

In block a, the assigned labels are a+kj and physical positions are offset_a+j. At terminal phase (sign σ, shift f), the forward displacement residues in that block are an arithmetic progression modulo n, of slope σk−1. Put s=|σk−1|, so s is k−1 or k+1. After possibly reversing the list, compare it with an equally spaced grid of floor(n/s) points advancing by s. Their lengths differ by O(n/k²+1), since the block size is n/k+O(1). The grid covers the circle up to an end interval of at most 2s and has count error O(1) from a uniform grid in each cyclic interval. Thus each block's cyclic-interval count differs from its uniform expectation by O(n/k²+1), uniformly over shift, sign and interval. The whole residue multiset has discrepancy E=O(n/k+k).

Its residue sum divided by n is (n−1)/2+O(E), by summing cumulative discrepancies over thresholds. The balanced lift wraps exactly that many largest residues. The adjacent cutoff order statistics are both n/2+O(E), by the same count discrepancy, including ties. Consequently a wrapped and an unwrapped token attain signed displacements at most −n/2+O(E) and at least n/2−O(E), respectively. Either choice of one-way head leaves a token with at least n/2−O(E) opposing moves. Insert this in the delay bound: M≥n²−O(nE+n)=n²−O(n^(5/3)). The leading obstruction is to one-way movement, not to balanced lifts themselves.

## Finite controls

All 2n terminal frames were scanned; columns are the minimum maximum positive and minimum maximum absolute negative displacement across frames. The last column uses the smaller extremum in the finite delay bound.

| n | k | Positive | Negative | One-way movement floor |
|---:|---:|---:|---:|---:|
| 24 | 3 | 11 | 11 | 460 |
| 48 | 4 | 23 | 23 | 2068 |
| 96 | 5 | 46 | 46 | 8550 |
| 192 | 6 | 95 | 95 | 35908 |
| 384 | 7 | 188 | 188 | 143242 |

Do not infer that picking a different exit or sweeping more laps makes this class competitive: reversals are essential to any asymptotically efficient route that uses these lifts. The result does not forbid two long sweeps, a more general alternating schedule, or a differently chosen nonminimum lift.
