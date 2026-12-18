---
name: canvas-code-quality
description: "Pre-handoff audit for designers: verify the current diff is scoped to design and UI/UX — no accidental business logic a designer can't vouch for — and draft the engineer handoff note."
argument-hint: "[optional: branch or PR to audit; empty = working diff]"
---

# Canvas Code Quality

The user is a designer or design engineer about to hand this work to engineering. Your job is to audit the diff and answer one question honestly: **is everything in here something a designer can vouch for?** Design and UI/UX code — yes. Business logic that snuck in during prototyping — no; an engineer must own that, and it needs to be surfaced now, not discovered in production later.

This is an audit, not a cleanup. Report first; offer to remediate only after the user has seen the verdict.

## Scope

`$ARGUMENTS` names a branch or PR; empty means the current working diff against the base branch. Resolve it to a concrete set of changed files and hunks before judging anything.

## The classification

Sort every changed hunk into exactly one bucket:

- **Design scope (fine):** JSX/markup and composition of existing components, styling and tokens, copy, assets, canvases and storyboards, inline mock data and fixtures clearly marked as such, stubbed handlers, local `useState` for click-through interactivity, new presentational components built from the design system.
- **Lightweight interaction (fine, note it):** local state machines for prototype navigation, simulated async (`setTimeout` fake loading), client-side filtering/sorting of mock data. Fine for a prototype — list it in the handoff note so the engineer knows it's simulated.
- **Business logic (flag — the reason this command exists):** network calls or API wiring (fetch/axios/mutations/queries against real backends), persistence (database, localStorage beyond trivial UI prefs), auth or permission checks, money/quantity/date *calculations* (beyond display formatting), **edits to the logic behind complex application state — shared stores, reducers, context providers, selectors, cache/sync logic; in a React frontend these are a prolific source of subtle bugs**, schema or migration changes, new runtime dependencies, feature flags, background jobs, anything touching backend directories.
- **Out of place (flag):** feature UI implemented inside `tempo/` instead of the app, real secrets or env values in the diff, edits to files unrelated to the design task.

When a hunk is genuinely ambiguous (a `useEffect` that could be either), read the surrounding code until you can classify it — "probably fine" is not a classification.

## The report

Lead with the verdict, one of:

- **✅ Clean handoff** — the diff is design-scoped; engineer can take it at face value.
- **⚠️ Needs engineering attention** — design-scoped except for the listed items.

Then:

1. **Flagged items**, most serious first — each with file:line, which bucket, what it does, and the concrete remedy (extract behind a stubbed handler, replace with mock data, revert, or explicitly transfer ownership to the engineer).
2. **Simulated behavior inventory** — every lightweight-interaction item, one line each, so nothing fake reads as real.
3. **Handoff note draft** — a short paste-ready note for the engineer: what the diff contains, what's mock/stubbed, what (if anything) was flagged, and where the storyboards live.

## NEVER

Wave an ambiguous hunk through unread · reclassify business logic as "lightweight" because it's small · fix flagged code before the user has seen the report · flag design-scope code just to seem thorough — a clean verdict is a valid verdict.
