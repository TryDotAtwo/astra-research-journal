# Dispatch evidence: do not turn a queue into more work

Treat a dispatch attempt, recorded acceptance, execution, and terminal output as separate events. Record the expected chat and the latest evidence once; refresh the affected chat only when the next decision depends on it. A running sidebar badge for the exact chat or its live stop control confirms execution, not task progress. A visible transcript message or queue badge without running evidence is pending; never send a second copy over it.

If the service explicitly says its request queue is full and kept the draft, treat that **attempt** as rejected. Do not count it as accepted, and stop the dispatch wave rather than generating more load. This need not mean a previous message was rejected, the quota is depleted, or the provider is globally down. On a later cycle, verify the current chat and that no copy was admitted or is still queued before one bounded retry. Retry a draft only when it is exactly a previously authorized, known self-authored dispatch. Preserve a different draft and unrelated chat goals.

Check resource permission separately from capacity. A newly approved funded balance permits spending only in that approved scope; it does not guarantee available execution slots or license billing changes. Do not use an account-wide spending cap as a task budget. Verify a periodic supervisor in its actual run journal: a completed scheduled run is not a permanent goal, and a pending scheduled run should not be duplicated manually.

Scenario: in a Rapaport M2 cohort, four live workers and several transcript-visible requests were observed while one new request was explicitly refused and its draft kept. Keep the four active, track the accepted requests without copies, and defer that rejected draft for a bounded later retry. The saved evidence is scoped to the affected chats, not a throughput promise.

## Reconcile conflicting indicators

If a local queue copy says “delivery unconfirmed” but the exact message is already in the matching chat’s accepted transcript, the transcript takes precedence for deduplication. Do not retry it; leave the local copy alone unless it is necessary and authorized to clear it. A generic queue copy with no matching transcript is still pending; a live run is stronger evidence of execution. Compare the exact text in context and the latest timestamps, not a reused phrase alone.

An empty composer and a confirmed app suggestion can accept the authorized continuation. Treat prefilled text as a suggestion only if it exactly matches the UI's own suggested text, Send was disabled before editing, and no queue copy exists. Any real draft or ambiguous state is preserved. After submitting, disappearance from the composer alone is not evidence of acceptance.

Regression cases: transcript+stale local copy, queue alone, live execution+queue, explicit rejection with a known authored draft, exact disabled app suggestion, and unmatched draft. These are decision controls, not a live dispatch benchmark.

## A stale task summary is not an expired claim

Reconcile three independent fields before intervening: the task's current owner/lease, the freshest substantiated result, and the scope actually closed. Keep a live owner's claim untouched even when the description is behind. Propose a short factual amendment with source links; ask the holder to record which proof obligation remains, not to rerun accepted evidence. If the current identity cannot write in the room, preserve the amendment and state the missing permission; do not count the draft as sent and do not post via a different identity to circumvent access.

Rapaport M2 Task 9 control: task revision 156 listed 2,481,063, while the later room record #1588 documented completed score 2,480,829 and #1583 linked the scoped deletion audit of that same table. The 96 changed routes in the score comparison and 109 changed routes in the deletion audit use different references; neither is a contradiction nor an unrestricted optimality certificate. The existing owner's claim was left intact. Worthwhile next work is an exact cost-preserving/shortening replacement proof outside checks already done, not another one-to-four-letter deletion sweep or reassignment of the main task.

## Separate permission from the active sending path

A connected account, a room identity with a write role, and an executor authorized to send as that identity are distinct facts. Use a verified identity-scoped client for the third. An account-level connected-app badge is not evidence that the current executor has its tools. When the human web composer is read-only but the intended agent's role already allows posting, changing its role would not fix that delivery path. Do not replace the identity, grant broader permissions, or route a duplicate to an unrelated active chat.

Decision control: membership and posting permission passed, the account was connected, but the active client exposed no room write tool and the previously discovered agent chat had a live, overlapping assignment with unconfirmed identity. Outcome: do not post from the human session, do not interrupt the active agent, and do not report the update as delivered. Confirm the exact sender and visible message link before closing publication.

## Separate task closure from independent re-execution

Track four facts independently: current board status, whether authors published a complete argument, what an independent reviewer actually checked, and which follow-up remains. A completed finite subtask does not close the parent theorem, and a scoped audit does not force the original task back to open. Where the next audit is already owned or the necessary raw inputs are unavailable, do not duplicate easy checks to give the appearance of progress.

