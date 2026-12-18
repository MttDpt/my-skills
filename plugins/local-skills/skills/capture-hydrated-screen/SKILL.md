---
name: capture-hydrated-screen
description: "Put one screen of this app on a canvas three ways, joined by arrows: the live route storyboard, a flat JSX snapshot under it, and under that the same screen rebuilt from the codebase's real components. Use when a request needs a real screen of the app on a canvas, to design in or next to."
argument-hint: "<screen: a path such as /settings, or what the screen is> [canvas name]"
---

# Capture hydrated screen

Put **one screen** of this app on a canvas, top to bottom, each joined to the
next by an arrow, with a small card to its left saying what it is:

1. the **route storyboard**: the live app, on that screen;
2. a **snapshot**: the same screen as flat JSX;
3. the **rebuilt screen**: the snapshot rebuilt from the codebase's real
   components.

`$ARGUMENTS`, or whoever sent you here, names the screen and may name the
canvas. Be fast: take the first reasonable answer at every step and never
stop to polish. Work autonomously; don't ask setup questions.

You need: the screen's path (find it in the router config or the `app/` or
`pages/` folders when you were given a description), a short name for it
("Settings"), and a canvas (default: name it after the screen). If the
caller gave ids or layouts, use them exactly.

## 1. Canvas and route storyboard

Do this before you understand the app.

1. No `tempo/tempo.config.json`: `canvas_project_init({ host: "standalone" })`.
   This installs only `tempo/`; its host matches the app's framework. In a
   monorepo, pass `app_dir` as the app's folder relative to the project root
   in that call. Keep
   an existing host as it is.
2. Read the app's `package.json` dev script and call `set_app_dev_command`
   with the command below, from the app directory:

   | Framework | Command shape |
   |-----------|---------------|
   | Vite | `<pm> exec vite --port=${APP_PORT} --strictPort` (e.g. `pnpm exec vite …`, `npx vite …`) |
   | Next.js | `<pm> exec next dev -p ${APP_PORT}` |
   | Nuxt | `<pm> exec nuxt dev --port ${APP_PORT} --extends ./tempo/nuxt-app-layer` |
   | Expo (web) | `npx expo start --web --port ${APP_PORT}` |
   | CRA / Remix / generic | `PORT=${APP_PORT} npm run dev` |

   Invoke the bundler binary directly; do not forward its port through a dev script.

3. An existing canvas with a route storyboard: use it. A blank canvas you
   were given (already open, nothing on it): `start_working_on_canvas`, then
   Edit its file to add `<RouteStoryboard id="App" name="App" route="<path>" layout={{ x: 0, y: 0, width: 1440, height: 900 }} />`
   (import `RouteStoryboard` from `tempo-sdk/canvas`). Otherwise
   `start_working_on_canvas`, then `canvas_create` with one route storyboard
   (`export_name: "App"`, `route` the screen's path, 1440 × 900; a phone
   viewport for a mobile-only app). Open the returned canvas path with
   `open_in_split_view({ type: "canvas", path })` at once. Tell whoever sent
   you that the canvas exists now, if they are waiting on it.
4. Give the route storyboard its card:
   `canvas_label_storyboards({ canvas_slug, labels: [{ storyboard: "App", number: 1, title: "Live app", text: "Your real app, running live." }] })`.

## 2. Get the app running: one minute

- **Env files.** A missing env file is the usual reason an app won't start.
  This workspace is a git worktree; `git worktree list --porcelain | head -1`
  names the checkout it was made from. List that folder's env files with one
  command (`.env*` at the root and in the app's folder; skip `*.example` and
  `node_modules`) and `ln -s` each one this workspace lacks into the same
  relative path. Then make it permanent: `list_project_scripts`, and
  `set_setup_script` with the existing org setup script plus one
  `ln -sf "$TEMPO_SOURCE_PATH/<path>" "<path>"` line per file (append; never
  drop what is there, skip lines already there). Don't read the files.
- **Dependencies: Tempo installs them.** Tempo holds the app's start until
  its dependencies are installed. Never run an install yourself and never
  write a wait loop or a `sleep`. Call
  `start_app_dev_server({ wait_seconds: 15 })` and poll
  `check_app_dev_server` every few seconds. While its message says
  dependencies are installing, keep polling; that time does not count
  toward the one minute. If the install failed, the status says so: read it,
  fix the cause once and run the package manager's install yourself, then
  start the app again.
