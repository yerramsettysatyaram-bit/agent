export const PLAT2_LOGIN_DATA = {
    validCredentials: {
        username: "testuser",
        password: "ValidPassword123",
    },
    validCredentialsWithSpecialChars: {
        username: "test.user_name",
        password: "ValidPassword123",
    },
    validCredentialsWithSpecialCharPassword: {
        username: "testuser",
        password: "P@ssw0rd!#$%",
    },
    invalidUsername: {
        username: "invaliduser",
        password: "ValidPassword123",
    },
    invalidPassword: {
        username: "testuser",
        password: "InvalidPassword456",
    },
    bothInvalid: {
        username: "invaliduser",
        password: "InvalidPassword456",
    },
    emptyUsername: {
        username: "",
        password: "ValidPassword123",
    },
    emptyPassword: {
        username: "testuser",
        password: "",
    },
    bothEmpty: {
        username: "",
        password: "",
    },
    sqlInjectionAttempt: {
        username: "' OR '1'='1",
        password: "anypassword",
    },
    longUsername: {
        username: "a".repeat(256),
        password: "ValidPassword123",
    },
    longPassword: {
        username: "testuser",
        password: "p".repeat(256),
    },
};
export const PLAT2_SELECTORS = {
    usernameInput: 'input[name="username"], input[placeholder*="user" i], input[id*="username" i]',
    passwordInput: 'input[name="password"], input[type="password"], input[id*="password" i]',
    loginButton: 'button[type="submit"], button:has-text("Login"), input[type="submit"]',
    errorMessage: '[role="alert"], .error, .alert-danger, [class*="error"], [class*="alert"]',
    productsPage: '[data-testid="products-page"], [class*="products"], h1:has-text("Products")',
};
