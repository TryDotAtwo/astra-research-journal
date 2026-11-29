# Paid distance between coarse traffic tables

This is a uniform transfer at a **fixed degree**, not a small-to-large blow-up argument. Use one verified physical bond cycle, with prescribed source and target bands and the same margins for both integer traffic tables. Write W(C) for the minimum paid word length over all permutations with table C.

With δ = (1/2)||C−D||₁, select the δ source positions whose target bands are in rowwise surplus in a representative of D. Assign desired deficit target bands to those positions within their respective source rows. The column margins agree, so the old target images on the selected positions can be permittedly reassigned to supply exactly those deficits. This changes the representative only by a permutation of the δ source positions, with at most max(δ−1,0) transpositions. It does not assume arbitrary swaps are free.

For any two physical sites, take the shorter cycle arc of length d≤floor(n/2). The path of adjacent swaps out and back (omitting the last bond on the return) transposes the endpoints and fixes every other site. It uses 2d−1 swaps and at most 4(d−1) internal movement generators by choosing one cursor exposure per bond. Each movement-only transit to and from the identity frame costs ≤n on the 2n-frame cycle. This gives at most 5n paid moves per arbitrary transposition. Literal replay checked all 5,455 vertex pairs for n=3…32, including arcs crossing the cut.

Hence |W(C)−W(D)| ≤ 5n max(δ−1,0). To transfer from a representative to an arbitrary specific permutation one must also charge the [same-table adapters](../../notes/2026-11-29/1722.md). This gives a certified way to cover nearby integer tables once actual routes for representative tables are available. It does not say which tables dominate nor how to scale a route with n. Keep those two missing pieces separate.

## Removing sparse traffic without changing the margins

Let there be m equal source and target bands of width q, with n=mq. Mark any entries in C whose **total mass** is s<q. View C as a q-regular bipartite multigraph. It decomposes into q perfect matchings: Hall's condition follows by counting the q incident edges per vertex, and removing a perfect matching leaves a regular multigraph of one lower degree. At most s of the q matchings touch a marked edge. At least one unmarked matching survives; replace every discarded matching by a copy of a surviving one. The resulting table D has both margins q and is zero on the marked cells.

Replacing a matching changes the table's L1 distance by at most 2m, so ||C−D||₁≤2ms. The paid transfer above implies |W(C)−W(D)|/n²≤5s/q; use the same-table adapters separately for a specific permutation. If each marked entry is below ηq, the loss is at most 5m²η provided m²η<1. This works uniformly in q at fixed m. Five hundred seeded nontrivial controls using five-band tables checked the margins, support and L1 bound. The threshold s<q cannot be dropped on mass alone: marking a full row gives s=q and makes that row impossible to fill in D.

Use this only when the inaccessible part has small mass **in the original traffic table**. A small density of compatible real–real or real–clock exchanges does not imply this hypothesis; the link must be proved separately. This is a transfer to a simpler support, not a construction of a cheap route on that support or an improvement of the diameter.
