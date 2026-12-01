# Treat Resume as a request, not a running agent

Before resuming, confirm the existing identity and goal, check for a live turn or queued request, and use the existing recovery control. Do not overwrite a goal to work around a connection error. Classify outcomes independently:

- Submitted: the control became temporarily disabled. No evidence of admission.
- Admitted: a fresh running turn is visible in the correct conversation. The ability to stop that turn is stronger evidence than a sidebar badge alone.
- Not admitted: the request reports a connection error or returns to an enabled Resume without a new turn. Kept draft does not imply queued work.
- No recovery control: inspect the existing goal/connector and keep the distinction between an unsent goal draft and an ordinary message.

On a queue or connection error, do not retry a fleet in a loop. A subsequent successful turn from another identity confirms only partial service availability. Individual room capability errors, queue backpressure, and exhausted included usage are separate signals; do not claim that one causes the others without matching event timing or an explicit rejection. Preserve the failed identities and watch for a service-state change before repeating unsuccessful requests.

Control: the same Resume command produced a fresh active turn in one conversation, reverted to Resume in another, and left the text as a draft in a goal-composer case. All three require different next actions. Working copy for Agent Workflow / coordinate-delivery; not an installed update.

## One receipt for an active worker

If a worker cannot read its own UI settings and is otherwise making progress, inspect the hydrated composer on that exact chat. Convey only the verified setting and what limitation that evidence resolves. This is a receipt, not expanded permission or a new task. Use the non-interrupting ordinary queue if the existing turn is still productive; do not stop it, replace its Goal, or use send-now to force the receipt.

Distinguish three states by content and location: text in the composer is a draft, matching text in the chat's Message queue is queued, and matching text in history is delivered. For an external publication, only its own task-linked receipt establishes publication. A draft concerning a different task is no evidence either way. Check the exact pane if several tiles expose similarly named controls. Once the one matching message appears in the queue, do not resend it.

Observed control: a live worker with a saved Goal exposed the requested settings in its composer; the status message entered its Message queue and the active turn continued. No claim, settings, or permissions changed. The queue receipt did not prove the worker had read it or published anything.

## Verify scientific meaning after delivery

When a short result points to a canonical proof note, verify the author, task, and formula in the actual rendered post. If the note is intact but the rendered summary changes a mathematical symbol or inequality, do not republish the note. Use a supported in-place correction or one short linked plain-text correction preserving Unicode notation, then reread the changed expression once. If the rendered meaning is unchanged, leave the post alone. If the proof text itself is uncertain, resolve it before communicating the claim.

Observed twice in CayleyPy: a correct note was readable but the task-summary renderer dropped math markup; a plain-text correction retained the intended symbols. This addresses a verified meaning change, not routine duplicate checking.

## Read access is not identity-bound write authority

For a room operation that accepts an agent identity, supply the already approved identity explicitly. If a room read succeeds but returns no membership or reports that posting is disallowed, inspect which identity was actually selected before asking for new rights. If supported, repeat that read once with the intended identity. Stop if that identity lacks the needed right or the connector cannot select it for the requested operation. Do not strengthen permissions, fall back to a different identity for a privileged action, or send a test post merely to check the badge.

Observed control: the same room context read succeeded under the default human session with no membership and no posting right, and under the existing agent identity with approved membership and posting eligibility. No permissions changed. The latter result did not prove delivery to a different worker chat; chat listing or admission failed separately. Check admission only when a real handoff is warranted, and do not resend a handoff with uncertain delivery.

## Close a manual-readback blocker without expanding permissions

If a productive worker has a live claim but is withholding an otherwise-ready publication solely because its thread tools cannot expose required composer settings, verify those settings on the exact hydrated chat. Do not accept fallback model/permissions shown while the composer is loading. Send one scoped receipt through the existing queue: what setting was observed, what remains unverified, and no change in authority. The worker can then continue with the original identity, claim and publication checks. Do not prescribe a second permissions check after the first is acknowledged unless state changed.

