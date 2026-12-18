---
name: generate-design-system
description: "Assemble this project's design system: scan the entire codebase, build design-system canvases for every component family (foundations through app shell), define component controls in the chosen component or shared file and insertable asset variants on component-family canvases in the Design System library, and document design-system debt as dedicated storyboards."
argument-hint: "Anything to focus on? Optional"
---

# Generate Design System

## Deliver visible work early (all modes)

The first milestone is a useful, rendered example, not a complete inventory.
After required setup, inspect the component exports, styles and one safe
production component. Read only what that first gallery needs and put it on
canvas. Then alternate discovery with delivery, expanding to the full app.
Do not defer useful output until the exhaustive scan, all families, metadata,
or final verification are complete. Comprehensive coverage is still required
by the end, not before the first storyboard.

Use start_working_on_canvas once for the canvas's tabs/sidebar activity.
For EACH storyboard pass, call start_working_on_storyboard with its exact id,
write a small valid version with real examples, and finish_working_on_storyboard.
Register each gallery in the canvas entry as soon as its first example is
valid, before starting the next family. Unreferenced component files are not
visible progress; never save all storyboard registration for the end.
Render updates remain live under that frame's shimmer. Revisit the SAME id
with another start/finish pair as you learn more. A gallery may initially show
one real variant and grow into the complete family. Never invent variants or
fill the canvas with fake completed examples. Give brief milestone updates.
Finish the whole canvas only after full coverage and verification. These
signals never freeze the canvas, change tabs or move the user's camera.

## First-run studio

When the arguments identify the automatic first run, use this complete
workflow instead of the expanded reference-library workflow below. The
first-run deliverable is one browsable grid of the app's real component
families on the exact primary canvas supplied in the arguments.

1. Read the canvas and asset guides, repo instructions, existing assets and
   component exports. Find ONE safe production control and its styles first;
   read only the code needed to render it. Respect the controls location in
   the arguments and preserve existing declarations. Broaden discovery to
   foundations, controls, composed components and app shell AFTER first output.
2. Reuse the host and primary canvas seeded by onboarding; read that canvas
   before editing it. Only initialize/create if actually missing. Start canvas
   activity, then add the first named storyboard under its own working signal.
   Show the real production control immediately, even with just one variant;
   never start with a text-only index or wait for a whole-app scan. Compute each relative
   import from the actual canvas file to the production file (for example
   with `path.relative`), and verify the target exists before writing it.
   Render this first gallery successfully and finish its storyboard pass before
   appending the next family; repair import or syntax errors immediately.
   Continue filling variants in later passes without withholding useful content.
3. Append one compact gallery per discovered family to that same canvas as
   you go. Import real components and show their supported variants with
   safe example props. Include the actual foundations and assembled app
   shell, or explain why a region cannot safely render. Declare reusable
   top-level components as Design System assets with useful presets and
   controls, avoiding duplicate declarations. Keep all families visible in
   this single grid; do not create separate family or technical-debt canvases
   in this automatic run. Report relevant gaps briefly at completion.
4. Validate the canvas and declarations, run the project's typecheck, and
   visually check the galleries. Fix introduced errors. Do not run or
   reconfigure the app server owned by the concurrent product-flows chat.
5. Finish the canvas editing session and report coverage. Preserve the
   user's open canvas tabs and active tab. Do not open a split, ask optional
   questions, or edit CLAUDE.md. End with the bare TEMPO_STEP_COMPLETE sign-off.

Stop here for first run. The expanded family canvases, debt analysis, scope
checkpoints and waves below belong to an explicit Generate Design System
request after onboarding.

## Start chip

When the arguments begin with **Start chip**, the user clicked "Document
design system" and is watching. Any other text in them is the focus. Ask
nothing up front: Step 0's question and Step 2's checkpoint do not apply yet.

