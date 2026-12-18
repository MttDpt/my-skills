---
name: hydrate-components
description: "Rebuild one flat JSX storyboard from the codebase's real components: a new storyboard under it, joined by an arrow."
argument-hint: "<canvas> <storyboard id> [guidance]"
---

# Hydrate components

`$ARGUMENTS` names one storyboard on one canvas. Its component is flat JSX:
plain elements and scoped CSS, as `canvas_extract_jsx` and Extract to JSX
produce. Add a second storyboard directly under it that shows the same
screen with as much of that markup as possible replaced by the project's
real components. Leave the original storyboard and its file untouched.

1. Read the canvas file and the target's component file. Note the target's
   `layout`. Open this canvas with `open_in_split_view` before changing it.
   Read the target's component map first when there is one: the
   `components_file` you were given, or `<target id>.json` under
   `tempo/.tempo/component-maps/`. It lists the
   components that rendered this screen, their nesting, the props they
   received and the files they are written in (`definedIn`) and used in
   (`usedIn`); `ref` matches a `data-capture-ref` in the snapshot. It
   describes the page as captured: the snapshot may have been edited since,
   so use it as a strong hint and trust the code where they differ.
2. Use the supplied new id and layout, or plan `<Target>Hydrated` with the
   target's x, width and height and y = target bottom + 240. Unless told its
   arrow and loading box already exist, make your first canvas action
   `canvas_connect_storyboards({ canvas_slug, connections: [{ from:
   "<target id>", to: "<new id>", to_layout: { x, y, width, height } }] })`.
   It draws the arrow and shows the loading box together. Do not repeat it.
3. Copy the target's file to `<Target>Hydrated.tsx` and rename its export.
   Add `<Storyboard id="<new id>" name="<target name> (components)"
   component={…} layout={{ x, y, width, height }} />` with exactly the agreed
   id and layout. For a non-React app, write the component file in the
   app's UI framework and use that framework's storyboard component (canvas
   guide: `tempo-canvas-framework-<name>`), retaining width and height in
   its layout. Start from the component map; without one, find the
   screen's real page component and what it renders. Use `asset_list` when
   libraries exist. Read components before using them.
   Replace flat regions from the outside in: shell, navigation, header,
   content. Use props and small fixture data. Keep a region flat if its
   providers cannot be supplied in a few lines. Preserve styling and app code.
4. The host matches the app's framework and installs only `tempo/` when
   `host: "standalone"` is set; Tempo installs the app's own packages
   beside it. Before importing a real component, call
   `check_canvas_devserver({ wait_for_app_install_seconds: 100 })` and repeat
   while `appInstall.state` is `running`. Never write a shell wait loop or a
   `sleep`; run the app's install yourself only when it `failed`.
   Root-relative images use the app's `public/` folder on newly initialized
   Vite and Next hosts; do not copy those files into `tempo/public/`.
5. `canvas_screenshot` both storyboards and fix the largest differences.
   Two rounds at most. When a real component won't compile or loses its
   styles because the canvas host lacks the app's setup (path aliases, global
   CSS, Tailwind, a framework-only import), add what is missing to `tempo/`
   or keep that region flat.

Call `finish_working_on_storyboard` for the new id when done. If you abandon
the rebuild, remove its arrow declaration, import and `ArrowN.tsx`.
Don't commit. Finish with one
line: which regions are real components now, and which stayed flat and why.
When the user ran this themselves, say it for a designer, not an engineer:
plain words, no file paths, tool, package or framework names, and nothing
about how setup problems were solved.
