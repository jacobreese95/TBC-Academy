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

## Fix: desktop nav no longer depends on `::details-content`

The first version put the only header nav inside the `<details>` menu. On desktop it was kept visible with `.nav-menu::details-content`, a selector that older Safari and Firefox don't support. In those browsers the closed `<details>` would have hidden the desktop nav.

### Change
- The header now has two copies of the link list:
  - A plain `<nav class="nav-desktop" aria-label="Primary">` for desktop.
  - The `<details class="nav-menu">` Menu button, holding `<nav aria-label="Primary menu">`, for phones and tablets.
- Above 800px, CSS shows the plain nav and hides the `<details>` menu. At 800px and below, it hides the plain nav and shows the Menu button.
- The switch uses only `display` and media queries, so no newer CSS is involved. The `::details-content` rule is gone.
- Each list is its own labelled `<nav>` landmark. Only one is visible at any width, because the other is `display:none` and so hidden from screen readers too.
- The look is unchanged at every width.

### Test change
- `tests/smoke.spec.js`: the two "nav link jumps to its section" tests now click `header nav a[href="#…"]:visible`. With two copies of the link list, the old selector matched two elements and failed Playwright's strict mode. `qa/test-suite` is untouched.

### Cross-browser checks
Playwright Chromium 161, WebKit 27.2 and Firefox 162.0.1. WebKit and Firefox were installed for this check, along with WebKit's system libraries.
- **1280px, all three browsers:** the desktop nav is visible with all 8 links, and the Menu button is hidden. Clicking Visit jumps to `#visit`, and the section is in view.
- **390px, all three browsers:** the desktop nav is hidden, the Menu button shows, and the seal is 56px. The menu is closed at first. Tapping Menu opens it with all 8 links (About, Academics, Enrollment, Visit, FAQ, Contact, Church, Ask about enrollment). Tapping FAQ jumps to `#faq`, and the section is in view.
- **320, 360, 414, 768, 800, 801 and 1280px, all three browsers:** the menu shows up to 800px and the desktop nav from 801px. No horizontal overflow.
- No page or console errors in any browser.
- Screenshots: `/workspace/tbc-orchestrator/reports/tba-shots/mobile-typography/cross-browser/`, named `{chromium,webkit,firefox}-{1280-top,390-top,390-menu-open}.png`.

### Checks after the fix
- `npm test`: all pass (JS syntax, html-validate, local links, 4/4 Playwright smoke tests).
- Lighthouse, served with `npx serve`:
  - mobile: 100 / 100 / 100 / 100
  - desktop: 100 / 100 / 100 / 100
