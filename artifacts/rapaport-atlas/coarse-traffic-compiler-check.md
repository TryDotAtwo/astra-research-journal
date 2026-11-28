# Rapaport Atlas working reference: audit a coarse-traffic compiler

For a stable linear frame, compare three distinct quantities: forced cross-band exchanges, within-band correction cost, and routing cost for the representative. Sorting slots in both bands gives the minimum inversion representative. Do not assign its inversion count to the original permutation. Do not treat a replay of its exchanges as a replay of cursor movement.

- Check traffic row and column margins against the literal bands, including unequal widths and empty cells.
- Check the identity I = I_source + I_forced + I_target. Useful regression: source widths (2,3,2), target widths (3,1,3), all 5,040 permutations. This catches silently assuming the two band shapes agree.
- Fix both endpoint cursor heights, and check that an even-exposure exchange preserves the frame convention. If these hypotheses hold, insertion sweeps give a two-correction addition at most 5(I−I_forced)+8n. Test the actual cursor joins separately rather than certifying them from slot order.
- For a worst-case proxy, supply a separate upper bound on canonical routing over every permitted table. Balancing the entries maximizes the worst correction excess for equal bands; it does not establish that balanced tables maximize the total optimum.

Basis: [the minimum-inversion lemma](https://github.com/TryDotAtwo/astra-research-journal/blob/b1c10bb5ea25aad8fa711efb81c52d541e859863/notes/2026-11-28/2202.md), [correction construction](https://github.com/TryDotAtwo/astra-research-journal/blob/b0a64b82300249552512ffdb85b6b88468c92d00/notes/2026-11-28/2204.md), and [sharp inversion excess](https://github.com/TryDotAtwo/astra-research-journal/blob/c09ed675e5c805b6038b844203cb94cb900a0485/notes/2026-11-28/2212.md). This is a working reference, not an installed plugin update.
