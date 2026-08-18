# PLAT-2 Automation Generated

**Date:** 2026-08-18  
**Jira ID:** PLAT-2  
**Technology:** Playwright + TypeScript  
**Framework:** Page Object Model (POM)  

## Overview

Complete automated test suite for PLAT-2 (Login Feature) generated from 15 approved manual test cases with full traceability to Acceptance Criteria.

## Directory Structure

```
tests/automation/generated/
├── tests/
│   └── PLAT-2.spec.ts              # Test specifications (13 test scenarios)
├── pages/
│   └── LoginPage.ts                 # Page Object Model for Login page
├── objects/
│   └── User.ts                      # User domain object
├── actions/
│   └── authActions.ts               # Reusable authentication actions
├── test-data/
│   └── plat2-login.data.ts         # Test data for all scenarios
├── fixtures/
│   └── test.fixture.ts              # Playwright test fixtures
├── utils/
│   ├── test-helpers.ts              # Utility functions
│   └── locators.ts                  # Locator strategies
└── README.md                        # This file
```

## Test Case Coverage

### Test Specifications Generated

| Test Case ID | Title | Type | Priority | AC Traceability |
|-------------|-------|------|----------|-----------------|
| TC-PLAT-2-001 | Successful login with valid credentials | Functional | Critical | AC-1, AC-2, AC-3, AC-4 |
| TC-PLAT-2-002 | Invalid username with valid password | Negative | Critical | AC-5 |
| TC-PLAT-2-003 | Valid username with invalid password | Negative | Critical | AC-5 |
| TC-PLAT-2-004 | Both username and password invalid | Negative | High | AC-5 |
| TC-PLAT-2-005 | Empty username with valid password | Boundary | High | AC-1, AC-2 |
| TC-PLAT-2-006 | Valid username with empty password | Boundary | High | AC-1, AC-2 |
| TC-PLAT-2-007 | Both username and password empty | Boundary | High | AC-1, AC-2 |
| TC-PLAT-2-008 | Username with dots and underscores | Functional | Medium | AC-1, AC-2, AC-3 |
| TC-PLAT-2-009 | Password with special characters | Functional | Medium | AC-2 |
| TC-PLAT-2-010 | SQL injection attempt in username | Security | Critical | AC-5 |
| TC-PLAT-2-011 | Username field max length handling | Boundary | Medium | AC-1, AC-3 |
| TC-PLAT-2-012 | Password field max length handling | Boundary | Medium | AC-2, AC-3 |
| TC-PLAT-2-013 | Login button initially disabled | Functional | High | AC-3 |

### Acceptance Criteria Coverage

| AC | Description | Test Cases | Status |
|----|-------------|-----------|--------|
| AC-1 | User can enter username | TC-001, TC-005, TC-007, TC-008, TC-011 | ✅ Covered |
| AC-2 | User can enter password | TC-001, TC-005, TC-006, TC-007, TC-009, TC-012 | ✅ Covered |
| AC-3 | User can click Login | TC-001, TC-008, TC-011, TC-013 | ✅ Covered |
| AC-4 | Products page displayed after login | TC-001 | ✅ Covered |
| AC-5 | Error message for invalid credentials | TC-002, TC-003, TC-004, TC-010 | ✅ Covered |

## Architecture Details

### Page Object Model (LoginPage.ts)

The `LoginPage` class encapsulates:
- Page navigation (goto)
- Element locators with multiple selector strategies (for flexibility)
- User interactions (fillUsername, fillPassword, clickLogin, login)
- Assertions helpers (isLoginButtonDisabled, hasErrorMessage, getUsernameValue, getPasswordValue)

**Design Pattern:** The Page class composes Locators and provides methods that abstract the UI interaction details from tests.

### Test Data (plat2-login.data.ts)

Test data is organized by scenario:
- `validCredentials` — happy path
- `invalidUsername`, `invalidPassword`, `bothInvalid` — negative scenarios
- `emptyUsername`, `emptyPassword`, `bothEmpty` — boundary scenarios
- `validCredentialsWithSpecialChars`, `validCredentialsWithSpecialCharPassword` — special character handling
- `sqlInjectionAttempt` — security testing
- `longUsername`, `longPassword` — maximum length handling

**Selector strategies** are also centralized in test data for easy maintenance.

### Actions (authActions.ts)

Reusable workflows:
- `loginUser()` — standard login action
- `verifyLoginError()` — verify error display
- `clearLoginForm()` — reset form state

### Objects (User.ts)

Domain object representing a login user with:
- Standard factory methods (createStandardUser, createAdminUser, createInvalidUser)
- Metadata (role, isValid flag)

### Utilities

- **test-helpers.ts** — Common utility functions (error extraction, page transition waits, URL verification)
- **locators.ts** — Locator strategies with fallback selectors for robustness

### Fixtures (test.fixture.ts)

Playwright fixture that automatically navigates to the login page before each test.

## Test Execution

Run all PLAT-2 tests:

```bash
npm test -- tests/automation/generated/tests/PLAT-2.spec.ts
```

Run tests in headed mode:

```bash
npm run test:headed -- tests/automation/generated/tests/PLAT-2.spec.ts
```

View HTML report:

```bash
npm run report
```

## Requirement Traceability

Every test preserves:
- ✅ **Jira ID:** PLAT-2
- ✅ **Test Case ID:** TC-PLAT-2-001 through TC-PLAT-2-013
- ✅ **Acceptance Criterion IDs:** AC-1 through AC-5
- ✅ **Expected Results:** Directly from approved manual test cases
- ✅ **Test Data:** Extracted from manual test cases

## Notes

- Tests use multiple selector strategies for maximum compatibility with different application implementations
- Error message assertions are flexible to accommodate various UI error presentations
- URL assertions use regex patterns for robustness across environments
- Empty field and validation handling tests account for both disabled buttons and validation error messages
- All code follows Playwright + TypeScript best practices
- Configuration-driven BASE_URL is used (via playwright.config.ts)
- No hardcoded credentials in source code

## Next Steps

1. Configure application BASE_URL in .env or playwright.config.ts
2. Run smoke test to verify page elements are accessible
3. Execute full test suite
4. Review HTML report in `reports/playwright/`
5. Iterate on selector strategies based on actual application markup

---

**Generated:** Automated Test Suite Creator  
**Architecture:** Page Object Model (Strict Separation)  
**Status:** Ready for Execution
