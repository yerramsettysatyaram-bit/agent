---
name: QA Test Execution
description: Execute Playwright TypeScript tests and summarize results with evidence.
---

# QA Test Execution

## Permanent rules
- Execute Playwright tests only.
- Load runtime configuration from workspace-root `.env` through the project's dotenv configuration.
- Never load `.env.example`.
- Never expose credentials or secret values.
- Do not modify requirements or tests merely to make a test pass.
- Preserve Test Case ID and Jira traceability.

## Expected prompt
`Execute the PLAT-2 automation tests.`

## Required results
Run the appropriate Playwright command and produce:
- Passed
- Failed
- Skipped
- Errors
- Test Case IDs
- Failure reasons
- Screenshots on failure
- Trace on failure
- HTML report

Reports belong under `reports/` and must not contain secrets.
