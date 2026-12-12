# December 10 task-card supplement: benchmark row status and consistency controls

This is a dated reconciliation of the 2,473,761-move candidate, not an update to the later accepted 2,473,643 submission. The archived status review reports the following limits on possible improvements to that older candidate:

| Row | Candidate length | Reported certified interval | Maximum possible saving |
| --- | ---: | --- | ---: |
| 1238 | 607 | [605,607] | 2 |
| 1390 | 590 | [590,590] | 0 |
| 1427 | 751 | [747,751] | 4 |
| 1520 | 729 | [729,729] | 0 |
| 1544 | 754 | [753,754] | 1 |

The report supersedes the older [727,729] intermediate interval on row 1520: cap 728 had 80 unique exhausted descendants, two lower-bound discards, 77 splits and no pending leaves. Row 1544 was still open in revision 87, with 60 exhausted leaves, one lower-bound discard and five open leaves. I checked the distinctions in the dated report, not reran either search. A scan covering 7,449,489 single and bounded multi-braid proposals on 1,009 nonexact boards found no further savings, a negative result only for that neighborhood.

The finite size-9 check also quantifies the cost of making the integer-count lower bound consistent. Before closure, it beat the rational floor on 252,532 states, was exact on 792, and had 35,356 directed edges with jumps above one. The reported 1-Lipschitz closure reduced these to 243,138, 706 and zero, respectively, losing at most two moves of bound. Its maximum gain over the rational floor remained five. These are finite reproducibility controls, not timing or speedup claims for the benchmark sizes.
