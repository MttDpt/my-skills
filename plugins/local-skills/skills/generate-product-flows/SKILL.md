---
name: generate-product-flows
description: "Show this app on a canvas fast: a live route storyboard, five of its screens extracted as JSX under it, then each rebuilt from the codebase's real components."
argument-hint: "Which screens? Leave blank and I’ll pick five"
---

# Generate product flows

**The goal: show the user a canvas with storyboards on it that look EXACTLY
like their app, as quickly as possible.** This is often the first thing a
new user watches Tempo do with their code. Speed decides every choice below:
take the first reasonable answer, look at no more than a step needs, and
never stop to polish. Apply `$ARGUMENTS` as guidance: screens it names are
the ones to capture.

The finished canvas has three rows:

1. one **route storyboard**: the live app;
2. **five screens** of the app as JSX snapshots, an arrow from the route
   storyboard to each;
3. under each snapshot, the same screen **rebuilt from the codebase's real
   components**, an arrow from the snapshot down to it.

A small card to the left of each row says what the row is.

Work autonomously. Don't ask setup questions; decide, and say one short line
at each milestone.

## 1. Put a canvas up first

Do this before you understand the app.

**Not a React app?** Identify the UI framework that renders the screens from
their components; the server framework does not decide it (Rails views that
mount Vue components are a Vue target). The storyboard runtime is
`apps[0].uiFramework` in `tempo/tempo.config.json`, and unset means React, so
set the app's framework up as the init result and the canvas guide's topic for
that framework (`tempo-canvas-framework-<name>`) describe (for Vue, the
`set-up-vue-or-nuxt-canvas` skill) and read the effective runtime
back before adding storyboards. Steps 4 and 5 run for every framework: the
flat JSX snapshot is a picture of the rendered page; the rebuild uses the
app's UI framework and its storyboard component. Never switch
frameworks without the user's explicit permission.

1. No `tempo/tempo.config.json`: `canvas_project_init({ host: "standalone" })`.
   This installs only `tempo/`; its host matches the app's framework, and
   Tempo installs the app's own dependencies beside it. Keep an existing
   host as it is.
2. Read the app's `package.json` dev script and call `set_app_dev_command`.
   Use the command below from the app directory (pass `app_dir` for a monorepo
   app folder, relative to the project root):

   | Framework | Command shape |
   |-----------|---------------|
   | Vite | `<pm> exec vite --port=${APP_PORT} --strictPort` (e.g. `pnpm exec vite …`, `npx vite …`) |
   | Next.js | `<pm> exec next dev -p ${APP_PORT}` |
   | Nuxt | `<pm> exec nuxt dev --port ${APP_PORT} --extends ./tempo/nuxt-app-layer` |
   | Expo (web) | `npx expo start --web --port ${APP_PORT}` |
   | CRA / Remix / generic | `PORT=${APP_PORT} npm run dev` |

   Invoke the bundler binary directly; do not forward its port through a dev script.

3. `start_working_on_canvas({ canvas_slug: "codebase-flow" })`, then
   `canvas_create({ canvas_name: "Codebase Flow", storyboards: [{ export_name: "App", name: "App", route: "/", width: 1440, height: 900 }] })`.
   Open the returned canvas path with `open_in_split_view({ type: "canvas", path })`
   immediately, before continuing. The route storyboard starts the app dev
   server. Use its main route and a phone viewport for a mobile-only app.

   **When the arguments name an open blank canvas**, draw into it instead:
   it is already open beside the chat, so create nothing and open nothing.
   FIRST call `canvas_rename` with the app's name, before
   `start_working_on_canvas` or any edit. Use the returned slug everywhere
   below in place of `codebase-flow`. Start working on it, then Edit its canvas
   file: add `<RouteStoryboard id="App" name="App" route="/" layout={{ x: 0, y: 0, width: 1440, height: 900 }} />`
   (import `RouteStoryboard` from `tempo-sdk/canvas`).