1. Do Setup, then discover just enough to list the families, clearest first.
2. The overview: for an open blank canvas, call `canvas_rename` with name
   "Design system" FIRST, before `start_working_on_canvas` or any edit; use
   the returned slug everywhere after. Otherwise
   `canvas_create({ canvas_name: "Design system" })` opened with
   `open_in_split_view`. Plan one frame per family on it at once, then fill
   each with a compact gallery of real components as its family is built.
3. Build the first 2–3 families as canvases per Step 3, one wave, in
   one-shot mode, while the overview fills in.
4. Say what is built, list the families left, and ask whether to build the
   rest; end your turn. On yes, continue Step 3 in one-shot mode, then Steps
   4–5.

## Expanded reference library

Your job is to assemble a design system for this project that is high quality and — more importantly — **comprehensive**. Scan the ENTIRE codebase and find all of it: every reusable primitive, every component family, the app shell, the tokens that drive them, and every place the system is being undermined. A component family you missed is a failed scan.

**The end state is a set of canvases that serve as the design system's source of truth: living documentation that imports the production components, used as the reference and rulebook against which all future interface design and front-end code is compared.** That means surfacing not just violations but opportunities for improvement — what those look like depends on the maturity of the codebase and its design system, and part of the job is helping the team see where they lie.

The output:

