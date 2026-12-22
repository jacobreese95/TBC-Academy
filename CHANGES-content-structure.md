# Content structure: branch `feat/content-structure`

Built on `feat/enroll-visit-path` (`0152fd0`), then rebased onto `main` at `63ea6bd` after PR #4 merged that branch. Branch only: nothing pushed to `main`, no PR opened, nothing merged. `qa/test-suite`, `wrangler.jsonc` and `.assetsignore` are unchanged.

## Page sections, in order
Hero, About & mission (`#about`), Academics (`#academics`, new), Enrollment (`#enroll`), Visit (`#visit`), FAQ (`#faq`, new), Contact (`#contact`, new).

- **About & mission:** keeps "School with a church behind it." and adds the existing hero mission sentence as a lead paragraph. The "For families" and "Same campus" cards stay here.
- **Academics (new):** the existing "Bible at the center" card moved here from About. A "Program details" card lists Curriculum, Accreditation, Class sizes and Schedule, each with the visible placeholder note and a `TODO(Jacob)` comment.
- **Visit:** the contact details that used to sit beside the visit text moved to the new Contact section. See the Design audit items below for the new copy and buttons.
- **FAQ (new):** six native `<details>`/`<summary>` items, with no JavaScript. Each question is an `<h3>` inside its `<summary>`.
  1. What is Temple Baptist Academy?
  2. Where is the school?
  3. How do I contact the school?
  4. How do I schedule a visit? (placeholder for how visits are scheduled)
  5. How do I enroll? (placeholder for the application and enrollment details)
  6. What grades do you offer, and what is tuition? (placeholder)
- **Contact (new):** office phone (316) 348-0260 as a tap-to-call link, email tbcwichita@gmail.com, and the campus address with Google Maps links.

## Headings and navigation
- Heading order is one `h1` in the hero, an `h2` for each section, and `h3` for cards, steps and FAQ questions.
- The header nav now links to About, Academics, Enrollment, Visit, FAQ and Contact, followed by Church and the "Ask about enrollment" button.
- On phones (≤ 600px) the six section links stay on one row. To make room, the Church link is hidden from the header nav at that width; it is still in the ministry bar. Nav gaps and font size are slightly smaller, and the links are still at least 44px tall.
- The stacked mobile header (brand above the nav) is left for `feat/mobile-typography`.

## Structured data
- Added a JSON-LD `School` block with name, url, logo, description, telephone +1-316-348-0260, email, a PostalAddress (11801 E Lincoln St, Wichita, KS 67207, US) and `parentOrganization` "Temple Baptist Church" (name only).
- `url` and the absolute logo URL use https://tbc-academy.jacobreese95.workers.dev and will change once the Academy domain is chosen. An HTML comment says so.
- Checked: the block parses as JSON. `School`, `PostalAddress` and `Organization` exist in the schema.org vocabulary, and `School` is a subclass of `EducationalOrganization` and `Organization`. Every property is valid for its type.

## Design audit items (TOP5.md, Academy)
- **(a) Links:** replaced all three htmlpreview.github.io links with live URLs.
  - The header Church link and the ministry bar Church link now go to https://tbc-website.jacobreese95.workers.dev/ (curl: 200).
  - The ministry bar Generation One link now goes to https://generationoneict.com/ (curl: 200). The fallback https://generation-one.jacobreese95.workers.dev also returned 200 but was not needed.
  - The ministry bar background stays teal #004c54. The switch to #7a8fac is still waiting on Jacob.
- **(b) Visit section:**
  - The copy is now a visitor-facing invitation: "We would love to welcome your family to Temple Baptist Academy. Come see the school on the Temple Baptist Church campus and ask any questions you have. Call or email us to schedule your visit."
  - The `TODO(Jacob)` comment about visit scheduling stays.
  - Buttons: "Schedule a Visit by Email", "Ask about enrollment" (teal #004c54, goes to `#enroll`) and "Call (316) 348-0260".
  - Added a "Get directions to 11801 E Lincoln St, Wichita, KS 67207 (Google Maps)" link.
- **(c) Layout:** the container is now 1120px max-width with 20px gutters. Section padding is 64px top and bottom on desktop and 48px on mobile. The hero keeps its compact mobile padding so both hero buttons stay above the sticky action bar. No photo band was added.
- **Not in this branch:** item 3 (footer) goes in `feat/footer-crosslinks`, and item 4 (mobile header) goes in `feat/mobile-typography`.

## Checks
- `npm test`: all pass (JS syntax, html-validate, local links, 4/4 Playwright smoke tests). No tests were changed.
- Lighthouse 13.9.1, served with `npx serve`, at `http://localhost:4180/`:
  - mobile: 100 / 100 / 100 / 100
  - desktop: 100 / 100 / 100 / 100
- Nav links on one row at 320, 360, 390, 430 and 600px. No horizontal overflow. The bottom of the hero buttons compared with the top of the sticky bar: 745 vs 752 at 320px, and 726 vs 775 at 390px.

## Placeholders that need Jacob's content
New in this branch:
1. Curriculum
2. Accreditation
3. Class sizes
4. Schedule (school day/year)

Still open from `feat/enroll-visit-path`:
5. Grades offered
6. Tuition and fees
7. Enrollment dates and deadlines
8. Application form and requirements
9. Enrollment steps and required documents
10. How visits and tours are scheduled
