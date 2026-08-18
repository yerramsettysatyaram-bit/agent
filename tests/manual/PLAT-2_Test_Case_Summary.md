# PLAT-2 Manual Test Cases — Summary Report

## Jira Requirement

**Jira ID:** PLAT-2  
**Summary:** Login Feature  
**Issue Type:** Story  
**Status:** To Do  
**Priority:** Medium  

### Description

As a customer, I want to login to the application so that I can access products and make purchases.

### Acceptance Criteria

1. **AC-1:** User can enter username.
2. **AC-2:** User can enter password.
3. **AC-3:** User can click Login.
4. **AC-4:** Products page is displayed after successful login.
5. **AC-5:** Error message is displayed for invalid credentials.

---

## Confluence Supporting Context

**Status:** Unavailable

Confluence integration is unavailable. The manual test cases have been developed based on Jira Acceptance Criteria as the authoritative requirement source.

---

## Assumptions

- Username field accepts alphanumeric characters, dots, hyphens, and underscores.
- Password field accepts all printable ASCII characters.
- Valid credentials are pre-defined in the system (test data assumption).
- Login page is the entry point before Products page.
- Session is created upon successful login.
- Error messages are user-friendly and indicate the reason for failure.
- Login button is enabled after both username and password fields are populated with non-empty values.

---

## Information Gaps

- **Specific error message text** for invalid credentials is not defined.
- **Username validation rules** (minimum length, maximum length, allowed characters) are not specified.
- **Password validation rules** (minimum length, maximum length, allowed characters) are not specified.
- **Account lockout policy** after failed login attempts is not specified.
- **Session timeout duration** is not specified.
- Whether **login is case-sensitive** is not specified.
- Whether the system supports **'Remember Me' functionality** is not specified.
- **Expected behavior for concurrent login attempts** from multiple devices is not specified.

---

## Jira / Confluence Conflicts

No conflicts detected. Confluence information was not available for comparison.

---

## Requirement Traceability

### Traceability Matrix

| Jira ID | Acceptance Criterion | Test Case IDs |
|---------|----------------------|---------------|
| PLAT-2  | AC-1 | TC-PLAT-2-001, TC-PLAT-2-005, TC-PLAT-2-007, TC-PLAT-2-008, TC-PLAT-2-011 |
| PLAT-2  | AC-2 | TC-PLAT-2-001, TC-PLAT-2-006, TC-PLAT-2-007, TC-PLAT-2-009, TC-PLAT-2-012 |
| PLAT-2  | AC-3 | TC-PLAT-2-001, TC-PLAT-2-008, TC-PLAT-2-011, TC-PLAT-2-013 |
| PLAT-2  | AC-4 | TC-PLAT-2-001, TC-PLAT-2-014 |
| PLAT-2  | AC-5 | TC-PLAT-2-002, TC-PLAT-2-003, TC-PLAT-2-004, TC-PLAT-2-010, TC-PLAT-2-015 |

---

## Acceptance Criteria Coverage

| Acceptance Criterion | Description | Test Case IDs | Coverage Status |
|----------------------|-------------|---------------|-----------------|
| AC-1 | User can enter username. | TC-PLAT-2-001, TC-PLAT-2-005, TC-PLAT-2-007, TC-PLAT-2-008, TC-PLAT-2-011 | Full |
| AC-2 | User can enter password. | TC-PLAT-2-001, TC-PLAT-2-006, TC-PLAT-2-007, TC-PLAT-2-009, TC-PLAT-2-012 | Full |
| AC-3 | User can click Login. | TC-PLAT-2-001, TC-PLAT-2-008, TC-PLAT-2-011, TC-PLAT-2-013 | Full |
| AC-4 | Products page is displayed after successful login. | TC-PLAT-2-001, TC-PLAT-2-014 | Full |
| AC-5 | Error message is displayed for invalid credentials. | TC-PLAT-2-002, TC-PLAT-2-003, TC-PLAT-2-004, TC-PLAT-2-010, TC-PLAT-2-015 | Full |

**Overall Coverage Status:** COMPLETE — All acceptance criteria have full traceability to test cases.

---

## Test Case Design Techniques Applied

- **Use Case Testing** — Happy path scenarios (TC-PLAT-2-001, TC-PLAT-2-014)
- **Equivalence Partitioning** — Input variations (TC-PLAT-2-002, TC-PLAT-2-003, TC-PLAT-2-008, TC-PLAT-2-009)
- **Boundary Value Analysis** — Empty fields, maximum lengths (TC-PLAT-2-005, TC-PLAT-2-006, TC-PLAT-2-007, TC-PLAT-2-011, TC-PLAT-2-012)
- **Decision Table Testing** — Multiple invalid inputs (TC-PLAT-2-004)
- **State Transition Testing** — Button state changes (TC-PLAT-2-013)
- **Error Guessing** — Security and error handling (TC-PLAT-2-010, TC-PLAT-2-015)

---

## Test Case Summary

### Total Test Cases Generated: 15

#### Test Case Breakdown by Type

