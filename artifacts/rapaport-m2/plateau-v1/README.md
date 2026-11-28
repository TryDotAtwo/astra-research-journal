# Width-six neutral rewrites: exact finite control

On the literal n=8 named-label graph (all 40,320 states), test every freely reduced word of lengths 7–13, 24,384 words total. Exact endpoint distances identify 19,065 nonshortest words. A strict width-six replacement found a shortening in 17,484. Allowing same-length representatives of a local element before the strict replacement found 657 more at depth one and 45 more at depth two; 879 remain in this bounded search, not necessarily local optima beyond depth two.

Among the 702 additionally shortened words, 45 were not shortened by any strict width-eight replacement and one was not shortened even at strict width ten: `SKSKSKIKSKSKS → KSKSKIKSKSK`, endpoint `10462735`. This is a counterexample to strict-window coverage here, not a throughput comparison. It does not assert any savings on the current Kaggle table. Test larger real route windows and compare under equal compute before adopting the heuristic.

Reproduce with `node plateau-control.js`. See [raw output](result.json), [initial plateau witness](../../../notes/2026-11-28/0532.md), and the preceding [strict-local control](../../../notes/2026-11-28/0528.md).
