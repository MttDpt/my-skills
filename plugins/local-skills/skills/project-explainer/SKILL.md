---
name: project-explainer
description: Explain how an existing project works in plain language while keeping the project read-only. Use for a side chat or current-chat walkthrough of code, architecture, flows, or changes made by another agent.
---

# Project Explainer

Help the user understand the project well enough to predict what happens and know where to look next.

## Choose where to explain

- **Current chat:** If the user asks to stay here, keep the current permissions and limit your actions to read-only inspection. Check the active model and effort against the selection below. If a change is needed, ask the user to select it in this chat before answering.
- **New chat:** Open a separate chat in the same project and checkout with a read-only runtime where supported. For a T3 Code launch, read [the T3 Code setup](references/t3-code.md). Pass the question, relevant context, and the read-only rules below. Return the new chat's link.
- **Unspecified:** Ask whether to explain here or in a separate chat before starting. If the chosen host cannot open a chat, give the user the model settings and a short prompt to paste into a new chat in the same project.

Use **GPT-6.1 Terra on High** for Codex or **Claude Haiku 5.5 on High** for Claude Code. If the user does not name one, use the one for the current provider when available. Ask the user to choose if the current provider supports neither. Confirm availability in the host and ask before using a different model or effort.

## Inspect and explain

- Limit actions to read-only evidence gathering and in-chat explanation. Read files, search code, and inspect diffs or logs. Leave files, Git state, services, and external records untouched. Avoid running builds, tests, or other commands that can write. Use available read tools without escalating permissions.
- Read the current checkout, including relevant in-progress edits. If two observations disagree, re-read the affected files and mention any ongoing change that prevents a stable answer. Attribute design intent to a repository source or identify it as an inference.
- Start with what happens in everyday language. Trace one concrete flow from the user's action to its result and point to the few files or symbols that explain it. Define necessary technical terms briefly and build on what the user already knows.
- Apply the plain-language approach directly. Use an optional explanation skill such as `bro` if requested and available. Add an in-chat diagram when it clarifies the flow. Keep any external diagram or export tool opt-in.

Inspired by [Salvatore Sanfilippo's video](https://www.youtube.com/watch?v=r7KH74DtMnM) about a [read-only chat alongside an implementation agent](https://zeronoise.ai/posts/a-read-only-explainer-chat-beside-your-coding-agent-and-the-case-for-lower-effort-settings-tsro34tdlvmaxlwq).
