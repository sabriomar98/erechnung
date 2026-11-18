import { expect, test } from "@playwright/test";

test("home links to the viewer", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "E-Rechnung jetzt öffnen" }).click();
  await expect(page).toHaveURL(/\/e-rechnung-viewer$/);
});

test("opens the XRechnung sample and shows the amount due", async ({ page }) => {
  await page.goto("/e-rechnung-viewer");
  await page.getByRole("button", { name: "Beispiel: XRechnung (CII)" }).click();
  await expect(page.getByRole("status")).toContainText("XRechnung 3.0");
  await expect(page.getByText("2.593,49 €").first()).toBeVisible();
});

test("opens a ZUGFeRD PDF uploaded through the file picker", async ({ page }) => {
  await page.goto("/e-rechnung-viewer");
  await page.locator('input[type="file"]').setInputFiles("public/samples/beispiel-zugferd.pdf");
  await expect(page.getByRole("status")).toContainText("(PDF)");
});

test("explains that a non-invoice XML is not an e-invoice", async ({ page }) => {
  await page.goto("/e-rechnung-viewer");
  await page.locator('input[type="file"]').setInputFiles({
    name: "x.xml",
    mimeType: "application/xml",
    buffer: Buffer.from("<html><body/></html>"),
  });
  await expect(page.getByRole("alert").filter({ hasText: "keine E-Rechnung" })).toBeVisible();
});

test("language switch keeps the page", async ({ page }) => {
  await page.goto("/e-rechnung-viewer");
  await page.getByRole("link", { name: /English/ }).click();
  await expect(page).toHaveURL(/\/en\/e-invoice-viewer$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("sitemap and robots are served", async ({ request }) => {
  expect((await request.get("/sitemap.xml")).ok()).toBe(true);
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
  // Indexing is opt-in (NEXT_PUBLIC_ALLOW_INDEXING): default build must disallow crawling.
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
});
