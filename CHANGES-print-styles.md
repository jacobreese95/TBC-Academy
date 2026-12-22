# Print styles: branch `feat/print-styles`

Branched from `origin/main` at `4bd9182`. Branch only: nothing pushed to `main`, no PR opened, nothing merged. Only `css/styles.css` changes, with one new `@media print` block.

## Why
The site had no print styles. A printed page included the sticky mobile action bar and the Menu button, and the closed FAQ answers were left out.

## Changes (`@media print`)
- White background and black text. The hero gradient is removed and the hero padding is smaller.
- The sticky mobile action bar, the skip link and the mobile Menu button are hidden. The header is no longer sticky.
- FAQ answers are printed even when the FAQ items are closed (`.faq details::details-content` and `.faq details > *`), and the +/− icons are hidden.
- Cards, steps, the facts box, FAQ items and the visit card are kept from splitting across pages (`break-inside: avoid`).
- The ministry bar keeps its teal background (`print-color-adjust: exact`) so the white Church and Academy logos stay visible. On white paper they disappeared.
- Links are black. URLs are not printed after links, because the long Google Maps URLs broke the layout.

## Checks
- `npm test`: all pass (JS syntax, html-validate, local links, 6/6 Playwright smoke tests).
- Lighthouse: mobile 100 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100. Screen display is unchanged.
- Chromium print to PDF (Letter): 6 pages. The sticky bar and Menu are hidden, all six FAQ answers are printed, and the ministry logos are visible.
- WebKit and Firefox with print media: the FAQ answers are visible.
- Output: `/workspace/tbc-orchestrator/reports/tba-shots/print-styles/` (`academy-print.pdf`, `page-*.png`, `print-desktop.png`, `print-390.png`, `print-webkit.png`, `print-firefox.png`).

## Note
Showing closed FAQ answers in print uses `::details-content`. Browsers that don't support it print the FAQ questions without their answers. The screen layout doesn't use this selector.
