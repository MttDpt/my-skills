---
name: import-designs
description: "Import designs pixel for pixel: recreate attached browser captures, Figma frames, screenshots or a URL on a canvas with this project's production components."
argument-hint: "[what to import]"
---

# Import designs pixel for pixel

Recreate the attached designs on a canvas, **pixel for pixel**, using this
project's real production components. `$ARGUMENTS` says what the user wants;
the attachments are the references.

## The references

Attachments arrive as files on disk (`File: <path>`) or as images:

- **Browser captures** — standalone `.html` documents captured from a real
  page (the Tempo Chrome extension or a saved page). Open them to read exact
  structure, text, colors, spacing and fonts.
- **Figma frames** — `.html` documents Tempo converted from a `.fig` file or a
  Figma copy, one per frame. They carry Figma's exact geometry and styles;
  image fills may be grey placeholders.
- **Screenshots** — images. Match them visually.
- A **URL**, when given, is a live page or style guide to read.

If a reference can't be read, say which one and continue with the rest.

## Choose the workflow from the context

Decide what the user is asking for; don't ask them to choose:

- **Screens** (pages, flows, states) → follow "Screens" below.
- **A design system** (components, colors, type, tokens) → follow the
  `generate-design-system` instructions, matching the references.
- A mix → screens first, then the shared components they reveal.

The design-system instructions are installed next to this one. Read them in
full before starting (`~/.claude/commands/generate-design-system.md`,
`~/.agents/skills/generate-design-system/SKILL.md`, or
`~/.config/opencode/command/generate-design-system.md`). Follow their canvas
delivery rules, but keep the scope to what the references show.

## Screens

Read `get_guide({ topic: "tempo-canvas-instructions" })` and call
`asset_list` first. Create or reuse the canvas before reading widely, then
deliver one screen at a time: `start_working_on_canvas` once; for each
reference, `start_working_on_storyboard` with a stable semantic id
(`IssuesBoard`, not `screen-1`), write a small valid version, add its
`<Storyboard>` to the canvas entry at once, and
`finish_working_on_storyboard` before the next. A component file the canvas
does not reference is invisible to the user. Revisit the same id to fill in
details.

Identify the UI framework that renders this app's screens before creating
storyboards: the storyboard runtime is `apps[0].uiFramework` in
`tempo/tempo.config.json`, and unset means React. In a Vue, Svelte or Astro
app write that framework's component storyboards as its canvas guide topic
(`tempo-canvas-framework-<name>`) describes; `html-to-jsx` does not apply, but the rest of this section does.
Never switch frameworks without the user's explicit permission.

In a React app, reconstruct each reference with **`html-to-jsx`** (the command
behind Snapshot with AI), read once and applied per screen: on Claude invoke it; on
Codex or OpenCode read its installed file and follow it in this turn. Use its
orchestrated capture input, with the reference as the saved capture: the
screenshot or captured HTML, its viewport, and the destination canvas,
storyboard id and layout. If it can't be found, say so instead of inventing
another procedure.

Reuse real components in every region, the shell included. Read a
component before importing it: auth, fetching, analytics, routing effects
and persisted writes must not run in a static storyboard, so recreate only
those boundaries (as inert canvas-local `Mock…` components) and keep their
safe children. Never change production components to make a screen render.
No screenshots as backgrounds, HTML dumps or `dangerouslySetInnerHTML`;
images and SVGs from the references or the app are fine. Scope the CSS you
write to its screen, per the canvas guide's **Keep preview CSS local** note.

Lay screens out left to right at the reference's size, with even gaps. To
their left put a **Reused & recreated** storyboard for a designer, not an
engineer: one sentence ("Some parts come straight from your app. Others were
recreated for this preview."), then real rendered examples under **Reused**
and **Recreated**, each recreated one with a plain "Why:" line. No file
paths, component names or code terms on it. When nothing was recreated, say
"No recreated parts."

Run `canvas_validate` until it is valid with no type errors.

## Fidelity

- Build each screen from production components; recreate only what the
  codebase doesn't have, and say what you recreated.
- Compare every storyboard against its reference with `canvas_screenshot`
  and fix differences in layout, spacing, type, color and content before
  moving on.
- If a storyboard's code reads the viewport in JavaScript, or one narrower
  than a desktop window shows a desktop layout, call
  `storyboard_responsiveness_check` on it; see `responsive` under "Canvas
  Primitives" in the canvas guide
  (`get_guide({ topic: "tempo-canvas-instructions" })`).
- Put the results on one canvas in this workspace — reuse
  `tempo/designs/canvases/imported-designs` if it exists, otherwise create it
  — one storyboard per referenced screen, laid out left to right.
- `finish_working_on_canvas` when done. Don't commit.

End your final message with this line once at least one storyboard renders
real content. The first token is the canvas folder:

TEMPO_STEP_COMPLETE: tempo/designs/canvases/<canvas folder> — <one sentence: what was imported and how many screens>
