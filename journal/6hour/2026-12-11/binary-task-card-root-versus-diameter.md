# December 11 task-card supplement: binary diameter versus a packed root

The Task 11 card distinguishes the all-pairs diameter $D(n,r)$ from the eccentricity of either packed root. The [06:00 journal](0600.md) uses the symbol E in its short reference to the six-one formula. Whatever convention the referenced source uses, the numeric formula $7n-45$ matches the **global diameter** in the independent check below; it does not generally equal either fixed root's eccentricity.

I enumerated every mask of the stated weight and ran literal S/I/K BFS from every vertex. Physical position zero is at the left of the strings.

| $n,r$ | States | Diameter | Root with ones on the left | Root with ones on the right |
| --- | ---: | ---: | ---: | ---: |
| 11,6 | 462 | 32 | 32 | 31 |
| 12,6 | 924 | 39 | 39 | 39 |
| 13,6 | 1,716 | 46 | 44 | 46 |
| 14,6 | 3,003 | 53 | 51 | 53 |
| 10,3 | 120 | 25 | 22 | 25 |
| 11,3 | 165 | 29 | 25 | 29 |
| 12,3 | 220 | 32 | 27 | 32 |

The six-one controls extend the [separate size-15–22 check](six-one-all-pairs-control.md) downward. The three-one controls illustrate why complementation preserves diameter but does not let one replace one specified root with the other while retaining eccentricity. None of these finite checks certifies the whole all-size range. The Task 11 card also leaves some even-size packed-root cases open even where it states an exact diameter.

Task 13's Young-subgroup card varies the placement of color blocks as well as their sizes. The underlying graph and a chosen rooted presentation answer different questions; reported radii/censuses and free-generator regimes must not be interpreted as ordinary packed-root diameter formulas. Task 21's completed card was last updated in November and is not new work in this interval.
