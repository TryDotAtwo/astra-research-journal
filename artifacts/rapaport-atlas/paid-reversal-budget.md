# A paid reversal budget for Rapaport M2

Let S be the count of actual exchanges and M the count of head moves in the physical port cycle. Its edges alternate between **cross-bond** edges (between neighboring two-port bonds) and **within-bond** edges (between a bond's two ports). In the head tape, a reversal traverses the last edge in the opposite direction. Let R_B and R_I count reversals of cross-bond and within-bond edges respectively.

**Claim.** For a shortest ordinary word with at least one head move,
```text
M ≥ 2S − R_B + R_I − 3;
length ≥ 3S − R_B + R_I − 3.
```
This also holds for any word without repeated exchange events on the same physical bond between successive cross-bond head steps. More generally, repeated named exchanges may be deleted while keeping the head tape, and S in this inequality can be replaced by the resulting exchange count.

## Proof

Let B count cross-bond head steps. Between successive exchanges, at least one cross-bond step is necessary: otherwise both exchanges are on the same physical bond, with no different exchange intervening, and cancel. Thus S≤B+1. Assign head-edge signs +1 for cross-bond and −1 for within-bond. For a finite sign string, its sum equals the average of its first and last signs plus the sum of the averages of consecutive pairs. A continued move around the cycle alternates signs; a reversal repeats the same edge sign. Therefore exactly
```text
2B − M = (first_sign + last_sign)/2 + R_B − R_I.
```
Combining these identities and bounding the endpoint term by 1 yields the claim. If M=0, there is at most one exchange in a shortest word, so the inequality still holds with both reversal counts zero.

## Consequence for the leading coefficient

The [free-head theorem](uniform-distance-floor.md) gives S≥n²/6−o(n²) in every frame on the canonical transpose, and with high probability for a uniform permutation. A word with o(n²) cross-bond reversals therefore costs at least (1/2−o(1))n² on these inputs. More generally, achieving (1/2−ε)n² or less requires R_B−R_I≥ε n²−o(n²) in any shortest word. A sweep with a bounded or subquadratic count of reversals cannot attain a coefficient below one half. This does not prove that the unrestricted coefficient *is* below one half or determine its value.

The count also offers a diagnostic beyond total direction changes: within-bond reversals do not supply the needed extra exchanges. Whether the useful reversals can be locally organized and stitched at a sufficiently low paid cost is open.

## Controls

Independently checked the equality and inequality on one exact BFS route to each of all 46,200 states of sizes 5–8. On the 12 frozen official size-16 routes, summed head moves were 893, cross-bond moves 553, exchanges 364, cross-bond reversals 212, and within-bond reversals zero. All identities and inequalities held. Those twelve witnesses do not estimate the asymptotic reversal density or declare any route optimal.
