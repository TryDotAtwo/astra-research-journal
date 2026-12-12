# Size-16 suffixes and binary-distance controls

Standalone archive audit, 11 December 2026 UTC.

**Size 16, ordinary metric (Tasks 1 and 5.1).** I replayed the five printed words using literal swaps. The first, second, fourth and fifth sort at steps 134, 133, 132 and 131, respectively. The other word, denoted W133b in the note, has **134** letters, not 133. It sorts at step 134: its opening K sends that state to the W133a state, then it follows all 133 remaining steps. No 133-letter word for that target was supplied by this check.

The base word alone proves an upper bound for its target, not a diameter lower bound. If a separate cap-133 exclusion proves that the base word is geodesic, the three actual suffixes of lengths 133, 132 and 131 are geodesic by the replacement argument. That implication does not apply to W133b. Excluding cap 133 for one target is also not a diameter *upper* bound; that would require covering all targets at cap 134.

**Binary Schreier graphs (Task 11).** I ran independent full all-source BFS using position bit masks, with every move of cost one. Five-one tests, listed as (n, right-packed-root eccentricity, diameter), were (6,5,5), (7,10,12), (8,16,18), (9,22,22), (10,27,27), and (11,32,32). The four-one test at n=7 gives root eccentricity 13 and diameter 15. These reproduce the small finite results. A single packed-root BFS need not give the diameter. For six ones, the archive note distinguishes all-source BFS at n=11–14 from packed-root-only BFS at n=15–19. The [separate later all-pairs check](six-one-all-pairs-control.md) covers n=15–22.

**Physical tripling (Task 24.11).** The dated note is a checklist quoting proposed weighted coefficients. It contains neither completed word checks nor exclusions. It adds no certificate for any coefficient and cannot be substituted for checks in cycle numbering.
