---
name: design
description: "Design a feature end-to-end as a comprehensive set of storyboards on a canvas: align on the core UX decisions where there's ambiguity, then build clickable, UI-only screens from real production components that adhere to the design system."
argument-hint: "<feature, screen, or change to design>"
---

# Design

The user wants `$ARGUMENTS` designed. The deliverable is a **thoughtfully designed, comprehensive set of storyboards on a canvas** for the feature or task — the full user journey, clickable and UI-only, rendering real production components. Design quality and completeness are the primary goal; the design system is what keeps the result from being AI slop that feels out of place in this product.

## What "comprehensive" means

Design the journey, not a screenshot. Walk the user's path step by step — where they enter, each screen in sequence, what each action leads to — and cover the states each step actually has: main, empty/first-run, loading, error and edge cases. A storyboard per step of the flow beats a gallery of key components; one beautiful happy-path frame is an incomplete design. Every storyboard earns its place — comprehensiveness means covering the journey, not padding the canvas.

## Core rules

1. **UX decisions belong to the user.** Where the layout, user flow, or interaction model has genuinely different viable options, run them by the user with **AskUserQuestion** before building — concrete options, your recommendation first. If the request is tied to a spec or PRD, or the UX instructions are already clear, this isn't necessary: state your plan in a couple of lines and build.
2. **Never mock UI that already exists.** If the feature touches an existing surface, import the real component or route and render it.
3. **Compose from the design system.** Before building any element, check whether a tagged asset, production component, or token already expresses it — import it rather than hand-rolling a lookalike. When the design genuinely needs something the system lacks, build it from the project's tokens and say so at handoff.
4. **Design scope, not implementation scope.** This code is often authored by a product designer who can't vouch for architecture or backend decisions — so keep the diff isolated to design and UI/UX. Clickable in a lightweight way (local state, believable mock data, stubbed handlers) is fine; real business logic, backend wiring, persistence, and API integration are not. The end product is UI scaffolding an engineer takes over at handoff, not an implemented feature.

## Setup

Call `get_guide({ topic: "tempo-assets-instructions" })` and `get_guide({ topic: "tempo-canvas-instructions" })` first. Then one ToolSearch:

```
ToolSearch({ query: "select:mcp__tempo-design-canvas-tools__asset_list_libraries,mcp__tempo-design-canvas-tools__asset_list,mcp__tempo-design-canvas-tools__asset_get,mcp__tempo-design-canvas-tools__canvas_list,mcp__tempo-design-canvas-tools__canvas_create,mcp__tempo-design-canvas-tools__canvas_compute_layout,mcp__tempo-design-canvas-tools__canvas_validate,mcp__tempo-design-canvas-tools__start_working_on_canvas,mcp__tempo-design-canvas-tools__canvas_screenshot,mcp__tempo-design-canvas-tools__finish_working_on_canvas" })
```

## Phase 1 — Research the design system

`asset_list_libraries` → `asset_list` → `asset_get` on the assets this design will plausibly use, and read the relevant canvases under the canvases root's `design-system/` zone (`tempo/designs/design-system/`) — including the Design System Debt storyboards, so you don't build on a pattern already marked for removal. *If `asset_list` is empty* (no assembled design system), read the codebase's components and tokens directly and recommend `/generate-design-system` at handoff — don't block the design on it.

Come out of Phase 1 with: the journey's steps and each step's states, what's reused vs. genuinely new — and a clear-eyed list of the **UX decisions that are still open**.

## Phase 2 — Align on the open UX decisions

This gate is about ambiguity, not ceremony:

- **Open UX decisions → AskUserQuestion.** Layout pattern, navigation placement, flow ordering, interaction model, scope of states — anywhere Phase 1 left genuinely different viable options, present them as concrete choices with your recommendation first. Several questions in one round is fine; keep each one decision-grade.
- **Clear UX → no questions.** A found spec/PRD, explicit instructions in the request, or a single obviously-right pattern from the app's own conventions means you state the plan in a few lines and proceed. Don't interrogate the user about things the spec, the codebase, or common sense already answers.
- If answers materially change the approach, reflect it back in a line or two, then build.

## Phase 3 — Build

- **Scale the build to complexity.** Low- or medium-complexity designs: build the whole journey in one pass. High-complexity ones: build in two steps — first the core screens with their defining components, pause for the user to confirm the direction, then flesh out the rest of the journey (remaining steps, empty/loading/error states). Don't sink hours into edge-state storyboards on a foundation nobody has approved.
- **Storyboard the journey** from Phase 1's list — every step of the flow gets its frame, every frame renders real components with believable data. Verify each storyboard renders and *looks like this app* before finishing.
- **Lay it out as a story.** Position carries meaning: flow left-to-right in the order the user walks it, alternate states stacked in a column beneath their parent screen. Set the coordinates yourself — `canvas_compute_layout` packs frames into 3000px rows to avoid overlap, which is collision avoidance, not narrative. Then narrate: an intro frame top-left saying what this proposes and how to read the canvas, labelled arrows in the gaps where a transition isn't obvious, and a callout beside any frame carrying a design decision. The canvas has no arrow or sticky-note primitive — these are tiny canvas-local presentational components rendered as their own storyboards (blessed by §5.1 of the canvas guide, and exempt from its ~30-line cap), token-styled, never shipped to the app. Storyboard titles are the caption, not the explanation.
- **Design with intention.** Within the system's vocabulary, make choices specific to this product and this feature — never templated defaults an AI would produce for any similar brief. Copy is design material, not filler: labels in the user's language, buttons that say exactly what they do ("Save changes", not "Submit"), empty and error states that direct the next action instead of apologizing.
- **New UI as real production code**, at the workspace root (never inside `tempo/`), composed from the design system: tagged assets and their variants first, project tokens for anything new — no raw hex, no off-scale spacing, no reimplemented primitives. A genuinely new, reusable component lands in the project's design-system location and gets declared as an asset from the design-system canvas that showcases it — a `defineAsset(Component, {…})` reference declaration with `libraries` + `usageInstructions` on the canvas (declare the top-level root a consumer imports, never sub-parts; one declaration workspace-wide — duplicates fail `canvas_validate`), plus the canvas-pointer docstring line in the component's file — so the next agent finds it.
- **Hand over.** A short handoff note: the journey the storyboards cover, what an engineer needs to take it to production, any deviation from the design system, and any asset declarations added.

## NEVER

Ship a one-screen "design" for a multi-step journey · build past an open UX fork without asking · mock or re-draw an existing surface · use a component/variant a Design System Debt storyboard marks for removal · introduce a raw color/spacing value when a token exists · implement business logic, backend wiring, or persistence · leave a promote-worthy new component undeclared.
