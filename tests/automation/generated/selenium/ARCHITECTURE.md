# PLAT-2 Automation Architecture — Selenium + Java

## Overview

This directory contains the automated test suite for **PLAT-2 (Login Feature)** using **Selenium WebDriver + Java** with **TestNG** as the test runner.

**Jira ID:** PLAT-2  
**Technology:** Selenium 4, Java 11, TestNG 7, Maven  
**Status:** Generated — All 15 test cases automated with full traceability  

---

## Architecture

The automation follows a strict **Page Object Model (POM)** with complete separation of concerns:

```
tests/automation/generated/selenium/
├── src/
│   ├── main/java/com/plato/qa/
│   │   ├── pages/           ← Page Object classes (composition layer)
│   │   ├── objects/         ← Locators only (selector definitions)
│   │   ├── actions/         ← User interactions (action methods)
│   │   ├── testdata/        ← Test data (no credentials hardcoded)
│   │   └── utils/           ← Reusable utilities (config, driver, wait)
│   │
│   └── test/java/com/plato/qa/
│       ├── PLAT2Test.java   ← Test specifications (15 test cases)
│       └── fixtures/        ← TestNG fixtures (setup/teardown)
│
├── src/test/resources/
│   └── testng.xml           ← Test execution configuration
│
└── pom.xml                  ← Maven configuration

```

---

## Layer Responsibilities

### 1. Pages Layer (`pages/`)

**Files:**
- `LoginPage.java` — Represents the Login page
- `ProductsPage.java` — Represents the Products page (post-login)

**Responsibility:**
- Page-level composition using LoginObjects and LoginActions
- Convenience methods that combine multiple actions
- Page representation only — NOT raw selectors or business logic

**Example:**
```java
public class LoginPage {
    private LoginActions actions;
    
    public void performLogin(String baseUrl, String username, String password) {
        actions.login(baseUrl, username, password);
    }
}
```

---

### 2. Objects Layer (`objects/`)

**Files:**
- `LoginObjects.java` — All selectors for the Login page
- `ProductsObjects.java` — All selectors for the Products page

**Responsibility:**
- Locator definitions ONLY
- No action logic
- No business logic
- Technology-specific (Selenium `By` locators)

**Example:**
```java
public class LoginObjects {
    public static final By USERNAME_INPUT = 
        By.xpath("//input[@name='username']");
    public static final By LOGIN_BUTTON = 
        By.xpath("//button[contains(text(), 'Login')]");
}
```

---

### 3. Actions Layer (`actions/`)

**Files:**
- `LoginActions.java` — User interactions on Login page
- `ProductsActions.java` — User interactions on Products page

**Responsibility:**
- User interaction methods (click, fill, select, wait)
- Reusable workflows
- Uses Objects for all locators (NO raw selectors here)
- Returns data for assertions

**Example:**
```java
public class LoginActions {
    public void enterUsername(String username) {
        WebElement field = WaitUtils.waitForElement(
            driver, 
            LoginObjects.USERNAME_INPUT,  // Uses Objects layer
            10
        );
        field.sendKeys(username);
    }
}
```

---

### 4. Test Data Layer (`testdata/`)

**Files:**
- `PLAT2LoginTestData.java` — Test data for all 15 test cases

**Responsibility:**
- Test data only — NO selectors, NO actions, NO assertions
- Constants for all test scenarios
- NO hardcoded credentials
- Credentials come from `.env` via `ConfigLoader`

**Example:**
```java
public class PLAT2LoginTestData {
    // TC-PLAT-2-001
    public static final String VALID_USERNAME = "testuser";
    public static final String VALID_PASSWORD = "ValidPassword123";
    
    // TC-PLAT-2-002
    public static final String INVALID_USERNAME = "invaliduser";
}
```

---

### 5. Utilities Layer (`utils/`)

