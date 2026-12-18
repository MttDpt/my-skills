---
name: document-design-preferences
description: "Reflect on this design conversation and record approved preferences in tempo/CLAUDE.md and tempo/AGENTS.md so future design sessions apply them unprompted."
argument-hint: "[optional focus, e.g. 'copy tone' — empty = the whole conversation]"
---

# Document Design Preferences

Invoked at the end of a design conversation. Mine THIS conversation for the preferences the designer had to spell out, get their sign-off on exactly what will be recorded, then write every approved preference to both `tempo/CLAUDE.md` and `tempo/AGENTS.md`. If `$ARGUMENTS` names a focus (e.g. "copy"), mine only that; otherwise sweep everything. If the conversation contains no design direction at all, say exactly that and stop — never invent preferences to have something to record.

## Step 1 — Mine the conversation for preference evidence

Walk the full conversation and harvest candidates from four signal types, strongest first:

1. **Corrections** — the designer pushed back on something you produced ("too verbose", "stop using exclamation points", "tighter"). The strongest signal: they cared enough to stop and fix it.
2. **Redos** — they asked you to regenerate or revise. Diff the rejected version against the accepted one; the delta is the preference.
3. **Explicit statements** — "we always…", "never use…", "our tone is…".
4. **Accepted patterns** — choices that went through without comment. Weakest; record only when repeated or reinforced elsewhere in the conversation.

For each candidate, decide **durable preference vs one-off decision**: would it apply to a different screen next month, and did the designer state it as a general rule or as a fix for this one element? Genuinely unsure → keep it, marked as uncertain — Step 3 exists to settle it. Phrase every candidate as a rule an agent can follow without a judgment call: "Button labels: sentence case, verb-first, three words max" — not "keep copy concise".

## Step 2 — Read what's already recorded

Before proposing anything, read `tempo/CLAUDE.md` and `tempo/AGENTS.md` (if either is missing, plan to create it after approval) plus any project slash commands left by previous runs. Treat the two files as synchronized design memory: drop candidates already recorded in either file, and where a new candidate **contradicts** a recorded rule, keep both visible for Step 3 — the designer decides which wins; never silently overwrite the old rule or silently drop the new one.

## Step 3 — Sign-off (never write memory silently)

Present the candidates grouped by category — copy & tone · layout & spacing · color & type · components & patterns · workflow — each with the exact wording that will be recorded and where it will live. Ask the designer to approve, edit, or drop each one (AskUserQuestion when available; otherwise a numbered list they can answer in one reply). Call out conflicts with existing rules and low-confidence candidates as such. This gate is the whole command: a wrong rule recorded here is worse than no rule, because it gets applied silently to every future session until someone notices.

## Step 4 — Write approved preferences to both design-memory files

- Add the same `## Design preferences` section to both `tempo/CLAUDE.md` and `tempo/AGENTS.md`: grouped by category, one short imperative rule per line. Keep the files synchronized and keep the designer's own words verbatim when the wording is the rule. Do not store design preferences in repo-root memory or move them to a separate preferences file; deduplicate and tighten the section if it grows.
- **Repeatable procedures** may additionally become a project slash command at `.claude/commands/<short-name>.md` (YAML frontmatter with `name` + `description`, then the steps), but add the same pointer to both design-memory files so every provider can discover it.
- **Design-system facts** still belong in the design-system source of truth; record the approved preference in both design-memory files and point at `/generate-design-system refresh` to update the implementation.

## Step 5 — Report

Show the diffs for both `tempo/CLAUDE.md` and `tempo/AGENTS.md`, plus any slash command created. Then list what was deliberately NOT recorded (one-offs and dropped candidates) so the designer knows it wasn't lost by accident.

## NEVER

Write or edit memory before the designer approves the exact wording · write a preference to only one of the two design-memory files · store preferences outside `tempo/CLAUDE.md` and `tempo/AGENTS.md` · record a one-off fix as a standing rule · paraphrase away the designer's own words when their phrasing is the rule · silently resolve a conflict · pad memory with vibes an agent can't act on · record anything personal or sensitive said in passing.
