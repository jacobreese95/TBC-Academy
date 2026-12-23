# Changes: ux/visit-faq-footer

Branch off main `8aea641` (merge of #44). Picked from a fresh look at the live site through a parent's eyes. No new facts; nothing waiting on the administrator's questionnaire (dates, tours, registration, fees, photos).

## Audit

- FAQ: six questions, none about curriculum, accreditation, class size or school hours, which parents usually look for. Those facts are already on the Academics section.
- Footer on phones (520px and below): the six quick links stacked in one long column, making the footer tall.
- In-page links to `#day-at-tba` and `#registration-timeline`: both are divs inside sections, so they did not get the scroll offset sections get. The target landed at the top of the window, hidden behind the sticky header (target top 0px, header bottom 78 to 97px).
- Visit and Contact already link to Google Maps for 11801 E Lincoln St, Wichita, KS 67207, so no change there. No map embed (the CSP does not allow frames from Google).
- Directions links, phone and email are repeated consistently. Section backgrounds already alternate white, light teal and teal.

## Changed

- `index.html`, FAQ: four questions added before "How do I enroll?", using the wording already on the page:
  - "What curriculum do you use?" We mainly use Abeka curriculum for our main and core classes, though not for every class. Bible classes are taught from the Bible itself.
  - "Is Temple Baptist Academy accredited?" Yes. Temple Baptist Academy is accredited by the National Association of Private Schools (NAPS).
  - "How big are the classes?" TBA is a small school, with 1 to 4 students per grade and fewer than 20 students per teacher at a time.
  - "What are the school hours?" School hours are 8:00 a.m. to 3:50 p.m. See A day at TBA (`#day-at-tba`).
- `css/styles.css` (appended):
  - At 520px and below, the footer quick links use two columns. Each link keeps its 44px height.
  - `#day-at-tba` and `#registration-timeline` get the same scroll offset as sections (6rem; 12rem at 800px and below; 5.5rem at 600px and below).
- `tests/visit-faq-footer.spec.js` (new, 13 tests).

## Unchanged

Header and ministry-bar logos, the seal, ministry bar spec, phone number (only (316) 348-0260), no service times, no church-app link in the bar, no inline scripts or styles. FormSubmit is blocked in every test.

## Checks

- Local suite, 1 worker: 242 passed.
- Lighthouse (local, one run at a time): home mobile 100/100/100/100, CLS 0.0004; home desktop 100/100/100/100, CLS 0.0042. thank-you and 404: performance, accessibility and best practices 100, CLS at most 0.0029; SEO 66 is the existing noindex on those pages.
- Screenshots, before and after, at 390, 768 and 1280 (full page with FAQ open, Visit, FAQ, Contact, footer): `/workspace/tbc-orchestrator/reports/tba-shots/visit-faq-footer/`.