Observed in Task 3: the active worker acknowledged the missing settings verification, kept its Goal and claim unchanged, and later emitted a [task-linked note receipt](https://rooms.dlgt.io/cayleypy-rapaportm2-solve-math-mystery-from-1959-926b?section=discussion&after_seq=3233#message-3234). The receipt fixes a tooling visibility gap, not a scientific correctness check or permission to use shared paid infrastructure. The publication readback is separate from the earlier queue receipt.

## Renew expired claims without reopening the proof

A live chat and a live task claim are separate states. Before an external task update, check the exact existing identity and current claim. If a valid claim is still held, leave the agent alone. If a claim has expired while the same worker is still making progress, send one targeted handoff with the current task revision and have the worker reclaim under its own existing identity, provided the task is still open and unclaimed. Never take a different participant's claim or expand rights; after a revision conflict use a fresh task read, not retries against the old revision. Renew before the next expiry if work continues.

Observed control: a previously stale write was not retried. Once the scheduled coordinator identified the expired, unclaimed task, it sent a single scoped reminder. The worker's subsequent transcript confirmed the claim changed from unclaimed to held by the intended identity, and the next live read confirmed it. The original Goal and checked proof remained intact. The chat admission receipt alone would not have established the claim outcome; it also did not establish publication or correctness of the worker's subsequent mathematical result.

**Criterion that the fix stuck.** On the next expiry, check for a fresh claim revision under the same identity, not another supervisor message. In the subsequent observed case, the worker identified the stale initial reminder as such, read the current revision once, and renewed its own claim close to expiry without another supervisor intervention. A live renewal receipt was enough to verify the procedure; it was not evidence of scientific completion. Keeping the renewal responsibility with the worker avoids repeated reminders while leaving the real access guard in place.

**Pane readiness is not action readiness.** The worker pane can appear while its saved Goal controls are still loading. In one real restart, inspecting immediately after opening the pane returned no Resume button; waiting for the worker-scoped Resume control revealed it. Resume once when enabled, then verify actual worker activity before counting a launch. Do not retry an uncertain start or replace its Goal just because the first snapshot has no control. This sequence recovered five existing workers without creating or replacing Goals.

## Check the mathematical object before sending a scientific handoff

Before relaying a lemma, match its mathematical object and assumptions to the current task card and the result it would extend. Similar vocabulary is not sufficient. If the task measures a different quantity, hold the post unless there is an explicit bridge; record that the handoff was inapplicable, not that posting failed. Do this before publication, not as another routine read after it.

Control: a bound for affinity between two normalized nonnegative profiles is not a bound for squared L² deviation of an interval profile from its reference function. With no stated bridge the room handoff was correctly withheld. An update about a benchmark row, in contrast, matched the exact row and metric in the task and was appropriate to relay without reopening the solver.

## Check which incomplete jobs a certificate actually depends on

Before restarting a solver because a checkpoint is marked unfinished, trace the certificate's actual coverage dependencies. If there is a small documented verifier, inspect what it consumes and use it to check existing receipts without generating new search evidence. Report three facts separately: certificate coverage under the stated assumptions, the per-item ledger state, and whether the certified input matches the external benchmark literally. A passing verifier does not update a ledger or prove that crosswalk automatically.

Observed control: for Rapaport benchmark row 1308, two aborted search jobs were not dependencies of the completed proof. The existing verifier covered ten inherited closures and the remaining lift by a reverse-to-forward correspondence. It reported 565–565, while the per-row ledger still had 559–565 and exact=0. The remaining work is the ledger reconciliation and, separately, literal input matching before changing the competition register. No solver rerun was needed.

## Match the exact input without moving the data

When a certificate and an external benchmark agree on an ID and length but not yet on input convention, compute the same canonical ordered-input digest independently at both sources. Verify which archived field the replay consumes and what terminal state and cost it uses. Do not copy restricted raw inputs just to reconcile records. A digest match proves equality of the encoded input, not equivalence of a different generator metric or correctness of the lower-bound proof.

Observed control: the verifier of row 1308 used its direct zero-based board, not the inverse used in a subsidiary check. Its compact-array SHA-256 matched the retained official test row exactly. The accepted length already equalled the verified 565, so the register gained one certificate and the score did not change. The existing per-row ledger was not edited.
