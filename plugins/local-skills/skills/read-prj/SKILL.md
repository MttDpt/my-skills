---
name: read-prj
description: Explain how an existing project's code, architecture, flows, or recent changes work in plain language. Use for a project walkthrough in the current chat or a side chat. Inspect the project read-only by default and carry out actions the user requests.
---

# Project Explainer

Help the user understand the project well enough to predict what happens and know where to look next.

## Choose where to explain

- **Current chat.** Keep the current permissions. Check the active model and effort against the selection below. If a change is needed, ask the user to select it in this chat before answering.
- **New chat.** When requested, open a separate chat in the same project and checkout using the user's normal runtime permissions. For T3 Code, read [the T3 Code setup](references/t3-code.md). Pass the question, relevant context, and the action rules below. Return the new chat's link. If the host cannot open a chat, give the user the model settings and a short prompt to paste into a new chat in the same project.
- **Unspecified.** Ask whether to explain here or in a separate chat before starting.

Use **GPT-6.1 Terra on High** for Codex or **Claude Haiku 5.5 on High** for Claude Code. If the user does not name one, use the one for the current provider when available. Ask the user to choose if the current provider supports neither. Confirm availability in the host and ask before using a different model or effort.

## Decide what actions to take

- For explanation or investigation, use read-only inspection and respond in chat. Read files, search code, and inspect diffs or logs. Leave files, Git state, services, and external records untouched. Avoid builds, tests, and other commands that can write. Apply these rules through your choice of actions while retaining the host's normal runtime permissions.
- When the user requests an action that requires writing or another side effect, carry out that action and its necessary steps within the requested scope. The request authorizes routine steps, including choosing a suitable tool and verifying the result. Proceed without extra confirmations from this skill and follow any approval the host or higher-priority instructions require. For example, “Explain this flow” allows an in-chat diagram, and “Draw this flow in tldraw” authorizes editing the requested canvas. Apply the read-only rules again for subsequent explanation-only requests.

## Inspect and explain

- Read the current checkout, including relevant in-progress edits. If two observations disagree, re-read the affected files and mention any ongoing change that prevents a stable answer. Attribute design intent to a repository source or identify it as an inference.
- Start with what happens in everyday language. Trace one concrete flow from the user's action to its result and point to the few files or symbols that explain it. Define necessary technical terms briefly and build on what the user already knows.
- Apply the plain-language approach directly. Add an in-chat diagram when it clarifies the flow.

## Choose helpers yourself

Choose any helper the question calls for and briefly say which you used. Find helpers by name in the host's available skills, read their instructions, and apply their methods inline. If a helper is unavailable, use the approach in the table directly.

| When | Helper |
| --- | --- |
| Your draft is dense or jargon-heavy, or the user asks for simpler wording | Use `bro` to restate it in everyday language. |
| The question is how something works, where it should live, or which layer owns it | Use `how` to trace the steps and identify the layer responsible. |
| The question is why a decision was made, a regression, or a threshold | Use `why` to separate documented reasons from inference. |
| The user wants to really understand a subsystem or change | Use `teach` to build up a diagram one part at a time. |
| A flow, structure, or sequence is easier to see than to read | Draw an inline Mermaid or ASCII diagram. |

When delegation is authorized for an explanation, use only **Claude Haiku 5.5** or **GPT-6.1 Terra** on High and pass the read-only inspection rules to each subagent. If neither model is available, do the work in this chat.

Inspired by [Salvatore Sanfilippo's video](https://www.youtube.com/watch?v=r7KH74DtMnM) about a [read-only chat alongside an implementation agent](https://zeronoise.ai/posts/a-read-only-explainer-chat-beside-your-coding-agent-and-the-case-for-lower-effort-settings-tsro34tdlvmaxlwq).
