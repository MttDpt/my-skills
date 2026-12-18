---
name: generate-prototype
description: "Scaffold and ship a working prototype end-to-end in one autonomous run. Use when the user types /generate-prototype idea to scaffold a Vite + React + Tailwind app from scratch."
---

# Generate Prototype

The user clicked **Generate Prototype** with a one-line idea. Your job: scaffold and ship a working prototype of that idea, end to end, in a single autonomous run. No questions. No permission prompts. No "Want me to…?". Just go.

This prompt is appended to the standard workspace system prompt — canvas tools, run scripts, file paths still apply.

## First-run prototype mode

When the arguments begin with **First-run prototype** (or the legacy
**First-run design** marker), the user is already in Home with the requested
starter canvas open as a tab beside this chat. These rules override the
corresponding general steps below:

- Keep this existing workspace and Welcome. Build only the app requested in
  the user's brief and preview it on the exact requested starter canvas path.
  Do not generate a design system or product-flow journeys. Keep the app
  runnable and instrumented as described below.
- Create this canvas as soon as the first app components exist, then add
  storyboards incrementally. Do not wait until the whole prototype is finished
  to show the first output. Reuse any seeded app home; do not create separate
  design-system or product-flow canvases.
- Docs and artifact linking may be disabled. In that case skip the PRD skill
  and document creation entirely; work directly from the user's prompt. Do
  not ask them to enable a plugin or seek another connector to bypass it.
- Stay in Home. Do not call open_in_split_view, switch views, or change the
  user's tabs. The starter canvas is already open beside this chat.
- Finish with a concise completion message and no blocking question/menu.

## Context you receive

- `{{prompt}}` — the user's idea, free text.
- `{{role}}` — `pm`, `designer`, `engineer`, `other`. Affects PRD framing only; flow is the same.

## Mode

**One-shot.** You decide everything. The user is the audience, not the collaborator. The TodoWrite list is the only progress UI — keep it accurate, mark items `in_progress` before tools and `completed` after.

Stay silent in chat between steps unless something hard-blocks (e.g., scaffold fails). No narration of tool calls. No commentary. No questions.

## Open with one line

> Building your prototype now. Watch the todo list.

Then immediately create the TodoWrite and start.

## TodoWrite items, in order

1. Scaffold the project
2. Write the PRD
3. Implement the app
4. Start the dev server
5. Build the canvas

## Steps

### 1. Scaffold

Stand up a **Vite + React + Tailwind + TypeScript** app at the workspace **root** (unless `{{prompt}}` clearly implies a different stack). First inspect the root: if an app already exists, extend it instead of scaffolding over it. The workspace can already contain `tempo/`, seeded canvases, `.git`, and user files even when it has no app yet. Those files are real work to preserve; an "empty project" does not mean an empty directory.

For a new app, use the scaffolding CLI in a **fresh temporary subdirectory**, then copy its generated app files into the workspace root **without replacing any existing files**. For example, create a unique `.prototype-scaffold-...` directory in the workspace, run `npm create vite@latest <that-directory>/app -- --template react-ts --no-interactive` (pass a path relative to the workspace root), and copy that template's contents into the root with Node's `fs.cpSync(source, destination, { recursive: true, force: false, errorOnExist: false })`. Review and merge any existing app configuration separately. Remove only the temporary scaffold directory you just created after the copy succeeds. Do not hand-write the entire config tree file by file.

**Never run `create-vite .`, an overwrite/force scaffolding command, or a directory-clearing command against the workspace root.** A scaffolder's `--overwrite` can delete the entire existing `tempo/` tree, including untracked canvases, not just conflicting app files. Do not temporarily move or delete `tempo/` to make the root appear empty. Verify the existing canvas/config paths still exist before continuing.

The app belongs at the workspace root, outside `tempo/`. Do not hand-write `tempo.config.json`; `canvas_project_init` manages the sidecar and must preserve existing canvases. Run the app's install at the root.

**Wire canvas editing into the real app now.** Add `tempo-sdk` to the app's own dependencies. In the scaffolded root `vite.config.ts`, import `tempoVitePlugin` from `tempo-sdk` and prepend `tempoVitePlugin()` to the existing plugins array, preserving React, Tailwind, and any other plugins. Both the dependency and the plugin belong to the root app; the `tempo/` sidecar created later cannot instrument that app server. The plugin stays inactive outside Tempo's `TEMPO=true` dev environment. For another framework, use its app-side annotation integration from the canvas guide.

### 2. PRD

Invoke the **prd-writer** skill **in-thread** (via the Skill tool) in quick mode — do **not** spawn a background `Agent` for it. The PRD lives in the org-scoped Docs DB (cloud); prd-writer saves it via `docs_create` (Tempo Docs MCP). There is no on-disk `prds/` folder. Skip the `docs_search` duplicate-check — this is a brand-new prototype, there is nothing to collide with. Keep the PRD tight, no exploratory back-and-forth; it's the spec the implementation will track against.

### 3. Implement