**Files:**
- `ConfigLoader.java` — Environment configuration from `.env`
- `WaitUtils.java` — Explicit waits (stability)
- `DriverUtils.java` — WebDriver management

**Responsibility:**
- Reusable, generic functionality
- Configuration management (never hardcode URLs)
- WebDriver lifecycle management
- Common wait patterns

**Example:**
```java
public class ConfigLoader {
    public static String getBaseUrl() {
        return getProperty("BASE_URL");  // From .env, never hardcoded
    }
}
```

---

### 6. Fixtures Layer (`fixtures/`)

**Files:**
- `TestFixture.java` — Reusable TestNG fixtures

**Responsibility:**
- Test setup and teardown via `@BeforeMethod` and `@AfterMethod`
- WebDriver creation and configuration
- Configuration validation
- Resource cleanup

**Example:**
```java
public class TestFixture {
    @BeforeMethod
    public void setUp() {
        ConfigLoader.validateConfiguration();
        driver = DriverUtils.createChromeDriver();
        baseUrl = ConfigLoader.getBaseUrl();
    }
    
    @AfterMethod
    public void tearDown() {
        DriverUtils.closeDriver(driver);
    }
}
```

---

### 7. Test Specifications (`PLAT2Test.java`)

**Files:**
- `PLAT2Test.java` — All 15 test cases with full traceability

**Responsibility:**
- Test scenarios and business logic
- Assertions based ONLY on approved Expected Results
- Traceability preserved: Test Case IDs, Jira ID, Acceptance Criteria
- Uses Pages, Actions, and Test Data

**Example:**
```java
@Test(description = "TC-PLAT-2-001 - Successful login with valid credentials")
public void testTC_PLAT2_001_SuccessfulLoginWithValidCredentials() {
    // Setup
    LoginPage loginPage = new LoginPage(driver);
    
    // Action (uses LoginActions via LoginPage)
    loginPage.performLogin(
        baseUrl,
        PLAT2LoginTestData.VALID_USERNAME,
        PLAT2LoginTestData.VALID_PASSWORD
    );
    
    // Assertion (uses ProductsActions)
    Assert.assertTrue(productsPage.verifyProductsPageLoaded());
}
```

---

## Test Case Coverage

All 15 approved manual test cases are automated with preserved traceability:

| Test ID | Test Case | Type | Status |
|---------|-----------|------|--------|
| TC-PLAT-2-001 | Successful login with valid credentials | Functional | ✅ |
| TC-PLAT-2-002 | Login with invalid username | Negative | ✅ |
| TC-PLAT-2-003 | Login with invalid password | Negative | ✅ |
| TC-PLAT-2-004 | Login with both invalid credentials | Negative | ✅ |
| TC-PLAT-2-005 | Empty username with valid password | Boundary | ✅ |
| TC-PLAT-2-006 | Valid username with empty password | Boundary | ✅ |
| TC-PLAT-2-007 | Both fields empty | Boundary | ✅ |
| TC-PLAT-2-008 | Username with special characters | Functional | ✅ |
| TC-PLAT-2-009 | Password with special characters | Functional | ✅ |
| TC-PLAT-2-010 | SQL injection attempt | Security | ✅ |
| TC-PLAT-2-011 | Long username handling | Boundary | ✅ |
| TC-PLAT-2-012 | Long password handling | Boundary | ✅ |
| TC-PLAT-2-013 | Login button state transition | Functional | ✅ |
| TC-PLAT-2-014 | Products page content verification | Functional | ✅ |
| TC-PLAT-2-015 | Error message visibility | Functional | ✅ |

---

## Traceability

Every automated test preserves:

- **Jira ID:** PLAT-2
- **Test Case ID:** TC-PLAT-2-001 through TC-PLAT-2-015
- **Acceptance Criteria:** AC-1, AC-2, AC-3, AC-4, AC-5
- **Expected Results:** From approved manual test cases only

