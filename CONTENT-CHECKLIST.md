# Temple Baptist Academy site: content checklist for Jacob

The site is built. These are the spots still waiting on facts or decisions from you. Each item shows what's on the page now and gives an example of the format we need. **Reply by number with your answer on the blank "Answer:" line.** If you don't know yet, write "keep as is" and the page keeps pointing families to the office.

Where the open items are: `index.html` has 11 `TODO(Jacob)` comments, which map to items 1–10. `404.html` has none. Items 11–14 are site-wide decisions.

Contact details used everywhere: (316) 348-0260 · tbcwichita@gmail.com · 11801 E Lincoln St, Wichita, KS 67207.

---

## Academics (#academics), "Program details" card

**1. Curriculum** · `index.html` line 122
- Now: "For details about our curriculum, accreditation, class sizes and daily schedule, call or email."
- Needed: the curriculum or program the school uses, in one short sentence or a list.
- Example: "Abeka curriculum" / "A Beka Book plus our own Bible curriculum"
- Answer:

**2. Accreditation** · `index.html` line 122
- Now: same "call or email" text.
- Needed: accredited or not, and if so, by whom. If it's not accredited, say "don't mention it".
- Example: "Accredited by ___" / "Not accredited; don't mention it"
- Answer:

**3. Class sizes** · `index.html` line 122
- Now: same "call or email" text.
- Needed: typical or maximum class size, or the student-to-teacher ratio.
- Example: "Classes average 12 students" / "No more than 15 per class"
- Answer:

**4. Daily schedule and school year** · `index.html` line 122
- Now: same "call or email" text.
- Needed: school hours, days of the week, and roughly when the school year starts and ends.
- Example: "Monday–Thursday, 8:30 a.m.–3:00 p.m.; school year mid-August to late May"
- Answer:

## Enrollment (#enroll), "Four steps to enroll"

**5. How visits and tours are scheduled** · step 2 "Visit or tour" (line 141), Plan a visit #visit (line 183), FAQ "How do I schedule a visit?" (line 213)
- Now: "Call or email us to schedule your visit." There's no mention of appointments or set times.
- Needed: by appointment only, set tour days or times, or walk-ins welcome.
- Example: "By appointment, Monday–Thursday" / "Open house on [date]"
- Answer:

**6. Application steps and requirements** · step 3 "Application" (line 146), FAQ "How do I enroll?" (line 218)
- Now: "Ask the office about the application by phone or email."
- Needed: how to get the application (a link or PDF to add, or "call the office"), the steps in order, and any requirements (for example an interview, a pastor reference, or an entrance test).
- Example: "1. Request the application packet from the office. 2. Return it with the $__ fee. 3. Family interview."
- Answer:

**7. Enrollment steps and required documents** · step 4 "Enrollment" (line 151)
- Now: "Complete enrollment with the office."
- Needed: what families do after they're accepted, and which documents they must bring.
- Example: "Birth certificate, immunization records (or exemption), previous report cards/transcripts, signed statement of faith"
- Answer:

## Enrollment (#enroll), "Enrollment details" list, plus FAQ "What grades do you offer, and what is tuition?" (line 222)

**8. Grades served** · line 157
- Now: "Call or email the office for current details."
- Needed: the grade range, and preschool or kindergarten if offered.
- Example: "Kindergarten through 12th grade" / "K4 through 8th grade"
- Answer:

**9. Tuition and fees** · line 159
- Now: "Call or email the office for current details."
- Needed: tuition by grade or year, fees (registration, books), payment options, and any discounts (siblings, church members). Or say "keep 'contact the office'".
- Example: "K–6: $___/year; 7–12: $___/year; registration fee $___; monthly payment plans available"
- Answer:

**10. Enrollment dates and deadlines** · line 161
- Now: "Call or email the office for current details."
- Needed: when enrollment opens, any deadlines, and whether students can enroll mid-year.
- Example: "Enrollment for 2027–28 opens March 1; priority deadline April 30; rolling after that"
- Answer:

## Site-wide decisions

**11. Photo band**
- Now: the Academy site has **no photo band**. Only logos are used (the seal, and the eagle in the ministry bar).
- Needed: do you want a photo band, and if so, which photos? Send the original files, ideally landscape, at least 1600 px wide. A wide banner works best at about 3:1 (for example 1920×640). A feature photo works best at about 16:9 (for example 1600×900), like the main church site. Please only use photos where the people shown, and their parents for minors, have agreed to appear on the site. Also give a short alt-text description for each photo.
- Example: "Yes, one banner after the hero: [file name], alt: 'Students in Bible class'" / "No photo band"
- Answer:

**12. Academy domain**
- Now: the site runs at https://tbc-academy.jacobreese95.workers.dev/.
- Needed: the domain the Academy will use.
- What follows once it's chosen: `og:image` and `twitter:image` become absolute URLs on that domain. A `<link rel="canonical">` is added, and the structured-data `url` and `logo` switch to the domain. A `sitemap.xml` is added, and `robots.txt` can point to it.
- Example: "tba___.org" / "a subdomain of the church site" / "stay on workers.dev for now"
- Answer:

**13. Giving URL**
- Now: the Academy site has no giving or donate link.
- Needed: should the Academy link to giving, and if so, where? The church site's giving page is one option.
- Example: "Link 'Give' in the footer to the church giving page" / "No giving link on the Academy site"
- Answer:

**14. Ministry bar colour**
- Now: the ministry bar background is teal **#004c54**, the Academy's main colour.
- Needed: keep teal #004c54, or switch to the shared bar colour **#7a8fac**.
- Example: "Keep #004c54" / "Switch to #7a8fac"
- Answer: **Resolved (Dec 22, 2026): Academy bar is teal #004c54 with white labels, per Jacob on Dec 22 (overrides #7a8fac with navy labels).** Done on ux/teal-forward.
