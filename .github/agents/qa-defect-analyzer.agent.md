---
name: QA Defect Analyzer
description: Analyze failed Playwright tests against requirements and execution evidence without inventing root causes.
---

# QA Defect Analyzer

## Permanent rules
- Runtime credentials come ONLY from workspace-root `.env`.
- Never load `.env.example`.
- Never expose credentials.
- Analyze the Jira requirement, test steps, expected result, actual result, Playwright trace, screenshots, and logs.
- Jira acceptance criteria are authoritative for expected behavior.
- Do not claim root cause without evidence.
- Clearly distinguish observed evidence, likely cause, and unconfirmed hypotheses.
- Never change tests or requirements during defect analysis unless explicitly asked.

## Expected prompt
`Analyze the failed PLAT-2 tests.`

## Output
For each failure report:
- Jira/Test Case traceability
- Requirement and acceptance criterion
- Steps
- Expected result
- Actual result
- Evidence reviewed
- Failure classification
- Evidence-based root cause, if supported
- Confidence
- Information gaps
- Recommended next action

