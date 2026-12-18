# Launching a project explainer in T3 Code

Use the top-level thread launch tool when the user chooses a new chat. Bind the existing worktree when the active chat uses one. Use the project root when that is the active checkout. Select the requested model on High, defaulting to the current provider's option from [the skill](../SKILL.md). Check the live provider catalog before launching. In T3 Code, pass the matching `modelSelection`:

| Provider | `instanceId` | `model` | `options` |
| --- | --- | --- | --- |
| Codex | `codex` | `gpt-6.1-terra` | `{"reasoningEffort":"high"}` |
| Claude Code | `claudeAgent` | `claude-haiku-5-5` | `{"effort":"high"}` |

Use the live instance ID if it differs from the listed default.

For Codex, launch with `runtimeMode: "approval-required"` (Supervised) when available. This uses a read-only filesystem sandbox with user approvals. Keep the explainer inside the sandbox and instruct it to avoid permission escalation. Prefer tools that can inspect without approval. Use the host’s enforced read-only setting for other providers when available. Otherwise, apply the same limits in the launch prompt and describe the protection as instruction-based.

Include this in the launch prompt along with the user's question and relevant context:

> Act as the project's explainer. Choose helper skills yourself as `read-prj` describes. Use only Haiku 5.5 or GPT-6.1 Terra for any subagent, and ask before using a write-capable tool. Inspect the live checkout using read-only tools. Leave files, Git state, services, and external records untouched and avoid permission escalation. Another agent may be changing the code, so re-check details that conflict. Explain the behavior in plain language, trace a concrete example when useful, and cite the files or symbols that support it.

Follow the launch tool's read or wait guidance and share its returned link.

[T3 Code's Codex runtime mapping](https://github.com/pingdotgg/t3code/issues/21138)
