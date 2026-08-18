export interface LoginTestData {
  username: string;
  password: string;
}

export const PLAT2_LOGIN_DATA = {
  validCredentials: {
    username: "testuser",
    password: "ValidPassword123",
  } as LoginTestData,
  validCredentialsWithSpecialChars: {
    username: "test.user_name",
    password: "ValidPassword123",
  } as LoginTestData,
  validCredentialsWithSpecialCharPassword: {
    username: "testuser",
    password: "P@ssw0rd!#$%",
  } as LoginTestData,
  invalidUsername: {
    username: "invaliduser",
    password: "ValidPassword123",
  } as LoginTestData,
  invalidPassword: {
    username: "testuser",
    password: "InvalidPassword456",
  } as LoginTestData,
  bothInvalid: {
    username: "invaliduser",
    password: "InvalidPassword456",
  } as LoginTestData,
  emptyUsername: {
    username: "",
    password: "ValidPassword123",
  } as LoginTestData,
  emptyPassword: {
    username: "testuser",
    password: "",
  } as LoginTestData,
  bothEmpty: {
    username: "",
    password: "",
  } as LoginTestData,
  sqlInjectionAttempt: {
    username: "' OR '1'='1",
    password: "anypassword",
  } as LoginTestData,
  longUsername: {
    username: "a".repeat(256),
    password: "ValidPassword123",
  } as LoginTestData,
  longPassword: {
    username: "testuser",
    password: "p".repeat(256),
  } as LoginTestData,
};

export const PLAT2_SELECTORS = {
  usernameInput: 'input[name="username"], input[placeholder*="user" i], input[id*="username" i]',
  passwordInput: 'input[name="password"], input[type="password"], input[id*="password" i]',
  loginButton: 'button[type="submit"], button:has-text("Login"), input[type="submit"]',
  errorMessage: '[role="alert"], .error, .alert-danger, [class*="error"], [class*="alert"]',
  productsPage: '[data-testid="products-page"], [class*="products"], h1:has-text("Products")',
};
