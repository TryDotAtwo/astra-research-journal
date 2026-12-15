# Rapaport M2 · Kaggle full-route optimality register

Snapshot: 2026-12-01 UTC. Applies to the accepted **2,480,593-move** submission, not a different release, a local route fragment, or the diameter of the whole graph. Accepted CSV SHA-256: `072fb53655597557ec741bca915291933edc3ce3694af3be861aa7be1e3713df`. Official `test.csv` SHA-256: `822cf881019696907508237482b3122920a3845bb4db06c9b90cd0eca715a48c`.

## Coverage by permutation size

| Size n | Proven full-route optima | Confirmed shorter witnesses against this accepted file | Unclassified |
|---:|---:|---:|---:|
| 5 | 1 / 1 (4 moves) | 0 | 0 |
| 12 | 200 / 200 | 0 | 0 |
| 15 | 38 / 200 | 0 | 162 |
| 16 | 0 / 200 | 0 | 200 |
| 20 | 81 / 200 | 0 | 119 |
| 25 | 0 / 200 | 0 | 200 |
| 30 | 0 / 200 | 0 | 200 |
| 35 | 1 / 200 (row 1308, 565 moves) | 0 | 199 |
| 40 | 0 / 200 | 0 | 200 |
| 45 | 0 / 200 | 0 | 200 |
| 50 | 0 / 200 | 0 | 200 |
| 75 | 0 / 200 | 0 | 200 |
| 100 | 0 / 200 | 0 | 200 |
| **Total** | **321 / 2,401 (13.37%)** | **0 recorded** | **2,080** |

