import type { Page } from "@playwright/test";

/** Wait until React has hydrated the file input (it then carries __reactProps$…). */
export async function waitForHydratedFileInput(page: Page) {
  await page.waitForFunction(() => {
    const el = document.querySelector('input[type="file"]');
    return !!el && Object.keys(el).some((k) => k.startsWith("__reactProps"));
  });
}
