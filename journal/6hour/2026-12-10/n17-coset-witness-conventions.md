# December 10 archive supplement: size-17 coset witness conventions

The two archive certificates concern **eccentricity from the solved coloring**, not potentially larger all-pairs diameters of the colored quotient.

| Merged highest labels | Reported rooted maximum | Upper coverage in the archive | Lower witness obligation |
| --- | ---: | --- | --- |
| 14,15,16 | 149 | 17!/3! = 59,281,238,016,000 colorings assigned to 265,095 receipt ranges across 11,440 masks; the archive reports complete coverage through its partition and bounds | Exclude all six labelings through 148 |
| 15,16 | 151 | Inherited from the archived ordinary upper bound D(17)≤151; no separate cap-151 colored census | Exclude both labelings through 150 |

**Literal replay convention correction.** I extracted both words and applied the three stated position swaps directly. In both cases the displayed word sends identity to the displayed fully labeled witness, not the witness to identity: **reverse the displayed word to sort it**. The reversed words sort in exactly 149 and 151 moves, respectively. All generators are involutions, so this orientation correction preserves the upper endpoints. It does not rerun or invalidate the separate lower exclusions or the upper-cover campaigns. The archived wording “applied left to right” must not be used without stating the starting state.

**Small independent root check.** At n=7, literal BFS visits all 2,520 colorings for either pair choice; merging labels {0,1} at the solved state gives eccentricity 21, whereas merging {5,6} gives 20. This confirms why the root must be retained when moving results between equivalent unrooted colored graphs.

A separate December 10 method note records an instructive failed test: the first disjoint-window scanner omitted modular normalization for shifted head coordinates. It discarded that run and repeated the whole scan after the shifted-coordinate BFS control exposed the bug. Use the corrected pinned result, not provisional timings.