| Test Type | Count | Test Case IDs |
|-----------|-------|---------------|
| Functional | 6 | TC-PLAT-2-001, TC-PLAT-2-008, TC-PLAT-2-009, TC-PLAT-2-013, TC-PLAT-2-014, TC-PLAT-2-015 |
| Negative | 4 | TC-PLAT-2-002, TC-PLAT-2-003, TC-PLAT-2-004, TC-PLAT-2-006 |
| Boundary | 3 | TC-PLAT-2-005, TC-PLAT-2-011, TC-PLAT-2-012 |
| Security | 1 | TC-PLAT-2-010 |
| Validation | 1 | TC-PLAT-2-007 |

#### Test Case Breakdown by Priority

| Priority | Count | Test Case IDs |
|----------|-------|---------------|
| Critical | 5 | TC-PLAT-2-001, TC-PLAT-2-002, TC-PLAT-2-003, TC-PLAT-2-010 |
| High | 6 | TC-PLAT-2-004, TC-PLAT-2-005, TC-PLAT-2-006, TC-PLAT-2-013, TC-PLAT-2-014 |
| Medium | 4 | TC-PLAT-2-008, TC-PLAT-2-009, TC-PLAT-2-011, TC-PLAT-2-012, TC-PLAT-2-015 |

---

## Test Case Coverage Overview

### Positive Test Cases (Happy Path)
- **TC-PLAT-2-001:** Successful login with valid credentials
- **TC-PLAT-2-014:** Verify Products page displays all required elements after login

### Negative Test Cases (Invalid Credentials)
- **TC-PLAT-2-002:** Invalid username with valid password
- **TC-PLAT-2-003:** Valid username with invalid password
- **TC-PLAT-2-004:** Both username and password invalid

### Validation Test Cases (Empty/Missing Data)
- **TC-PLAT-2-005:** Empty username with valid password
- **TC-PLAT-2-006:** Valid username with empty password
- **TC-PLAT-2-007:** Both username and password empty

### Field Acceptance Test Cases
- **TC-PLAT-2-008:** Username field with dots and underscores
- **TC-PLAT-2-009:** Password field with special characters

### Boundary Test Cases
- **TC-PLAT-2-011:** Username field maximum length handling
- **TC-PLAT-2-012:** Password field maximum length handling

### UI/UX Test Cases
- **TC-PLAT-2-013:** Login button state transitions

### Security Test Cases
- **TC-PLAT-2-010:** SQL injection attempt in username

### Error Handling Test Cases
- **TC-PLAT-2-015:** Error message visibility and distinguishability

---

## Output Files Generated

All manual test case files have been generated and saved to `tests/manual/`:

1. **PLAT-2_Manual_Test_Cases.md** — Markdown format with detailed test case descriptions
2. **PLAT-2_Manual_Test_Cases.csv** — CSV format for import into test management tools
3. **PLAT-2_Manual_Test_Cases.xlsx** — Excel format with multiple worksheets:
   - Test Cases worksheet with all required fields
   - Traceability worksheet mapping acceptance criteria to test cases
   - Assumptions & Gaps worksheet
4. **PLAT-2_Manual_Test_Cases.qtest** — qTest-compatible JSON format for direct import

---

## Human Review Status

**Status:** 🟡 **Draft — Pending Human Review**

These manual test cases are ready for human review and approval. The test cases are:

✅ **Comprehensive** — All 5 acceptance criteria have full traceability  
✅ **ISTQB-Aligned** — Multiple test design techniques applied  
✅ **Well-Documented** — Each test case includes objectives, preconditions, test data, steps, expected results, and postconditions  
✅ **Security-Focused** — Includes SQL injection and error handling tests  
✅ **Boundary-Tested** — Covers edge cases and field length limits  

### Next Steps

1. **Human Review:** Review the generated test cases for:
   - Completeness and accuracy
   - Alignment with business requirements
   - Feasibility and testability
   - Test data availability

2. **Approval:** Once reviewed and approved, test cases are ready for:
   - Manual testing execution
   - Automation via the QA Test Automation Generator

3. **Tracking:** Upon approval, test cases can be:
   - Imported into qTest or other test management systems
   - Tracked in GitHub issues or project management tools
   - Used as baseline for regression testing

---

## Framework Information

**Framework:** QA Test Case Generator  
**Technology:** Jira MCP Integration  
**Test Design Standards:** ISTQB (International Software Testing Qualifications Board)  
**Generated:** 2026-08-18  
**Jira Integration Status:** ✅ Successful  
**Confluence Integration Status:** ❌ Unavailable  

---

## Summary

The QA Test Case Generator has successfully created comprehensive manual test cases for PLAT-2 (Login Feature). The 15 test cases provide:

- **100% Acceptance Criteria Coverage** — Every AC has multiple test case mappings
- **Multiple Test Design Techniques** — Ensuring comprehensive coverage of various scenarios
- **Security & Validation Focus** — Including SQL injection protection and input validation tests
- **Clear Traceability** — Every test case links directly to Jira acceptance criteria
- **Multiple Export Formats** — Supporting various test management and automation tools

The test cases are pending human review before proceeding to automation phase.