- **The clock.** Start it (`date +%s`) when the message stops saying
  dependencies are installing. On an error read `recentOutputTail`, fix the
  obvious cause once (the wrong script, a missing env file, a port), and
  restart with `stop_app_dev_server` then
  `start_app_dev_server({ wait_seconds: 15 })`. Never call
  `start_app_dev_server` without `wait_seconds`: it can block for minutes.

`running: true` within 60 seconds: go to step 4. Otherwise stop trying and
take step 3. Don't stretch the minute.

## 3. Fallback: the deployed app

Point the route storyboard at production. Find the URL from the repository,
quickly: `package.json` `homepage`, README links and badges, `vercel.json`,
`netlify.toml`, `wrangler.toml`, `fly.toml`, a `CNAME` file, `*_URL` values
in env examples, a `metadataBase` or sitemap config,
`gh repo view --json homepageUrl`. Prefer the app (`app.…`) over a marketing
site. Check that it answers (`curl -sI`), then Edit the canvas file's `route`
to the screen's full URL.

Say so on the card: call `canvas_label_storyboards` for `App` again with the
same number, title and text plus
`note: "Showing the hosted site: <one short sentence on why the app could not run here>."`
Plain words, no error text ("the app needs a database that is not set up on
this computer").

Ask the user only when neither the dev server nor a production URL can be
found. Ask once, for whichever is easier for them: the command that starts
the app, or the URL where it runs.

## 4. Snapshot the screen

```
canvas_extract_jsx({
  canvas_slug: "<canvas>",
  storyboard: "App",
  arrows: true,
  screens: [{ url: "<the screen's path>", name: "<its name>" }]
})
```

The snapshot lands directly under the route storyboard, with its arrow. As
soon as it is created, add the cards for it and for the rebuilt screen that
comes next, in one call:

```
canvas_label_storyboards({
  canvas_slug: "<canvas>",
  labels: [
    { storyboard: "<snapshot id>", number: 2, title: "Snapshot",
      text: "A static HTML copy of this screen." },
    { storyboard: "<snapshot id>Hydrated", layout: <the rebuilt screen's layout, from step 5>,
      number: 3, title: "Rebuilt with your components",
      text: "The same screen, rebuilt from components in your codebase." }
  ]
})
```

- **`login_required`**: the user has to sign in. Tell them **"Press Play on
  the App storyboard, log in, then reply continue."** and end your turn; when
  they reply, call `canvas_extract_jsx` again. As a sub-agent you cannot
  wait for them: stop and report that a login is needed. Never ask for
  credentials and never log in yourself.
- **`failed`**: fix the path once (the result says what the app answered)
  and call again. If it still fails, say which screen could not be captured.

## 5. Rebuild it from real components

Rebuild the snapshot under itself, following the `hydrate-components`
command yourself: `${CLAUDE_CONFIG_DIR:-$HOME/.claude}/commands/hydrate-components.md`
for Claude, `$HOME/.agents/skills/hydrate-components/SKILL.md` for Codex, or
`${XDG_CONFIG_HOME:-$HOME/.config}/opencode/command/hydrate-components.md`
for OpenCode. Expand that provider's path; never search `/` for it. Give it
the canvas, the snapshot's id and the snapshot's `components_file` when the
result has one. The new storyboard is `<snapshot id>Hydrated`, at the
snapshot's x, width and height, with y = snapshot bottom + 240; its arrow
comes from the snapshot.

## Desktop apps

An app that only runs in its own shell (Electron and the like) has no URL
for a route storyboard. Read the "Desktop apps" section of the
`generate-product-flows` command (the same folders as above) and capture this
one screen that way; the one-minute limit does not apply.

## When you are done

Call `finish_working_on_canvas` only when nobody else is still working on
this canvas. Don't commit, push or change app code.

When a command or another agent sent you, hand it back what it needs to
build on: the canvas path; the ids and layouts of the route storyboard, the
snapshot and the rebuilt screen; whether the app runs here or is the deployed
one; and which parts of the rebuilt screen are real components. When the
user ran this themselves, the next section applies instead.

## How to talk to the user

The person reading is a designer or product manager, not an engineer. They
want to know what is on the canvas and what, if anything, they need to do.

- Say what they will see, in plain words: one short line per milestone
  ("Your settings screen is on the canvas").
- No file paths, tool names, package or framework names, commands, config
  keys or error text, unless they ask. "The app wouldn't start on this
  computer, so I used the live site" is enough; leave out why.
- Don't describe how you got past a setup problem. If something they would
  notice did not work, say what is missing and the one thing they can do.
- Finish in at most four short lines. No lists of files or of steps taken.
