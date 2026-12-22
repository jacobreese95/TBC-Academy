# Footer and cross-links: branch `feat/footer-crosslinks`

Based on `feat/content-structure` at `dac5a2a`. `origin/main` was still `63ea6bd` and had not merged content-structure. Branch only: nothing pushed to `main`, no PR opened, nothing merged. `qa/test-suite`, `wrangler.jsonc` and `.assetsignore` are unchanged.

This is Design Bot TOP5 item 3 for the Academy: "add a short footer above the bar with the school name, address, phone, email and a Church link, matching the main site's footer."

## Changes
- Added a semantic `<footer class="site-footer">` between `</main>` and the ministry bar. It follows the main site's footer layout: a grid of columns with a copyright row underneath.
  - **Brand:** the small teal seal (`img/logo/tba-seal-128.png`, shown at 64px on desktop and 56px on phones, with no filter), "Temple Baptist Academy" and "A ministry of Temple Baptist Church".
  - **Contact:** an `<address>` with 11801 E Lincoln St, Wichita, KS 67207 linking to Google Maps, tap-to-call (316) 348-0260 and tbcwichita@gmail.com.
  - **Quick Links** (`nav` labelled "Footer quick links"): About, Academics, Enrollment, Visit, FAQ, Contact.
  - **Our Ministries** (`nav` labelled "Our ministries"): Temple Baptist Church (https://tbc-website.jacobreese95.workers.dev/), Generation One (https://generationoneict.com/) and YouTube (https://www.youtube.com/@TBCWichita1, opens in a new tab with `rel="noopener"`). YouTube returned 200 when checked.
  - **Copyright:** "© 2026 Temple Baptist Academy · Wichita, Kansas · A ministry of Temple Baptist Church". The year is static, so no JS is needed.
- Column headings are `h2`s styled as small uppercase labels, which keeps the heading order valid.
- Footer links are at least 44px tall. Colours come from the brand palette (--ink, --teal, --muted) and fonts are Outfit and Cormorant Garamond.
- On phones the footer columns stack in one column; from 521px to 900px they form two columns; above that, four.
- Fix: the existing mobile rule `nav{display:flex}` also applied to the footer navs and pushed the lists off to the left. Footer navs are now `display:block`, so the lists are left-aligned.
- Mobile sticky action bar: at 320px "Schedule a Visit" wraps onto two lines, which makes the bar 92px tall. The body bottom padding on phones (≤ 600px) is now 6.25rem plus the safe-area inset, so the bar doesn't cover the ministry bar. Measured at the bottom of the page: the ministry bar ends at 744px, and the sticky bar starts at 752px (320px wide) or 775px (390px wide).
- No church app link and no service times. The ministry bar is unchanged and stays teal.

## Checks
- `npm test`: all pass (JS syntax, html-validate, local links, 4/4 Playwright smoke tests). No tests were changed.
- Lighthouse 13.9.1, served with `npx serve`, at `http://localhost:4180/`:
  - mobile: 100 / 100 / 100 / 100
  - desktop: 100 / 100 / 100 / 100
- Screenshots at 320, 390 and 1280px: `top-*`, `full-*`, `footer-*` and `bottom-*`.