4. Give the first row its card:
   `canvas_label_storyboards({ canvas_slug: "codebase-flow", labels: [{ storyboard: "App", number: 1, title: "Live app", text: "Your real app, running live." }] })`.

## 2. Get the app running: one minute

Do these together, not one after another.

- **Env files.** A missing env file is the usual reason an app won't start.
  This workspace is a git worktree; the checkout it was made from usually has
  them. `git worktree list --porcelain | head -1` names that source folder.
  List its env files with one command (`.env*` at the root and in the app's
  folder; skip `*.example` and `node_modules`), and for each one this
  workspace lacks, `ln -s` it into the same relative path here. Then make it
  permanent: `list_project_scripts`, and `set_setup_script` with the existing
  org setup script plus one `ln -sf "$TEMPO_SOURCE_PATH/<path>" "<path>"`
  line per file (append; never drop what is there, skip lines already there),
  so every future workspace gets them. Don't read the files' contents.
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

Point the route storyboard at production instead. Find the URL from the
repository, quickly: `package.json` `homepage`, README links and badges,
`vercel.json`, `netlify.toml`, `wrangler.toml`, `fly.toml`, a `CNAME` file,
`*_URL` values in env examples, a `metadataBase` or sitemap config,
`gh repo view --json homepageUrl`. Prefer the app (`app.…`) over a marketing
site. Check that it answers (`curl -sI`), then Edit the canvas file's
`route="/"` to the full URL. Screens are then paths on that site.