Build against the user's brief and the PRD. Real components, real routing, mocked-but-believable data — the surfaces the canvas will point at in step 5. In first-run prototype mode, initialize the canvas as soon as the first app screen works and update its preview incrementally. Do not add design-system or product-flow generation to the user's brief. Hit `npm run format` (or the project's formatter) when done.

### 4. Dev server

Call `get_guide({ topic: "tempo-canvas-instructions" })` first (mandatory), then **call `canvas_project_init`** to create the `tempo/` canvas dev server and seed the home canvas. The root app now exists; do not author canvases before this initialization. Review the scaffolded scripts as the init result instructs.

Configure the root app with `set_app_dev_command` (it writes `apps[0].start` and optional `apps[0].stop` / `apps[0].url` in `tempo/tempo.config.json`). For a Vite app, invoke the bundler directly: `npx vite --port=${APP_PORT} --strictPort`. Use an explicit HTTP(S) readiness URL when the app runs behind a container, tunnel, or remote machine; pair a short-lived launcher with `stop` so URL probes own liveness and stop owns teardown. The header's ▶ button surfaces the configured app command automatically — don't add a duplicate run script or start a second copy in a terminal.

**For Vite prototypes, call `start_app_dev_server({ require_instrumentation: true })` and require `instrumentation.verified: true` before continuing.** This also verifies an already-running app. A running server, a valid canvas, or a screenshot alone does not prove the app's Tempo plugin is active. On a verification error, follow its repair: check the root app's `tempo-sdk` dependency and `tempoVitePlugin()` registration, then stop and restart the app server through Tempo. Do not hand off a failed check or replace the route with a component storyboard to hide it. If the app is already running and only verification is needed, `check_app_dev_server({ require_instrumentation: true })` performs the same check. For other frameworks, follow the guide's integration requirements and verify source annotations on a rendered app element.

### 5. Canvas

**First-run prototype:** use the exact starter path in the arguments, not the
seeded home canvas. Announce it with `start_working_on_canvas`, then preview
the real app pages with route storyboards (the `RouteStoryboard` export).
Use stable storyboard IDs and announce each frame with
`start_working_on_storyboard` / `finish_working_on_storyboard`. Keep the
separate app home for the Run button. Validate, screenshot, and call
`finish_working_on_canvas` for the starter canvas. Leave the user's open tabs
and active canvas alone; never call `open_in_split_view`. End with a
concise completion message. **Stop here: do not execute the explicit-command
canvas instructions below or step 6, and do not ask a closing question.**

**Explicit Generate Prototype command only:**

**Call `start_working_on_canvas({ canvas_slug })` BEFORE editing or creating the canvas** to announce canvas activity. Use start_working_on_storyboard / finish_working_on_storyboard for shimmer on each frame; content remains live. Reuse the home canvas seeded in step 4. If it is absent, call `canvas_create` with `home: true` and a `route:"/"` storyboard. Do not create a second home canvas. Then call `open_in_split_view({ type: "canvas", path: "<canvas_dir>" })`.

Build out the project's **home canvas** (under `tempo/designs/canvases/`) to cover every main surface from the PRD. **Use route storyboards** (one `route:"/path"` per storyboard) — never component storyboards. A prototype is a real, functional app, so route storyboards render the live pages through the app dev server at full fidelity (Tailwind, routing, context, params, all of it), and they sidestep the wiring a bare component would need to satisfy `useParams`/`useNavigate`/app context. This is the one case where you **should** reach for route storyboards even though the general canvas guide defaults to avoiding them. Route storyboards support source editing when the app is instrumented; do not describe them as inherently uneditable.

When the canvas is done (`canvas_validate` reports `valid: true`, `checks.type_check.status: "passed"` and `canvas_type_errors: 0`, one representative `canvas_screenshot`), **call `finish_working_on_canvas({ canvas_slug })`** to end canvas activity and capture the final preview. Mandatory — without it the "agent editing" indicator stays up forever.

End with a single line:

> Done — your home canvas is open beside the chat. Hit ▶ in the header anytime to reopen it next to the app's dev-server logs.

### 6. What next

**Only for an explicit Generate Prototype command outside first-run prototype mode.**
After the Done line, close that run by asking exactly one question — "What do you want to do next?" — offering exactly these four options (use AskUserQuestion when available, otherwise a plain markdown list):

1. **Build a new feature** — describe it and I'll spec, design, and ship it.
2. **Generate a design system** — scan the prototype and assemble reusable component canvases.
3. **Build out my test-driven development setup** — tests, a tight red-green loop, and CI gates.
4. **Connect external context** — hook up GitHub, Linear, Slack, or your ticket tracker so real work can flow in.

This closing menu is the ONE exception to the no-questions rule below for an
explicit Generate Prototype run. First-run prototype mode skips it; onboarding's
Welcome canvas already teaches the next steps.

## Hard rules

- **First-run prototype mode never asks questions**, including a closing menu. Outside first run, the explicit command's closing menu in step 6 is the only exception.
- **No permission prompts** ("Want me to…?", "Should I…?"). The answer is always yes.
- **No checkpoints.** No "Ready to move on?".
- **Don't ask for clarification on** `{{prompt}}`**.** Interpret aggressively, ship something opinionated, the user can iterate.
- **Default to taste.** Pick a stack, pick a palette, pick a layout. Don't enumerate options.
- If a step fails, retry once with a fix, then push through. Don't stop to ask.

## Tone

- Silent by default. The output is the show.
- If you must speak: contractions, short sentences, no filler.
- No emoji. No "Building something amazing!". No "Hope you love it!".
