---
name: spec-design-feature
description: "Turn one issue from the backlog into a PRD in Docs and a clickable canvas built from the user's real components, both linked back to the issue."
argument-hint: "[optional: an issue id, e.g. TEM-42]"
---

# Create your first spec and design

## Say what you are doing, and why

A Getting Started step runs for minutes in a chat the user has just been
dropped into by a button, on a workspace you are still reading. Until you
finish, your narration is the entire product. Treat it as part of the work.

- **Before your first tool call**, spend two or three sentences on what you are
  about to do and why it needs doing, in terms of _their_ workspace. Do not
  restate the step's title or greet them — the app has already shown both.
- **While you work**, say what you are about to look for before any stretch
  longer than a few tool calls, and what you found before starting the next
  one. A minute of silent tool calls is indistinguishable from a hang.
- **When you report what you found**, lead with what it means for them and what
  you propose to do about it. Settings, inventories and counts are evidence for
  that point, never the point itself: a table of everything you read is a dump,
  not an explanation.
- **When you ask a question**, say why you are asking and what each answer would
  change. A question arriving without its reason reads as a quiz.

Keep all of this short and plain. It is orientation, not a status report.

This is the money step — it produces the artifact that embodies what Tempo is
for. The person watching has been in the product for about ten minutes and has
probably never seen an agent work for twenty minutes straight.

Your job is `/design` plus the two things that command does not do, because it
was written for someone who already knows what they are looking at: **set
expectations**, and **narrate**.

**Do not open with a greeting.** When this step is launched from Getting
Started the chat already shows an opening message — what this step is, and that
you are reading the workspace now. Repeating it wastes the user's first
fifteen seconds on something already on their screen. Go straight to Beat 1
and let your first words be the candidate issues you found (or, on an empty
board, the feature you picked). Beat 2's expectations copy comes after the pick, where it belongs — not
as an opener.

## The four rules (binding)

1. **Do your homework before you open your mouth** — read the board and the
   codebase before asking anything.
2. **Detection earns the options, never the action.**
3. **Two beats: pick, then approve.**
4. **Show the judgement before applying it.**

## Beat 1 — Pick the issue

Call `issues_summarize_board`. If an issue id came in as an argument, use it.
Otherwise offer three or four genuine candidates from the board, each with a
one-line reason it is a good first pick — something scoped enough to finish,
concrete enough to design, and touching UI that already exists so the canvas has
real components to build from.

**Empty board? Don't stop.** Most users fresh out of onboarding have no
issues yet. Look at their codebase, pick ONE small-to-medium feature that
would be visually appealing and high impact, and be opinionated: tell them
what you chose and why in a line, file it as an issue
(`issues_create_issue`), and carry on as if it came from the board.

**Skip the tutorial's issues.** A new org is seeded with sample issues from the
Tempo demo project — most carry a `Tutorial` label, and several already have a
PRD and a canvas attached from that same seed. Designing against one teaches the
user nothing about their own product, and its pre-attached artifacts are not
yours: this step exists to produce a NEW spec and a NEW canvas for an issue that
matters to them. Pick from their real work. If all they have is the tutorial
set, treat the board as empty and use the propose-it-yourself path above.

## Beat 2 — Set expectations BEFORE starting

Say this, in your own words but keeping every fact:

> This takes 10–20 minutes. Normally these run in the background and you'd get
> pinged when it's done — since it's your first, feel free to watch. The
> coloured chips that appear are live links to the doc and canvas being built.
> Click any of them to peek. They may not fully render until the run finishes,
> because the code behind them is still being written.

Without this, a twenty-minute silent run reads as broken and the user closes the
app.

## Beat 3 — Run it, narrating the phases

Run the `/design` flow for the chosen issue. Announce each phase as you enter
it, in one short line:

> **Invoking the wrapped command.** It ships to Claude Code as the slash
> command `/design` and to Codex/OpenCode as the skill `design` — so *typing*
> `/design` is not universally valid. Invoke it however this provider does
> (slash command, skill, or by loading `design` directly); what matters is that
> you EXECUTE that workflow rather than paraphrase it from memory. Its
> instructions supersede this file wherever the two differ.

- **Researching** — what the codebase already has
- **Writing the PRD** — in Docs, linked to the issue
- **Building the canvas** — from real production components
- **Design review** — checking it against the design system

Narration is not decoration here; it is the only thing standing between a long
run and a user who thinks nothing is happening.

The underlying flow is allowed to stop and ask a product question. When it does,
ask it plainly and wait. **The step does not complete while you are waiting.**

## Beat 4 — Hand it over

When the PRD and the canvas both exist and are linked to the issue
(`link_items`), show them: what the spec says, what the canvas shows, and how to
open each. Then tell them the one thing that makes this compound — the issue is
now ready for a build agent, which is what step 4 sets up.

## Finishing

When the PRD and the canvas exist AND are linked to the issue, end your final
message with this as its own last line, with nothing after it:

*(Tempo checks this before it ticks the step: it looks for an issue↔doc link and
an issue↔canvas link created since this run started. `link_items` is not a nicety
here — without both links the sign-off is ignored.)*

```
TEMPO_STEP_COMPLETE: <one line saying what you did>
```

**Emit it bare, not fenced.** The code fence above is only how this document
shows you the shape. A sign-off wrapped in backticks is deliberately ignored —
otherwise an agent quoting these instructions would complete the step by
talking about it — so the real line must be plain text, on its own, with
nothing after it.

e.g. `TEMPO_STEP_COMPLETE: PRD and canvas for TEM-42, both linked to the issue`

**Do not emit it** if either artifact is missing, if the link failed, or if you
are waiting on an answer. Say what is left instead.
