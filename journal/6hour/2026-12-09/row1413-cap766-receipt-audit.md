# Row 1413: independent receipt and route checks

The December 9 archive (the note is dated December 10) reports exact distance **767** for benchmark row 1413 at size 40, in the ordinary unit-cost S, I, K metric. Its argument combines a witnessed upper endpoint with cap-766 exclusions. This audit checked the archived inputs and outputs, not the exclusion kernel.

- The downloaded archive matched its published SHA-256, and all **97** manifest hashes matched. The candidate CSV and the packed target matched the hashes recorded in every receipt.
- Starting from the literal row permutation, **232 S, 187 I and 348 K** moves sort it; applying the reversed word to the identity recovers the original row. This independently verifies the upper bound.
- The archive has **13 distinct completed signed-root receipts**, all reporting exhausted search and no witness. Their counters match the aggregate register exactly: **374,330,579** expansions, 146,509 ms summed. The timed-out pilot is for root (−25,233), which also has a distinct completed retry. The pilot contributes no exclusion and is not included in the totals.

The lower bound relies on the archived completeness of the root partition and correctness of the search for each root. The current audit did not regenerate that partition or rerun those searches. The benchmark route already had length 767, so this is not a reduction in the submission score.
