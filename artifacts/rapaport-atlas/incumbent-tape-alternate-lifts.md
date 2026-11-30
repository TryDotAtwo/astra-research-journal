# Changing windings while leaving the head tape fixed

This reverses the intervention in the [excursion deletion trial](periodic-fixed-lift-excursion-test.md). Keep the complete incumbent I/K tape and final phase. Redistribute the winding choices among individual labels while keeping the same terminal permutation, and use the [exact periodic comparator](../../notes/2026-11-30/1522.md) to reselect all S sites.

For each token choose displacement r_i or r_i−n, where r_i is its residue in [0,n−1]. Balance requires exactly k=Σr_i/n negative representatives. Try the k largest residues, then single exchanges within four positions on each side of that cutoff. Where the incumbent is itself in this binary class, also consider up to four chosen labels with the smallest residues exchanged with up to four unchosen labels with the largest residues. Skip the incumbent and duplicates. Skip candidates whose half-displacement sum already reaches the incumbent S count; they cannot strictly improve the word with I/K fixed.

| Size | Distinct candidates tested | Feasible on the tape |
|---:|---:|---:|
| 15 | 729 | 0 |
| 16 | 1,032 | 0 |
| 20 | 2,653 | 0 |
| 25 | 3,155 | 0 |
| 30, 35, 40, 45, 50, 75, 100 | 3,200 each | 0 |

Total: 29,969 candidate lifts assessed across 2,200 official rows. No shorter solution or upload. The result only excludes these lifts on their original head tapes. It does not show that the incumbent lift is unique. Both single interventions (changing a small selection of lifts with unchanged motions, or deleting tested excursions with unchanged lift) failed. A different experiment should change the exposure sequence and lift together, or derive a certificate that every lift fails a given tape. Do not interpret either negative experiment as an optimality certificate.
