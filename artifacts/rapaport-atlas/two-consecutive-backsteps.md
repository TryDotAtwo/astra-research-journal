# Exact check for two consecutive backward steps

Fix a signed lift S≤H, periodic exposure sets and a precedence DAG. Consider only the cursor route increasing from S to v, decreasing to v−2, then increasing to H; S≤v≤H+2. Let A_e be earliest increasing exposure from S and B_e latest increasing exposure backwards from H, as in the [single-step test](../../notes/2026-11-29/1322.md).

An event is handled by the maximal prefix ideal if A_e≤v, or by the maximal suffix filter if B_e≥v−2. Events outside their union must be executable at the only remaining height, v−1. This is also sufficient: first execute the prefix ideal, then execute all events outside the union in topological order at v−1, then execute the residual suffix filter. No suffix event can be a predecessor of a middle event, by the filter property.

Thus event e forbids v exactly if B_e+3≤v≤A_e−1 and its exposure set does not contain v−1 modulo the period. Under nonnegative periodic weights, the extra cost is twice the sum of the weights of the two backward edges. A direct visit-by-visit scheduler agreed on 11,753 positions from 800 seeded controls; four positions needed the middle height to be considered. The result does not cover two separated backward steps or full search over other lifts and exchange orders.
