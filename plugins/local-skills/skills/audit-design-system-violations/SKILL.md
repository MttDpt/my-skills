---
name: audit-design-system-violations
description: "Sweep the codebase against a locked-in design system: find colors outside the palette, off-scale values, hand-rolled copies of blessed components, and deprecated-pattern usage. Findings land as evidence on the Design System Debt storyboards."
argument-hint: "[optional focus, e.g. 'colors only' or a directory]"
---

# Audit Design System Violations

This project's design system is locked in — the tagged assets, tokens, and design-system canvases are the law, and this command finds everywhere the codebase breaks it. This is for **mature systems**: the premise is that a deviation is a violation to fix, not creativity to tolerate. (If the project has no assembled design system, stop and recommend `/generate-design-system` — there's no law to audit against yet.)

Findings are documented, never fixed.

## Step 1 — Load the law

`get_guide({ topic: "tempo-assets-instructions" })`, then `asset_list_libraries` → `asset_list` → `asset_get` for the blessed components and their variants; the tokens from the foundations canvases; the Design System Debt storyboards (patterns already documented there are known debt — track their *spread*, don't re-litigate them). `$ARGUMENTS` may narrow the audit to one dimension or directory.

```
ToolSearch({ query: "select:mcp__tempo-design-canvas-tools__asset_list_libraries,mcp__tempo-design-canvas-tools__asset_list,mcp__tempo-design-canvas-tools__asset_get,mcp__tempo-design-canvas-tools__canvas_list,mcp__tempo-design-canvas-tools__canvas_validate,mcp__tempo-design-canvas-tools__start_working_on_canvas,mcp__tempo-design-canvas-tools__canvas_screenshot,mcp__tempo-design-canvas-tools__finish_working_on_canvas" })
```

## Step 2 — Sweep, one subagent per dimension (parallel)

- **Palette** — raw hex/rgb/hsl and arbitrary color classes (`bg-[#…]`) that aren't in the token set; per hit, the nearest token.
- **Typography** — font families, sizes, and weights outside the declared scale.
- **Spacing & radii** — off-scale one-offs (`p-[13px]`, `rounded-[7px]`) where a scale step exists.
- **Component bypass** — hand-rolled look-alikes of tagged assets: raw `<button>` where `Button` exists, div-soup cards beside `Card`, inline toggles, re-implemented empty states. The asset index is the checklist.
- **Deprecated usage** — call sites still using variants/components the Design System Debt storyboards mark for removal.
- **Declaration hygiene** — the asset index's own signals: `asset_list` `fileErrors` (`duplicate_asset_declaration`, `component_declaration_outside_canvas` — `canvas_validate` now FAILS on these for any canvas they involve, so they block canvas work until fixed), strict-zone canvases missing declarations (a canvas under the root's `design-system/**` or `libraries/**` zone with zero `defineAsset` declarations — fails `canvas_validate` with `missing_asset_declaration`), per-asset `asset_get` warnings (`missing_canvas_pointer` / `stale_canvas_pointer` — the component file's docstring must name its declaring canvas — and `redundant_canvas_declaration` — a canvas that declares components must not also self-register; self-registration is strictly for component-less foundations pages), sub-part declarations where the top-level root belongs (`SelectTrigger` declared instead of `Select`), and design-system component declarations missing `libraries` or `usageInstructions`.

Every finding: file:line, the violated rule, the exact fix (nearest token / the import line for the blessed component). No aesthetic opinions — this audit is mechanical; judgment calls belong to `/design-review`.

## Step 3 — Aggregate and report

Deduplicate, then rank **systemically**: one violation repeated 40 times is one finding with 40 occurrences, and it outranks 10 singletons. Report in chat: total counts per dimension, the top systemic violations with occurrence counts and worst-offending files, and the handful of one-off oddities worth a look.

## Step 4 — Land the evidence (with permission)

Offer to append the confirmed systemic findings to the relevant family's **Design System Debt storyboard** (creating it if the family canvas lacks one), following the standard debt-row anatomy — title, file:line evidence, Fix, before→after tiles, reimplemented-for-display labels where needed. That makes the audit durable: every future `/design` run steers around what this audit found. File issues only if the user asks.

## NEVER

Fix a violation (document only) · report an aesthetic judgment as a violation · pad the report with occurrences of already-documented debt as if newly discovered · flag code inside the canvases root (`tempo/designs/` — canvases may legitimately show anti-examples) · run against a project with no assembled design system.
