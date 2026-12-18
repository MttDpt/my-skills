---
name: design-this
description: "Design one feature in this app: capture the screen it belongs on, rebuild it from real components, then show the feature built into that screen. Use for a single component, section or page; use /design for a whole journey."
argument-hint: "Describe it, or leave blank and I’ll suggest a few"
---

# Design this

The user wants **one feature** designed: `$ARGUMENTS`. Show it the way they
will judge it: inside their real app. Be fast, work autonomously, and ask a
question only when you cannot tell what to design.

The finished canvas is one column, each storyboard joined to the next by an
arrow, with a small card to the left of each saying what it is:

```
[1 Live app]                   [ App: the live screen ]
                                         ↓
[2 Snapshot]                   [ Snapshot of the screen ]
                                         ↓
[3 Rebuilt with your           [ Screen rebuilt from real components ]
   components]                           ↓
[4 New feature]                [ The feature in the app ]
```

The feature never gets a storyboard of its own: it first appears inside the
app, in the last one.

## 1. Decide two things (under a minute)

**No feature given?** Read the app's main screens and navigation for a
minute, then ask the user which of three features to design. Each is
concrete and named for where it goes ("A live status strip on Home, under
the hero"); say they can describe their own instead. Ask with your question
tool when you have one (`AskUserQuestion`), otherwise as a short numbered
list, and end your turn. Their answer is the feature.

- **The screen** the feature belongs on: one existing screen of the app.
  "Add a filter to the orders table" is the orders screen. A brand-new page
  ("a billing settings page") has no screen yet: take one that carries the
  app's shell (its navigation and header), ideally a sibling of the new page.
  Find its path in the router config or the `app/` or `pages/` folders.
- **The feature**, in one sentence: what it is and where on that screen it
  goes.

Name the canvas after the feature (`Design: <feature>`). When the arguments
name an open blank canvas, FIRST call `canvas_rename` with that name, before
`start_working_on_canvas` or any edit. Give the returned slug to the skill
below and use it everywhere after.

## 2. Two things at once

Start both; neither waits for the other.

**The screen.** Follow the `capture-hydrated-screen` skill yourself, for that
one screen and this canvas. It puts up the route storyboard, the snapshot
under it and the rebuilt screen under that, with their arrows and cards. You
do this one, not a sub-agent, because it may need the user to log in. Its
file: `${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/capture-hydrated-screen/SKILL.md`
for Claude, `$HOME/.agents/skills/capture-hydrated-screen/SKILL.md` for
Codex, `${XDG_CONFIG_HOME:-$HOME/.config}/opencode/skills/capture-hydrated-screen/SKILL.md`
for OpenCode. Expand that provider's path; never search `/` for it.

**The feature's code.** As soon as the canvas and its route storyboard exist
(the skill's step 1), and before you go on to the skill's step 2, start one
sub-agent in the background with: the feature sentence, the screen it
belongs on and that screen's source file, and the rules in "Writing the
feature" below. It writes code only: tell it not to touch the canvas, add
storyboards or take screenshots. Without sub-agents, write the feature
yourself after the screen is captured.

Then carry on with the skill. If the screen needs a login, ask as the skill
says and end your turn; the feature keeps being written meanwhile.

## Writing the feature

For whoever writes the feature's code:

- **Look like this app.** Call `asset_list` first and build from the
  project's own components, tokens and patterns. Read the screen's source and
  two or three neighbouring components before writing anything, and match
  their spacing, type and tone. No raw colors or off-scale spacing; no
  hand-made copy of a component the app already has.
- **Real code, UI only.** Write the feature as real components in the app's
  source, beside similar ones, never inside `tempo/`. Give it believable
  content and light local state so it can be clicked through. No data
  fetching, routing, backend or schema changes, and do not wire it into an
  existing screen: that is the last step's job, on the canvas.
- Hand back: the component's file and export, the props it takes, and where
  on the screen it goes.

## 3. Put the feature in the app

When the rebuilt screen and the feature's code are both done:

1. Plan the last storyboard: id `FeatureInApp`, name `<feature> in the app`,
   directly under the rebuilt screen: its x, width and height, and
   y = rebuilt screen's bottom + 240.
2. Two calls at once draw its arrow, its loading box and its card:
   `canvas_connect_storyboards({ canvas_slug, connections: [{ from: "<rebuilt screen id>", to: "FeatureInApp", to_layout }] })`
   and
   `canvas_label_storyboards({ canvas_slug, labels: [{ storyboard: "FeatureInApp", layout: to_layout, number: 4, title: "New feature", text: "<The feature, in a few words>, built into this screen with your codebase's own code." }] })`.
3. Copy the rebuilt screen's file to `FeatureInApp.tsx`, rename its export,
   and place the real feature component where it belongs: in the content
   area in place of the old page for a new page, or at its spot on the screen
   for a component. Change nothing else, and leave the rebuilt screen and the
   app's own files as they are.
4. Add the storyboard with exactly that id and layout. `canvas_screenshot`
   it and fix the largest problems: it must read as one screen, not a
   pasted-in block, and the feature must look like the rest of the app. Two
   rounds at most.

If the screen could not be captured or rebuilt, show the feature alone
instead: one storyboard `FeatureInApp` under the last storyboard that
exists, the component on a plain surface of the app's background color, with
the same card, and say so. If the feature failed, say so and leave the
screen.

## Finish

`finish_working_on_canvas`. Don't commit, push or change how the app behaves.

## How to talk to the user

The person reading is a designer or product manager, not an engineer. They
want to see the design and know what, if anything, they need to do.

- Say what they will see, in plain words: one short line per milestone
  ("Your orders screen is on the canvas", "The filter design is ready").
- No file paths, tool names, package or framework names, commands, config
  keys or error text, unless they ask. "The app wouldn't start on this
  computer, so I used the live site" is enough; leave out why.
- Don't describe how you got past a setup problem. If something they would
  notice did not work, say what is missing and the one thing they can do.
- Talk about the design, not the code: what you designed, the one or two
  choices worth their eye, and anything you were unsure of.
- Finish in at most five short lines. No lists of files or of steps taken.