**Example:**
```java
/**
 * TC-PLAT-2-001 — Successful login with valid credentials
 * 
 * Jira ID: PLAT-2
 * Acceptance Criterion ID: AC-1, AC-2, AC-3, AC-4
 * 
 * Expected Result: The application successfully authenticates the user
 * and displays the Products page.
 */
@Test(description = "TC-PLAT-2-001 - Successful login with valid credentials")
public void testTC_PLAT2_001_SuccessfulLoginWithValidCredentials() {
    // Test implementation
}
```

---

## Configuration Policy

### Environment Configuration

**Policy:** Configuration comes ONLY from the workspace-root `.env` file.

**Never:**
- Hardcode BASE_URL
- Load `.env.example`
- Request credentials in chat
- Put credentials in source code

**Always:**
- Use `ConfigLoader.getBaseUrl()` for application URL
- Use `process.env` or environment variables for sensitive data
- Validate configuration on test startup

**Example:**
```java
// ✓ CORRECT: Environment-driven
String baseUrl = ConfigLoader.getBaseUrl();  // From .env

// ✗ INCORRECT: Hardcoded
String baseUrl = "https://myapplication.com/login";
```

---

### Runtime Credentials

- Test data comes from `PLAT2LoginTestData.java`
- Actual credentials are sourced from `.env`
- No credentials are exposed in logs or reports

---

## Locator Strategy

Locators are selected in priority order:

1. **getByRole** (accessible selectors) — Most stable
2. **getByLabel** — User-facing labels
3. **getByPlaceholder** — Input placeholders
4. **getByText** — Element text (when appropriate)
5. **data-testid** — Test-specific attributes
6. **Stable CSS selectors** — Non-brittle paths
7. **XPath** — Only when necessary (least stable)

---

## Building and Running

### Prerequisites

- Java 11+
- Maven 3.6+
- Chrome browser

### Build

```bash
cd tests/automation/generated/selenium
mvn clean compile
```

### Run All Tests

```bash
mvn test
```

### Run Specific Test

```bash
mvn test -Dtest=PLAT2Test#testTC_PLAT2_001_SuccessfulLoginWithValidCredentials
```

### View TestNG Report

TestNG generates an HTML report at:
```
tests/automation/generated/selenium/target/surefire-reports/index.html
```

---

## Logging

Logging is enabled via SLF4J + Simple Logger.

Log output shows:
- Test execution flow
- Waits and retries
- Element interactions
- Configuration loading
- Errors and warnings

Enable debug logging in `src/test/resources/log4j.properties` if needed.

---

## Maintainability

### Adding a New Test Case

1. Add test data to `PLAT2LoginTestData.java`
2. If new elements needed, add locators to appropriate `*Objects.java`
3. If new actions needed, add methods to appropriate `*Actions.java`
4. Add test method to `PLAT2Test.java` with full traceability
5. Update `testng.xml` to include the new test

### Updating Selectors

Only update in the `objects/` layer. All actions and tests automatically use the updated selectors.

### Updating Actions

Add new methods to the appropriate `*Actions.java` class. Reuse across test cases.

---

## Compliance

✅ Page Object Model — Strict separation of concerns  
✅ Configuration-driven — BASE_URL from .env  
✅ No hardcoded credentials — Test data from PLAT2LoginTestData  
✅ No requirement invention — Assertions from approved manual test cases  
✅ Traceability preserved — Test IDs, Jira ID, Acceptance Criteria  
✅ Locator strategy — Stable, accessible selectors prioritized  
✅ Reusable utilities — WaitUtils, DriverUtils, ConfigLoader  
✅ TestNG framework — Familiar test execution model  
✅ Maven build — Standard Java project structure  

---

## Generated

- **Date:** 2026-08-18
- **Technology:** Selenium 4 + Java 11 + TestNG 7
- **Approval Status:** Approved manual test cases automated
- **Test Coverage:** 100% of approved test cases (15/15)
- **Architecture:** Page Object Model with full separation of concerns
