# Sweep the second reversal without rebuilding the middle DAG

Fix the signed lift S≤H and first reversal position v. In the route with a second reversal at w≥v, the middle moves monotonically from v−1 to w and the final suffix begins at w−1. Let A and B be the earliest prefix and latest suffix exposure arrays. Remove the prefix ideal A≤v. On all remaining events, compute once their earliest middle exposures C_e on the infinite forward ray starting at v−1.

An event enters the set that needs the middle when w≥B_e+2. On every precedence edge p→e, B_p≤B_e, so this set contains every remaining predecessor of each event it contains. Induction in topological order gives that its restricted earliest middle times equal the precomputed C_e. Thus exactly the union of integer intervals [B_e+2,C_e−1] is forbidden. Intersect with [v,H+1]. This uses a single middle DAG pass for fixed v, then interval union; no replay per second endpoint. For periodic edge weights, choose the feasible w with smallest weight on edge w−1. For unit weights, any surviving endpoint achieves the same cost.

Independent direct simulation matched 29,107 (v,w) pairs across 550 seeded fixtures. This does not remove the outer search over v, handle consecutive reverse steps, or solve the all-size diameter.
