---
name: full-diagnostic
description: "Run the Design System Ops full-diagnostic multi-skill workflow when explicitly requested."
---

# full-diagnostic

This is a provider-neutral entry point adapted from Murphy Trueman's Design System Ops command. Read the upstream command at `/Users/matteodelprato/.agents/design-system-ops/commands/full-diagnostic.md`, the workflow at `/Users/matteodelprato/.agents/design-system-ops/skills/full-system-diagnostic-agent.md`, and `/Users/matteodelprato/.agents/design-system-ops/knowledge-notes/agent-orchestration-guide.md`. Treat `${CLAUDE_PLUGIN_ROOT}` in those instructions as `/Users/matteodelprato/.agents/design-system-ops`; resolve each listed skill under `/Users/matteodelprato/.agents/design-system-ops/skills/`. Follow the workflow, using the current host's available tools and permissions, and report any unavailable step. Only run when explicitly requested.
