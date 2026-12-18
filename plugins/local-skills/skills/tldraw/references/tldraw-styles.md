# tldraw properties for concept diagrams

Read this before writing canvas code. The names below are tldraw's raw shape props, which
`editor.createShape(s)` takes inside the `exec` tool. The tldraw MCP's simplified format
(`_type`, `fromId`, `toId`, fill `tint`/`background`) has no `dash`, `size` or `font`.
Use it only for quick reads.

## Geo types by role (`type: "geo"`, `props.geo`)
- `diamond`, `hexagon`, `star`, `octagon`: one unique role (root, origin, decision, goal). Use one per diagram.
- `ellipse`, `oval`, `pill`: states, branches, things that exist over time.
- `rectangle`: actors, components, containers of work.
- `cloud`: external or fuzzy things (remote service, third party, unknown).
- `rhombus`, `rhombus-2` (parallelogram): input and output.
- `trapezoid`, `triangle`: filters, funnels, reduction.
- `check-box`, `x-box`: done/not done, allowed/forbidden.
- `arrow-right`/`-left`/`-up`/`-down` (fat arrows): one large unlabeled direction such as a migration.
  Never for ordinary links.

## Other shape types
- `note`: asides only (caveats, open questions). Keep notes off the main structure.
- `text`: title (size `l` or `xl`) and annotations (size `s`, grey).
- `line`: axes, dividers, lanes, timelines. Props: `spline` (`line` | `cubic`), `dash`, `size`.
  Lines never stand for relationships.
- `frame`: a real context. Its `name` prop is the label. Nest at most 2 levels deep.
  After adding children, call the `fitFrameToContent` helper.
- `highlight` and `draw`: hand-drawn emphasis on the one thing the user must notice.
  At most 1–2 per canvas, drawn on top.
- `image`, `embed`, `bookmark`: only for real things the user would recognize. Place them next to their entity.
- `group` (`editor.groupShapes`): moves shapes together. Carries no visual meaning.

## Style props
- `font`: always `draw`.
- `size`: `s` | `m` | `l` | `xl`. Use it for rank.
- `fill`, from weakest to strongest: `none` (outline only), `semi` (pale background),
  `solid` (light tint of the color), `fill` (full color; at most one shape).
  `pattern` and `lined-fill` mean inactive, deprecated, blocked or out of scope.
- `dash`: `draw` or `solid` (established), `dashed` (derived or temporary), `dotted` (optional or proposed).
- `color`: `black`, `grey`, `light-violet`, `violet`, `blue`, `light-blue`, `yellow`, `orange`,
  `green`, `light-green`, `light-red`, `red`, `white`. Avoid `white`: it disappears in dark mode.
- `labelColor` (geo, note, arrow): text contrast, set independently of the outline color.
- `opacity` (on the shape record, not in props): 0.4–0.6 to push context into the background.
- `align` and `verticalAlign` (geo, note): keep the defaults (`middle`) unless a label is attached to an edge.
- Labels: `richText: toRichText("…")`. Older tldraw versions use a plain `text` prop.

## Arrows (`type: "arrow"`)
- Bind both ends: use the `createArrowBetweenShapes` helper, or
  `editor.createBindings([{ type: "arrow", fromId: arrowId, toId: shapeId, props: { terminal: "start" | "end",
  normalizedAnchor: { x: 0.5, y: 0.5 }, isExact: false, isPrecise: false } }])`.
- `kind`: `arc` (narrative flows) or `elbow` (trees, architectures, grids).
- `bend`: a signed number. Opposite signs keep paired opposite arrows apart.
- `labelPosition`: 0 to 1 along the arrow. Move it off crowded spots.
- One arrowhead meaning per relationship type (`arrowheadStart` / `arrowheadEnd`):
  - `arrow`: creates, flows to, calls
  - `triangle`: is a kind of
  - `diamond`: is made of
  - `dot`: attached to, starts from
  - `bar`: blocked by
  - `none`: related to, no direction
- `dash` and `size` follow the same meanings as for shapes: dashed for conditional or weak links,
  a bigger `size` for the main path.

## Layout and camera
- `editor.alignShapes(ids, "top" | "center-vertical" | "left" | "center-horizontal" | …)`: elements of the same rank.
- `editor.distributeShapes(ids, "horizontal" | "vertical")` and `editor.stackShapes(ids, dir, gap)`: even spacing.
- `editor.packShapes(ids, gap)`: loose collections only.
- Z-order: frames at the back (`sendToBack`), then shapes, then arrows, then emphasis marks (`bringToFront`).
- `editor.zoomToBounds(editor.getShapesPageBounds(ids), { inset: 64 })` to frame the new diagram.
- Pages (`editor.createPage`): overview on one page and detail on another, when the two views differ in kind.
