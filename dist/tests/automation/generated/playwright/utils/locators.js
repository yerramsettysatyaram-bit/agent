/**
 * Locator strategies for the Login page.
 * These are grouped by element type and include fallback strategies.
 */
export const LOGIN_LOCATORS = {
    /**
     * Username input field — multiple selector strategies for compatibility
     */
    usernameInput: [
        'input[name="username"]',
        'input[placeholder*="user" i]',
        'input[id*="username" i]',
        'input[data-testid="username"]',
    ],
    /**
     * Password input field — multiple selector strategies
     */
    passwordInput: [
        'input[name="password"]',
        'input[type="password"]',
        'input[id*="password" i]',
        'input[data-testid="password"]',
    ],
    /**
     * Login/Submit button — multiple selector strategies
     */
    loginButton: [
        'button[type="submit"]',
        'button:has-text("Login")',
        'button:has-text("Sign In")',
        'input[type="submit"]',
        'button[data-testid="login-button"]',
    ],
    /**
     * Error/alert message containers
     */
    errorMessage: [
        '[role="alert"]',
        '.error',
        '.alert',
        '.alert-danger',
        '[class*="error-message"]',
        '[class*="error-text"]',
        '[data-testid="error-message"]',
    ],
    /**
     * Products page indicators
     */
    productsPage: [
        '[data-testid="products-page"]',
        '[class*="products-container"]',
        'h1:has-text("Products")',
        '[class*="dashboard"]',
    ],
};
