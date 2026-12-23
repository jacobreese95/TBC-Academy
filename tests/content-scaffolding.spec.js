// TBC-Academy: content scaffolds stay hidden for normal visitors and appear only in the
// review preview (?preview=content). Added on content/scaffolding.
const { test, expect } = require("@playwright/test");

const PLACEHOLDER = /placeholder|\bTBD\b|coming soon|lorem/i;

test.describe("content scaffolds", () => {
  for (const path of ["/index.html", "/404.html", "/thank-you.html"]) {
    test("normal page shows no placeholder text on " + path, async ({ page }) => {
      await page.goto(path);
      const visible = await page.evaluate(() => document.body.innerText);
      expect(visible, "visible placeholder text on " + path).not.toMatch(PLACEHOLDER);
      await expect(page.locator(".content-scaffold")).toHaveCount(0);
      await expect(page.locator(".preview-banner")).toHaveCount(0);
      expect(await page.locator("meta[name=robots]").count(), "no robots noindex on the normal page").toBe(path === "/index.html" ? 0 : 1);
    });
  }

  test("scaffolds are inert templates on the normal page", async ({ page }) => {
    await page.goto("/index.html");
    const n = await page.locator("template[data-scaffold]").count();
    expect(n).toBeGreaterThanOrEqual(7); // content/jacob-answers-2 filled items 1-3 and 6-9
    // Nothing from a template is rendered or exposed.
    await expect(page.locator("#photo-banner")).toHaveCount(0);
    await expect(page.locator("#giving-slot")).toHaveCount(0);
  });

  test("preview=content shows every scaffold with its item label", async ({ page }) => {
    await page.goto("/index.html?preview=content");
    const templates = await page.locator("template[data-scaffold]").count();
    // The photo banner is a scaffold but styled as the banner, not as a dashed box.
    await expect(page.locator(".content-scaffold")).toHaveCount(templates - 1);
    await expect(page.locator("#photo-banner")).toBeVisible();
    await expect(page.locator(".preview-banner")).toBeVisible();
    for (const id of ["domain-note", "scaffold-schedule", "scaffold-tours-step",
      "scaffold-dates", "scaffold-tours-visit", "scaffold-tours-faq"]) {
      await expect(page.locator("#" + id), id + " visible in preview").toBeVisible();
    }
  });

  test("preview banner count matches the visible placeholder labels", async ({ page }) => {
    await page.goto("/index.html?preview=content");
    const bannerText = await page.locator(".preview-banner").textContent();
    const match = bannerText && bannerText.match(/\((\d+)\s+placeholders?\)/);
    expect(match, "banner should state a placeholder count: " + bannerText).not.toBeNull();
    const bannerCount = Number(match[1]);

    const labels = page.locator(".scaffold-label, .photo-banner-flag");
    const total = await labels.count();
    let visibleCount = 0;
    for (let i = 0; i < total; i++) {
      const label = labels.nth(i);
      if (await label.isVisible()) {
        visibleCount++;
        await expect(label).toHaveText(/^Placeholder\s+·\s+items?\s+\d/i);
      }
    }
    expect(visibleCount, "at least one placeholder label is visible in preview").toBeGreaterThan(0);
    expect(bannerCount, "banner count matches visible placeholder labels").toBe(visibleCount);

    // Every dashed scaffold box has its own visible label.
    const boxes = page.locator(".content-scaffold");
    const boxCount = await boxes.count();
    for (let i = 0; i < boxCount; i++) {
      await expect(boxes.nth(i).locator(".scaffold-label")).toBeVisible();
    }
  });

  test("other preview values do not show scaffolds", async ({ page }) => {
    await page.goto("/index.html?preview=1");
    await expect(page.locator(".content-scaffold")).toHaveCount(0);
    const visible = await page.evaluate(() => document.body.innerText);
    expect(visible).not.toMatch(PLACEHOLDER);
  });
});

test.describe("answered content (content/jacob-answers-2)", () => {
  test("normal page shows the answered program facts, day at TBA and tuition copy", async ({ page }) => {
    await page.goto("/index.html");
    await expect(page.locator("#academics .program-facts")).toContainText("We mainly use Abeka curriculum for our main and core classes, though not for every class. Bible classes are taught from the Bible itself.");
    await expect(page.locator("#academics .program-facts")).toContainText("Accredited by the National Association of Private Schools (NAPS).");
    await expect(page.locator("#academics .program-facts")).toContainText("TBA is a small school, with 1 to 4 students per grade and fewer than 20 students per teacher at a time.");
    await expect(page.locator("#enroll .facts")).toContainText("Kindergarten through 12th grade (K–12)");
    await expect(page.locator("#day-at-tba")).toContainText("8:00 a.m. to 3:50 p.m.");
    await expect(page.locator("#enroll .facts")).toContainText("Contact the office for tuition");
    // Filled placeholders are gone, unanswered ones remain as inert templates.
    await expect(page.locator('template[data-scaffold="program-details"]')).toHaveCount(0);
    await expect(page.locator('template[data-scaffold="scaffold-tuition"]')).toHaveCount(0);
    await expect(page.locator('template[data-scaffold="scaffold-schedule"]')).toHaveCount(1);
    await expect(page.locator('template[data-scaffold="scaffold-grades"]')).toHaveCount(0);
    await expect(page.locator('template[data-scaffold="scaffold-grades-faq"]')).toHaveCount(0);
    for (const id of ["scaffold-application", "scaffold-enrollment", "scaffold-documents", "scaffold-enroll-faq"]) {
      await expect(page.locator('template[data-scaffold="' + id + '"]'), id + " removed").toHaveCount(0);
    }
    // Items 6 and 7 copy, and the active inquiry form.
    await expect(page.locator("#enroll .steps")).toContainText("The family fills out a short");
    await expect(page.locator("#enroll .steps")).toContainText("After the interview, the family receives the application forms.");
    await expect(page.locator("#enroll .steps")).toContainText("Bring to your interview:");
    await expect(page.locator("#enroll .steps")).toContainText("A copy of the child’s birth certificate.");
    await expect(page.locator("#inquiry-form")).toBeVisible();
    // Item 10 timeline; the exact-dates placeholder stays as an inert template.
    await expect(page.locator("#registration-timeline .reg-steps li")).toHaveCount(3);
    await expect(page.locator("#registration-timeline")).toContainText("Early Registration, late spring:");
    await expect(page.locator("#registration-timeline")).toContainText("Enrollment is always open, so families can enroll at any time. Registration fees are lower when you register early.");
    await expect(page.locator('template[data-scaffold="scaffold-dates"]')).toHaveCount(1);
  });

  test("preview keeps the item 4 partial placeholder and drops filled ones", async ({ page }) => {
    await page.goto("/index.html?preview=content");
    await expect(page.locator("#scaffold-schedule")).toBeVisible();
    await expect(page.locator("#scaffold-dates .scaffold-label")).toHaveText("Placeholder · item 10: exact registration and Open House dates");
    await expect(page.locator("#program-details")).toHaveCount(0);
    await expect(page.locator("#scaffold-tuition")).toHaveCount(0);
    await expect(page.locator(".preview-banner")).toContainText("(7 placeholders)");
  });
});
