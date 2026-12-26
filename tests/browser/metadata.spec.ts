import { expect, test } from "@playwright/test";

const origin = "https://mikel.dev";
const routes = [
  { path: "/", title: "Mikel Arnaiz | Senior Frontend Engineer" },
  { path: "/about", title: "About & CV | Mikel Arnaiz" },
];

test.use({ javaScriptEnabled: false });

test("public pages have distinct metadata and working share previews", async ({
  page,
  request,
}) => {
  const descriptions = new Set<string>();
  const images = new Set<string>();

  for (const { path, title } of routes) {
    await page.goto(path);
    const canonical = new URL(path, origin).href;
    const head = page.locator("head");
    const og = (property: string) =>
      head.locator(`meta[property="og:${property}"]`);

    await expect(page).toHaveTitle(title);
    const description =
      (await head
        .locator('meta[name="description"]')
        .getAttribute("content")) ?? "";
    expect(description.trim()).not.toBe("");
    descriptions.add(description);

    // Next.js normalizes the root URL by omitting its trailing slash.
    const canonicalHref = await head
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    expect(new URL(canonicalHref ?? "").href).toBe(canonical);
    expect(new URL((await og("url").getAttribute("content")) ?? "").href).toBe(
      canonical,
    );
    await expect(og("title")).toHaveAttribute("content", title);
    await expect(og("description")).toHaveAttribute("content", description);
    await expect(og("type")).toHaveAttribute("content", "website");
    await expect(og("image:alt")).toHaveAttribute("content", /Mikel Arnaiz/);
    await expect(og("image:width")).toHaveAttribute("content", "1200");
    await expect(og("image:height")).toHaveAttribute("content", "630");

    const image = new URL((await og("image").getAttribute("content")) ?? "");
    expect(image.origin).toBe(origin);
    images.add(image.href);
    await expect(head.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
    await expect(head.locator('meta[name="twitter:image"]')).toHaveAttribute(
      "content",
      image.href,
    );
    const preview = await request.get(image.pathname + image.search);
    expect(preview.ok()).toBe(true);
    expect(preview.headers()["content-type"]).toContain("image/png");
    const png = await preview.body();
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);

    const favicon = await head.locator('link[rel="icon"]').getAttribute("href");
    expect(favicon).toBeTruthy();
    const icon = await request.get(favicon ?? "");
    expect(icon.ok()).toBe(true);
    expect(icon.headers()["content-type"]).toContain("image/");
  }

  expect(descriptions.size).toBe(routes.length);
  expect(images.size).toBe(routes.length);
});

test("sitemap includes only indexable canonical pages", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(
    page.locator('head meta[name="robots"][content*="noindex"]'),
  ).toHaveCount(0);
  await page.goto("/about");
  await expect(page.locator('head meta[name="robots"]')).toHaveAttribute(
    "content",
    /\bnoindex\b/,
  );

  const robots = await request.get("/robots.txt");
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toContain(`Sitemap: ${origin}/sitemap.xml`);
  expect(await robots.text()).toContain("Allow: /");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  expect(sitemap.headers()["content-type"]).toContain("xml");
  const locations = await page.evaluate(
    (xml) => {
      const document = new DOMParser().parseFromString(xml, "application/xml");
      return Array.from(document.querySelectorAll("url > loc"), (element) =>
        element.textContent?.trim(),
      );
    },
    await sitemap.text(),
  );
  expect(locations).toEqual([`${origin}/`]);
});
