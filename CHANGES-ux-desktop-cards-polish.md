# Changes: ux/desktop-cards-polish

Branch off main `7d4d08f` (merge of #43). Picks up the leftovers from the mobile-polish audit: desktop card layout and balance. No new facts; nothing waiting on the administrator's questionnaire (dates, tours, registration, fees, photos).

## Changed

- `css/styles.css` (appended): from 600px up, the four enrollment step cards use a 2 by 2 grid instead of `auto-fit` columns.
  - Before, at 1280 the four narrow columns left steps 1 (Contact us) and 2 (Visit or tour) with about 126px of empty space at the bottom, because all four cards stretched to the height of the longest. At 768, step 4 sat alone on a second row.
  - Now each row pairs cards with a similar amount of text (1 with 2, 3 with 4). The empty space below the content in steps 1 and 2 is down to the normal 31px card padding at 768, 1024 and 1280. Cards stay equal height within each row, with content aligned at the top.
  - Wider cards also keep the step 1 email address on the same line as "or email" at desktop widths.
  - Phones (below 600px) are unchanged: one column.
- `index.html`, Academics: the sparse "Bible at the center" card now has a short list under its existing sentence, using only facts already published on the page:
  - Bible classes: taught from the Bible itself.
  - Core classes: we mainly use Abeka curriculum for our main and core classes.
  - Morning opening: each morning, students spend time reading God's Word.
  - Styled as `.bible-points` with a teal left rule and teal bold labels (teal #004c54 on white).
- `index.html`, enrollment call to action after the inquiry form: the heading "Enroll / Schedule a tour" becomes "Ask about enrollment", matching the header, hero and phone bar buttons from #43. Its buttons are unchanged.
- `tests/desktop-cards-polish.spec.js` (new, 8 tests): 2 by 2 step grid with equal row heights and no horizontal scroll at 768, 1024 and 1280; one column at 390; step order; Bible card list and 16px text at 390 and 1280; call-to-action heading.

## Unchanged

Header and ministry-bar logos (sizing and colour), the seal, ministry bar spec, phone number (only (316) 348-0260), no service times, no church-app link in the bar, no inline scripts or styles. FormSubmit is blocked in every test.

## Checks

- Local suite, 1 worker: 229 passed.
- Lighthouse (local, one run at a time): home mobile 100/100/100/100, CLS 0.0004; home desktop 100/100/100/100, CLS 0.0022. thank-you and 404: performance, accessibility and best practices 100, CLS at most 0.0029; SEO 66 is the existing noindex on those pages.
- Screenshots, before and after, at 390, 768, 1024 and 1280 (full page, Academics section, Enrollment section): `/workspace/tbc-orchestrator/reports/tba-shots/desktop-cards-polish/`.
