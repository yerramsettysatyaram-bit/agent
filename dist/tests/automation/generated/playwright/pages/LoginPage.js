export class LoginPage {
    page;
    usernameInput;
    passwordInput;
    loginButton;
    errorMessage;
    constructor(page) {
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
    async fillUsername(username) {
        await this.usernameInput.fill(username);
    }
    async fillPassword(password) {
        await this.passwordInput.fill(password);
    }
    async clickLogin() {
        await this.loginButton.click();
    }
    async login(username, password) {
        await this.fillUsername(username);
        await this.fillPassword(password);
        await this.clickLogin();
    }
    async getErrorMessage() {
        return await this.errorMessage.textContent() ?? "";
    }
    async hasErrorMessage() {
        return await this.errorMessage.isVisible().catch(() => false);
    }
    async isLoginButtonDisabled() {
        return await this.loginButton.isDisabled().catch(() => false);
    }
    async getUsernameValue() {
        return await this.usernameInput.inputValue();
    }
    async getPasswordValue() {
        return await this.passwordInput.inputValue();
    }
}
