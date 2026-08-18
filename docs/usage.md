# Usage

## Environment
Create the real root `.env` using your organization's actual values. Do not copy the template as a runtime file.

Required variables:
- JIRA_BASE_URL
- JIRA_EMAIL
- JIRA_API_TOKEN
- CONFLUENCE_BASE_URL
- CONFLUENCE_EMAIL
- CONFLUENCE_API_TOKEN
- GITHUB_TOKEN
- GITHUB_OWNER
- GITHUB_REPOSITORY
- GITHUB_BASE_BRANCH
- BASE_URL

Missing `.env` is reported as `Missing workspace root .env file.`. Missing variables are reported only by name.

## Prompts
- Generate manual test cases for PLAT-2.
- Automate the approved test cases for PLAT-2.
- Execute the PLAT-2 automation tests.
- Analyze the failed PLAT-2 tests.
- Create a branch, commit the approved PLAT-2 automation changes, push them, and create a PR to main.


## Integration failure behavior

Jira MCP retrieval is mandatory. If Jira cannot be reached, the test-case generator must stop instead of using session context or asking the user to paste the requirement.

Generated artifacts must physically exist under `tests/manual/`, never in the workspace root.
