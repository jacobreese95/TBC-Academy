# Temple Baptist Academy site: content checklist for Jacob

The site is built. These are the spots still waiting on facts or decisions from you. Each item shows what's on the page now and gives an example of the format we need. **Reply by number with your answer on the blank "Answer:" line.** If you don't know yet, write "keep as is" and the page keeps pointing families to the office.

Contact details used everywhere: (316) 348-0260 · tbcwichita@gmail.com · 11801 E Lincoln St, Wichita, KS 67207.

## Placeholders are ready (content/scaffolding branch)

Every open item (1–13) now has a placeholder ("scaffold") ready in `index.html`. **Visitors never see them.** Each scaffold sits inside a `<template>` element, which browsers don't display, so the live page, search engines and the structured data are unchanged.

- **To review them:** open the home page with `?preview=content` added to the address, for example `https://tbc-academy.jacobreese95.workers.dev/?preview=content`. Each placeholder then shows as a dashed teal box labelled "Placeholder · item N". The value must be exactly `content`; any other value leaves the page as visitors see it.
- **To fill one in:** find the `TODO(Jacob) item N` comment in `index.html`, put the real text where the scaffold shows it (instructions per item below), then delete the `<template data-scaffold="...">...</template>` for that item. The placeholder goes away with it.
- The preview script is `js/content-preview.js`. It does nothing unless the address has `?preview=content`.

| Item | Scaffold id(s) in `index.html` | Where it appears in preview |
|---|---|---|
| 1 Curriculum | `#scaffold-curriculum` (in `#program-details`) | Academics, Program details card |
| 2 Accreditation | `#scaffold-accreditation` (in `#program-details`) | Academics, Program details card |
| 3 Class sizes | `#scaffold-class-size` (in `#program-details`) | Academics, Program details card |
| 4 Daily schedule | `#scaffold-schedule` (in `#program-details`) | Academics, Program details card |
| 5 Visits/tours | `#scaffold-tours-step`, `#scaffold-tours-visit`, `#scaffold-tours-faq` | Enroll step 2, Plan a visit, FAQ "How do I schedule a visit?" |
| 6 Application | `#scaffold-application`, `#scaffold-enroll-faq` | Enroll step 3, FAQ "How do I enroll?" |
| 7 Enrollment / documents | `#scaffold-enrollment`, `#scaffold-documents`, `#scaffold-enroll-faq` | Enroll step 4, FAQ "How do I enroll?" |
| 8 Grades offered | `#scaffold-grades`, `#scaffold-grades-faq` | Enrollment details list, FAQ "What grades..." |
| 9 Tuition | `#scaffold-tuition`, `#scaffold-grades-faq` | Enrollment details list, FAQ "What grades..." |
| 10 Enrollment dates | `#scaffold-dates` | Enrollment details list |
| 11 Photo band | `#photo-band` | After the hero |
| 12 Domain | `#domain-note`, plus commented templates in `<head>` and below | After the hero (note only) |
| 13 Giving URL | `#giving-slot` | Footer, after Quick Links |
| 14 Bar colour | none | Resolved Dec 22, 2026 |

---

## Academics (#academics), "Program details" card

For items 1–4, replace the Program details "call or email" sentence (or keep it under the list) with a `<dl class="scaffold-facts">` copied from the `program-details` template, with each `<dd>` holding the real answer. Delete any row Jacob doesn't want shown.

**1. Curriculum** · scaffold `#scaffold-curriculum`
- Now: "For details about our curriculum, accreditation, class sizes and daily schedule, call or email."
- Needed: the curriculum or program the school uses, in one short sentence or a list.
- Example: "Abeka curriculum" / "A Beka Book plus our own Bible curriculum"
- Fill in: put the answer in `#scaffold-curriculum`'s `<dd>`, replacing the placeholder text.
- Answer:

**2. Accreditation** · scaffold `#scaffold-accreditation`
- Now: same "call or email" text.
- Needed: accredited or not, and if so, by whom. If it's not accredited, say "don't mention it".
- Example: "Accredited by ___" / "Not accredited; don't mention it"
- Fill in: put the answer in `#scaffold-accreditation`'s `<dd>`, or delete that row if it shouldn't be mentioned.
- Answer:

**3. Class sizes** · scaffold `#scaffold-class-size`
- Now: same "call or email" text.
- Needed: typical or maximum class size, or the student-to-teacher ratio.
- Example: "Classes average 12 students" / "No more than 15 per class"
- Fill in: put the answer in `#scaffold-class-size`'s `<dd>`.
- Answer:

**4. Daily schedule and school year** · scaffold `#scaffold-schedule`
- Now: same "call or email" text.
- Needed: school hours, days of the week, and roughly when the school year starts and ends.
- Example: "Monday–Thursday, 8:30 a.m.–3:00 p.m.; school year mid-August to late May"
- Fill in: put the answer in `#scaffold-schedule`'s `<dd>`.
- Answer:

## Enrollment (#enroll), "Four steps to enroll"

**5. How visits and tours are scheduled** · scaffolds `#scaffold-tours-step`, `#scaffold-tours-visit`, `#scaffold-tours-faq`
- Now: "Call or email us to schedule your visit." There's no mention of appointments or set times.
- Needed: by appointment only, set tour days or times, or walk-ins welcome.
- Example: "By appointment, Monday–Thursday" / "Open house on [date]"
- Fill in: add one sentence with the answer after the existing text in step 2, the Plan a visit section and the FAQ answer, then delete the three templates.
- Answer:

