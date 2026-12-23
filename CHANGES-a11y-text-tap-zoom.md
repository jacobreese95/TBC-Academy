# CHANGES: a11y/text-tap-zoom

Branch from `origin/main` 85b4d35 (after PR #33). Brings the Academy site to the accessibility standard of
Generation One PR #29 and TBC-APP PR #71. All changes are CSS appended at the end of `css/styles.css`,
plus a new test file. No HTML changed. Teal #004c54, bar colour, seal and logo sizes unchanged.

## Text size (at least 16px at every width)
Raised to 1rem: header brand name and "Wichita, Kansas" line (smallest was 10.88px), eyebrows (12.48px),
all `.btn` buttons including Give and the mobile action bar (15.2px), the Menu button, header nav links on
phones, "Get directions" (14.72px), footer tagline, footer headings (12.8px) and copyright (14px),
ministry bar labels (15.2px, 14px at <=860px), preview scaffold labels and notes, photo banner kicker and
placeholder flag (11.52px), form error messages and the privacy line (15.2px).

## Tap targets (at least 44x44px)
- Skip link was 43.98px tall: `min-height: 44px`.
- Inline phone, email and "registration timeline" links in sentences and the details list were 24px tall
  (the earlier 24px minimum). They now have a 44px-tall hit area.

## Layout
- 320-360px header: smaller side gutters, gaps and Menu button padding, and tighter "Wichita, Kansas"
  letter spacing, so the 16px brand text wraps less. At 320px "Wichita, Kansas" still wraps to two lines.
- Desktop >=1180px: slightly tighter nav spacing so the nav stays one row with the fallback font
  (otherwise desktop CLS rose to 0.465).
- `overflow-wrap: break-word` on main, footer and bar as a guard against sideways scroll.

## Tests
`tests/a11y-text-tap-zoom.spec.js` (26 tests): for index, index preview, thank-you and 404 at 320, 390,
640 (1280 at 200%), 861 and 1280px: no visible text under 16px, no tap target under 44x44, no horizontal
overflow, bar labels >= 16px, and the same with the mobile menu open. Plus viewport zoom allowed on every
page, and every form field labelled (honeypot hidden from assistive tech), with fieldset/legend groups.
