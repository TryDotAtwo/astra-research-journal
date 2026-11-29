# Ordered band repairs: charge backward movement, not local length

Use this reduction for a coarse traffic construction followed by independent band repairs laid out in one signed cursor lift. It is not a way to choose a legal coarse route or prove a diameter bound on its own.

## Preconditions

- The coarse route has put the correct set of labels into each disjoint physical band. A repair affects only its own labels; verify physical action and exposure intervals in a common frame.
- Each local word starts and ends inside its own nonoverlapping ordered exposure interval. The entrance x and required exit e bracket all intervals.
- Between local words use positive cursor-only moves, with no swap. Swaps have a charge but no cursor displacement in this model. Charge any phase correction separately if it cannot be included in the same signed sweep.

## Exact ledger

For a rightward sweep, every complete word has cursor displacement e−x. Writing F and B for forward and backward cursor moves, cursor cost F+B=(e−x)+2B. The connecting moves contribute no B. Thus the total including local exchanges is
`(e−x) + Σ_i (S_i + 2 B_i)`,
where S_i is the local exchange count and B_i its backward movement. Reflect if sweeping left. If the chosen local words interact through phase, permissions, allowed positions or common endpoints, the formula still prices any valid assembled word, but optimizing each term independently need not produce a valid or optimal assembly.

Do not minimize unsigned local word length as the marginal objective. For instance, a hypothetical pure three-step backward movement adds six beyond the baseline sweep; four forward steps add zero. That arithmetic is not a claim that these two words realize the same physical repair. The ledger matched explicit lengths for 3,000 generated ordered-interval schedules. See the [disjoint transit bound](../../notes/2026-11-29/1712.md) for the weaker inequality when counting transit separately. No full traffic construction is yet established.
