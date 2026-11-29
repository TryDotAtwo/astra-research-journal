# Cap-margin parity gate

Use the signed-head chart on a ring of length n: a physical state consists of the rail label arrangement and a head coordinate modulo 2n. A movement changes head parity and leaves rail labels in place; an exchange leaves the head fixed and swaps two rail labels. For fixed full-chart endpoints, movement count modulo 2 is the difference of the two head parities, and exchange count modulo 2 is the relative rail permutation sign. Hence literal legal words with the same full-chart endpoints have the same length parity. An endpoint target that permits a different terminal chart must be checked separately.

Decision rule: bucket obligations by clearance needed before picking a replacement budget. Do not propose a one-letter shortening when the full endpoints are fixed. A proved two-letter shortening can close margins +1 and +2 only for the obligations where it applies. Do not claim removal merely from a target-clearance histogram.

Controls: on a ring of 4, the positive and negative unit head moves have the same head parity effect; a full 8-step head loop has even length; two exchanges at the same bond give the identity at the same head and cost two. The all-endpoint word parity is not implied by the rail permutation sign alone: one movement preserves the rail permutation and changes the head parity.

Example: the [independent n=16 margin check](../../notes/2026-11-29/1004.md) places 69.45% of weighted open obligations in +1/+2. This guides a test; it is not a coverage gain. Working copy, not an installed plugin update.
