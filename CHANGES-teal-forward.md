# CHANGES: ux/teal-forward

Base: polish/bar-gap-760 34a79ab, so this branch includes the ministry bar gap change that applies only at 760px and below.
Direction: Jacob, on a call on Dec 22, 2026, relayed by the Orchestrator. It overrides the #7a8fac navy-label bar.

## A) Ministry bar

- Background back to teal #004c54 (was #7a8fac). Labels white #fff (were navy #0D1B40): 9.71:1.
- Kept from the shared bar style: 15.2px (14px at 860px and below), weight 700, uppercase, letter-spacing .04em, hover underline with 3px offset and 2px thickness, focus-visible ring 2px solid #fff with 2px offset and 4px radius.
- White logo silhouettes on teal: 9.71:1, above the 3:1 minimum.
- Print: teal bar with white labels.
- Logo sizing (80%/75%, flex-end) unchanged.
- CONTENT-CHECKLIST.md item 14 now says: Academy bar is teal #004c54 with white labels, per Jacob on Dec 22 (overrides #7a8fac).

## B) Teal-forward site

New block at the end of `css/styles.css`. Tint and shade scale from #004c54 as custom properties:
--teal #004c54, --teal-950 #002a2e, --teal-900 #003a42, --teal-700 #0a5a63, --teal-300 #99b7bb, --teal-200 #c2d4d6, --teal-100 #e6f0f1, --teal-50 #f2f8f8, --on-teal #ffffff, --on-teal-soft #e6f0f1.

- Page background #f2f8f8 (was gray #f7f7f7). Hero gradient from #f2f8f8 to #e6f0f1 (was white to gray).
- Sections alternate white and light teal tint #e6f0f1: About white, Academics tint, Enrollment white, FAQ tint, Contact white.
- Visit and Upcoming events are full teal #004c54 bands. Their text sits inside white cards, so it keeps its normal colours.
- Headings h1, h2, h3 and the footer name are teal.
- Buttons: primary teal with white text, hover #003a42. Secondary white with teal text and border, hover #e6f0f1.
- Links: teal, hover #003a42.
- Cards: border #c2d4d6 and a 4px teal top accent on articles, facts, visit card and events card. Steps and the inquiry card already had teal accents. FAQ items get a 4px teal left accent. About cards are #f2f8f8.
- Header: 3px teal bottom border. Nav links on hover turn teal with an underline. The site has no current-page marker (anchor links, no JS), so there is no separate active state.
- Footer: dark teal #003a42 with white text and #e6f0f1 secondary text and headings. The footer seal sits on a white circle so the teal seal stays visible and is never inverted. Focus rings in the footer are white.
- Dividers: footer divider #99b7bb, mobile sticky bar top border #c2d4d6.
- Print: footer prints white with black text.
- Unchanged: copy, logo sizing, the seal (no filter), the 52px section spacing. There is no photo band.

## Contrast (measured from computed styles, index and 404)

| Pair | Ratio |
|---|---|
| Bar labels #fff on #004c54 | 9.71 |
| Bar white logos on #004c54 | 9.71 |
| Bar focus ring #fff on #004c54 | 9.71 |
| h1, eyebrow teal on hero gradient #f2f8f8 to #e6f0f1 | 8.37 (lowest end) |
| Lead text #516077 on hero gradient | 5.50 (lowest end) |
| h2, eyebrow teal on #fff | 9.71 |
| h2, eyebrow teal on #e6f0f1 | 8.37 |
| h3 teal on About card #f2f8f8 | 9.05 |
| Body #516077 on #fff / #f2f8f8 / #e6f0f1 | 6.38 / 5.95 / 5.21 |
| Links teal on #fff | 9.71 |
| Link hover #003a42 on #fff | 12.47 |
| Primary button #fff on #004c54, hover #fff on #003a42 | 9.71 / 12.47 |
| Secondary button teal on #fff, hover teal on #e6f0f1 | 9.71 / 8.37 |
| Nav link hover teal on #fff | 9.71 |
| Footer name and links #fff on #003a42 | 12.47 |
| Footer secondary text and headings #e6f0f1 on #003a42 | 10.75 |
| Footer link hover #fff on #003a42 | 12.47 |
| Footer focus ring #fff on #003a42 | 12.47 |
| Focus ring teal on #fff / hero | 9.71 / 9.05 |
| Secondary button border teal vs #fff | 9.71 |
| Card top accent teal vs card | 9.05 or more |

Every text pair is at least 4.5:1 and every UI part at least 3:1. Card side borders (#c2d4d6, 1.53:1) are decorative, since the cards are also separated by background and shadow.

## Checks

- `npm test -- --workers=1`: all steps pass, Playwright 23/23 with 1 worker, including the bar tests.
- Bar gap: 24px/16px at 760px and below, 40px from 761px. One row from 761 to 1024px.
- axe: 0 violations on index and 404, at 390 and 1280.
- Lighthouse on the home page: 100 in all categories, mobile and desktop.
- Screenshots: /workspace/tbc-orchestrator/reports/tba-shots/ux-teal-forward/. The Academy has only index.html and 404.html, so the extra views are the 404 page and section crops (About/Academics, Enroll/Visit, Contact/Events/footer/bar).
