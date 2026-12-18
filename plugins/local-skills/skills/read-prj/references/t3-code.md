# Launching a project explainer in T3 Code

Use the top-level thread launch tool when the user chooses a new chat. Bind the existing worktree when the active chat uses one. Use the project root when that is the active checkout. Select the requested model on High, defaulting to the current provider's option from the skill. Check the live provider catalog before launching and pass the matching `modelSelection`.

| Provider | `instanceId` | `model` | `options` |
| --- | --- | --- | --- |
| Codex | `codex` | `gpt-6.1-terra` | `{"reasoningEffort":"high"}` |
| Claude Code | `claudeAgent` | `claude-haiku-5-5` | `{"effort":"high"}` |

Use the live instance ID if it differs from the listed default.

Omit `runtimeMode` and `interactionMode` so T3 Code inherits the calling thread's configured modes. Apply the read-only behavior through the launch prompt.

In the launch prompt, tell the agent to use `read-prj` and include the user's question, relevant context, and both rules from “Decide what actions to take” in the skill. This gives the new chat the same read-only default and lets it act on later requests without extra confirmations.

Follow the launch tool's read or wait guidance and share its returned link.
