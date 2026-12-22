# Enrollment and visit path: branch `feat/enroll-visit-path`

Based on `main` at `4ea6630` (includes the Cloudflare hosting config from PR #3). Branch only: nothing pushed to `main`, no PR opened, nothing merged. `wrangler.jsonc` and `.assetsignore` are unchanged. This file is named `CHANGES-*.md`, so `.assetsignore` keeps it out of the deployed assets.

## Changes

### Hero
- The hero now has two main buttons: **Schedule a Visit** (goes to `#visit`) and **Enrollment** (goes to `#enroll`). They replace "Ask about enrollment" (mailto) and "Call (316) 348-0260".

### Header nav
- Added an **Enrollment** link (`#enroll`).
- The "Ask about enrollment" button now goes to `#enroll` instead of opening an email.
- On phones (≤ 600px) that button is hidden, because it repeats the new Enrollment link. This keeps the header on one row, so the hero buttons show above the sticky bar.

### New `#enroll` section
- Four numbered steps: 1 Contact us, 2 Visit or tour, 3 Application, 4 Enrollment. The steps use only facts already on the page: the phone number, the email address and the campus address.
- An "Enrollment details" list shows **Grades offered**, **Tuition** and **Enrollment dates**.
- Anything we don't know yet is shown as a visible yellow dashed note, "[Details coming soon — confirm with Jacob]", with an `<!-- TODO(Jacob): ... -->` comment next to it.

### Reworked `#visit` section
- Removed the internal note "Grades, tuition, and enrollment dates can be added as soon as you send them."
- Added a **Schedule a Visit by Email** button (`mailto:tbcwichita@gmail.com?subject=Academy%20visit%20request`) and a **Call (316) 348-0260** button (`tel:+13163480260`).
- The Email contact link uses the same prefilled subject.
- The campus address 11801 E Lincoln St, Wichita, KS 67207 now links to Google Maps, with a "Get directions (Google Maps)" link. Both open in a new tab with `rel="noopener"`.
- Both `#enroll` and `#visit` have `aria-labelledby` pointing to their headings.

### Mobile sticky action bar (≤ 600px)
- A fixed bar at the bottom of the screen with **Call** (`tel:+13163480260`, `aria-label="Call (316) 348-0260"`) and **Schedule a Visit** (`#visit`).
- It is a `<nav aria-label="Quick actions">` landmark.
- It is hidden above 600px. It uses `env(safe-area-inset-bottom)`, and `viewport-fit=cover` was added so the inset works on iPhones.
- `body` gets bottom padding so the bar doesn't cover the ministry bar. Buttons are 49px tall, and the existing `:focus-visible` outline applies.
- No JavaScript was added, and no new external requests.

### Mobile hero fit
- At ≤ 600px the hero padding and gaps are smaller, and the hero seal is 132px, down from 180px. This keeps both hero buttons above the sticky bar on the first screen. At ≤ 340px the seal is 88px and the h1 is 2.3rem.
- Measured bottom of the hero buttons compared with the top of the sticky bar (844px-tall viewport): 320px: 745 vs 752. 390px: 726 vs 775. 430px: 699 vs 775.

## Brand and content rules
- The teal seal is unchanged and has no filter. The white eagle is still used only in the ministry bar.
- The only phone number is (316) 348-0260. There is no church app link and no service times.
- The ministry bar still links to the Church and Generation One htmlpreview URLs, unchanged until the domains are decided.

## Checks
- `npm ci && npm test`: all pass (JS syntax, html-validate, local links, 4/4 Playwright smoke tests). No tests were changed.
- Lighthouse 13.9.1, served with `npx serve`, at `http://localhost:4180/`:
  - mobile: Performance 100, Accessibility 100, Best Practices 100, SEO 100
  - desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 100
  - Note: loading `/index.html` directly gives mobile Performance 99. That is because `serve` sends `/index.html` through 301 redirects to `/index` and then `/`. `main` scores the same 99 on that URL.

## Placeholders that need Jacob's content
1. Grades offered
2. Tuition and fees
3. Enrollment dates and deadlines
4. Application form (link or download) and any application requirements
5. Enrollment steps and required documents
6. How visits and tours are scheduled (by appointment or at set times)
