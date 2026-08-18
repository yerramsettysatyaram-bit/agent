import type { Page, Locator } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // Use multiple selector strategies for maximum compatibility
    this.usernameInput = page.locator('input[name="username"], input[placeholder*="user" i], input[id*="username" i]');
    this.passwordInput = page.locator('input[name="password"], input[type="password"], input[id*="password" i]');
    this.loginButton = page.locator('button[type="submit"], button:has-text("Login"), input[type="submit"]');
    this.errorMessage = page.locator('[role="alert"], .error, .alert-danger, [class*="error"], [class*="alert"]');
  }

  async goto() {
    await this.page.goto("/", { waitUntil: "domcontentloaded" });
  }

  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(username: string, password: string) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLogin();
  }

  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.textContent() ?? "";
  }

  async hasErrorMessage(): Promise<boolean> {
    return await this.errorMessage.isVisible().catch(() => false);
  }

  async isLoginButtonDisabled(): Promise<boolean> {
    return await this.loginButton.isDisabled().catch(() => false);
  }

  async getUsernameValue(): Promise<string> {
    return await this.usernameInput.inputValue();
  }

  async getPasswordValue(): Promise<string> {
    return await this.passwordInput.inputValue();
  }
}
