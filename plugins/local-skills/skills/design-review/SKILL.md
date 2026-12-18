---
name: design-review
description: "Review a change's design on two independent tracks: mechanical adherence to the project's design system (assets, tokens, debt-listed patterns) and blind visual judgment against the design-system canvases. Works on the working diff, a PR, or a canvas."
argument-hint: "[PR number, branch, canvas name, or empty = working diff]"
---

# Design Review

Audit the target's UI work on two independent tracks, then weave one report. **Track A is mechanical**: does the code adhere to the project's design system — its tagged assets, tokens, and documented debt? **Track B is visual**: do the rendered screens *look* like they belong in this app, judged blind against the design-system canvases — the project's source of truth for how its UI should look? Two tracks because they catch different failures: code can use all the right components and still compose them into something that feels foreign, and a screen can look right while quietly hand-rolling everything. The deliverable is the report in chat (plus PR comments or canvas comment threads when reviewing those surfaces). This command reviews and advises; it never blocks and never fixes.

## Ground truth

`get_guide({ topic: "tempo-assets-instructions" })`, then load the design system: `asset_list` / `asset_get` for the blessed components and variants, the design-system canvases (the visual reference), and the Design System Debt storyboards. **Calibrate to maturity before judging**: against a locked-in system, a reimplemented primitive is a P1 violation; against a young one, the same code is a note plus a suggestion for what the system should grow — in that case findings feed `/generate-design-system refresh`, not a scolding. If there's no assembled design system at all, run Track A against the codebase's own conventions and say so in the report's first line.

```
ToolSearch({ query: "select:mcp__tempo-design-canvas-tools__asset_list_libraries,mcp__tempo-design-canvas-tools__asset_list,mcp__tempo-design-canvas-tools__asset_get,mcp__tempo-design-canvas-tools__canvas_list,mcp__tempo-design-canvas-tools__canvas_screenshot,mcp__tempo-design-canvas-tools__start_working_on_canvas,mcp__tempo-design-canvas-tools__finish_working_on_canvas" })
```

Resolve `$ARGUMENTS` to changed UI files (diff/PR) or a canvas. No UI surface in the target → say exactly that and stop.

## Track A — Mechanical adherence to the design system (deterministic, no aesthetics)

For every changed UI file, check the code against the asset index, the token set, and the Design System Debt storyboards — each finding cites file:line, the violated rule, and the exact fix:

1. **Invalid or deprecated usage**: props outside a component's type unions or `defineAsset` variants; components/variants the debt storyboards mark for removal.
2. **Reimplementation**: hand-rolled markup duplicating a tagged asset — fix is the import line.
3. **Token discipline**: raw colors, off-scale spacing/radii, undeclared font treatments — fix is the nearest token.
4. **Scope creep into the system**: the diff quietly changing a design-system component's API or styling as a side effect of feature work.
5. **Declaration hygiene** (when the diff touches design-system components or canvases): `asset_list` `fileErrors` (`duplicate_asset_declaration`, `component_declaration_outside_canvas` — these now fail `canvas_validate` for any canvas they involve), `missing_asset_declaration` (a canvas in a STRICT zone of the canvases root — `design-system/**` or `libraries/**` — with zero `defineAsset` declarations; fails `canvas_validate`), `asset_get` warnings (`missing_canvas_pointer`, `stale_canvas_pointer`, `redundant_canvas_declaration` — a component-bearing canvas must not also self-register; self-registration is strictly for component-less foundations pages), declarations of sub-parts instead of the top-level root a consumer imports (`SelectTrigger` where `Select` should be declared), and component declarations missing `libraries` or `usageInstructions`.

Severity: P0 breaks the system or ships an inaccessible state · P1 a user would notice as inconsistency · P2 debt · P3 nit. Tiebreaker: "would a designer file a bug about this?" — yes means at least P1.

## Track B — Visual judgment against the design-system canvases (blind, screenshots only)

Run as an isolated subagent that receives ONLY screenshots: the changed UI (via `canvas_screenshot` of the touching storyboards) and the design-system canvases as reference. No diff, no Track A findings — the whole point is judgment unanchored by the code. If no subagent is available this session, the report's first line must carry the banner `⚠️ DEGRADED: single-context`.

Judge on: palette and its dosage, type scale and hierarchy, density and spacing rhythm, radius and elevation language, state coverage visible in the frames, overall tone. The test: **would this screen sit unnoticed next to the design-system canvases, or would you spot the impostor?** Name what specifically gives it away. If the target has no renderable surface, skip Track B and say so — never judge pixels you didn't see.

## Synthesis and delivery

First line: verdict — ships as-is / ships after P1 fixes / needs rework (plus any degraded banner). Then findings most-severe-first, noting where the tracks agree (strongest signals) and where a mechanical finding is visually harmless (say so — an honest false-positive call builds trust). Close with the **adherence delta**: did this change grow the system, drift it, or neutral — and anything the system itself should adopt from it.

Delivery: chat report always; PR target → also inline review comments on the exact lines (Bitbucket: one `repo_pr_review` comment citing file:line per finding); canvas target → also comment threads pinned at the offending elements. P3 nits stay in chat only.

## NEVER

Soften a real P0/P1 to be polite · let Track A findings leak into Track B's subagent · report taste as a mechanical finding · flag young-system invention as a violation · fix anything · block anything.
