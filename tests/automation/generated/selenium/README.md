# PLAT-2 Automation — Selenium + Java

Automated test suite for **PLAT-2 (Login Feature)** using **Selenium WebDriver 4**, **Java 11**, and **TestNG 7**.

**Status:** ✅ Complete — All 15 approved test cases automated with full traceability  
**Technology:** Selenium + Java (ACTIVE per config/technologies.yaml)  
**Build Tool:** Maven  
**Test Runner:** TestNG  

---

## Quick Start

### Prerequisites

- Java 11+
- Maven 3.6+
- Chrome browser

### Setup

```bash
# 1. Navigate to the selenium project
cd tests/automation/generated/selenium

# 2. Install dependencies
mvn clean install

# 3. Set up .env (from workspace root)
# Ensure BASE_URL is configured in workspace-root .env
```

### Run Tests

```bash
# Run all tests
mvn test

# Run specific test
mvn test -Dtest=PLAT2Test#testTC_PLAT2_001_SuccessfulLoginWithValidCredentials

# Run with logging
mvn test -X
```

### View Results

TestNG generates an HTML report:
```
target/surefire-reports/index.html
```

---

## Architecture Overview

**Page Object Model** with strict separation of concerns:

```
src/main/java/com/plato/qa/
├── pages/       ← LoginPage, ProductsPage (composition)
├── objects/     ← LoginObjects, ProductsObjects (selectors)
├── actions/     ← LoginActions, ProductsActions (interactions)
├── testdata/    ← PLAT2LoginTestData (test data)
└── utils/       ← ConfigLoader, WaitUtils, DriverUtils

src/test/java/com/plato/qa/
├── PLAT2Test.java    ← 15 test cases with full traceability
└── fixtures/         ← TestFixture (setup/teardown)
```

**See ARCHITECTURE.md for detailed layer responsibilities.**

---

## Test Coverage

All 15 approved manual test cases for PLAT-2:

| ID | Test Case | Acceptance Criteria |
|----|-----------|-------------------|
| TC-PLAT-2-001 | Successful login with valid credentials | AC-1, AC-2, AC-3, AC-4 |
| TC-PLAT-2-002 | Invalid username and valid password | AC-5 |
| TC-PLAT-2-003 | Valid username and invalid password | AC-5 |
| TC-PLAT-2-004 | Both invalid credentials | AC-5 |
| TC-PLAT-2-005 | Empty username and valid password | AC-1, AC-2 |
| TC-PLAT-2-006 | Valid username and empty password | AC-1, AC-2 |
| TC-PLAT-2-007 | Both fields empty | AC-1, AC-2 |
| TC-PLAT-2-008 | Username with special characters | AC-1, AC-2, AC-3 |
| TC-PLAT-2-009 | Password with special characters | AC-2 |
| TC-PLAT-2-010 | SQL injection attempt | AC-5 |
| TC-PLAT-2-011 | Long username handling | AC-1, AC-3 |
| TC-PLAT-2-012 | Long password handling | AC-2, AC-3 |
| TC-PLAT-2-013 | Login button state transition | AC-3 |
| TC-PLAT-2-014 | Products page content verification | AC-4 |
| TC-PLAT-2-015 | Error message visibility | AC-5 |

---

## Configuration

### BASE_URL

The application URL is configured via environment variables:

**From .env (workspace root):**
```env
BASE_URL=https://your-application.example.com
```

**Never hardcode URLs in source code.**

### Timeout Settings

Configurable via `PLAT2LoginTestData.java`:
```java
public static final int EXPLICIT_WAIT_TIMEOUT = 10;
public static final int IMPLICIT_WAIT_TIMEOUT = 5;
```

---

## Test Data

Test data is defined in `src/main/java/com/plato/qa/testdata/PLAT2LoginTestData.java`:

- No credentials hardcoded
- All test scenarios covered
- Easy to maintain and extend

---

## Key Features

✅ **Page Object Model** — Clean separation of pages, objects, and actions  
✅ **Configuration-driven** — BASE_URL from .env  
✅ **Reusable utilities** — WaitUtils, DriverUtils, ConfigLoader  
✅ **Full traceability** — Test IDs, Jira ID, Acceptance Criteria preserved  
✅ **Stable selectors** — Priority: role > label > placeholder > text > data-testid > CSS > XPath  
✅ **Explicit waits** — No brittle implicit waits  
✅ **Comprehensive logging** — SLF4J integration  
✅ **Maven build** — Standard Java project structure  
✅ **TestNG framework** — Flexible test organization and reporting  

---

## Maintenance

### Adding Tests

1. Add test data to `PLAT2LoginTestData.java`
2. If needed, add selectors to `*Objects.java`
3. If needed, add actions to `*Actions.java`
4. Add test method to `PLAT2Test.java`
5. Update `src/test/resources/testng.xml`

### Updating Selectors

Only update in the `objects/` layer. All actions and tests use updated selectors automatically.

### Updating Actions

Add methods to the appropriate `*Actions.java` class. Reuse across tests.

---

## Troubleshooting

### BASE_URL not found

**Error:** `BASE_URL environment variable is required`

**Solution:** Ensure workspace-root `.env` has:
```env
BASE_URL=https://your-application.example.com
```

### ChromeDriver version mismatch

**Error:** WebDriver not found or version mismatch

**Solution:** WebDriverManager handles automatic driver download. Ensure Chrome browser is installed.

### Elements not found

**Check:**
1. Correct BASE_URL is configured
2. Application is running and accessible
3. Selectors in `*Objects.java` match the application

### Timeout issues

**Increase wait timeout in `PLAT2LoginTestData.java`:**
```java
public static final int EXPLICIT_WAIT_TIMEOUT = 15;  // Increase from 10
```

---

## File Structure

```
tests/automation/generated/selenium/
├── pom.xml                          ← Maven configuration
├── ARCHITECTURE.md                  ← Detailed architecture
├── README.md                        ← This file
├── src/
│   ├── main/java/com/plato/qa/
│   │   ├── pages/
│   │   │   ├── LoginPage.java
│   │   │   └── ProductsPage.java
│   │   ├── objects/
│   │   │   ├── LoginObjects.java
│   │   │   └── ProductsObjects.java
│   │   ├── actions/
│   │   │   ├── LoginActions.java
│   │   │   └── ProductsActions.java
│   │   ├── testdata/
│   │   │   └── PLAT2LoginTestData.java
│   │   └── utils/
│   │       ├── ConfigLoader.java
│   │       ├── WaitUtils.java
│   │       └── DriverUtils.java
│   └── test/java/com/plato/qa/
│       ├── PLAT2Test.java
│       └── fixtures/
│           └── TestFixture.java
└── src/test/resources/
    └── testng.xml                  ← TestNG configuration
```

---

## Related Files

- **Manual Test Cases:** `tests/manual/PLAT-2_Manual_Test_Cases.md`
- **Configuration:** `config/technologies.yaml` (Selenium + Java is ACTIVE)
- **Environment:** workspace-root `.env` (BASE_URL required)

---

## Support

For issues or questions:
1. Check ARCHITECTURE.md for detailed layer responsibilities
2. Review PLAT2Test.java for test implementation examples
3. Check troubleshooting section above
4. Ensure BASE_URL is configured in workspace-root `.env`

---

**Generated:** 2026-08-18  
**Technology:** Selenium 4 + Java 11 + TestNG 7  
**Status:** ✅ Approved automation complete
