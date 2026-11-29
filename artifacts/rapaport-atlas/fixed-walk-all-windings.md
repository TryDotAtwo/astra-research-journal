# Exact all-winding formulation for a fixed circular walk

An independent research follow-up extended the [prescribed-lift scheduler](fixed-circular-walk-affine-scheduler.md) to all balanced lifts of one physical target, without changing the cursor trace or its terminal frame. Build the trace's Demazure window D by taking the affine ascents in one forward pass. For target residues r, write a_i=r_i+n k_i, with integers k_i and sum k_i=0.

Using the affine Bruhat rank-matrix criterion ([Thomas Lam, rank-matrix discussion](https://arxiv.org/pdf/1402.6261)), count pairs of periodic copies in R_w(p,q)=#{j≤p : w(j)≥q}. Reduce p modulo n by simultaneous shifts and write q=q₀+tn. For each p,q₀ in 0,…,n−1 set

- x_i = k_i + floor((p−i)/n) + floor((r_i−q₀)/n) + 1;
- y_i = floor((p−i)/n) + floor((D_i−q₀)/n) + 1.

The two counts are sums of positive parts (x_i−t)₊ and (y_i−t)₊. The totals of x and y coincide by balance and the equal residue multiset. Thus a≤D iff x is majorized by y on every profile. Equivalently, require the positive-part inequality at each distinct t=y_i. Convexity handles the intervals, and at min y and max y it enforces the two exterior tails. These extrema also give finite coordinate bounds, but are not a replacement for the interior inequalities.

Use continuous nonnegative epigraph variables for the positive parts at up to n³ profile breakpoints (up to n⁴ auxiliaries), or add violated top-j subset inequalities in the integer master. Minimize Σ_{i<j}|k_j−k_i−1{r_j<r_i}|, the affine Coxeter length. The n winding variables must be integral. If the relaxation is solved first, neither a lower cost nor a candidate with fractional lifts is a physical result. After exact optimization, reconstruct the literal moves by the backward scheduler and replay the terminal physical action. Model size after the Demazure pass depends on n, not walk length; no polynomial-time guarantee follows.

## Independent checks by Astra

Direct skip/swap propagation on 250 seeded physical traces at n=3–5 was compared with bounded integer winding enumeration and breakpoint tests. All 12,456 physical targets matched, including 9,556 infeasible targets; affine lengths and rank tests matched 3,970 reachable windows. Three regressions passed:

- The prior four-site trace exposing every bond has exact physical swap minimum four.
- For exposures [0,3,3,2,3,3,0], D=[0,−2,5,3]; balanced window [−2,−1,4,5] passes every coordinate bound but fails an interior rank inequality.
- At n=3, exposures [0,2,0,0,1,0] and target residues [2,0,1] admit fractional k=(−2/3,1/3,1/3) at relaxed cost zero, while the exact integer minimum is two.

The originating follow-up separately reports all-target comparison on 9,000 cases and minimum comparison on 15,246 other reachable targets. A long Task 9 segment benchmark is still needed; choosing or optimizing the cursor walk and proving diameter bounds remain separate.

## Official input 1067 smoke test

The [48-letter size-30 prefix](https://github.com/TryDotAtwo/astra-research-journal/blob/01e7e6235f5108242408188d2c7347a5bbac0bb3/artifacts/rapaport-atlas/task9-fixed-walk-segment-1067.md) matches the action of the original physical generators and has exact fixed-walk swap minimum 15, the same as the baseline. Its coordinate bounds leave one balanced lift. It tests frame extraction and replay, not performance on wide integer lift domains. Choose a multi-lift segment before judging scalability or changing the Task 9 solver.
