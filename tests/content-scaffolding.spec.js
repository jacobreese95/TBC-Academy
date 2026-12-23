// TBC-Academy: content scaffolds stay hidden for normal visitors and appear only in the
// review preview (?preview=content). Added on content/scaffolding.
const { test, expect } = require("@playwright/test");

const PLACEHOLDER = /placeholder|\bTBD\b|coming soon|lorem/i;

test.describe("content scaffolds", () => {
  for (const path of ["/index.html", "/404.html"]) {
    test("normal page shows no placeholder text on " + path, async ({ page }) => {
      await page.goto(path);
      const visible = await page.evaluate(() => document.body.innerText);
      expect(visible, "visible placeholder text on " + path).not.toMatch(PLACEHOLDER);
      await expect(page.locator(".content-scaffold")).toHaveCount(0);
      await expect(page.locator(".preview-banner")).toHaveCount(0);
      expect(await page.locator("meta[name=robots]").count(), "no robots noindex on the normal page").toBe(path === "/404.html" ? 1 : 0);
    });
  }

  test("scaffolds are inert templates on the normal page", async ({ page }) => {
    await page.goto("/index.html");
    const n = await page.locator("template[data-scaffold]").count();
    expect(n).toBeGreaterThanOrEqual(13);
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
    for (const id of ["domain-note", "program-details", "scaffold-tours-step", "scaffold-application",
      "scaffold-enrollment", "scaffold-documents", "scaffold-grades", "scaffold-tuition", "scaffold-dates",
      "scaffold-tours-visit", "scaffold-tours-faq", "scaffold-enroll-faq", "scaffold-grades-faq"]) {
      await expect(page.locator("#" + id), id + " visible in preview").toBeVisible();
    }
    // FAQ answers that hold scaffolds are opened so the placeholders can be reviewed.
    await expect(page.locator("#scaffold-grades-faq")).toBeVisible();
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