**How many are non-optimal?** The independently confirmed row-level interval is **0–2,080**; zero recorded witnesses does not mean zero non-optimal routes. The room reported a [2,480,250-move alternative](https://github.com/TryDotAtwo/astra-research-journal/blob/b4e1b90b941fd0df4e347e36a41c6e1147df8154/notes/2026-11-29/2142.md) with all 2,401 rows replayed, **343 moves below** this accepted file. If that archive replays against exactly these official inputs and the same metric, it implies at least one non-optimal row and at least 343 moves of total room for improvement; the number of such rows is not recoverable from the aggregate. The reported 115 replacements used a different, 2,480,611-move reference and must not be used as the current count. No defensible point estimate is available: the certified subsets were chosen for search tractability, not at random. Compare both exact files by official row ID and replay every shorter word to count proven non-optima. For an estimate beyond the witnesses, use a preselected stratified sample and report unresolved checks separately.

## Exact official boards awaiting incumbent comparison

The [6 December verification report](https://github.com/TryDotAtwo/astra-research-journal/blob/c893166ba97db79d8631878daca0394abc9790d7/reports/rapaport-m2/2026-12-06.md#kaggle-two-more-exact-distances-are-not-a-new-accepted-score) ties these results to the official oriented starts and the ordinary unit-cost I/S/K metric. They are **not** included in the coverage table above until the corresponding accepted words are matched and replayed.

| Official row ID | n | Exact distance | Accepted word classification |
|---:|---:|---:|---|
| 1221 | 35 | 599 | Pending accepted-file row replay |
| 1201 | 35 | 614 | Pending accepted-file row replay |

The verified board optimum is separate from whether the accepted file already attains it. The model, accepted score, strict score interval, and 321/2,401 incumbent certificate count are unchanged.

### 14 December · newly reported exact distances

The [14 December research report](../../reports/rapaport-m2/2026-12-14.md#exact-instance-certificates-and-useful-negative-controls) records two named Task 9 proofs:

| Official row ID | Reported exact distance | Evidence and status |
|---:|---:|---|
| 1467 | 784 | Exact replay reported in #8204; accepted-file row not matched or independently replayed in this check. |
| 1587 | 708 | The checker replays 708 and excludes lengths ≤707 in #8217; accepted-file row not matched or independently replayed in this check. |

The #8204 report also describes 41 other resolved boards. No unlisted board is added to the count; overlap with older certificates and the December 8 release has not been reconciled. These records do not change the accepted score, the archived aggregate interval, or the independently audited 321-row baseline above.

## Proof sources and scope

- **n=5:** the [certificate summary](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/6hour/2026-11-30/1200.md) records the sole official row as exact.
- **n=12:** [all 200 full routes certified](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-11-30/1100.md) by an exact reverse BFS through depth 41 (20,843,129 states) and complementary bounded forward checks. For an incumbent of length U, all routes of length at most U−1 would meet the reverse table within the complementary forward budget.
- **n=15:** [38 strict exclusions across two disjoint batches](https://github.com/TryDotAtwo/astra-research-journal/blob/41735cb8f44875cf215a00819644758b903effc9/notes/2026-11-30/1249.md): 30 in the first batch and 8 in the next. Additive projected distances are admissible because move cost is split among disjoint token groups; take a maximum across valid splits and inverse orientation. Complete search below the incumbent length certifies the optimum. The published reports give the batch counts, not a complete list of row IDs.
- **n=20:** full list below. Replay the accepted word in the original unit-cost I/K/S metric; enumerate every compatible exit and balanced lift that can beat it; exclude every competitive case with exact motion checks and audit the inventory independently. A cap, fixed-head result or equality on one lift is not an exclusion of all shorter words. Branch logs and CSVs are not included here; the links are to published checks, with their original scope.
- **n=35:** the [row 1308 certificate](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=0ebea2fb-fab6-45aa-b321-fddfab0ccea6) gives an ordinary unit-cost optimum of 565 using a replayed upper witness, checked coverage through cap 563 under the inherited normal-form and pruning results, and parity exclusion at 564. The [archive](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=c52cb1b9-4e74-4bf2-9b57-7ad13eb6a5e7) verifies its direct zero-based initial board to identity; its ordered input fingerprint matches the retained official `test.csv` row. The accepted row also has length 565, so this certifies the incumbent rather than improving it.
- **n=30:** stronger lower bounds without exact full routes, for example [row 1032](../../notes/2026-12-01/0122.md) at [258,306] and [size-level comparison](../../notes/2026-12-01/0502.md). **n=75/100:** certified windows, not full routes; see the [scoped larger-size tests](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/6hour/2026-11-30/1200.md).
- [Current-input recovery and replay checklist](../../notes/2026-12-01/0552.md). Register additions should name the baseline, row ID, size, verified word length, and source. For an optimum, include a complete lower-bound certificate matching the word length. For non-optimality, include a valid shorter word for the same input and terminal state. Do not mix in synthetic cases, stale releases, local windows, or capped branches.

## Verified size-20 row index

| Official row ID | Exact minimum moves | Published check |
|---:|---:|---|
| 604 | 146 | [2152 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/4113145883051e91bdfcc8d8f5fffc6ccaaa9558/notes/2026-11-30/2152.md) |
| 605 | 164 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 607 | 165 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 609 | 163 | [2216 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2216.md) |
| 616 | 164 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 618 | 166 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 620 | 164 | [2222 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2222.md) |
| 633 | 169 | [0100 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0100.md) |
| 635 | 162 | [2222 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2222.md) |
| 638 | 154 | [2204 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2204.md) |
| 640 | 128 | [2140 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/4113145883051e91bdfcc8d8f5fffc6ccaaa9558/notes/2026-11-30/2140.md) |
| 646 | 166 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 647 | 152 | [2202 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2202.md) |
| 649 | 163 | [2216 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2216.md) |
| 651 | 151 | [2152 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/4113145883051e91bdfcc8d8f5fffc6ccaaa9558/notes/2026-11-30/2152.md) |
| 653 | 138 | [2152 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/4113145883051e91bdfcc8d8f5fffc6ccaaa9558/notes/2026-11-30/2152.md) |
| 654 | 105 | [2140 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/4113145883051e91bdfcc8d8f5fffc6ccaaa9558/notes/2026-11-30/2140.md) |
| 655 | 168 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 656 | 160 | [2216 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2216.md) |
| 658 | 166 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 660 | 143 | [2140 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/4113145883051e91bdfcc8d8f5fffc6ccaaa9558/notes/2026-11-30/2140.md) |
| 661 | 168 | [0252 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/13164917ba846e2ed73043f01f2e5ea790df13ed/notes/2026-12-01/0252.md) |
| 666 | 151 | [2202 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2202.md) |
| 669 | 156 | [2212 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2212.md) |
| 673 | 158 | [2212 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2212.md) |
| 679 | 159 | [2212 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2212.md) |
| 683 | 157 | [2212 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2212.md) |
| 685 | 165 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 687 | 163 | [2222 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2222.md) |
| 688 | 165 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 692 | 157 | [2212 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2212.md) |
| 695 | 162 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 699 | 162 | [2222 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2222.md) |
| 700 | 156 | [2204 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2204.md) |
| 702 | 157 | [2212 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2212.md) |
| 703 | 155 | [2204 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2204.md) |
| 704 | 151 | [2202 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2202.md) |
| 705 | 168 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 708 | 164 | [2222 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2222.md) |
| 709 | 151 | [2202 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2202.md) |
| 712 | 139 | [2140 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/4113145883051e91bdfcc8d8f5fffc6ccaaa9558/notes/2026-11-30/2140.md) |
| 715 | 163 | [2222 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2222.md) |
| 716 | 147 | [2202 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2202.md) |
| 717 | 165 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 719 | 152 | [2202 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2202.md) |
| 722 | 167 | [0100 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0100.md) |
| 723 | 143 | [2140 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/4113145883051e91bdfcc8d8f5fffc6ccaaa9558/notes/2026-11-30/2140.md) |
| 726 | 168 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 727 | 139 | [2142 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/4113145883051e91bdfcc8d8f5fffc6ccaaa9558/notes/2026-11-30/2142.md) |
| 729 | 155 | [2204 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2204.md) |
| 730 | 145 | [2152 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/4113145883051e91bdfcc8d8f5fffc6ccaaa9558/notes/2026-11-30/2152.md) |
| 733 | 165 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 734 | 154 | [2204 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2204.md) |
| 736 | 157 | [2212 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2212.md) |
| 738 | 147 | [2152 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/4113145883051e91bdfcc8d8f5fffc6ccaaa9558/notes/2026-11-30/2152.md) |
| 740 | 166 | [0100 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0100.md) |
| 741 | 164 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 742 | 164 | [2222 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2222.md) |
| 743 | 167 | [0100 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0100.md) |
| 747 | 161 | [2228 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2228.md) |
| 750 | 161 | [2216 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2216.md) |
| 757 | 168 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 759 | 167 | [0252 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/13164917ba846e2ed73043f01f2e5ea790df13ed/notes/2026-12-01/0252.md) |
| 762 | 163 | [2222 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2222.md) |
| 768 | 158 | [2204 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2204.md) |
| 773 | 167 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 774 | 155 | [2202 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2202.md) |
| 777 | 162 | [2228 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2228.md) |
| 778 | 167 | [0252 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/13164917ba846e2ed73043f01f2e5ea790df13ed/notes/2026-12-01/0252.md) |
| 779 | 155 | [2204 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2204.md) |
| 781 | 165 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 783 | 167 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 786 | 167 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 787 | 161 | [2216 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2216.md) |
| 790 | 167 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 793 | 167 | [0100 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0100.md) |
| 794 | 154 | [2204 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2204.md) |
| 795 | 158 | [2212 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2212.md) |
| 796 | 163 | [2222 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/notes/2026-11-30/2222.md) |
| 799 | 167 | [0000 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0000.md) |
| 800 | 169 | [0100 UTC](https://github.com/TryDotAtwo/astra-research-journal/blob/fe9861befa96da5e60e39e4867844ef2b530cb4c/journal/hourly/2026-12-01/0100.md) |
