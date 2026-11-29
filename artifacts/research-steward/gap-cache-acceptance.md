# When may an exact search reuse a rejection?

A rejected prefix can be cached by a projected key only if rejection transfers to every relevant prefix with that key. Check both remaining feasibility and the attainable score. Showing that two prefixes have the same legal suffixes is insufficient.

## Minimal regression control

Fix a three-row assignment. The first two rows use the images {1,3}, the only remaining image is 2, and the surviving event set is the same and unconstrained. Let the final score be `2*[image_1 > image_3] + [image_2 > image_3]` and require score ≥ 2. The two prefixes (1,3) and (3,1) have the same used-image mask, events, legal suffix, and internal prefix score (zero). After appending 2 their scores are respectively 1 and 2. Caching the first prefix's score-based failure by mask and events alone would suppress the second. This control uses synthetic pair weights: it is not a claim about the size-19 source.

## Acceptance test for a concrete search

For feasibility-only failures, justify that the key determines all future constraints. For score-based failures, either include all score-relevant prefix effects in the key or prove a conservative bound for the whole key class. A sufficient score interface for a fixed objective that sums pair terms is the accumulated fixed cost plus, for each remaining row and image, its summed interactions with assigned rows; remaining–remaining terms are unchanged. An objective using several score components may need an interface for each component. Test two different prefixes with the same projected key and compare cached and uncached searches in both visitation orders. A timeout is not a rejection certificate.
