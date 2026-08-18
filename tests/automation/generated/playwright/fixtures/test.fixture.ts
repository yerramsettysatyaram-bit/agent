import { test as base } from "@playwright/test";
import type { Page } from "@playwright/test";

type AuthFixture = {
  loginPage: Page;
};

export const test = base.extend<AuthFixture>({
  loginPage: async ({ page }, use) => {
    // Navigate to login page before test
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await use(page);
  },
});

export { expect } from "@playwright/test";
