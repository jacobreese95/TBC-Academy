# Mobile header and typography: branch `feat/mobile-typography`

Stacked on `feat/footer-crosslinks` at `2c06268`. Branch only: nothing pushed to `main`, no PR opened, nothing merged. `qa/test-suite`, `wrangler.jsonc` and `.assetsignore` are unchanged.

This is Design Bot TOP5 item 4 for the Academy: "Below 800px the header stacks the brand above the nav... keep the seal and name on the left and the nav on one row where it fits, or use a compact menu. Keep the seal at 56px." It also uses the shared type scale from TOP5 section 5.

## Changes

### Compact header below 800px
- The header is now a single row: the seal (56px, no filter) and school name on the left, and a **Menu** button on the right.
- The six section links can't fit on one row next to the brand on phones. At 390px the brand is about 257px wide and the links need about 294px, with 350px available. So the nav became a compact menu instead.
- The menu is a native `<details>`/`<summary>` and needs no JavaScript. It lists About, Academics, Enrollment, Visit, FAQ, Contact, Church and the "Ask about enrollment" button. Each item is at least 44px tall.
- The Church link, which was hidden from the header nav on phones, is back in the menu.
- Above 800px the desktop nav is unchanged. The closed `<details>` is forced visible with `.nav-menu::details-content{content-visibility:visible}`.
- Header height below 800px dropped from about 144–146px to 76px (81px at 360px, 98px at 320px). The anchor offset for sections (`scroll-margin-top`) is now 5.5rem below 800px.
- Known limitation: without JavaScript, the menu stays open after a link is tapped until the visitor taps Menu again. See `menu-faq-*.png`.

### Fluid type scale
- Hero h1: `clamp(2.5rem,6vw,4.5rem)`, line-height 1.0. This replaces `clamp(3rem,7vw,5.2rem)` and the 2.3rem override at 320px.
- Section h2: `clamp(1.75rem,3.5vw,2.5rem)`, line-height 1.1.
- h3: 1.25rem, line-height 1.2. FAQ question h3s: `clamp(1rem,2.5vw,1.125rem)`.
- Lead and section lead: `clamp(1rem,2.2vw,1.125rem)`, line-height 1.55. Body: 1rem.
- Small text (footer sub-line, copyright, ministry bar labels): 0.875rem, line-height 1.45.
- Fonts are unchanged: Outfit and Cormorant Garamond.

### Tap targets
- Buttons, header nav links, the Menu button, footer links, ministry bar links, the sticky action bar, FAQ summaries, and standalone links in the steps, contact blocks, FAQ answers and directions line are all at least 44px tall.
- Short nav labels also get a minimum width of 44px.
- Links inside sentences are left inline, which WCAG 2.5.8 allows.

## Checks (320, 360, 390, 414, 768 and 1280px)
- No horizontal overflow at any width.
- Header: one row with the Menu button at 320–768px, and the full nav at 1280px.
- Hero buttons stay above the sticky action bar: bottom of the buttons vs top of the bar is 681 vs 752 at 320px, and 600 vs 775 at 390px.
- `npm test`: all pass (JS syntax, html-validate, local links, 4/4 Playwright smoke tests). No tests were changed.
- Lighthouse 13.9.1, served with `npx serve`, at `http://localhost:4180/`:
  - mobile: 100 / 100 / 100 / 100
  - desktop: 100 / 100 / 100 / 100
