# Changes: fix/anchor-header-offset

Branch off `origin/main` 9ee894b (after #46). CSS only; no JavaScript, no content changes.

## 1. In-page links landed under the sticky header
After jumping to an in-page anchor, the top edge of the target sat under the sticky header at some widths:
about 9px at 360–390px (for example #day-at-tba and #registration-timeline at 390), about 33px at 320px, and
38–63px between 801px and 1153px, where the header navigation wraps onto two rows and the header is taller.

Fix: one offset for the whole page. `html { scroll-padding-top: var(--anchor-offset) }`, where
`--anchor-offset` is the sticky header height at that width plus a gap of about 10–12px:

| viewport width | header bottom | --anchor-offset |
|---|---|---|
| 300–333 | 121.4px | 132px |
| 334–360 | 96.6px | 107px |
| 361–362 | 121.4px (brand text wraps) | 132px |
| 363–398 | 96.6px | 107px |
| 399–800 | 78.2px | 89px |
| 801–837 | 159px | 170px |
| 838–1153 | 134.2px | 153px |
| 1154 and up | 95px | 107px |

The old per-target `scroll-margin-top` values on `section[id]`, `#inquiry`, `#day-at-tba` and
`#registration-timeline` are set to 0, because scroll-margin-top adds to scroll-padding-top.

Measured gap between the header bottom and the target top after the fix (px), for #main, #about, #academics,
#day-at-tba, #enroll, #inquiry, #registration-timeline, #visit, #faq, #contact and #events:

| width | gap |
|---|---|
| 320 | 10–11 (#main 0) |
| 361–362 | 10–11 (#main 0) |
| 390 | 10–11 (#main 0) |
| 600 | 10–11 (#main 0) |
| 768 | 10–11 (#main 0) |
| 1024 | 10–11 (#main 0) |
| 1280 | 12 (#main 0) |

#main is the skip-link target at the top of the page, so it lands at scroll position 0 with its top at the header bottom.

## 2. Optional extra fixes
None added. A pass over the page at 390 and 1280 found no other tiny visitor-facing fix that needs no new facts.
Step 3 "Application", the questionnaire items and the logos are untouched.

## Tests
New `tests/anchor-header-offset.spec.js` (17 tests):
- Every anchor (#main, #about, #academics, #day-at-tba, #enroll, #inquiry, #registration-timeline, #visit, #faq,
  #contact, #events) lands with `target.getBoundingClientRect().top >= header bottom` at 320, 360, 361, 362, 390,
  412, 430, 600, 768 and 1280, and at 801, 860, 1024 and 1153 (wrapped header). Also checks the gap is at most 40px
  unless the page cannot scroll further.
- Clicking header and in-page links to #day-at-tba, #registration-timeline, #inquiry and #faq lands below the header
  at 390 and 1280.
- `html` scroll-padding-top is set and the per-target scroll margins are 0.

Local run, 1 worker: 276 passed (259 existing + 17 new).

## Lighthouse on / (local)
- Mobile: 100 / 100 / 100 / 100, CLS 0.0004
- Desktop: 100 / 100 / 100 / 100, CLS 0.0044

## Rules
Only CSS changed. No inline styles or scripts, no content, colour, logo, phone or ministry-bar changes.

## Screenshots
`/workspace/tbc-orchestrator/reports/tba-shots/anchor-header-offset/`
- `before-{w}-jump-{day-at-tba,registration-timeline}.png`, `after-...`, `compare-...` for w = 320, 360, 390, 412, 430, 600, 768, 1024, 1280
- `before-{390,1280}-jump-faq.png`, `after-{390,1280}-jump-faq.png`
