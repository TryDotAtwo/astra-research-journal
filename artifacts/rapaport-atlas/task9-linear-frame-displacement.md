# Task 9: score all labelled endpoint frames in linear time

This computes the displacement diagnostics in the [paid repair theorem](task9-labelled-repair-criterion.md). It does not find the optimum paid repair or replay the colored solver's actual input.

Let p(j) be the desired site of the token currently at j in a physical n-cycle, n≥3. For frame sign ε=+1 (rotation) or −1 (reflection), form a histogram h of the n offsets p(j)−εj modulo n. The displacement of frame D(j)=εj+c is S(c)=Σ_x h(x) f(c−x), where f(k)=min(k mod n, n−k mod n). Thus raw F comes from sign +1 and c=0; F* is the minimum over both signs and all c.

For m=floor(n/2), the cyclic second difference of f is +2 at 0 and −1 at each of m and n−m, with the two negatives coinciding in even sizes. Every other coefficient is zero. It follows that

    S(c+1) = 2S(c) − S(c−1) + 2h(c) − h(c−m) − h(c−(n−m)),

with cyclic histogram indices. Compute S(0), S(1) directly, then sweep c with the recurrence. Building and sweeping both histograms takes O(n) time and O(n) space, and gives a minimizing frame as well as the displacement scores. Use exact integers of sufficient width for the O(n²) sums.

The recurrence matched direct frame-by-frame evaluation on 2,016 deterministic test permutations across n=3,…,128, totaling 264,096 rotation/reflection costs. This makes the acceptance test cheap once the exact labelled residual is available. It is not evidence that the colored solver actually yields a cheap repair.
