# CHANGES: ux/bar-navy

Base: origin/main 10fe71c. chore/test-runner (PR #24) and docs/content-checklist (PR #25) were both already merged.

Shared ministry bar style, approved by Jacob on Dec 22, 2026 (relayed by the Orchestrator).

## Changes

- `css/styles.css`, new block at the end:
  - **The ministry bar background changes from teal #004c54 to #7a8fac.** Navy labels only reach 1.73:1 on teal, so the background had to change with them.
  - Labels: `color:#0D1B40`, weight 700, 15.2px, uppercase, letter-spacing .04em. At max-width 860px and below they are 14px. The Academy has no `.label` class; the labels are the `<span>` inside each `.ministry-bar a`, so the rule targets `.ministry-bar a, .ministry-bar a span`.
  - Hover: underline, underline offset 3px, decoration thickness 2px.
  - Focus-visible: outline 2px solid #fff, offset 2px, radius 4px.
  - Print: the print rule used to force the bar to teal so the white logos stayed visible. With navy labels that would print at 1.73:1, so print now uses #7a8fac.
- `CONTENT-CHECKLIST.md`: item 14 (bar colour) is marked resolved: #7a8fac with navy labels, approved by Jacob Dec 22.
- Unchanged: the bar logos and their white filter, layout, box sizes, gaps, the 52px section spacing, and the footer.

## Contrast (measured)

| Element | Before | After |
|---|---|---|
| Bar labels | #fff on #004c54: 9.71:1 | #0D1B40 on #7a8fac: 5.09:1 (passes 4.5:1) |
| Bar logos (white, image) | on #004c54: 9.71:1 | on #7a8fac: 3.31:1 (passes the 3:1 non-text minimum, but looks faint) |
| Footer links, Quick Links / Our Ministries (#1c2b2d on #fff) | 14.66:1 | unchanged |
| Footer links on hover, and Contact column links (#004c54 on #fff) | 9.71:1 | unchanged |
| Footer headings (#004c54 on #fff) | 9.71:1 | unchanged |
| Footer sub line and bottom line (#516077 on #fff) | 6.38:1 | unchanged |

No footer colour is under 4.5:1, so none were changed.

## Checks

- Bar is one row at every width from 761 to 1024px. The widest label ("GENERATION ONE") is 141px inside a 240px link on desktop and 131px inside a 180px link at 860px and below. No horizontal overflow. Mobile boxes are still 180x60, desktop 240x80.
- `npm test -- --workers=1`: all steps pass, Playwright 23/23 with 1 worker.
- axe: 0 violations on index and 404, at 390 and 1280.
- Lighthouse on the home page: 100 in all categories, mobile and desktop.
