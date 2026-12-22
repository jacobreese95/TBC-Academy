# 320px hero seal under the sticky bar: branch `fix/seal-320`

Branched from `origin/main` at `cfaa7a2`, after PRs #6, #7 and #8 were merged. Branch only: nothing pushed to `main`, no PR opened, nothing merged.

## Problem
On a 320px-wide screen, the bottom of the 180px hero seal sat about 13px under the sticky bottom action bar on the first screen. At 360px and 390px it was fully visible.

## Cause
At 320px, "Schedule a Visit" in the sticky bar wrapped onto two lines. That made both bar buttons 72px tall and the bar 92px tall, so the bar started at 752px in an 844px-tall viewport. At 360px and wider the labels fit on one line, and the bar is 69px tall and starts at 775px.

## Fix (step 1 was enough)
- At 340px and below, the sticky bar labels no longer wrap (`white-space: nowrap`). The bar's side padding goes from .8rem to .6rem, the gap between the buttons from .6rem to .5rem, and the buttons' side padding from 1rem to .5rem. The font is .95rem.
- The bar is now 68px tall at 320px, and the whole 180px seal is above it.
- The bar buttons stay 48px tall, above the 44px tap-target minimum.
- The seal stays 180px, the bar is still shown, and hero spacing is unchanged. Step 2 (trimming hero spacing) wasn't needed.
- At the bottom of the page, the ministry bar ends at 744px and the bar starts at 776px, so nothing is covered.

## Measurements (viewport 844px tall, Chromium; WebKit and Firefox match within 1px)

| Width | | Bar height | Hero buttons bottom | Seal bottom | Bar top | Seal under bar |
|---|---|---|---|---|---|---|
| 320 | before | 92 | 569 | 765 | 752 | 13px |
| 320 | after | 68 | 569 | 765 | 776 | 0 (11px clear) |
| 360 | before | 69 | 468 | 668 | 775 | 0 |
| 360 | after | 69 | 468 | 668 | 775 | 0 |
| 390 | before | 69 | 439 | 639 | 775 | 0 |
| 390 | after | 69 | 439 | 639 | 775 | 0 |

The seal is 180px wide at all three widths, before and after.

## Header school name at 320px: not changed
- At 320px, "Temple Baptist Academy" wraps onto two lines ("Temple Baptist" / "Academy"). It does the same at 360px and fits on one line at 390px.
- The text is 161px wide at its current 14.08px size, but only about 105px is available next to the 56px seal and the Menu button.
- Fitting it on one line would need a font of about 9px, which is too small to read. Letter-spacing can't close a gap that size.
- So no small tweak fixes it, and the two-line name is left as it is. It is readable and causes no overflow.

## Checks
- `npm test`: all pass (JS syntax 9/9, html-validate, local links, 6/6 Playwright smoke tests).
- Lighthouse: mobile 100 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100.
- Chromium, WebKit and Firefox at 320, 360 and 390px: no horizontal overflow, and the seal is fully above the bar.
- Screenshots in `/workspace/tbc-orchestrator/reports/tba-shots/seal-320/`:
  - `before/` and `after/`, each with `{chromium,webkit,firefox}-{320,360,390}.png`.
  - `after/chromium-{320,360,390}-bottom.png`, showing the bottom of the page.
