# CHANGES: content/jacob-answers-2

Branch from `origin/main` d7d2175 (after PR #31). Adds the school administrator's answers to CONTENT-CHECKLIST items 1–4 and tuition, plus Jacob's clarifications for items 3 and 8 (all relayed Dec 23).

## Copy added (factual only)

- **Item 1, curriculum** (Academics, Program details card): "We mainly use Abeka curriculum for our main and core classes, though not for every class. Bible classes are taught from the Bible itself."
- **Item 2, accreditation** (Program details card): "Accredited by the National Association of Private Schools (NAPS)." No link or logo (none in the repo).
- **Item 3, class size** (Program details card): "TBA is a small school, with 1 to 4 students per grade and fewer than 20 students per teacher at a time."
- **Item 4, daily schedule** (new "A day at TBA" block in Academics, `#day-at-tba`):
  - "School hours: 8:00 a.m. to 3:50 p.m."
  - "Morning opening: Each morning opens with pledges, a song and prayer, then students spend time reading God's Word."
  - "Class periods: Classes typically change every 50 to 60 minutes."
  - "Building responsibility: After lunch and at the end of the day, students do a short chore, such as washing dishes, sweeping, taking out trash or picking up classrooms, helping them learn responsibility."
  - Still open: school days of the week and school-year dates. The placeholder stays, now `#scaffold-schedule` labelled "Placeholder · item 4: school days and school year".
- **Item 8, grades** (Enrollment details "Grades offered"): "Kindergarten through 12th grade (K–12)". FAQ "What grades do you offer, and what is tuition?": "We offer Kindergarten through 12th grade (K–12). Contact the office for tuition."
- **Item 9, tuition** (the Orchestrator's note called it "item 5", but tuition is item 9 in the checklist; item 5 is tours): Enrollment details "Tuition": "Contact the office for tuition: call (316) 348-0260 or email tbcwichita@gmail.com." FAQ: "Contact the office for tuition."

The Program details card's old "For details about our curriculum, accreditation, class sizes and daily schedule, call or email" line is now "Questions about our program? Call (316) 348-0260 or email tbcwichita@gmail.com." The FAQ's closing line "Call or email the office for current grades, tuition and enrollment dates" is now "Call or email the office for enrollment dates and other questions", since grades and tuition are answered.

## Placeholders

- Removed: `program-details` (items 1–3 now real copy), `scaffold-tuition`, `scaffold-grades`, `scaffold-grades-faq`.
- Kept: item 4 partial (`scaffold-schedule`), item 5 tours (all three), 6, 7, 10, 11, 12.
- Preview count: 13 before, **10** now. The banner counts visible labels, and the new count test checks they match.

## JSON-LD

Not changed. schema.org defines `educationalLevel` on CreativeWork types (Course, LearningResource, EducationalOccupationalProgram), not on School, and has no accreditation property for School/Organization (`hasCredential` is meant for a person's credentials). Adding either would not be clean.

## Styles

Appended `.program-facts` and `.day-block` / `.day-list` styles, teal-forward, using existing colours (teal on white, muted #516077 on white).

## Tests

- `tests/content-scaffolding.spec.js`: updated for the removed scaffolds; new tests check the answered copy is on the normal page, the filled placeholders are gone, the item 4 partial placeholder remains, and the preview banner says "(10 placeholders)". The banner-count-equals-visible-labels test is unchanged and still runs.

## Items 6 and 7, and the inquiry form (school administrator via Jacob, Dec 23)

- **Item 6, enrollment steps** (Enroll, step 3 "Application"): numbered list "1. The family fills out a short online inquiry form." (links to `#inquiry`) · "2. The school sets up an interview." · "3. After the interview, the family receives the application forms." FAQ "How do I enroll?": "Fill out the short online inquiry form, and the school will set up an interview. After the interview, the family receives the application forms."
- **Item 7, documents** (Enroll, step 4 "Enrollment"): "Bring to your interview:" · "School records: transcripts (for homeschool families), or a signed records release so we can contact the previous school." · "A copy of the child's birth certificate." Nothing is uploaded or collected online.
- **Inquiry form** (`#inquiry`, below the four steps), posts to FormSubmit like the main site's visit form (`_subject`, `_template` = table, `_captcha` = false, `_honey` honeypot). With JavaScript it sends by AJAX to `https://formsubmit.co/ajax/<recipient>` and shows an inline thank-you (focused, `role=status`); without JavaScript it is a plain POST to the form's `action`, and FormSubmit shows its own confirmation page.
  - Fields, exactly: Parent/guardian name, Phone, Email, Preferred contact method (Phone / Text / Email radios), child rows (first name, gender Boy/Girl, age, grade K–12; add/remove, at least one), Notes (optional). No SSN, DOB or uploads.
  - Recipient: `INQUIRY_RECIPIENT` in `js/enroll-form.js` = `pleasedontbeshy@gmail.com` (school administrator's address). The form is **on**. The `<form>` in `index.html` carries the same address as its `action` for visitors without JavaScript; a test checks the two match.
  - Accessibility: labels, fieldset/legend per group and per child, aria-live for add/remove and the thank-you, inline errors tied with aria-describedby, keyboard operable. Error slots reserve one line so showing a message never shifts the layout (a shift between mousedown and mouseup could swallow a click on a button below).
  - Privacy line: "We use this information only to contact your family about enrollment."
- **CSP** (`_headers`): `connect-src 'self'` → `connect-src 'self' https://formsubmit.co`; `form-action 'self'` → `form-action 'self' https://formsubmit.co`. Everything else unchanged.
- Tests never contact formsubmit.co: every form test blocks requests to it and fails if one was not mocked; submissions are mocked with `page.route`.

## Items 9 and 10

- **Item 9, tuition:** confirmed "Contact the office for tuition", with the tel and mailto links. Costs and discounts later.
- **Item 10, enrollment dates (partial):** "Registration timeline" ordered list in Enrollment details: "Early Registration, late spring: especially for returning students, with an early-registration discount." · "Mid-Summer Registration, around the first week of July." · "Back-to-School Registration, at our Open House before the school year." Then "Enrollment is always open, so families can enroll at any time. Registration fees are lower when you register early." The "Enrollment dates" value: "See the registration timeline below. Enrollment is always open." The FAQ closing line now starts "Enrollment is always open, so families can enroll at any time." `#scaffold-dates` stays, preview only, labelled "Placeholder · item 10: exact registration and Open House dates".

## Preview count

13 on main → **7**: item 11 banner, item 12 domain, item 4 (partial), item 5 ×3, item 10 (partial, exact dates).
