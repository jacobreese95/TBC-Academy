# Changes: fix/bar-860

Branch off main `205932e`.

## Changed (css/styles.css only)
- Ministry bar switches to the 180x60 mobile logo boxes at `max-width: 860px` (was 760px).
- Desktop bar gap 3rem -> 2.5rem (48px -> 40px), matching the main site and Gen One.
- Bar colour (#004c54) unchanged. No markup change.

## Measurements (Chromium; rows = distinct top positions of the three bar links)
Before, on main: 761, 800 and 847 px wrapped to 2 rows (240x80 boxes, 48px gap). 860 px and wider: one row.

| width | before | after |
|---|---|---|
| 320 | 3 rows, 180x60 (stacked, as designed) | 3 rows, 180x60 |
| 390 | 3 rows, 180x60 (stacked, as designed) | 3 rows, 180x60 |
| 761 | 2 rows, 240x80 | 1 row, 180x60 |
| 800 | 2 rows, 240x80 | 1 row, 180x60 |
| 847 | 2 rows, 240x80 | 1 row, 180x60 |
| 860 | 1 row, 240x80 | 1 row, 180x60 |
| 861 | 1 row, 240x80 | 1 row, 240x80, 40px gap |
| 1024 | 1 row, 240x80 | 1 row, 240x80, 40px gap |
| 1280 | 1 row, 240x80 | 1 row, 240x80, 40px gap |

WebKit and Firefox after the change: one row at 761, 800, 847, 861 and 1024.

## Checks
- npm test: all pass. axe-core 4.14.1: 0 on home and 404 at 390 and 1280.
- Lighthouse home: mobile 100/100/100/100, desktop 100/100/100/100. 404 page (`/404`): accessibility 100; SEO 63 because of its intentional `noindex`.
- Screenshots: /workspace/tbc-orchestrator/reports/tba-shots/fix-bar-860/ (bar-before-*.png, bar-after-*.png).
