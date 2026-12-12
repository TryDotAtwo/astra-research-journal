# Physical tripling period test and two local routing controls

Historical supplement to three December 9–10 source notes. Original S/I/K position swaps are unit-cost unless the text explicitly refers to cursor movement alone.

## Task 24: period 18 at n=65 is not settled

The noted frozen search excludes the whole cap 1979 under its root model and leaves odd **1981 ≤ L(65) ≤ 2001** for p[i]=3i mod 65 in physical positions. I independently replayed the archived 2,001-letter file on that target: it sorts and has counts S/I/K = 571/503/927. The downloaded-as-rendered file already has the forward sorting orientation; reversing it is not the sorting word for this target. The lower search was not rerun.

The recorded cap-1981 and cap-1983 survivors include unfinished time/state-limited jobs. Filters removed 343 subtrees in the 1983 inverse H=2 prefix pass, but left 201; the 1981 inverse H=6 pass removed 1,395, leaving 1,047. With fixed outer portions, 391 short and 38 of 69 larger windows exhausted without improving 2,001. None of these limited passes establishes the optimum.

The conditional relation for onset at 29 is L(65)=2 L(47)+A−385 with A=310 or 312 and candidate L(47) in {1030,1032,1034,1036,1038}. Intersecting with the verified upper yields:

- A=310: 1985, 1989, 1993, 1997, 2001.
- A=312: 1987, 1991, 1995, 1999. The 2003 cell would require L(47)=1038 and is contradicted by the 2001 witness.

The source's older sentence about overlapping the entire predicted union through 2003 reflects its pre-witness state: 2003 is no longer available. A word of length 1981 or 1983 would contradict this onset, but compatibility with the finite candidate sets is not a period proof.

## Task 9: fixed-trace local controls

- **Row 1290, size 35:** independently replayed the published 610-letter word and confirmed 178 swap events and terminal cursor position 32 on the 70-cycle. A two-face recurrence gives minimum movement 432 for this fixed ordered bond list and endpoint, exactly 610 with swaps. The source also reports checking 2,401 windows of 1–14 events, plus 2,513 directly exposed one- or two-braid alternatives, with order optimization and literal replay. No shortening. It does not cover braids first exposed by commuting swaps, larger windows, other terminal heads, or whole-word exclusion. Ordinary interval remains [608,610]; the 4,914-window search was not rerun here.
- **Dense versus sparse in the same interpreter:** the report's 9,824 controls for n=4–7 matched a head/visited-mask BFS. The sparse scan only considers endpoints and swap-exposure coordinates, plus a whole-cycle case; irrelevant endpoints of a feasible proper arc can be trimmed without worsening movement cost. On 3,000 synthetic queries per size, zero to six disjoint swaps, six interleaved CPython rounds reported median dense/sparse milliseconds 219.86/87.89 at n=16, 873.14/91.13 at n=80, and 4615.63/92.58 at n=400. This isolates representation in one interpreter, not a C++ comparison, not a Numba measurement, and not a speedup for the entire size-80 tripling search.
