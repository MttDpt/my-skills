---
name: set-up-starter-canvas
description: "Put one live screen of this app on a canvas: a centered route storyboard of the home screen, or one main-screen storyboard when routes genuinely can't work."
argument-hint: "[guidance]"
---

# Set up a starter canvas

Give the user a canvas with **exactly one storyboard showing a real screen of
their app**, centered and ready to play with. This is a quick setup, not a
project: do not generate a design system, product flows, or more than one
screen. Apply `$ARGUMENTS` as guidance.

Work autonomously. Don't ask setup questions; decide, and say briefly what
you decided and why.

## 1. Quick analysis (keep it short)

Read just enough to answer:

- What UI framework and bundler the app uses, and where the app package lives.
- How the app starts in development (`package.json` scripts, README).
- The main/home screen and its web route (usually `/`).
- Whether a browser can actually render it. Judge the real runtime, not the
  framework name: an Electron renderer served by Vite, or React Native with
  an Expo web target, usually **can** render a route.

## 2. Route storyboard first

1. If the project has no `tempo/tempo.config.json`, run `canvas_project_init`.
   It seeds the home canvas, `tempo/designs/canvases/home`, with one route
   storyboard for `/`. Read the canvas guide (`get_guide`) before editing
   canvases.
2. Pick the starter canvas:
   - the home canvas, when it holds only that single route storyboard (use the
     main route instead of `/` if `/` is not the app's main screen);
   - otherwise, if this workspace already has `tempo/designs/canvases/getting-started`,
     reuse it;
   - otherwise create `getting-started` with `canvas_create` and one route
     storyboard. Never add a second storyboard to an existing canvas.
3. Set the app dev command with `set_app_dev_command`; for a subfolder app,
   pass `app_dir` relative to the project root (the folder containing `tempo/`).
   Its description and
   `get_guide({ topic: "tempo-canvas-route-storyboards" })` have the
   per-framework table. Make sure the app's own bundler config has the
   Tempo plugin and `tempo-sdk` dependency so the route is editable.
4. `start_app_dev_server` (with `require_instrumentation: true` for Vite
   apps) and `canvas_screenshot` the storyboard. It must show real screen
   content — not a blank frame, a spinner, or an error page.

A missing dependency, a failing install, a port clash or an env file the app
needs are **not** proof that routes can't work. Repair what you reasonably
can (install dependencies, copy an example env file, pick the right start
command). If a credential or access only the user has blocks you, stop and
tell them exactly what is missing. Do not sign off.

## 3. Fallback: one main-screen storyboard

Only when the analysis shows the app has no browser-renderable target — for
example a purely native iOS/Android app or a desktop-only UI — replace the
route storyboard with **one** component storyboard of a representative main
screen:

- Reuse the app's own renderable components where you can.
- If native runtime dependencies prevent that, build a minimal, editable
  presentation of that one screen that follows the app's real design (its
  colors, type, spacing and copy).
- Remove the unusable route storyboard so exactly one storyboard remains.
- Tell the user in one or two sentences why a route couldn't work.

## 4. Finish

- Keep the storyboard at the canvas origin (`x: 0, y: 0`) so Tempo centers
  and fits it when the canvas opens. Exactly one storyboard on the canvas.
- Verify once more with `canvas_screenshot`, then `finish_working_on_canvas`.
- Leave the user's navigation alone; Tempo opens the canvas for them.
- Do not commit. Opening a PR is a later step.

End your final message with this line, and only when the storyboard renders
real content. The first token is the canvas folder:

TEMPO_STEP_COMPLETE: tempo/designs/canvases/<canvas folder> — <one sentence: route or fallback, and which screen>
