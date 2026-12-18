---
name: tldraw
description: Draws a concept, process or system on a tldraw canvas so that shape, line style, fill, color, position and labeled arrows carry the meaning, instead of text chopped into boxes. Use this skill whenever the user asks to explain, visualize, map, sketch or diagram something in tldraw or on a canvas (git branching, architectures, workflows, data flows, state machines, hierarchies, comparisons, timelines), even if they only say "show me", "draw it" or "put it on the canvas". Not for UI mockups, wireframes or freehand illustration.
compatibility: Requires a tldraw canvas the agent can script, such as the tldraw MCP exec tool or tldraw office (desktop).
metadata:
  version: "1.0"
---

# Concept diagrams in tldraw

Put the concept's structure into visual properties; text only names things. Someone glancing at
the canvas without reading must still see what is central, what depends on what, and which way
things flow. Every visual difference must mean something; every difference in meaning must look
different.

This skill decides how the diagram looks. Operate the canvas with whatever tool is available:
the tldraw MCP `exec` tool, or the `tldraw-offline` skill for tldraw office.

## Workflow

1. **Read the canvas.** Find free space and note any visual conventions already there; reuse them.
   Never move, restyle or delete the user's shapes unless asked.
2. **Model the concept.** List the entities (nouns), relationships (verbs or commands), the
   direction of each relationship, and each entity's rank (root, derived, dependent), status
   (established, temporary, proposed, deprecated) and context (repo, machine, phase, team).
   Text that fits none of these goes in the chat reply, not on the canvas.
3. **Pick one layout** from "Choose the layout".
4. **Map each of these to one visual property** using "Encoding defaults", and keep that mapping
   for the whole canvas. Read `references/tldraw-styles.md` before writing any canvas code: it has
   the exact property names and values, and which tool format supports them.
5. **Build in this order:** frames, then shapes, then bound arrows, then align and distribute,
   then zoom to the new diagram.
6. **Lint.** Run `scripts/lint-diagram.js` through `exec` with the ids you created. Fix every
   problem it reports. Where `exec` isn't available, check the same rules by reading the shapes back.
7. **Look.** Screenshot or export the diagram and go through "Checklist". Fix and repeat,
   at most 3 rounds.
8. **Reply** with the concept in a few sentences, plus one line on the encoding
   (for example, "dashed = depends on the branch above").

## Choose the layout

| Concept type | Layout |
|---|---|
| Derivation, ownership, hierarchy | Tree flowing away from the root |
| Process or pipeline | Left-to-right flow; forks branch off, joins converge |
| Round trip or exchange | Outgoing and returning arrows on separate curved paths |
| Cycle or loop | Ring of steps; the arrow closing the loop is the strongest |
| State machine | Shapes for states, labeled arrows for transitions |
| Containment, scope, environment | Frames holding their members |
| Comparison, before/after | Matching layouts side by side in frames; only the differences change |
| Timeline | A line as the axis, events attached in order |

Combine two layouts only when the concept really has both, such as a flow inside frames.
Keep a diagram to about 12 shapes or fewer; split anything larger across frames or pages.

## Encoding defaults

**Shape shows kind.** Same kind means the same geo type. Give the root, origin or goal a geo type
nothing else uses. Default roles:
- `ellipse` or `pill`: states, or things that exist over time.
- `rectangle`: actors and components.
- `cloud`: anything external or unknown.
- `diamond` or `hexagon`: the single root or the decision point.

Never default to rectangles everywhere. The full role list is in the reference.

**Weight shows rank.** `size`, `fill`, `labelColor` and `opacity` step down together, one step
per level of dependency, with no more than 3 levels. Default ladder:
1. `l`, `solid` fill, black label.
2. `m`, `semi` fill, grey label.
3. `s`, no fill, lighter label.

Two elements of the same rank look identical.

**Line style shows status.** Set it with `dash`: `solid` or `draw` = established or independent;
`dashed` = derived, dependent or temporary; `dotted` = optional, proposed or hypothetical.

**Color shows category.**
- Neutral (`black`/`grey`) by default, one accent per category, and the `light-*` variant
  for the lesser member of the same category.
- Reserve `red`/`green` for bad and good, and `yellow` for sticky notes.

**Arrows are the relationships.**
- Bind both ends. The head points the way the action goes. One arrow per relationship.
- Two opposite relationships get two arrows with opposite `bend`, one curving above and one below.
  Never one double-headed arrow.
- `kind: "arc"` for narrative flows; `kind: "elbow"` for trees and architectures.
- Give each relationship type one arrowhead (see the reference).

**Labels sit on what they describe.**
- An entity's name goes inside its shape; a relationship's name goes on its arrow as the arrow's
  label. No floating text.
- At most about 4 words: a name, a command or a verb phrase. Commands and identifiers keep their
  exact spelling.

**Position shows order.**
- The reading direction follows sequence or derivation, and distance from the root shows depth.
- Align elements of the same rank and space them evenly.
- The gap between shapes must fit the arrow label plus padding.
- Number steps only when layout and arrows can't show the order.

**Title and legend.**
- One `text` title at the top left.
- Add a small legend in a frame only when an encoding isn't obvious.

## Gotchas

- **`font: "draw"` on every shape, text, note and arrow label.** Unset shapes inherit whatever font
  was used last, so set it explicitly every time.
- The tldraw MCP's simplified shape format (`_type`, `fromId`, `toId`) has no `dash`, `size` or `font`.
  Create shapes with `editor.createShape(s)` and full props inside `exec`, or update them afterwards.
  Otherwise status and font are silently lost.
- An arrow created from coordinates alone is not bound: it stays put when its shapes move.
- A double-headed arrow hides which way each relationship goes.
- A frame or box drawn only to group things visually suggests a context that doesn't exist.
- A column of numbered rectangles holding sentences is prose chopped into boxes. If you're writing
  sentences into shapes, go back to step 2.
- Sticky notes used as entities make everything look equally important. Notes are for asides only.
- Arrow labels in tight gaps overlap the shapes. Space the shapes out instead of shrinking the text.

## Checklist

- [ ] Without reading any text, the root, the dependents and the direction of every flow are clear.
- [ ] Each geo type, dash style, fill level and color has exactly one meaning.
- [ ] No visual difference without a meaning, and no difference in meaning without a visual difference.
- [ ] Every arrow is bound at both ends and has a single arrowhead (or none, if it has no direction).
- [ ] Every label sits on its shape or arrow and is about 4 words or fewer; nothing floats.
- [ ] Every element uses the draw font.
- [ ] The user's existing shapes were not changed.

## Example

Input: "The browser sends a request to the API. The API checks a cache first and reads from the
database only on a miss. The database belongs to another team."

Encoding:
- API is the focus: `hexagon`, `l`, `solid`. Browser, cache and database are components:
  `rectangle`, `m`, `semi`.
- The cache is an optional shortcut: dotted outline.
- "Another team" is a real context: a frame named "Data team" around the database.
- Arrows: browser → API "request"; API → cache "check first"; API → database "on miss", dashed
  because it's conditional; API → browser "response", bent the opposite way from "request".
- Layout: left-to-right flow.
