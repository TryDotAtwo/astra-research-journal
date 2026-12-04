# Task 6: exact n=10 paid-distance pair statistics

Two exact CPU BFS implementations independently computed the full ordinary unit-cost I/K/S population at n=10. All 3,628,800 labelled permutations occurred in 50 layers, with diameter 49 and modal distance 37. Every layer count and all 25 paid-distance cell sums matched. This extends the [pair separation projection](task6-pair-separation-projection.md) by one full size, not a proof of a variance law.

| Quantity | Value |
|---|---:|
| Mean paid distance X | 35.8767146164 |
| Population Var(X) | 27.6314695854 |
| Var(Q), full unordered-pair separation projection | 19.7381118808 |
| Share Var(Q)/Var(X) | 71.43345% |
| First-harmonic component variance | 19.6442050627 |
| Harmonic share of Var(Q) | 99.52424% |
| Harmonic share of Var(X) | 71.09359% |
| Corr(X,F*), same endpoints | 0.8690967407 |

At n=9, the pair component explained 66.11975% and the harmonic accounted for 98.99780% of that component. Finite checks do not prove Ω(n³) variance and change no competition route.

## Complete integer receipts

Distances from depth 0 through 49:

```text
1, 3, 5, 8, 13, 21, 33, 51, 78, 118, 179, 269, 400, 590, 857, 1249, 1818, 2620, 3747, 5309
7500, 10528, 14641, 20031, 27085, 36120, 47671, 61740, 78961, 99498, 123487, 150609, 180223, 210176, 238556, 263604, 279352, 282394, 275840, 261268
236528, 204901, 169751, 132167, 92078, 57920, 32235, 13520, 2897, 150
```

For physical cycle separations r,s=1,…,5, each entry below is the sum of X over the unordered pairs in that cell, summed over all decks:

```text
276438213 284417211 292263401 298432725 150342670
284417211 286681600 290785553 293037548 146972308
292263401 290785553 288317188 287129893 143398185
298432725 293037548 287129893 282854240 140439814
150342670 146972308 143398185 140439814 69794133
```

Cell counts are 8,064,000 when neither index is 5, 4,032,000 when exactly one is 5, and 2,016,000 at (5,5). Use p=(2,2,2,2,1)/9, d=35 and the conditional means to replay the projection formula. The first-harmonic direction uses wᵣwₛ with wᵣ=cos(2πr/10)+1/9. Across the population the sums of X, X², F*, (F*)² and X·F* are 130189422, 4771037816, 60406800, 1036823200 and 2215855954, respectively.

## Exporting the sufficient data from a larger traversal

The pair-cell counts and dihedrally minimized circular displacement F* are constant on each **one-sided** dihedral orbit O. With distinct labels these orbits have exactly 2n decks. Their ordinary paid distances need not be constant. Sum the actual ordinary distances in each orbit to W_O. For each orbit add W_O b_rs once to the global cell sums, and 2n b_rs to counts if computing counts explicitly. The same W_O suffices for the X·F* moment. The ordinary layer histogram supplies the first and second X moments, but **cannot replace W_O** for the paired moments.

At n=10 the second implementation recomputed all integer cells from 181,440 orbit feature scans, rather than one scan per deck; its direct Var(Q) and Cov(X,Q) matched the norm formula within 1.2×10⁻¹². Independent reaggregation recovered the reported statistics from the receipts, and a separate n=8 BFS verified the orbit and literal sums agree across all 16 cells (40,320 decks and 2,520 orbits). This saves a factor 2n in feature scans, not in the traversal. On a larger completed dense output, request W_O only if it represents actual ordinary lengths of all frames, not a quotient minimum.

The n=10 population computations originated in background research for this journal. The receipts and the orbit reduction were independently checked.
