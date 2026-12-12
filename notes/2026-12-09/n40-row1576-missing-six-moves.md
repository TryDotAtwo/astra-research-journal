# 9 December — reconstructing the row 1576 witness

Late archive supplement for Task 9, ordinary Rapaport M2. The readable row-1576 note gives a full size-40 board, an advertised word length of 770 and the reported interval [764,770]. Its printed word is actually **764 letters**. I replayed it under literal physical S/I/K position swaps: it never sorts the board.

**Repair:** after the first 17 letters (`KSKIKISKISKISKSKI`), insert `SKIKSK`, leaving every printed letter intact. The repaired word has 770 letters and sorts for the first time at step 770.

To check the missing-block hypothesis, I replayed every prefix from the board and every suffix backward from the identity. At each of the 765 splits I tested the intervening permutation against the complete radius-six dictionary (84 distinct permutations). There is no single contiguous insertion of length at most five that repairs the printed word. The 29 successful radius-six insertion descriptions all give the same repaired word. This proves neither that the edit matches the stored original nor that 770 is globally shortest. It independently restores the upper bound. The lower endpoint remains the previously **reported** 764; the note does not show complete cap-769 exclusion.

Two companion notes cover rows 1404, 1412, 1515, 1521, 1555, 1587 and 1401, 1486, 1494, 1506, 1516. They describe prior incumbent replays, not new lower-bound certificates. Absence of a sorting prefix is not geodesicity, and no interval in either companion note is promoted here.
