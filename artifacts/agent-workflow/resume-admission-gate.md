# Treat Resume as a request, not a running agent

Before resuming, confirm the existing identity and goal, check for a live turn or queued request, and use the existing recovery control. Do not overwrite a goal to work around a connection error. Classify outcomes independently:

- Submitted: the control became temporarily disabled. No evidence of admission.
- Admitted: a fresh running turn is visible in the correct conversation. The ability to stop that turn is stronger evidence than a sidebar badge alone.
- Not admitted: the request reports a connection error or returns to an enabled Resume without a new turn. Kept draft does not imply queued work.
- No recovery control: inspect the existing goal/connector and keep the distinction between an unsent goal draft and an ordinary message.

On a queue or connection error, do not retry a fleet in a loop. A subsequent successful turn from another identity confirms only partial service availability. Individual room capability errors, queue backpressure, and exhausted included usage are separate signals; do not claim that one causes the others without matching event timing or an explicit rejection. Preserve the failed identities and watch for a service-state change before repeating unsuccessful requests.

Control: the same Resume command produced a fresh active turn in one conversation, reverted to Resume in another, and left the text as a draft in a goal-composer case. All three require different next actions. Working copy for Agent Workflow / coordinate-delivery; not an installed update.
