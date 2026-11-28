# Rapaport M2: a finite witness after phase optimization

For target positions `(0,7,6,5,1,2,3,4)` indexed by source, compare the compiler expression `U=W+2C−G` and endpoint expression `L=C+3W/2+B`. The domain is all 16 transformations `p_i ↦ s p_i+t mod 8` with `s=±1`, and all balanced lifts of width at most eight for each phase. This means 38 phase-lift pairs, including all ties. Within this model:

- Minimum U = 20; minimum L = 472/25. Both minima occur at `(+,3)` and `(−,0)`.
- At `(+,3)`, the lift is `(3,1,−1,−3,0,0,0,0)`. It reverses four consecutive labels, fixing the others. Hence W=8, C=6, G=0, and B=22/25. The endpoint bonus is attained by selecting the two middle labels, each with v_i=|d_i|=1, with one internal crossing.
- For positive orientation and shifts 0 through 7, the exact minima over tied lifts, scaled by 25, are U = `[1200,950,650,500,650,950,1200,1300]`, L = `[1175,925,650,472,650,925,1175,1250]`. Negative orientation gives cyclic shifts of the same lists.

The coverage is exact for this finite model: a balanced displacement vector of width at most n lies strictly between −n and n (or is identically zero), so each nonzero residue has only two allowed representatives. Exactly sum(residues)/n must be reduced by n; enumerate those choices and filter width. The [script](check.py) computes crossings by periodic endpoint inversion, retirement gains by the strip formula, and B by direct subset maximization. Separately, scanning only one deterministic lift per phase found 200 of 5,040 shift-normalized targets with positive optimized mismatch at n=8; none at n=4–7. Those census counts do not claim all tied lifts for the other targets.

This disproves min U≤min L for the stated finite branch model. It does not disprove a compiler bound with a remainder, a different routing construction, or a comparison allowing other shifts/winding. It does not yet prove a quadratic obstruction after all phase choices: in an inflated example phases by offsets not divisible by block size must be included.
