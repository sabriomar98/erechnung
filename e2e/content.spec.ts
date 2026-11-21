import { expect, test } from "@playwright/test";

test("guide page has one H1, breadcrumbs and valid JSON-LD", async ({ page }) => {
  await page.goto("/ratgeber/e-rechnung-pflicht-2027");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("E-Rechnung Pflicht 2027");
  await expect(page.getByRole("navigation", { name: "Brotkrümelnavigation" })).toBeVisible();
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
  const types = ld.flatMap((t) => [JSON.parse(t)].flat()).map((o) => o["@type"]);
  expect(types).toEqual(expect.arrayContaining(["Article", "FAQPage", "BreadcrumbList"]));
});

test("error code page shows the verbatim official message", async ({ page }) => {
  await page.goto("/fehlercodes/br-de-15");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Käuferreferenz");
  await expect(
    page.getByText('Das Element "Buyer reference" (BT-10) muss übermittelt werden.'),
  ).toBeVisible();
  await expect(page.getByText("Korrigiert", { exact: true })).toBeVisible();
});

test("unknown content slug is a real 404 on the very first request", async ({ request }) => {
  const stamp = Date.now();
  expect((await request.get(`/fehlercodes/br-${stamp}`)).status()).toBe(404);
  expect((await request.get(`/ratgeber/gibt-es-${stamp}`)).status()).toBe(404);
});

test("German-only content has no English twin", async ({ request, page }) => {
  expect((await request.get("/en/ratgeber")).status()).toBe(404);
  await page.goto("/glossar");
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(0);
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);
});

test("tool landing page embeds the working viewer", async ({ page }) => {
  await page.goto("/xrechnung-oeffnen");
  await page.getByRole("button", { name: "Beispiel: XRechnung (CII)" }).click();
  await expect(page.getByRole("status").filter({ hasText: "XRechnung 3.0" })).toBeVisible();
});

test("sitemap lists guides, error codes and tool pages (German only)", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const p of [
    "/ratgeber/leitweg-id",
    "/fehlercodes/br-co-10",
    "/xrechnung-oeffnen",
    "/glossar",
  ]) {
    expect(xml).toContain(`${p}</loc>`);
  }
  expect(xml).not.toContain("/en/ratgeber");
});

test("language switch on German-only pages leads to the English home", async ({
  page,
  isMobile,
}) => {
  await page.goto("/glossar");
  if (isMobile) await page.getByRole("button", { name: "Menü" }).click();
  await page
    .getByRole("link", { name: /English/ })
    .filter({ visible: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/en$/);
});

test("English pages never link to non-existent English URLs", async ({ page, request }) => {
  for (const start of ["/en", "/en/e-invoice-viewer", "/en/privacy"]) {
    await page.goto(start);
    const hrefs = await page.$$eval("a[href^='/']", (as) => [
      ...new Set(as.map((a) => a.getAttribute("href")!)),
    ]);
    for (const href of hrefs) {
      if (href.startsWith("/_next") || href.includes("#")) continue;
      const res = await request.get(href, { maxRedirects: 5 });
      expect(res.status(), `${start} links to ${href}`).toBeLessThan(400);
    }
  }
});

test("German pages link only to existing URLs", async ({ page, request }) => {
  for (const start of ["/", "/e-rechnung-viewer", "/ratgeber", "/fehlercodes", "/glossar"]) {
    await page.goto(start);
    const hrefs = await page.$$eval("a[href^='/']", (as) => [
      ...new Set(as.map((a) => a.getAttribute("href")!)),
    ]);
    for (const href of hrefs) {
      if (href.startsWith("/_next") || href.includes("#")) continue;
      const res = await request.get(href, { maxRedirects: 5 });
      expect(res.status(), `${start} links to ${href}`).toBeLessThan(400);
    }
  }
});

test("language switch links go straight to the canonical URL (no /de redirect)", async ({
  page,
  isMobile,
}) => {
  const openMenu = async () => {
    // On phones the switch lives in the full-screen menu.
    if (isMobile) await page.getByRole("button", { name: /Menü|Menu/ }).click();
  };
  await page.goto("/en/e-invoice-viewer");
  await openMenu();
  await expect(
    page
      .getByRole("link", { name: /Deutsch/ })
      .filter({ visible: true })
      .first(),
  ).toHaveAttribute("href", "/e-rechnung-viewer");
  await page.goto("/e-rechnung-viewer");
  await openMenu();
  await expect(
    page
      .getByRole("link", { name: /English/ })
      .filter({ visible: true })
      .first(),
  ).toHaveAttribute("href", "/en/e-invoice-viewer");
});
