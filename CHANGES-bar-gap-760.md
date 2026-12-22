# CHANGES: polish/bar-gap-760

Base: origin/main 35fe803 (includes ux/bar-navy, PR #26). Requested by the Orchestrator after Design's live check.

## Change

- `css/styles.css`: the ministry bar's smaller gap (1.5rem 1rem, which is 24px row / 16px column) used to apply at max-width 860px. It now applies only at max-width 760px, matching the Main site and App.
- The 860px rule still switches the logo boxes to 180x60. Logo sizing (80%/75%, flex-end alignment) is unchanged and still waiting on Jacob.

| Width | Gap before (row / column) | Gap after |
|---|---|---|
| 375 | 24px / 16px | 24px / 16px |
| 760 | 24px / 16px | 24px / 16px |
| 761 | 24px / 16px | 40px / 40px |
| 800 | 24px / 16px | 40px / 40px |
| 860 | 24px / 16px | 40px / 40px |
| 861 and up | 40px / 40px | 40px / 40px |

Same on index.html and 404.html.

## Checks

- The bar is one row at every width from 761 to 1024px, with no horizontal overflow. At 375px the three items stack, as before.
- Screenshots at 375, 760, 761 and 860 look right: one row at 760 and up, wider spacing from 761.
- `npm test -- --workers=1`: all steps pass, Playwright 23/23 with 1 worker.
- axe: 0 violations on index and 404, at 390 and 1280.
- Lighthouse on the home page: 100 in all categories, mobile and desktop.
