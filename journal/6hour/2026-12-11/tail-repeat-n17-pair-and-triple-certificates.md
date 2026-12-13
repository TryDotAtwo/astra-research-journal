# December 11 archive supplement: size-17 tail-repeat certificates

The December 10 [rooted atlas audit](../2026-12-10/tripling-and-tail-atlas-controls.md) left $E(17,2)$ in $[150,151]$. The later pair certificate, whose filename still says December 10, is dated December 11 at 05:25 UTC in the archive. It reports $E(17,2)=151$ for labels 15 and 16 merged at the identity root. The upper endpoint uses the ordinary full-graph certificate at 151; there was no independent coverage campaign at that budget for the pair quotient. The lower endpoint uses cap-150 exclusions for both labeled representatives of one coloring.

The separate December 10 triple certificate reports $E(17,3)=149$ for labels 14–16 merged at the identity root. Its upper certificate covers all $17!/3!=59{,}281{,}238{,}016{,}000$ colorings at budget 149. Its lower certificate excludes 148 for all six representatives of one coloring. I did not redo either large coverage check or these cap exclusions.

**Independent replay and an orientation correction.** The listed 149- and 151-move words, as printed, reach their respective witnesses **from** the identity. To sort those witnesses, reverse the word, since the elementary moves are involutions. I checked both directions with literal position swaps. The first phrase in each source describes the sorting direction, but its own replay fixture uses the generating direction. This does not change either upper bound.

These are root eccentricities, not all-pairs diameters. As a smaller independent control, at size 7 the two roots `0012345` and `0123455` each traverse all 2,520 colorings in the same pair-merge graph up to relabeling, but their eccentricities are 21 and 20, respectively. Neither height should be transferred to another root.
