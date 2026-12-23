# Changes: ux/mobile-polish

Branch off main `56861f1` (merge of #42). Goal: improvements a parent on a phone will notice, using only approved facts and nothing that waits on the administrator's questionnaire (school days, year dates, tours, registration and Open House dates, fees, banner photos).

## Audit (live site at 360, 390, 768 and 1280 wide)

- The phone quick-action bar (Call + main button, shown at 600px and below) offered "Schedule a Visit" and had no quick path to the enrollment inquiry form.
- The hero's second button said "Enroll / Schedule a tour". Tours are not confirmed by the school yet, and the wording did not match the header button "Ask about enrollment".
- The About section's opening sentence repeated the hero's opening sentence word for word.
- Section order already follows the parent's journey: About, Academics, Enrollment steps, inquiry form, enrollment details, Visit, FAQ, Contact, Upcoming events. No reorder needed.
- Minor, not changed: on desktop the enrollment step cards have empty space at the bottom, and the "Bible at the center" card is sparse next to Program details. On phones the ministry bar logos stack with generous gaps (logo sizing is off limits).
- Header logos, seal, ministry bar, phone number and colours were left as they are.

## Changed

- `index.html`
  - Phone quick-action bar (index page only): main button "Schedule a Visit" (`#visit`) becomes "Ask about enrollment" (`#inquiry`), so the inquiry form is one tap away from anywhere on the page. The Call button is unchanged: (316) 348-0260. The thank-you and 404 pages keep their "Schedule a Visit" bar, which links to `/#visit`.
  - Hero second button: "Enroll / Schedule a tour" becomes "Ask about enrollment" (still links to `#enroll`), matching the header wording and dropping the unconfirmed tour wording.
  - About lead: the repeated hero sentence becomes "Temple Baptist Academy serves students from Kindergarten through 12th grade (K–12). We are a small school, with 1 to 4 students per grade." Both facts are approved.
- `css/styles.css` (appended)
  - `#inquiry` is a div inside the Enrollment section, so it did not get the scroll offset that sections get. It now has the same offset (6rem; 12rem at 800px and below; 5.5rem at 600px and below), so the form is not hidden behind the sticky header after the jump.
  - Phone quick-action buttons keep their labels on one line at every phone width (they already did at 320px), with slightly tighter side padding, so the bar keeps its height when the web font loads. No overflow from 320px to 600px.
  - Hero buttons stack full width at 430px and below. The shorter label would otherwise sit beside "Schedule a Visit" at about 404 to 412px once the web font loads but wrap below it before, moving the seal and the next section (late-font CLS 0.084 to 0.106 at the 412px test width). Stacking keeps the layout the same before and after the font loads. Below about 400px the buttons already stacked.
- `tests/mobile-polish.spec.js` (new, 14 tests): quick-action bar label, link, phone link, 44px height, 16px text and jump to the form below the sticky header at 360, 390 and 600px; hero button wording; About lead; one-line quick-action labels at 320 to 412px; stacked hero buttons at 360 to 430px; side-by-side hero buttons at 600px.

## Unchanged

Header logo sizing and colour, the seal (never inverted), ministry bar spec, colours, phone number, service times (none), no church-app link in the ministry bar, no inline scripts or styles. FormSubmit is blocked in every test.

## Checks

- Local suite, 1 worker: 221 passed.
- Late web fonts CLS check (`tests/header-cls.spec.js`): 12 passed, 5 runs in a row.
- Lighthouse (local, one run at a time): home mobile 100/100/100/100, CLS 0.0004; home desktop 100/100/100/100, CLS 0.0022. thank-you and 404: performance, accessibility and best practices 100, CLS at most 0.0029; SEO 66 is the existing noindex on those pages.
- Screenshots, before (live) and after (branch): `/workspace/tbc-orchestrator/reports/tba-shots/mobile-polish-audit/`, `live-*` and `after-*`, full page and top of page at 360, 390, 768 and 1280.
