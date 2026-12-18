---
name: harden
description: "Tighten the design-system components themselves so violations become harder to write: delete dead surface, narrow loose prop types, constrain escape hatches. For mature, locked-in design systems only — every change is proposed, approved, then applied with all callers migrated."
argument-hint: "[optional: component or family to harden, e.g. 'Button']"
---

# Harden

Harden the design-system components' own APIs — stricter types, less dead surface, fewer escape hatches — so that deviating from the system becomes hard to write in the first place: both AI agents and humans get compile errors instead of drift. **This is for the most mature design systems only**: hardening a system still finding its shape just calcifies guesses.

This command changes production code — which is why nothing is applied without explicit approval, and every applied change ships complete: component + all migrated callers + updated canvas + green typecheck.

## Step 1 — Evidence

`get_guide({ topic: "tempo-assets-instructions" })`; load the asset index and the Design System Debt storyboards (documented debt is the hardening backlog); read the target components' sources and count real callers per prop/variant/size. `$ARGUMENTS` may scope to one component or family. If the system looks immature (few tagged assets, high churn, debt boards full of growth proposals rather than violations), say so and stop — recommend letting the system settle first.

## Step 2 — Propose the hardening plan

For each target component, propose specific moves from this menu — each justified by evidence, never by taste:

- **Delete dead surface**: variants, sizes, tones, and props with zero callers (the debt storyboards usually have these already).
- **Narrow loose types**: `string` props that real usage shows are enums → union types; numeric free-for-alls → the scale's steps.
- **Make invalid states unrepresentable**: boolean-prop soup → variant axes; mutually exclusive props → discriminated unions.
- **Constrain escape hatches**: an unrestricted `className`/`style` passthrough → removed, or narrowed to layout-only concerns, per the project's appetite.
- **Enforce usage requirements in types**: icon-only buttons require `aria-label`; components that need a provider say so in their types.
- **Guardrails outside the components**: if the project has lint infrastructure, propose rules (ban arbitrary-value classes duplicating tokens, ban deep imports) — proposed as part of the plan, same approval bar.

Each proposal: current API → hardened API → **blast radius** (caller count, what migration looks like) → which violation class it prevents. Present the plan and let the user approve items individually via AskUserQuestion (multi-select) — approving the plan is approving specific items, never a blanket yes.

## Step 3 — Apply the approved items only

Per approved item: change the component, **migrate every caller** (pixel-identical rendering for surviving usages — hardening tightens the API, it never redesigns), update the component's `defineAsset` config (on its declaring canvas — variants and `usageInstructions` live there) and its design-system canvas to the new API, and mark the corresponding debt-storyboard row resolved. Run the project's typecheck (and lint, if rules were added) — an item isn't done until the workspace is green. Report per item: what changed, callers migrated, files touched.

## NEVER

Apply anything not explicitly approved · leave a caller unmigrated or the typecheck red · change how a surviving usage renders · harden based on taste without caller-count evidence · run against an immature system · let the defineAsset config or family canvas drift from the new API.
