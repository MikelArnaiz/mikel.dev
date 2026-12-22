import { expect, test } from "@playwright/test";

const publicOrigin = "https://mikel.dev";
const routes = ["/", "/about"];

for (const route of routes) {
  test(`${route} has working internal links, fragments and assets`, async ({
    page,
    request,
    baseURL,
  }) => {
    const brokenRequests = new Set<string>();
    page.on("response", (response) => {
      if (
        new URL(response.url()).origin === baseURL &&
        response.status() >= 400
      ) {
        brokenRequests.add(`${response.url()} returned ${response.status()}`);
      }
    });
    await page.goto(route);
    const source = new URL(page.url());

    const references = await page
      .locator("[href], [src], [poster], object[data]")
      .evaluateAll((elements) =>
        elements.flatMap((element) => {
          const urls = ["href", "src", "poster", "data"].map((attribute) =>
            element.getAttribute(attribute),
          );
          if (element instanceof HTMLImageElement && element.currentSrc) {
            urls.push(element.currentSrc);
          }
          return urls
            .filter((url): url is string => url !== null)
            .map((url) => new URL(url, document.baseURI).href);
        }),
      );

    const internal = new Set<string>();
    for (const reference of references) {
      const url = new URL(reference);
      if (url.origin === publicOrigin) {
        internal.add(
          new URL(url.pathname + url.search + url.hash, source.origin).href,
        );
      } else if (url.origin === source.origin) {
        internal.add(url.href);
      }
    }

    const checked = new Set<string>();
    for (const reference of internal) {
      const url = new URL(reference);
      const fragment = url.hash;
      url.hash = "";

      if (!checked.has(url.href)) {
        const response = await request.get(url.href);
        if (!response.ok()) {
          brokenRequests.add(`${reference} returned ${response.status()}`);
        }
        await response.dispose();
        checked.add(url.href);
      }

      if (fragment && fragment.toLowerCase() !== "#top") {
        if (page.url() !== url.href) await page.goto(url.href);
        const id = decodeURIComponent(fragment.slice(1));
        const targetExists = await page.evaluate(
          (id) =>
            Boolean(
              document.getElementById(id) ||
              Array.from(document.getElementsByName(id)).some(
                (element) => element instanceof HTMLAnchorElement,
              ),
            ),
          id,
        );
        if (!targetExists)
          brokenRequests.add(`${reference} has no fragment target`);
      }
    }

    expect([...brokenRequests], `Broken references on ${route}`).toEqual([]);
  });
}
