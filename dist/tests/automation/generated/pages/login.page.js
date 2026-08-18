/**
 * LoginPage Page Object
 * Encapsulates all selectors and actions for the Login page
 * PLAT-2: Login Feature
 */
export class LoginPage {
    page;
    usernameInput;
    passwordInput;
    loginButton;
    errorMessage;
    constructor(page) {
        this.page = page;
        // Define selectors - adjust based on actual application HTML
        this.usernameInput = page.locator('input[name="username"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.loginButton = page.locator('button:has-text("Login")');
        this.errorMessage = page.locator('[role="alert"], .error, .error-message');
    }
    /**
     * Navigate to the login page
     */
    async goto() {
        await this.page.goto("/login");
    }
    /**
     * Enter username in the username field
     */
    async enterUsername(username) {
        await this.usernameInput.fill(username);
    }
    /**
     * Enter password in the password field
     */
    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }
    /**
     * Click the Login button
     */
    async clickLogin() {
        await this.loginButton.click();
    }
    /**
     * Perform login with username and password
     */
    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }
    /**
     * Check if username field is visible
     */
    async isUsernameFieldVisible() {
        return await this.usernameInput.isVisible();
    }
    /**
     * Check if password field is visible
     */
    async isPasswordFieldVisible() {
        return await this.passwordInput.isVisible();
    }
    /**
     * Check if Login button is enabled
     */
    async isLoginButtonEnabled() {
        return await this.loginButton.isEnabled();
    }
    /**
     * Check if Login button is disabled
     */
    async isLoginButtonDisabled() {
        return !(await this.loginButton.isEnabled());
    }
    /**
     * Check if error message is visible
     */
    async isErrorMessageVisible() {
        return await this.errorMessage.isVisible({ timeout: 5000 }).catch(() => false);
    }
    /**
     * Get error message text
     */
    async getErrorMessageText() {
        if (await this.isErrorMessageVisible()) {
            return await this.errorMessage.innerText();
        }
        return "";
    }
    /**
     * Get username field value
     */
    async getUsernameValue() {
        return await this.usernameInput.inputValue();
    }
    /**
     * Get password field value
     */
    async getPasswordValue() {
        return await this.passwordInput.inputValue();
    }
    /**
     * Clear username field
     */
    async clearUsername() {
        await this.usernameInput.clear();
    }
    /**
     * Clear password field
     */
    async clearPassword() {
        await this.passwordInput.clear();
    }
    /**
     * Check if user is still on login page
     */
    async isOnLoginPage() {
        return this.page.url().includes("/login");
    }
    /**
     * Wait for error message to appear
     */
    async waitForErrorMessage() {
        await this.errorMessage.waitFor({ state: "visible", timeout: 5000 });
    }
    /**
     * Get visible error message (handles multiple error message locators)
     */
    async getVisibleErrorMessage() {
        const errorSelectors = [
            '[role="alert"]',
            ".error",
            ".error-message",
            "[class*='error']",
            "[class*='alert']"
        ];
        for (const selector of errorSelectors) {
            const element = this.page.locator(selector).first();
            if (await element.isVisible({ timeout: 1000 }).catch(() => false)) {
                return await element.innerText();
            }
        }
        return "";
    }
}
