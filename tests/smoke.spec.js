// TBC-Academy: key elements and in-page navigation.
const { test, expect } = require("@playwright/test");
require("./smoke-pages");

test.describe("TBC-Academy key elements", () => {
  test("home page shows header, hero, sections and ministry bar", async ({ page }) => {
    await page.goto("/index.html");
    await expect(page).toHaveTitle(/Temple Baptist Academy/);
    await expect(page.locator("header.site-header")).toBeVisible();
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.locator("section#about")).toBeAttached();
    await expect(page.locator("section#visit")).toBeAttached();
    await expect(page.locator("nav.ministry-bar a")).toHaveCount(3);
  });

  for (const id of ["about", "visit"]) {
    test(`nav link #${id} jumps to its section`, async ({ page }) => {
      await page.goto("/index.html");
      await page.locator(`header nav a[href="#${id}"]:visible`).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`section#${id}`)).toBeInViewport();
    });
  }
});
