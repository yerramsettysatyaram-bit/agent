# Manual Test Case Output Formats

Every QA Test Case Generator run writes all four synchronized formats under `tests/manual/`:

- `<JIRA_ID>_Manual_Test_Cases.md`
- `<JIRA_ID>_Manual_Test_Cases.csv`
- `<JIRA_ID>_Manual_Test_Cases.xlsx`
- `<JIRA_ID>_Manual_Test_Cases.qtest`

The workspace root must never receive generated manual test-case files.

## Common fields

All formats preserve:

- Test Case ID
- Jira ID
- Acceptance Criterion ID
- Scenario
- Objective
- Test Type
- Test Design Technique
- Priority
- Preconditions
- Test Data
- Steps
- Expected Result
- Postconditions
- Requirement Traceability

## qTest

The `.qtest` output is a structured import-friendly representation. It is intentionally not described as a proprietary qTest binary format. The test data remains identical to the Markdown, CSV, and XLSX outputs.