Say so on the card: call `canvas_label_storyboards` for `App` again with the
same number, title and text plus
`note: "Showing the hosted site: <one short sentence on why the app could not run here>."`
Plain words, no error text ("the app needs a database that is not set up on
this computer").

Ask the user for help only when neither the dev server nor a production URL
can be found. Ask once, for whichever is easier for them: the command that
starts the app, or the URL where it runs.

## 4. Five screens in one call

Screens the user named come first: find their routes and capture those,
however many there are. Otherwise pick five from the code in under a minute:
the router config, the `app/` or `pages/` folders, or the main navigation
component. Take the first five distinct top-level screens you find (home
counts), preferring routes without dynamic segments. Don't weigh which five
are best; any five real screens beat a slower, better list. When you picked
them, say which five in one line and that they can name others; don't wait
for an answer.

Then one call:

```
canvas_extract_jsx({
  canvas_slug: "codebase-flow",
  storyboard: "App",
  arrows: true,
  screens: [{ url: "/issues", name: "Issues" }, …the rest]
})
```

Loading placeholders and their arrows appear before capture. The row starts
directly below the route storyboard and fills left to right as screens finish,
so its order can differ from your list. A screen that fails or needs a login
takes no slot; a retry continues the row. When it returns:

- **`login_required`** on any screen: tell the user **"Press Play on the App
  storyboard, log in, then reply continue."** and end your turn. When they
  reply, call `canvas_extract_jsx` again for those screens. Don't ask for
  credentials and don't try to log in yourself.
- **`failed`** (HTTP 400+, with status and final URL, or a dead route; no storyboard is created): swap in another route from your list
  and call again for just those. One retry, then move on with what you have.

## 5. Rebuild each screen from real components

As soon as `canvas_extract_jsx` returns, make ONE
`canvas_connect_storyboards` call for every created snapshot, before starting
any rebuild sub-agent. Each connection is `{ from: "<snapshot id>",
to: "<snapshot id>Hydrated", to_layout: { x, y, width, height } }`: use the
snapshot's x, width and height, and y = snapshot bottom + 240. This puts all
rebuild arrows and loading boxes on the canvas together.

In the same message, give the two new rows their cards, beside the leftmost
snapshot and the storyboard that will be rebuilt under it:

```
canvas_label_storyboards({
  canvas_slug: "codebase-flow",
  labels: [
    { storyboard: "<leftmost snapshot id>", number: 2, title: "Snapshots",
      text: "Static HTML copies of your app's screens." },
    { storyboard: "<leftmost snapshot id>Hydrated", layout: <its to_layout>,
      number: 3, title: "Rebuilt with your components",
      text: "The same screens, rebuilt from components in your codebase." }
  ]
})
```

Then start one sub-agent per snapshot in a single message. Give each the
canvas slug, snapshot id, name and URL, new storyboard id and exact layout,
and the snapshot's `components_file` when the result has one.
Tell it the arrow and loading box already exist: it must NOT call
`canvas_connect_storyboards` again. Have it read and follow
`hydrate-components` directly: `${CLAUDE_CONFIG_DIR:-$HOME/.claude}/commands/hydrate-components.md`
for Claude, `$HOME/.agents/skills/hydrate-components/SKILL.md` for Codex, or
`${XDG_CONFIG_HOME:-$HOME/.config}/opencode/command/hydrate-components.md`
for OpenCode. Expand that provider's path; never search `/` for it.
Without sub-agents, follow it yourself for each snapshot.

If a rebuild is abandoned, remove its arrow's declaration, import and
`ArrowN.tsx` file. Don't leave an arrow pointing at an empty slot.
New Vite and Next hosts serve the app’s `public/` assets; do not copy them into `tempo/public/`.
Don't wait on a slow one to report the others.

## Desktop apps

An app that only runs in its own shell (Electron or another shell whose
product is not a plain web page) has no URL for a route storyboard. Launching
it yourself is the only way to see it, so the one-minute limit does not
apply: keep going until it runs. Skip the route storyboard, its card and
step 3.

Do not look for the product among the session CDP endpoint's targets: those
belong to Tempo, which hosts this chat. Launch the project's own development
build yourself as a long-running background process with a Chromium debugging
port on a free local port; confirm nothing is listening on it before
launching (e.g. `lsof -nP -iTCP:<port> -sTCP:LISTEN` prints nothing). Use an
existing debug script that sets a port (e.g. a `dev-debug` script) only when
the port it hardcodes is free; otherwise append the switch with a free port to
the documented dev launch (e.g. `electron-vite dev --
--remote-debugging-port=<port>` or `electron . --remote-debugging-port=<port>`).
Keep its output in a scratch log. Wait for
`http://127.0.0.1:<port>/json/version` to answer, then confirm the listener on
that port belongs to the process tree you launched (its PID descends from
your launch). If it does not, another program owns the port: never attach to
it; relaunch on another free port. The dev instance you launched is the
product under test, so drive it even if the product is Tempo itself. Never
inspect or control the Tempo window hosting this chat or any target whose
title starts with `INTERNAL`.

Once it runs, the rest is the same flow with one difference in step 4.
Create the canvas with no storyboards. For each of five screens, navigate the
app over CDP (click its navigation or set the route; no writes, no
destructive actions), wait for the screen to render, and call
`canvas_extract_jsx` with `viewport: { width, height }` (the window's inner
size) and `screens: [{ cdp_port: <port>, name }]`, and no `storyboard`. The
screens line up along the top of the canvas. If the app needs a login, ask the user
to log in to the window you launched, by name, and wait for their reply.
Then step 5 as written. Stop the app you launched when you are done.

## Finish

`finish_working_on_canvas` once the rebuilt storyboards are in. Don't commit,
push or change app code.

## How to talk to the user

The person reading is a designer or product manager, not an engineer. They
want to know what is on the canvas and what, if anything, they need to do.

- Say what they will see, in plain words: one short line per milestone
  ("Your app is on the canvas", "Five screens are in").
- No file paths, tool names, package or framework names, commands, config
  keys or error text, unless they ask. "The app wouldn't start on this
  computer, so I used the live site" is enough; leave out why.
- Don't describe how you got past a setup problem. If something they would
  notice did not work, say what is missing and the one thing they can do.
- Finish in at most four short lines: which screens are on the canvas,
  whether it shows the app running here or the live site, and anything that
  needs them. No lists of files or of steps taken.
