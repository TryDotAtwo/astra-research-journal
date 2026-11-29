# Transport lower bound with prescribed forbidden bonds

Work in the cycle tape model and fix the initial and final frame. Let E be the set of tape swap edges forbidden in the branch. A token i moves from u_i to v_i only via swaps along G = cycle minus E. If any pair is disconnected, the branch cannot realize the target. Otherwise a route of S swaps must satisfy

    2 S >= sum_i dist_G(u_i, v_i).

Every swap moves two tokens one step, so the sum of actual token path lengths is 2S. This prices swaps only; it does not price cursor movement or prove sufficiency. An unreached cursor interval may imply a forbidden tape edge only if every exposure of that edge lies outside the reachable cursor set. Check that mapping before using the inequality.

For a single forbidden tape edge, the two directed cycle arcs have lengths d and n−d with d=minimal. If the shortest arc crosses the edge and is unique, the penalty is n−2d; if an equally short avoiding arc exists, the penalty is zero. Sum the penalties and compare to slack 2 S_max − sum_i d_i, not to zero unless the branch forces shortest token transport. At odd n, including n=23, there are no ties between the two arcs for distinct positions.

Minimal positive-slack control: on a cycle of five sites forbid 4–0, then exchange the labels at positions 0 and 4 and leave the rest fixed. The two tokens' shortest arcs both cross the forbidden edge, but the transposition is realizable on the line using seven adjacent swaps. Thus an unconditional rejection on any crossing is unsound. The general necessary transport bound is eight token steps, hence four swaps; it cannot reject a seven-swap cap. The single-edge distance identity matched all 76,167 ordered start/end/cut choices at sizes 3–23, including 2,020 tied directions. This is a review rule, not a claim about the implementation or correctness of Heidegger's reported size-23 proof.
