# Changes: ux/steps-phone-column

Branch off `origin/main` 9bad71d (after #45). Visitor-facing polish only; approved facts only.

## 1. Enrollment steps at 500–599px
Below 600px the steps used `auto-fit` columns with a 220px minimum, so from about 500px to 599px they
fell into two narrow columns. Text wrapped every few words, the email sat alone on its own line, and
steps 3 and 4 were much taller than steps 1 and 2 (at 520px: 390px vs 271px tall).

Fix: `@media (max-width:599px) { .steps { grid-template-columns: minmax(0,1fr) } }` so the steps are one
column below 600px. From 600px up the 2 by 2 grid from #44 is unchanged.

| width | before card width | after card width |
|---|---|---|
| 520 | 232px (2 columns) | 480px (1 column) |
| 560 | 252px (2 columns) | 520px (1 column) |
| 599 | 271.5px (2 columns) | 559px (1 column) |

## 2. "K–12" split across lines
At 1280 the About lead ended a line with "(K–" and started the next with "12).". "K–12" is now wrapped in
`<span class="nowrap">` (CSS `white-space:nowrap`) in the About lead, Enrollment details and the FAQ grades answer.
The wording is unchanged.

## 3. Contact card empty on wide screens
From 801px up, the Contact card put the heading on the left and stacked Office, Email and Campus in a narrow
column on the right, leaving most of the left side empty. The three details now sit side by side in a row
under the heading, so the card is shorter and easier to scan. Phones and tablets up to 800px are unchanged.

## 4. Morning opening wording
The "Bible at the center" card said "each morning, students spend time reading God's Word", while "A day at TBA"
says "Each morning opens with pledges, a song and prayer, then students spend time reading God's Word."
The card now uses the full wording (approved, relayed by Jacob): "each morning opens with pledges, a song and
prayer, then students spend time reading God's Word."

## Not changed
- Step 3 is titled "Application" but lists inquiry form, interview, then application forms. The wording comes from
  the school administrator's answer on enrollment steps, so it is left for Jacob to decide.
- Header/ministry-bar logo sizing and colour, and questionnaire items (dates, tours, registration, fees, photos).

## Checks
- `npm test` (1 worker): 259 passed (242 existing + 17 new in `tests/steps-phone-column.spec.js`).
- Lighthouse on `/` (local): mobile 100/100/100/100, CLS 0.0004; desktop 100/100/100/100, CLS 0.0025.
- No horizontal scroll at 390, 768 or 1280. No inline styles or scripts. Only phone number (316) 348-0260.

## Screenshots
`/workspace/tbc-orchestrator/reports/tba-shots/steps-phone-column/`
- `before-{520,560,599}-steps.png`, `after-{520,560,599}-steps.png`, `compare-{520,560,599}-steps.png`
- `before-*` / `after-*` for contact, about, bible-card, faq, visit, site-footer and full page at 390, 768, 1280.