**6. Application steps and requirements** · scaffolds `#scaffold-application`, `#scaffold-enroll-faq`
- Now: "Ask the office about the application by phone or email."
- Needed: how to get the application (a link or PDF to add, or "call the office"), the steps in order, and any requirements (for example an interview, a pastor reference, or an entrance test).
- Example: "1. Request the application packet from the office. 2. Return it with the $__ fee. 3. Family interview."
- Fill in: replace step 3's text with the steps (a link or PDF goes in as `<a href="...">`), add a short summary to the FAQ answer, then delete the templates.
- Answer:

**7. Enrollment steps and required documents** · scaffolds `#scaffold-enrollment`, `#scaffold-documents`
- Now: "Complete enrollment with the office."
- Needed: what families do after they're accepted, and which documents they must bring.
- Example: "Birth certificate, immunization records (or exemption), previous report cards/transcripts, signed statement of faith"
- Fill in: replace step 4's text with what families do after acceptance, and add the documents as a `<ul>` under it (copy the list from `scaffold-documents`), then delete the templates.
- Answer:

## Enrollment (#enroll), "Enrollment details" list, plus FAQ "What grades do you offer, and what is tuition?"

**8. Grades served** · scaffold `#scaffold-grades` (FAQ: `#scaffold-grades-faq`)
- Now: "Call or email the office for current details."
- Needed: the grade range, and preschool or kindergarten if offered.
- Example: "Kindergarten through 12th grade" / "K4 through 8th grade"
- Fill in: replace the "Grades offered" `<dd>` text with the grade range, and mention it in the FAQ answer, then delete the templates.
- Answer:

**9. Tuition and fees** · scaffold `#scaffold-tuition` (FAQ: `#scaffold-grades-faq`)
- Now: "Call or email the office for current details."
- Needed: tuition by grade or year, fees (registration, books), payment options, and any discounts (siblings, church members). Or say "keep 'contact the office'".
- Example: "K–6: $___/year; 7–12: $___/year; registration fee $___; monthly payment plans available"
- Fill in: replace the "Tuition" `<dd>` text, and mention tuition in the FAQ answer, then delete the templates.
- Answer:

**10. Enrollment dates and deadlines** · scaffold `#scaffold-dates`
- Now: "Call or email the office for current details."
- Needed: when enrollment opens, any deadlines, and whether students can enroll mid-year.
- Example: "Enrollment for 2027–28 opens March 1; priority deadline April 30; rolling after that"
- Fill in: replace the "Enrollment dates" `<dd>` text, then delete the template.
- Answer:

## Site-wide decisions

**11. Photo band** · scaffold `#photo-band` (template right after the hero `</section>`)
- Now: the Academy site has **no photo band**. Only logos are used (the seal, and the eagle in the ministry bar).
- Needed: do you want a photo band, and if so, which photos? Send the original files, ideally landscape, at least 1600 px wide. A wide banner works best at about 3:1 (for example 1920×640). A feature photo works best at about 16:9 (for example 1600×900), like the main church site. Please only use photos where the people shown, and their parents for minors, have agreed to appear on the site. Also give a short alt-text description for each photo.
- Example: "Yes, one banner after the hero: [file name], alt: 'Students in Bible class'" / "No photo band"
- Fill in: put the photo in `img/` (WebP or JPG), and replace the template with a section holding `<img src="img/FILE" width="1920" height="640" alt="SHORT DESCRIPTION" loading="lazy" decoding="async">`. Keep width and height so the page doesn't jump while the photo loads. If no photo band is wanted, just delete the template.
- Answer:

**12. Academy domain** · scaffold `#domain-note` (preview note); commented templates in `index.html` `<head>` (`TODO(Jacob) item 12`)
- Now: the site runs at https://tbc-academy.jacobreese95.workers.dev/.
- Needed: the domain the Academy will use.
- What follows once it's chosen: `og:image` and `twitter:image` become absolute URLs on that domain. A `<link rel="canonical">` is added, and the structured-data `url` and `logo` switch to the domain. A `sitemap.xml` is added, and `robots.txt` can point to it.
- Example: "tba___.org" / "a subdomain of the church site" / "stay on workers.dev for now"
- Fill in: in the `<head>` comment, replace DOMAIN with the bare domain and uncomment the four lines. In the structured data, change `url` and `logo` to `https://DOMAIN/` and `https://DOMAIN/img/logo/tba-seal-1024.png`. Then add these two files at the site root and delete the `domain-note` template:

  `sitemap.xml`:
  ```xml
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url><loc>https://DOMAIN/</loc></url>
  </urlset>
  ```

  `robots.txt`:
  ```
  User-agent: *
  Allow: /
  Sitemap: https://DOMAIN/sitemap.xml
  ```
- Answer:

**13. Giving URL** · scaffold `#giving-slot` (footer, after Quick Links)
- Now: the Academy site has no giving or donate link.
- Needed: should the Academy link to giving, and if so, where? The church site's giving page is one option.
- Example: "Link 'Give' in the footer to the church giving page" / "No giving link on the Academy site"
- Fill in: replace the template with `<div class="footer-col"><h2 class="footer-heading">Give</h2><p><a class="btn" href="GIVING-URL">Give</a></p></div>`, using the real URL. If no giving link is wanted, just delete the template.
- Answer:

**14. Ministry bar colour**
- Now: the ministry bar background is teal **#004c54**, the Academy's main colour.
- Needed: keep teal #004c54, or switch to the shared bar colour **#7a8fac**.
- Example: "Keep #004c54" / "Switch to #7a8fac"
- Answer: **Resolved (Dec 22, 2026): Academy bar is teal #004c54 with white labels, per Jacob on Dec 22 (overrides #7a8fac with navy labels).** Done on ux/teal-forward.