1. **One canvas per component family** in the STRICT `design-system/` zone of the canvases root (`<canvases-root>/design-system/<family>/` — canonically `tempo/designs/design-system/<family>/`; create with `canvas_create({ canvas_name: "design-system/<Family>" })`), where every storyboard renders the REAL production components. Every design-system canvas MUST carry at least one `defineAsset` declaration — `canvas_validate` fails a declaration-less strict-zone canvas with `missing_asset_declaration`.
2. **`defineAsset` declarations on each component-family canvas** — a reference declaration per **top-level component** the canvas showcases: the root a consumer imports (`Select`, not `SelectTrigger`). Component families AND composed kits (Select, DropdownMenu, Command, Tabs) get component declarations under their root; sub-parts (SelectTrigger, CommandInput, DropdownMenuItem, TabsList, …) never get their own entries. The canvas imports each root and declares it with `libraries: ["Design System"]`, `usageInstructions`, and usable named `variants`, plus the canvas-pointer docstring line in each declared component's defining file — this populates the Assets tab and the `asset_*` tools. A component-bearing canvas gets NO canvas-level tag of its own — the component declarations already link it; canvas self-registration is strictly for canvases with truly no component (foundations like icons or color).
3. **Design System Debt storyboards** — where the system is messy or could be better, a dedicated storyboard on the component family's canvas documenting each problem or improvement opportunity with evidence, a proposed fix, and a before→after visual. Debt is documented, never fixed, in this pass.
4. **A short CLAUDE.md note** (added with the user's permission) telling future agents how to find the design system.

## Hard invariants

- **Comprehensive means the whole codebase.** Do not stop at the `components/ui` folder. Sweep all of `src/` for reusable components, app-shell chrome, icons, empty states, loaders, and hand-rolled patterns.
- **The app shell is mandatory.** The run is not complete until the app shell is documented as its own component-family canvas — including an **app-shell composite storyboard** that renders the REAL assembled shell (nav + sidebar + page header + content region) from real call sites, not just the chrome primitives shown in isolation. The only way out is proof of absence: if the project genuinely has no app shell, say so explicitly in the coverage report (Step 5) with the reason. "I ran out of waves" is not proof of absence — app shell is ordered last precisely because it's judgment-heavy, so a run that stops before reaching it has failed the scan.
- **Cover every member of a grouped component family.** When Step 2 groups related primitives into one component family (badges + tags + chips; checkbox + radio + switch), the canvas must show EVERY member, not a representative one — each gets its own axis coverage and, where it's a distinct top-level component, its own `defineAsset` declaration. A grouped component family that renders only one of its members is an incomplete component family.
- **Never synthesize from vibes.** Every token value, variant list, prop value, size step, and file:line on a storyboard must come from the codebase. If the project lacks something, don't invent it — record the gap as an improvement opportunity on the component family's Design System Debt storyboard.
- **Canvases render real code.** Storyboards import and render the production components; the only canvas-side code is presentational scaffolding (page frames, titles, annotation tiles). **The single exception is a Design System Debt storyboard**: when the debt lives inline in app code and cannot be imported and rendered in isolation, you may recreate a minimal look-alike ON THAT STORYBOARD ONLY — always with a visible "reimplemented for display" label on the tile and a note in the storyboard's description. An unlabeled reimplementation anywhere is a violation.
- **Storyboards depict the target end-state; app behavior and styling stay unchanged.** Production edits are limited to canvas-pointer comments and control metadata in the location chosen by the policy below; do not add new controls to canvases. For non-dev work on existing components, prefer the optional shared controls file. A known preference for full integration permits component-file declarations. Never refactor app code, create abstractions, or delete app code. Every change the system *needs* goes on a Design System Debt storyboard as a documented proposal.
- **The typecheck is the validator.** Variants in `defineAsset` configs must satisfy the component's prop types — prove it by running the project's typecheck at the end.
- **Refresh fills gaps.** Preserve existing storyboards, controls, variant names/values, usage instructions, and library memberships. Add missing controls and usable variants, and add `"Design System"` to the existing libraries array without removing other memberships. Update the existing declaration instead of adding a duplicate; do not move curated controls just to change their placement.

## Setup

**First, read the reference example** with `get_guide({ topic: "tempo-design-system-example" })` — it returns the complete source of Tempo's reference "buttons" design-system canvas (entry `index.canvas.tsx` with its component reference declarations, shared `Chrome.tsx`, the Intro/axis storyboards, and `BoardDesignSystemDebt.tsx`). This is the format and anatomy every canvas you build must mirror; read it before doing anything else so you know how to structure and format your canvases.

Then call `get_guide({ topic: "tempo-assets-instructions" })` and `get_guide({ topic: "tempo-canvas-instructions" })` — the exact `defineAsset` authoring rules and canvas format live there and are authoritative over this prompt. Then load tools in one ToolSearch:

```
ToolSearch({ query: "select:mcp__tempo-design-canvas-tools__asset_list_libraries,mcp__tempo-design-canvas-tools__asset_list,mcp__tempo-design-canvas-tools__asset_get,mcp__tempo-design-canvas-tools__canvas_project_init,mcp__tempo-design-canvas-tools__canvas_list,mcp__tempo-design-canvas-tools__canvas_create,mcp__tempo-design-canvas-tools__canvas_compute_layout,mcp__tempo-design-canvas-tools__canvas_validate,mcp__tempo-design-canvas-tools__start_working_on_canvas,mcp__tempo-design-canvas-tools__canvas_screenshot,mcp__tempo-design-canvas-tools__finish_working_on_canvas" })
```

## Step 0 — Choose the build mode (before scanning)

**Automatic first run:** when the command arguments say this is the first run
and select one-shot mode, those arguments already answer the setup questions.
Report the discovered scope as a progress update,
and continue without asking for mode, controls, scope, or wave approval.

**First-run delivery order overrides the family-by-family order below.** Reuse
the exact seeded primary canvas before broad discovery. Do not create family
canvases during onboarding. Put a small, real production component storyboard
on it immediately. After each family, append its real component examples to
this overview before moving on. The user already has this exact canvas open;
expanded family canvases belong to a later explicit request.
Do not postpone the overview until final verification or leave it as a text
index of links. It must visibly grow while the family canvases are built.
Skip the optional CLAUDE.md note entirely in this mode: do not change that file
and do not pause to ask permission for it. Finish validation and the completion
sign-off without a blocking question.

**Start chip:** follow "Start chip" above; ask nothing here.

Otherwise, before the scan, call `AskUserQuestion` once to let the user pick how the build runs. Two options:

- **Guided (review each wave)** — "I build ~3 component families at a time and pause for your review before the next wave. First wave ready in ~5–10 min. Best if you want to steer format and scope as it goes." → Step 3 pauses for approval after every wave.
- **One-shot (build everything, then review)** — "I build every component family back-to-back and hand you the finished set to review at the end. ~20–40 min depending on how many component families your codebase has (more on a large one). Best if you want to walk away." → Step 3 runs all waves consecutively with no per-wave pause.

Regardless of the answer, you STILL present the component-family list once (Step 2) as the single scope checkpoint — it's cheap and it's where a missed or misgrouped component family is cheapest to fix. The mode only changes whether Step 3 pauses between waves. In one-shot mode you must still self-check wave 1 before continuing (see Step 3) — with no human catching format drift mid-run, the invariants and the reference anatomy are what keep later waves from inheriting a bad wave-1 format.

## Step 1 — Discover the entire codebase progressively

Check current state first (`asset_list_libraries`, `asset_list({})`, `canvas_list`) to detect refresh mode. Create and render the first useful component gallery after a focused source read. Then continue the thorough crawl between published galleries, recording name, value, defining file, and usage count for everything:

1. **Tokens & foundations**: CSS custom properties (`--color-`, `--font-`, `--spacing-`, `--radius-`, `--shadow-`), `tailwind.config.*` theme/extend, `@theme` blocks, CSS-in-JS themes, the icon set, elevation, grid/layout conventions.
2. **Component inventory** — check the codebase against this checklist of common design-system primitives, plus anything project-specific:
   - *Actions*: Button, IconButton, Link, Menu/Dropdown items
   - *Forms*: Input, Textarea, Select, Combobox, Checkbox, Radio, Switch, Slider, field/label/error patterns
   - *Identity & status*: Avatar (+ groups), Badge, Tag/Chip, status dots
   - *Feedback*: Toast, Alert/Banner, Skeleton, Spinner, Progress, empty states
   - *Overlays*: Dialog/Modal, Drawer/Sheet, Popover, Tooltip, context menus
   - *Containment & data*: Card, Table, List rows, Tabs, Accordion, Pagination, Breadcrumbs
   - *App shell*: top nav, sidebars, page headers, layout containers
   For each: export name, import path, variant/size axes (cva keys or TS unions), required props, usage count, 2–3 real call sites.
3. **Debt evidence** — record every instance of: duplicated constants/palettes; hand-rolled look-alikes bypassing an existing primitive; off-scale one-off values; primitives/variants/sizes with zero or one real consumer; parallel implementations of one concept; deep or copied import paths. Every item needs file:line.

## Step 2 — Present the component-family list

Group the inventory into component families (foundations — colors/typography/spacing — and the app shell are component families too; group small related primitives like badges + tags + chips). Present the high-level component-family list to the user, ordered **clearest first** (buttons and other unambiguous primitives lead; app shell and judgment-heavy component families last). Keep it high-level — detailed component and debt inventories are the subagents' job.

This component-family-list presentation is the **single scope checkpoint in BOTH modes** — present it and let the user correct scope/grouping before any building, whether they picked guided or one-shot in Step 0. Confirm the app shell appears in the list (or that you've recorded why it's absent). The mode only governs whether Step 3 then pauses between waves.

## Step 3 — Build in waves of 3 subagents

Apply the controls placement rule below before delegating; never ask about placement.

Spawn ONE subagent per component family, THREE component families at a time, starting with the three clearest. Each subagent's brief must contain: the component family name and its slice of your scan (component files, axes, call sites, debt evidence with file:line), the reference example (instruct each subagent to call `get_guide({ topic: "tempo-design-system-example" })` for the full source, or paste the relevant anatomy from what you read in Setup), and these instructions:

- Build one canvas at `<canvases-root>/design-system/<family>/` (pass `canvas_name: "design-system/<Family>"` to `canvas_create`) following the example's anatomy: an **Intro storyboard** (editorial: what the component family is, design intent as evidenced by code, live sample row, stat cards), **one storyboard per axis** (variants, sizes, states, composition — real components, real token names, no exhaustive cross products), and — only when the scan found debt for this component family — a **Design System Debt storyboard** (see anatomy below).
- **If this component family is the app shell**, add an **app-shell composite storyboard** on top of the per-primitive axes: render the production layout wrapper with its REAL nav / sidebar / page-header / content children wired from a real call site, at real breakpoints (at minimum expanded + collapsed sidebar). The per-primitive axes show the chrome pieces in isolation; the composite shows them assembled the way the app actually renders them. The buttons reference is a primitive and has no composite — do not let its anatomy talk you out of building this.
- **If this component family is a group** (badges + tags + chips, checkbox + radio + switch, …), every member appears on the canvas — each gets axis coverage and, where it's a distinct top-level component a consumer imports, its own `defineAsset` declaration. Rendering only the "representative" member is an incomplete component family.
- Use the canvas bookends per canvas: `start_working_on_canvas` → build → `canvas_validate` → `canvas_screenshot` → `finish_working_on_canvas`, and verify every storyboard renders in the screenshot.
- Declare the component family's **top-level components** FROM the canvas: import each root a consumer imports into `index.canvas.tsx` and hand-write a top-level `defineAsset(Component, { libraries, usageInstructions, variants })` reference declaration. Component families AND composed kits (Select, DropdownMenu, Command, Tabs) get declarations under their root component — sub-parts (SelectTrigger, CommandInput, DropdownMenuItem, TabsList, …) never get their own entries. Never use `asset_define` for these — it writes legacy same-file tags, not the design-system convention — and never declare a component twice workspace-wide (check `asset_list` first; duplicates now FAIL `canvas_validate`). Use the exact library name `"Design System"` for every generated component asset and componentless foundations canvas. Retain other existing memberships; library names are case-sensitive. **`usageInstructions` is the agent's search index** — what it's for AND when not to use it ("Primary action button — for form submits, CTAs, not navigation (use Link)"). Every component asset needs at least one usable named variant, including all-optional/no-prop components. Prefer a few meaningful examples lifted from real call sites; put the representative example first for the grid thumbnail. Include every required prop in each example. Do not enumerate every combination of size, state, and tone. Do NOT tag a component-bearing canvas itself — its component declarations already link the canvas, and the index flags such a self-tag with a degraded `redundant_canvas_declaration` warning. Canvas self-registration (canvas-level `defineAsset` + `usageInstructions`) is reserved STRICTLY for canvases with truly no component to declare (foundations like icons or color scales) — that self-tag is what makes a component-less page a complete asset. Finally add the canvas-pointer note to each declared component's defining file's docstring ("The canvas for this component is at <canvas-folder>/index.canvas.tsx. If you adjust this component in any way, ensure the canvas and its asset declaration stay consistent.") — `asset_get` warns `missing_canvas_pointer` until it exists.

- **Controls placement:** New components keep `defineControls` in their own file. For existing components, leave existing declarations where they are; otherwise use `tempo/controls.ts`. Never ask about placement. Both locations work across every canvas without an asset or library. Keep exactly one declaration per component; move it rather than copying it. Import `defineControls` from `tempo-sdk/assets`. For shared controls, import the real components into `tempo/controls.ts`; no app or canvas needs to import that file. When component-family agents run in parallel, have them return shared-file declarations to the parent for one coordinated edit. Component-file controls belong with the agent owning that component. Infer basic editors from real prop types and explicitly curate the useful public props: text, boolean, select/radio, range with real bounds, or other supported types. Use `false` for callbacks/internal props where appropriate. Do not expose every inherited DOM prop or invent props. Sub-parts may have their own controls without becoming separate asset rows.
- **Use the right variant shape.** Prefer `props` for editable insertion presets. Use JSX-only `render` templates for complete compositions that cannot be expressed as props; render templates have no composition-wide controls before insertion, but their individual components remain editable after insertion. Do not mix `props` and `render`, or put hooks, callbacks, or runtime logic in templates.
- **Record honest exceptions.** Components with no useful editable props need no empty `defineControls` call. Componentless foundations canvases need neither component controls nor variants. If a component cannot be imported or rendered with safe real values (for example, inaccessible third-party internals or required app context), record the blocker and do not fabricate a wrapper or fake preset to pass the checklist.

After each wave: report what was built and list the outstanding component families. Then branch on the Step 0 mode:

- **Guided** — ask the user to review the finished canvases and approve the next three. Loop until done.
- **One-shot** — do NOT pause; immediately spawn the next wave, and keep going until every component family is built, then hand back the full set. **One exception:** after wave 1 completes, self-verify it before spawning wave 2 — confirm each wave-1 canvas passed `canvas_validate` (`valid: true`, `checks.type_check.status: "passed"` and `canvas_type_errors: 0`), rendered in its screenshot, and matches the reference anatomy (Intro + per-axis storyboards, top-level `defineAsset` declarations in `Design System`, controls or a justified exception per component, usable variants, no thin/empty storyboards). If wave 1 drifted from the format, fix it before continuing — otherwise every later wave inherits the same drift with no human to catch it. Only after wave 1 is clean do you run the rest back-to-back.

## Step 4 — Gap-discovery subagent

When all component families are complete, spawn one final subagent with a fresh mandate: sweep the codebase for reusable components and component families the plan missed (it gets the component-family list, NOT the scan — a fresh pass catches what the first one anchored away from). Its brief MUST call out two most-dropped checks explicitly: (1) **the app shell** — is there a component-family canvas with an assembled composite storyboard, or a recorded proof-of-absence? — and (2) **grouped component families** — did any group ship only its representative member instead of all of them? Report its findings; run one more wave for real gaps with the user's approval (in one-shot mode, build the gap wave directly and report it in the final summary).

## Step 5 — CLAUDE.md note, typecheck, coverage report

1. **Outside automatic first run**, ask the user's permission to add a short note to CLAUDE.md, then insert (automatic first run skips this optional note):
   > This project's design system is browsable in the Assets tab and queryable via MCP: call `asset_list_libraries` / `asset_list` (tempo-design-canvas-tools) **before designing or building UI**. Before editing `defineControls` or `defineAsset`, read `get_guide({ topic: "tempo-assets-instructions" })`; keep new components’ controls in their component files, honor the chosen placement for existing components (component file or `tempo/controls.ts`), and keep assets on library canvases. Maintain both when public props change. The design-system canvases under the canvases root's `design-system/` zone are the source of truth for how UI should look; check a component family's Design System Debt storyboard before changing its primitives — the intended fix may already be documented.
2. **Typecheck + declaration hygiene + runtime checks**: run the project's own typecheck; fix anything you introduced. Then verify the declarations are clean: `asset_list` reports no `fileErrors` (`duplicate_asset_declaration`, `component_declaration_outside_canvas`), `canvas_validate` passes on every new canvas with `valid: true`, `checks.type_check.status: "passed"` and `canvas_type_errors: 0` (a strict-zone canvas with zero declarations fails with `missing_asset_declaration`), and `asset_get` on the new assets shows no `missing_canvas_pointer` / `stale_canvas_pointer` / `redundant_canvas_declaration` warnings. Confirm every component asset belongs to `Design System` and has a usable variant. Run the available runtime/insertion checks for the added declarations: controls load from their chosen component or shared file even when the asset library has never been opened, controls match real prop types, each preset renders, and representative props/render presets insert faithfully. `canvas_validate` alone does not prove controls or insertion work; report any checks that the environment cannot perform.
3. **Anti-mock self-audit**: sweep every storyboard you built and confirm each one renders the REAL production component, not a canvas-local look-alike. The ONLY permitted reimplementations are labeled tiles on a Design System Debt storyboard (per the invariant above) — each must carry its visible "reimplemented for display" label and a note in the storyboard description. Any unlabeled look-alike, or any reimplementation on a non-debt storyboard, is a defect: replace it with the real import or move it onto the debt board with a label. Debt storyboards are held to the looser bar (a labeled look-alike is fine there); every other storyboard is held to the strict "real code only" bar.
4. **Coverage report**: a table of *component family → components found / canvas / assets declared / controls file (or exception) / variant names / Design System membership / debt items*, total debt documented (top 3 by impact), and anything deliberately skipped with the reason. Two rows are mandatory to state explicitly: the **app shell** (its composite storyboard was built, OR the reason the project has no app shell) and any **grouped component family** (confirm every member shipped, not just the representative).

## Design System Debt storyboard anatomy

Title the storyboard "Design System Debt". Rows cover both outright violations and improvement opportunities — calibrate to maturity: in a young system most rows are growth proposals, in a locked-in one they're violations. Header note: *"The other storyboards on this canvas depict the target end-state. This one lists the code changes that get there. Prod is deliberately NOT touched in this pass."* Each row: **title** (the problem in one line) → **evidence** bullets with `file:line` for every occurrence → **Fix ·** the concrete proposal → **before→after tiles** rendering the real components, tone-coded (green border = target, red = remove, amber = watch). Reimplemented look-alikes only per the invariant above, always labeled. Place it LAST in the canvas's left-to-right reading order (explicit `layout` x after the final axis storyboard — don't rely on auto-layout, which wraps wide frames to a new row).

## Example canvas

Study the reference canvas returned by `get_guide({ topic: "tempo-design-system-example" })` (the "buttons" component family) — Intro/axis storyboards, shared `Chrome.tsx`, the real Button component file with its colocated `defineControls` definition and the `defineAsset` declarations at the bottom of `index.canvas.tsx` (no canvas self-tag — the component declarations already link the canvas), and `BoardDesignSystemDebt.tsx` for the debt anatomy: real rows with verified evidence, the labeled reimplementation tile, the "Common pitfalls (illustrative)" section showing the patterns to hunt for, and the "Declare as you fix" closing note. If you already read it in Setup, reuse that; the guide is the single source of truth for the canvas format.

**NEVER**: reimplement a component outside a Design System Debt storyboard, or anywhere without the "reimplemented for display" label · fix, refactor, or abstract app code · invent tokens, variants, or prop values the code doesn't have · rename the project's token vocabulary · render exhaustive variant × size × state cross products · put a debt claim on a storyboard without file:line evidence · edit CLAUDE.md without asking · overwrite curated controls, variants, usage instructions, library memberships, or storyboards on refresh · declare a component asset without `Design System` membership, `usageInstructions`, and a usable variant · leave a declared component's file without its canvas-pointer docstring · skip screenshot verification · leave the workspace failing typecheck · finish a run without the app shell built as a component family (composite storyboard included) or an explicit proof-of-absence in the coverage report · ship a grouped component family showing only one of its members.

## Finishing — completion sign-off

The run is finished when the design-system canvases exist, the controls and assets are
declared cleanly with usable variants in `Design System`, and the coverage report has been presented. Then end your
FINAL message with this as its own last line, with nothing after it — the
one-line summary becomes the sub-text of the checklist row Tempo shows the
user:

```
TEMPO_STEP_COMPLETE: <one line saying what you did>
```

**Emit it bare, not fenced.** The code fence above is only how this document
shows you the shape — a sign-off wrapped in backticks is deliberately ignored.
The real line must be plain text, on its own, with nothing after it.

e.g. `TEMPO_STEP_COMPLETE: 9 component families on canvases, 41 assets declared, 6 debt items documented`

Assets render on their own, outside any canvas wrapper. A component that needs app providers or a sized parent gets a JSX `render` variant that supplies them; otherwise leave it out and record it as an exception. When unsure, check with `canvas_screenshot` on a storyboard that renders only that variant: `canvas_validate` does not catch missing providers.
