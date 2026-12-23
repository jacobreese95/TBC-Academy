# CHANGES: polish/mobile-teal

Base: origin/main 990109e (ux/teal-forward merged as PR #28).

Mobile polish after the teal-forward change. Audited index.html and 404.html at 320, 360, 390, 414 and 768px.

## What the audit found

- No horizontal overflow at any width.
- Section bands alternate cleanly (white / light teal tint, with teal bands for Visit and Upcoming events). Spacing is the 52px rhythm throughout.
- Hero, seal, header and footer layout look right at all five widths. Footer columns stack cleanly on phones.
- **Pale strip below the ministry bar on phones (fixed).** At 600px and below, the sticky Call / Schedule a Visit bar reserved space with `body{padding-bottom}`. That space sat below the ministry bar and showed the light page background, so the page ended in a pale band.
- **Inline phone and email links in sentences were 20px tall (fixed).** These are the links in Program details (Academics), Enrollment details, and the 404 lead text. 20px is under the 24px WCAG 2.2 minimum target size. They are inline in sentences, which is an exception, but they can be made 24px without changing the look.

## Changes (css/styles.css only)

- At max-width 600px, `body` padding-bottom becomes 0 and the same space (4.75rem plus the safe-area inset) is added to the ministry bar's bottom padding. The teal now runs to the bottom of the page, behind the sticky bar. Print resets the bar's bottom padding at those widths.
- The inline phone and email links in `#academics article p`, `.facts dd` and `.not-found .lead` are `inline-block` with `min-height:24px;line-height:24px`. They are now 24px tall, and line spacing is unchanged.
- Unchanged: copy, bar colour, logo sizing, the seal.

## Checks

- `npm test -- --workers=1`: all steps pass, Playwright 23/23 with 1 worker.
- axe: 0 violations on index and 404, at 390 and 1280.
- Lighthouse on the home page: 100 in all categories, mobile and desktop.
- After the change: no overflow at 320-768, and no inline phone/email link under 24px tall.
