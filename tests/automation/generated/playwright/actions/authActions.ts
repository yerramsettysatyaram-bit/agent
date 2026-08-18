/**
 * Reusable authentication actions for the PLAT-2 login automation.
 * These actions encapsulate common user interactions and workflows.
 */

import type { Page } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

/**
 * Perform a login attempt with provided credentials
 * @param page Playwright Page object
 * @param username Username to enter
 * @param password Password to enter
 */
export async function loginUser(page: Page, username: string, password: string): Promise<void> {
  const loginPage = new LoginPage(page);
  await loginPage.login(username, password);
}

/**
 * Verify that an error message is displayed after a failed login attempt
 * @param page Playwright Page object
 * @returns true if error message is visible, false otherwise
 */
export async function verifyLoginError(page: Page): Promise<boolean> {
  const loginPage = new LoginPage(page);
  return await loginPage.hasErrorMessage();
}

/**
 * Clear both username and password fields
 * @param page Playwright Page object
 */
export async function clearLoginForm(page: Page): Promise<void> {
  const loginPage = new LoginPage(page);
  await loginPage.fillUsername("");
  await loginPage.fillPassword("");
}
