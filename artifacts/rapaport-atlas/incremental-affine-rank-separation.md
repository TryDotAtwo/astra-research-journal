# Incremental affine rank separation for a fixed Rapaport M2 walk

This extends the [all-winding fixed-walk model](fixed-walk-all-windings.md). It accelerates exact separation of a *given integer window* against the walk's Demazure window, and can also compare two balanced windows for the walk-dominance test. It does not optimize the physical walk or by itself speed up a full integer solve.

## Update invariant

For rows i and residues p,q in 0,…,n−1, write the candidate window as aᵢ=rᵢ+n kᵢ. At the profile (p,q), set xᵢ=kᵢ+[i≤p]−[rᵢ<q], with yᵢ defined the same way for the reference window. The affine rank excess at threshold q+nt is F(t)=Σᵢ(xᵢ−t)₊−Σᵢ(yᵢ−t)₊. Since the balanced windows have the same sum of shifts and each residue occurs once, F is zero below all levels and above all levels. It is affine between consecutive levels. Compress the union of shift minus one, shift, and shift plus one from both windows, at most 6n thresholds.

Sweep the n×n profile grid in a snake, taking steps of one coordinate. Each step changes one entry in x and one entry in y, both by the same s in {−1,+1}. Moving p right increments the newly included position; moving q right decrements the outgoing residue, and moving q left increments the incoming residue. Inverse residue tables locate these entries. If Lₓ and Lᵧ are the lesser of each entry's old and new values, the two changes to F are signed prefixes through Lₓ and Lᵧ, respectively. They cancel on their common prefix. Thus add s to (Lᵧ,Lₓ] when Lₓ>Lᵧ, add −s to (Lₓ,Lᵧ] when Lᵧ>Lₓ, or do nothing when equal. A lazy range-add maximum tree gives the maximum and an attaining threshold. Direct initialization fits O(n²) work; total time is O(n² log n) and working space O(n), excluding any collection of emitted cuts.

At positive excess, take A={i:xᵢ>t}. Emit Σ over i in A of (kᵢ+[i≤p]−[rᵢ<q]−t) ≤ Σᵢ(yᵢ−t)₊. The left hand side is an affine lower bound on the candidate's positive-part sum for each k at the fixed physical residues. The returned violation is exact for the current k. Store (p,q,t), then form A from that profile; do not form it from the last profile of the snake.

## Checks and boundary

The background analysis recorded 16,800 comparisons and a generated-window separator-only benchmark. An independent Astra check used direct recomputation at every threshold on 360 different balanced window pairs at n=3–12: 23,220 full profiles matched and all 14,299 returned positive cut gaps agreed. This check used direct interval bookkeeping to isolate the arithmetic invariant; it is not a benchmark of the tree. Reported timings on 12 generated scans per size were 78→20 ms (n=30), 667→75 ms (n=60), and 3,226→207 ms (n=100), compared to cached fixed reference profiles in the earlier separator. No production timing is established.

Use a not-known-optimal Task 9 trace exposing every bond for the next comparison. First check that it actually admits more than one lift; full exposure alone is not sufficient. Measure separator and whole solver independently, then replay the selected physical word. A trace omitting a bond needs only the one-lift backward scheduler, not this comparator.
