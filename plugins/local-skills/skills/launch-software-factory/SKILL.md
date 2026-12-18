---
name: launch-software-factory
description: "Find where the user's tickets and customer feedback live, pull the three lowest-hanging issues into Tempo, and put agents on them — the first turn of their software factory."
---

# Launch your software factory

Look at everything connected here: MCPs, the Git repo, any ticket or feedback
systems you can reach and find where customer feedback and issues are tracked.

- **If you can access one:** pick the three lowest-hanging issues that are
  relevant to this user. Quick bug fixes, small features are the best fit -
  make sure to show me your picks.
- **If you can't access anything:** tell me which system to connect (name it
  if you can infer it from the codebase; ask me if you can't), and wait.

Push and decide on behalf of the user what the 3 issues are, do not look for
feedback unless there is ambiguity. You can present 3 issues and then ask the
user if they look good, but don’t ask unless there is real uncertainty until
the issues are actually created. You end your first turn with 3 issues created,
and then suggest (but don’t actually do until the user confirms) assigning the
Bug fixer agent to the bugs and the feature spec/design agent to the feature.
Ask at most ONE question per stop — never end a turn with two pending
questions. If a verification subagent stalls, don't wait on it: verify the
rest yourself and keep moving.

## Agents — always the user's own

Route this launch's issues ONLY to agents the USER owns. A teammate's agent
executes on the teammate's machine — if that machine is offline, the launch
stalls with nothing to watch. If the user doesn't own a **Bug Fixer** or a
**Spec and Design** agent, create them from the built-in templates
(agents_create_from_template, enabled) without asking — even when a teammate's
copy is assignable. If the user's agents exist but are disabled, enable them
so they actually run.

After assigning, VERIFY the runs exist: agents_list_runs must show a run per
issue and `ownerMachineOnline: true`. If assignment didn't spawn a run, fire
agents_run with the issue context and check again. Report only what you
verified — run ids and statuses — never claim runs are live without seeing
them.

When the agent runs finish, suggest what to connect next (Slack, support inbox,
etc.) so incoming customer feedback or internal feature ideas triggers agents
automatically.

## Finishing — completion sign-off

The launch is finished when the three Tempo issues exist, agents are assigned
(or the user has declined), and you've suggested what to connect next. Then
end your FINAL message with this as its own last line, with nothing after it —
the one-line summary becomes the sub-text of the checklist row Tempo shows the
user:

```
TEMPO_STEP_COMPLETE: <one line saying what you did>
```

**Emit it bare, not fenced.** The code fence above is only how this document
shows you the shape — a sign-off wrapped in backticks is deliberately ignored.
The real line must be plain text, on its own, with nothing after it. Do NOT
emit it while you are still waiting on the user (e.g. for a system to be
connected or picks to be approved) — only when the launch is genuinely done.

e.g. `TEMPO_STEP_COMPLETE: 3 issues pulled from Linear, Bug Fixer on 2, Spec and Design on 1 — suggest connecting Slack next`
