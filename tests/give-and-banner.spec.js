// TBC-Academy: Give button (item 13) and hidden photo banner (item 11). Added on content/jacob-answers-1.
const fs = require("node:fs");
const path = require("node:path");
const { test, expect } = require("@playwright/test");

const ROOT = path.join(__dirname, "..");
const PAGES = ["/index.html", "/404.html", "/thank-you.html"];

function givingConstant() {
  const src = fs.readFileSync(path.join(ROOT, "js", "giving.js"), "utf8");
  const m = src.match(/var GIVING_URL = "([^"]+)";/);
  if (!m) throw new Error("GIVING_URL constant not found in js/giving.js");
  return m[1];
}

test.describe("Give button", () => {
  for (const pagePath of PAGES) {
    test("every Give link points to the GIVING_URL constant on " + pagePath, async ({ page }) => {
      const url = givingConstant();
      // Fallback hrefs in the HTML source must match the constant too.
      const html = fs.readFileSync(path.join(ROOT, pagePath.slice(1)), "utf8");
      const hrefs = [...html.matchAll(/<a class="btn btn-give" href="([^"]+)"[^>]*data-give>/g)].map((m) => m[1]);
      expect(hrefs.length, "Give links in the HTML of " + pagePath).toBe(3);
      for (const h of hrefs) expect(h).toBe(url);

      await page.goto(pagePath);
      const links = page.locator("a[data-give]");
      await expect(links).toHaveCount(3);
      for (let i = 0; i < 3; i++) {
        await expect(links.nth(i)).toHaveAttribute("href", url);
        await expect(links.nth(i)).toHaveAttribute("rel", /noopener/);
      }
      // Header nav (desktop), mobile menu, and footer.
      await expect(page.locator(".nav-desktop a[data-give]")).toHaveCount(1);
      await expect(page.locator("details.nav-menu a[data-give]")).toHaveCount(1);
      await expect(page.locator("footer.site-footer a[data-give]")).toHaveCount(1);
      // Accessible name starts with the visible label "Give".
      await expect(page.locator("footer.site-footer a[data-give]")).toHaveAccessibleName(/^Give\b/);
    });
  }

  test("Give links still work without JavaScript (HTML fallback href)", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto("/index.html");
    const links = page.locator("a[data-give]");
    await expect(links).toHaveCount(3);
    for (let i = 0; i < 3; i++) await expect(links.nth(i)).toHaveAttribute("href", givingConstant());
    await ctx.close();
  });
});

test.describe("header with the Give button", () => {
  for (let width = 320; width <= 1280; width += 20) {
    test("header does not overflow at " + width + "px", async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/index.html");
      const r = await page.evaluate(() => {
        const header = document.querySelector(".site-header");
        const over = [...header.querySelectorAll("a, summary, img")].filter((el) => {
          const b = el.getBoundingClientRect();
          return b.width > 0 && (b.right > innerWidth + 0.5 || b.left < -0.5);
        }).length;
        return { doc: document.documentElement.scrollWidth, header: header.scrollWidth, client: header.clientWidth, over };
      });
      expect(r.doc, "page wider than viewport at " + width).toBeLessThanOrEqual(width);
      expect(r.header, "header content wider than header at " + width).toBeLessThanOrEqual(r.client);
      expect(r.over, "header items outside the viewport at " + width).toBe(0);
    });
  }

  test("800px menu breakpoint: Menu at 800px, desktop nav at 801px", async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 900 });
    await page.goto("/index.html");
    await expect(page.locator("summary.nav-toggle")).toBeVisible();
    await expect(page.locator(".nav-desktop")).toBeHidden();
    await page.locator("summary.nav-toggle").click();
    await expect(page.locator("details.nav-menu a[data-give]")).toBeVisible();
    await page.setViewportSize({ width: 801, height: 900 });
    await expect(page.locator("summary.nav-toggle")).toBeHidden();
    await expect(page.locator(".nav-desktop")).toBeVisible();
    await expect(page.locator(".nav-desktop a[data-give]")).toBeVisible();
  });
});

test.describe("ministry bar stays on one row from 761 to 1024px", () => {
  for (const width of [761, 800, 860, 900, 960, 1024]) {
    test("bar is one row at " + width + "px", async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/index.html");
      const bar = page.locator("nav.ministry-bar");
      const tops = await bar.locator("a").evaluateAll((els) => els.map((el) => el.offsetTop));
      expect(new Set(tops).size, "bar items on different rows at " + width + "px").toBe(1);
    });
  }
});

test.describe("photo banner", () => {
  test("normal page has no banner", async ({ page }) => {
    await page.goto("/index.html");
    await expect(page.locator("#photo-banner")).toHaveCount(0);
    await expect(page.locator("template[data-scaffold=photo-banner]")).toHaveCount(1);
  });

  test("preview shows the banner at the top with the teal brand fallback", async ({ page }) => {
    await page.goto("/index.html?preview=content");
    const banner = page.locator("#photo-banner");
    await expect(banner).toBeVisible();
    const order = await page.evaluate(() => {
      const b = document.querySelector("#photo-banner").getBoundingClientRect();
      const hero = document.querySelector(".hero").getBoundingClientRect();
      return b.bottom <= hero.top + 1 && b.height > 0;
    });
    expect(order, "banner sits above the hero and has a reserved height").toBe(true);
    await expect(page.locator("#photo-banner .photo-banner-fallback img")).toHaveCount(1);
  });
});
