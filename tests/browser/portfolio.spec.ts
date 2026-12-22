import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const contact = "mailto:hi@mikel.dev";
const routes = ["/", "/about"];

test("Home leads to the HTML CV and contact", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Senior Frontend Engineer",
  );
  const footer = page.getByRole("contentinfo");
  await expect(
    footer.getByRole("link", { name: "hi@mikel.dev" }),
  ).toHaveAttribute("href", contact);

  await page.getByRole("link", { name: "View CV" }).click();
  await expect(page).toHaveURL("/about");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Mikel Arnaiz",
  );
  await expect(
    page.getByRole("heading", { name: "Experience", exact: true }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: /About/ }),
  ).toHaveAttribute("aria-current", "page");
  await expect(
    page.getByRole("main").getByRole("link", { name: "hi@mikel.dev" }),
  ).toHaveAttribute("href", contact);
  await expect(
    footer.getByRole("link", { name: "hi@mikel.dev" }),
  ).toHaveAttribute("href", contact);

  await page.getByRole("link", { name: "mikel.dev", exact: true }).click();
  await expect(page).toHaveURL("/");
});

test("keyboard users can skip navigation, open the CV and reach contact", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();
  await expect(skipLink).toHaveCSS("outline-width", "2px");
  await expect(skipLink).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await page.keyboard.press("Tab");
  const cvLink = page.getByRole("link", { name: "View CV" });
  await expect(cvLink).toBeFocused();
  await expect(cvLink).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/about");

  // Start the About tab sequence from a fresh page load.
  await page.goto("/about");
  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await page.keyboard.press("Tab");
  const email = page
    .getByRole("main")
    .getByRole("link", { name: "hi@mikel.dev" });
  await expect(email).toBeFocused();
  await expect(email).toHaveCSS("outline-style", "solid");
  await expect(email).toHaveAttribute("href", contact);

  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("main").getByRole("link", { name: "LinkedIn" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("main").getByRole("link", { name: "GitHub" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  const footerEmail = page
    .getByRole("contentinfo")
    .getByRole("link", { name: "hi@mikel.dev" });
  await expect(footerEmail).toBeFocused();
  await expect(footerEmail).toHaveCSS("outline-width", "2px");
  await expect(footerEmail).toHaveCSS("outline-style", "solid");
  await expect(footerEmail).toHaveCSS("outline-color", "rgb(128, 213, 203)");
});

for (const route of routes) {
  test(`${route} is accessible and fits the viewport without a PDF action`, async ({
    page,
  }) => {
    await page.goto(route);
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("link", { name: /\bPDF\b/i })).toHaveCount(0);
    await expect(page.getByRole("button", { name: /\bPDF\b/i })).toHaveCount(0);
    await expect(page.locator('a[download$=".pdf" i]')).toHaveCount(0);
    const pdfLinks = await page
      .locator("a[href]")
      .evaluateAll((links) =>
        links
          .filter((link) =>
            /\.pdf$/i.test(new URL((link as HTMLAnchorElement).href).pathname),
          )
          .map((link) => link.getAttribute("href")),
      );
    expect(pdfLinks).toEqual([]);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(
      await page.evaluate(() => document.documentElement.clientWidth),
    );

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}
