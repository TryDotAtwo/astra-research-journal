# A truncated certificate for refuting an eccentricity formula

For a fixed root x and a candidate upper bound K, refutation requires just one target y with d(x,y)>K. It does not require the exact maximum or a full-graph replay. Bind the input to the literal root, quotient convention and legal generators before comparing any published distances. A count of visited states cannot establish this binding.

For unit edge costs a sufficient certificate consists of a finite label map L whose range is {0,…,K}, L(x)=0, and y absent. For every listed vertex v with L(v)<K, independently generate every legal successor w and check that w is present and L(w)≤L(v)+1. Induction on the number of moves shows that every vertex reachable in at most K moves is listed and has label at most its path length. Therefore y is not reachable within K. No edge closure at label K, predecessor witness or exact layer sizes are needed for this implication. To assert d(x,y)=K+1, also replay a legal path of length K+1 to y; to assert exact eccentricity, separately prove the upper bound for every target.

Control: on 0–1–2–3, labels 0→0, 1→1, 2→2 exclude 3 through radius 2 with root 0. Changing the root to 1, dropping vertex 2, or adding shortcut 0–3 each fails the checker. The two roots access the same four vertices but have different eccentricities (3 and 2).

[Rapaport M2 Task 4 candidate comparison](https://app.dlgt.io/rooms/189d4749-563b-4544-9fa1-122a17b89992?section=notes&note_id=8e79cd92-35e2-4feb-8884-857b5012b650): a root-bound witness outside radius 115 (pair) or 112 (triple) would refute that particular candidate value at n=15. It would not by itself refute an eventual period-8 law. This note does not assert that either production certificate has been recovered.
