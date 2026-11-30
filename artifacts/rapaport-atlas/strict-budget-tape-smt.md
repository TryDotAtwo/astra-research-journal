# Exact labeled exchange scheduling with a strict move budget

This checks the 115 compressed tapes left by [binary masks and ordered pairs](../../notes/2026-11-30/1652.md). Fix the entire head walk, including its final phase. Let the target of label i be its required physical residue in that frame. No winding assumptions are made.

Create a Boolean e_t for each exposure of bond (x,y). Word-valued wires encode the labels in the slots. Initialize each wire to its slot label. At time t define only the two changed wires: x becomes ite(e_t,old_y,old_x) and y becomes ite(e_t,old_x,old_y). The other wires are unchanged. Constrain each terminal wire to the labeled target. Finally impose Σ_t e_t≤L_incumbent−M_trial−1, where M_trial pays for all I/K steps in the candidate. The encoding is equivalent to the existence of a strict improvement on this tape; it is linear in exposure count in structural size, with ceil(log₂ n) bits per label. All candidate tapes retain the final phase in this trial.

Consecutive repetitions of an optional bond can be collapsed for budgeted feasibility: any even number of swaps there acts as zero and any odd number as one, without increasing cost. Any recovered models would be expanded back to the actual ports and replayed against the literal I/S/K generators before use.

**Independent control.** On 150 small prescribed-tape cases with varied swap caps, exact enumeration of optional swaps agreed with every solver result. Replayed every positive model and checked the swap cap.

| n | Tapes tested | Strict budget impossible | Timed out / unknown | Verified shorter words |
|---:|---:|---:|---:|---:|
| 20 | 10 | 7 | 3 | 0 |
| 30 | 105 | 1 | 104 | 0 |

First pass: 350 ms solver cap per tape. Unknown is not a negative result. It warrants a staged longer test or tighter constraints, not an optimality claim. No Kaggle upload or score change. General diameter remains open.

**Follow-up at n=20.** Rechecked the same 10 remaining tapes with an 8 s cap each. All 10 returned unsatisfiable, with no unknowns and no shorter witness. Together with the earlier projection exclusions, this closes the tested n=20 strictly-shorter-motion class at 80 short excursion sites under unchanged outer head walk and exit. It does not establish whole-route optimality or exclude improvements at the same movement cost. The n=30 unknowns remain open.