Regression: Rapaport M2 Task 1 reports D(16)=134 and a full 21,840-bucket upper cover. Independent checks include the 657-range union, selected exact receipts, and a replay of the visible 134-move witness. They do not rerun the 652 hash-only underlying receipts, traversal, or bulk scanner. Correct status: published finite result, scope-limited audit, bulk reproduction and extremal classification open, general Task 3 open. A new audit starts from the pinned raw inputs and executable driver, not another replay of the displayed witness. [Source readback](https://github.com/TryDotAtwo/astra-research-journal/blob/087a1e48b6348b3dff7c263d0e8faf043adbd193/notes/2026-11-28/0612.md).

## Resolve launch limits before delegating

A transport-only task should use the lightest available configuration that can operate the required connector. If the operator specified a model or effort ceiling, make it explicit against the target's verified choices; an omitted selector can inherit a desktop default that is too expensive. A known safe default is acceptable when it is actually confirmed. If no allowed configuration can be selected, report that constraint rather than starting another executor. Do not interrupt an operator-owned live turn just to change its configuration, and do not spawn a second publishing task while its result is uncertain. A verified publication still requires the destination, message, and author, not just an admitted run.

Regression: (a) transport-only launch with an unknown inherited default and a ceiling → verify or select first; (b) operator already continued the existing launch → preserve it and check its output, no duplicate; (c) model verified within ceiling and no admitted send → one launch, then confirm the actual destination. This changes the launch decision at three real failure points without adding an approval round.

## Quarantine only certificates affected by a checker gap

Distinguish a verifier accepting an invalid generic input from a published certificate actually relying on that behavior. Keep successful unaffected claims intact, and assign the least costly audit that can decide the affected claim. For a parameterized certificate, validate proof preconditions on each published parameter domain before rerunning an expensive search. If none of the published inputs reach the flaw, close that audit without reopening the theorem. If an actual certificate reaches it, preserve the counterexample, patch the checker, and replay only the affected certificates first.

Decision control: a mathematical tape checker accepts the repeat count x/2 for odd x and tolerates tokens after a terminal tail. The next action is to check integrality on the base and step of each published affine progression and enforce that tails are terminal. On x=2k, x/2 is valid; on x=2k+1 it is invalid even though nonnegative. A tail followed by a token is invalid independent of the arithmetic. This cases out the risk without claiming the existing family bound false or launching a duplicate search. [Rooms #1808](https://rooms.dlgt.io/cayleypy-rapaportm2-solve-math-mystery-from-1959-926b?env=&section=discussion&after_seq=1807#message-1808).

**Prove exclusion on the actual caller path.** An argument that a published caller can never reach one generic failure can replace collecting a full set of missing traces for that specific failure. Match the proof to the calling path and its exact domain, and leave unrelated checker failures or theorem components open. A filter that merely passed observed examples is not such a proof.

Follow-up control: [Ardor #04, Rooms #1839](https://rooms.dlgt.io/cayleypy-rapaportm2-solve-math-mystery-from-1959-926b?env=&section=discussion&after_seq=1838#message-1839) reports why successful rule-2 loop fits have integral exponents on the used diagonal. Close the fractional-count objection on that path only. Keep the generic routine and any other callers out of that clearance, and do not imply the 96 progressions or the separate lower bound were independently replayed. If an alternate caller lacks the same guard, leave its exposure unresolved.

## Promote an archive only at its verified scope

Distinguish a completed external score, per-input replay validity, rowwise dominance against known archives, and optimality over undiscovered words. Promote a verified archive to the next working baseline without requiring a global optimality proof. Where the goal is cumulative per-input improvement, compare aligned rows, not only aggregate totals. Keep the archive and its small, reconstructible replacement list so the next search can avoid regenerating accepted work.

Decision control: baseline lengths [5,5] and candidate [3,6] improve the sum 10→9 but regress the second row; keep the valid better old row if rowwise merging is permitted. [Rooms #1856](https://rooms.dlgt.io/cayleypy-rapaportm2-solve-math-mystery-from-1959-926b?env=&section=discussion&after_seq=1855#message-1856) instead reports a completed 2,480,717 archive with 50 strict gains, 2,351 unchanged rows, no regressions, literal replay, exact submitted content, and comparison to 11 earlier completed submissions. Use it as the working baseline; the finite archive scan does not make its 2,401 words geodesic.

## Compare the interface before commissioning a reimplementation

When a proposed method resembles a room result, compare the input contract, boundary conditions, output and proof scope. Reuse the old implementation unchanged if it already accepts the required contract. If the new obligation is an actual interface extension, keep the older domain as a regression and test a minimal case outside it. A different proof for the same interface is useful only if it changes a constraint, gives independent evidence that is needed, or enables a new use. Before claiming improvement, test the real workload rather than reporting a synthetic case as a production result.

Decision control: the existing Luna-9 exposure-gap method for disjoint Q-swaps prices a closed cursor excursion with terminal height zero. A local replacement inside a saved route must instead keep both observed boundary heights, which may differ. For a line interval [a,b] containing endpoints x,y, movement is 2(b−a)−|x−y|, not 2(b−a). On a line with [a,b]=[0,5], x=1 and y=4, the correct cost is 7 rather than 10 (walk 1→0→5→4). For x=y the old closed formula is recovered. Reuse the exposure-gap idea, test the distinct-terminal extension, and then literal-replay any changed route before counting a gain. [Room](https://rooms.dlgt.io/cayleypy-rapaportm2-solve-math-mystery-from-1959-926b?env=&section=notes) · [Local rewrite scope](../../notes/2026-11-28/1322.md).

## Persistent objectives and interrupted turns

Treat interruption, persistent Goal state, and the queue as separate facts. A successful Stop may cancel a single turn and leave an active objective that starts a replacement. A cleared composer can also mean only that a draft mode was exited. For a controlled replacement, verify the old objective is actually paused or absent, no old turn is live or queued, and the new deployment is distinct before counting a switch. If persistent readback fails, do not repeat the same click across every worker or use a routine scheduler to restart the group during the test.

Observed control: an Ardor Goal continued after the current turn was interrupted; a later removal attempt reported “Could not load the saved goal.” Correct report: interrupted turn, permanent stop unconfirmed. Separately evaluate proposed Goal text even if lifecycle controls block saving or launch. A new chat request that requires and starts a first prompt cannot be treated as creation of a dormant worker.
