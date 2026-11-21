import { expect, test } from "@playwright/test";
import { waitForHydratedFileInput } from "./helpers";

test("home links to the viewer", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "E-Rechnung öffnen" }).first().click();
  await expect(page).toHaveURL(/\/e-rechnung-viewer$/);
});

test("opens the XRechnung sample and shows the amount due", async ({ page }) => {
  await page.goto("/e-rechnung-viewer");
  await page.getByRole("button", { name: "Beispiel: XRechnung (CII)" }).click();
  await expect(page.getByRole("status").filter({ hasText: "XRechnung 3.0" })).toBeVisible();
  await expect(page.getByText("2.593,49 €").first()).toBeVisible();
});

test("opens a ZUGFeRD PDF uploaded through the file picker", async ({ page }) => {
  await page.goto("/e-rechnung-viewer");
  await waitForHydratedFileInput(page);
  await page.locator('input[type="file"]').setInputFiles("public/samples/beispiel-zugferd.pdf");
  await expect(page.getByRole("status").filter({ hasText: "PDF" })).toBeVisible();
});

test("explains that a non-invoice XML is not an e-invoice", async ({ page }) => {
  await page.goto("/e-rechnung-viewer");
  await waitForHydratedFileInput(page);
  await page.locator('input[type="file"]').setInputFiles({
    name: "x.xml",
    mimeType: "application/xml",
    buffer: Buffer.from("<html><body/></html>"),
  });
  await expect(page.getByRole("alert").filter({ hasText: "keine E-Rechnung" })).toBeVisible();
});

test("language switch keeps the page", async ({ page }) => {
  await page.goto("/e-rechnung-viewer");
  // On phones the language switch lives in the full-screen menu.
  const menu = page.getByRole("button", { name: "Menü" });
  if (await menu.isVisible()) await menu.click();
  await page
    .getByRole("link", { name: /English/ })
    .filter({ visible: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/en\/e-invoice-viewer$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("sitemap and robots are served", async ({ request }) => {
  expect((await request.get("/sitemap.xml")).ok()).toBe(true);
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
  // Crawling stays open so Google can read the noindex; indexing is opt-in.
  expect(await (await request.get("/robots.txt")).text()).toContain("Allow: /");
});

test("mobile menu opens, traps Escape and returns focus", async ({ page, isMobile }) => {
  test.skip(!isMobile, "menu only exists on small screens");
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Menü" });
  await trigger.click();
  await expect(page.getByRole("dialog", { name: "Menü" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("theme toggle switches and remembers dark mode", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Design aktivieren/ }).click();
  const theme = await page.evaluate(() => document.documentElement.dataset.theme);
  await page.reload();
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe(theme);
});

test("unknown URL shows the animated 404", async ({ page }) => {
  const res = await page.goto("/gibt-es-nicht");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Diese Rechnung existiert nicht",
  );
});

test("internal design system page is served and not indexable", async ({ page }) => {
  const res = await page.goto("/design-system");
  expect(res?.status()).toBe(200);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("without the indexing flag every page is noindex (meta + header)", async ({ page }) => {
  const res = await page.goto("/");
  expect(res?.headers()["x-robots-tag"]).toContain("noindex");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
