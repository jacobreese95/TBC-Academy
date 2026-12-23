// TBC-Academy: share and search metadata on the workers.dev address (branch seo/workers-dev-metadata).
// Jacob decided the site stays on workers.dev for now (CONTENT-CHECKLIST.md item 12, Dec 23), so the
// share image URLs can be absolute, and the home page can have a canonical link, og:url, a sitemap
// and a robots.txt that points to it. Social networks ignore relative og:image / twitter:image URLs.
const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const BASE = "https://tbc-academy.jacobreese95.workers.dev";
const IMAGE = BASE + "/img/share/tba-share-1200x630.png"; // 1200x630 share card (seo/share-card-1200)
const PAGES = [
  ["index", "/index.html"],
  ["thank-you", "/thank-you.html"],
  ["404", "/404.html"],
];

test.beforeEach(async ({ context }) => {
  await context.route(/formsubmit\.co/, (route) => route.abort());
});

for (const [name, url] of PAGES) {
  test(`${name}: og:image and twitter:image are absolute workers.dev URLs`, async ({ page }) => {
    await page.goto(url);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", IMAGE);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", IMAGE);
  });
}

test("home page has a canonical link and og:url on the workers.dev address", async ({ page }) => {
  await page.goto("/index.html");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", BASE + "/");
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", BASE + "/");
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
});

test("the square seal used before the share card is still 1024x1024", async ({ request }) => {
  const res = await request.get("/img/logo/tba-seal-1024.png");
  expect(res.status()).toBe(200);
  const buf = await res.body();
  expect(buf.readUInt32BE(16)).toBe(1024);
  expect(buf.readUInt32BE(20)).toBe(1024);
});

test("sitemap.xml lists the home page", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.status()).toBe(200);
  const xml = await res.text();
  expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(locs).toEqual([BASE + "/"]);
  // Only indexable pages belong in the sitemap.
  for (const p of ["thank-you", "404"]) expect(xml).not.toContain(p);
});

test("robots.txt allows crawling and points to the sitemap", async ({ request }) => {
  const res = await request.get("/robots.txt");
  expect(res.status()).toBe(200);
  const txt = await res.text();
  expect(txt).toMatch(/^User-agent: \*$/m);
  expect(txt).toMatch(/^Allow: \/$/m);
  expect(txt).not.toMatch(/^Disallow: \/\s*$/m);
  expect(txt).toContain("Sitemap: " + BASE + "/sitemap.xml");
});

test("thank-you and 404 stay noindex and have no canonical", async ({ page }) => {
  for (const url of ["/thank-you.html", "/404.html"]) {
    await page.goto(url);
    await expect(page.locator('meta[name="robots"]'), url).toHaveAttribute("content", "noindex");
    await expect(page.locator('link[rel="canonical"]'), url).toHaveCount(0);
  }
});

test("structured data still parses and uses the workers.dev address", async () => {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  expect(blocks.length).toBe(1);
  const data = JSON.parse(blocks[0][1]);
  expect(data["@type"]).toBe("School");
  expect(data.url).toBe(BASE + "/");
});
