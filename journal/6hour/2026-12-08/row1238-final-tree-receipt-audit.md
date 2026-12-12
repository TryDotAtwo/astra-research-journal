# Row 1238: how capped sibling reuse led to the 150/150 checkpoint

Historical supplement to the December 8, 2026 18:42–22:30 UTC revisions (some files are labeled December 9 locally). This follows the earlier [recovered H=−72 receipts](row1238-recovered-receipts.md).

| Checkpoint | Children covered before search / total | New completed | Top coverage | Open descendants |
|---|---:|---:|---:|---:|
| H=17 | 22/36 | 14 | 140/150 | 20 |
| H=19 | 24/42 | 18 | 141/150 | 19 |
| H=67 sibling alias | 36/36 | 0 | 142/150 | 17 |
| H=85 | 17/48 | 31 | 142/150 | 16 |
| H=93 sibling alias | 46/46 | 0 | 148/150 | 2 |
| H=1 final split | 3/48 | 45 | 150/150 | 0 |

An alias reuses exclusions for the **same canonical child** from a stronger cap (564→562 for the listed aliases); the number of children closed is not the number of new searches. The H=17 and H=85 splits closed descendants without moving the top-level count. At H=17 the final exhausted attempt expanded 480,890,396 states; the sum with its failed retry must not be used as completed proof work.

## Independent check of the final portable snapshot

The archived gzip matches its published 359,557-byte length and SHA-256 `be4d163165f6fbaaf6a0b054a7db8cbf0d42db1614d59dccef9fcfd4236efd77`. Parsed it as data without running the bundled verifier. The plan binds row 1238, size 35, cap 605 and 16 distinct root keys. The saved metrics say 16 closed roots, 150/150 top obligations and zero missing. In the final H=1 batch the 45 completed distinct (key,cap) records all match the 48 planned children, are marked exhausted and sum to **1,502,338,520** expansions. Independently replayed the plan's 607-letter word, which sorts the exact original board.

The standalone note still prints [605,607], even though the checkpoint reports a complete cap-605 tree. If that tree is a valid global exclusion, the 607 witness implies exact 607, because all three generators are odd at size 35 and even 606 cannot sort the same target. This is the inference reported in the [later recap](1800.md). The present check validates archive identity, the last batch, and the witness, not the global completeness of the root construction or the numeric exclusions. No new Kaggle improvement.
