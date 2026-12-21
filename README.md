# Banking Manual Testing

A personal QA practice project for testing the [ParaBank demo application](https://parabank.parasoft.com/parabank/index.htm). The focus is on banking workflows, identifying defects, reporting them clearly, and verifying fixes.

## Scope

- User registration and login
- Account overview and new account creation
- Fund transfers and transaction history
- Bill payments and profile updates
- Negative testing, smoke testing and regression testing

## Project documents

| Document | Purpose |
| --- | --- |
| [Test Plan](Test-Plan.md) | Scope, risks, environment and entry/exit criteria |
| [Test Cases](Test-Cases.md) | Detailed functional, negative and boundary tests |
| [Traceability Matrix](RTM.md) | Coverage against practice requirements |
| [Defect Tracking](Defect-Tracking.md) | Bug reporting format, severity and defect lifecycle |
| [Retesting & Regression](Retesting-and-Regression.md) | Fix verification and impact-based regression checklist |
| [Execution Summary](Test-Execution.md) | Execution log, evidence and release assessment |

## Testing approach

1. Understand the application and prepare test data.
2. Run smoke tests before detailed testing.
3. Compare actual behaviour with the expected result.
4. Raise reproducible defects using GitHub Issues.
5. Retest a fix when a new build is available; close the defect or reopen it.
6. Run impacted regression cases and record the results.

## Current status

Test design prepared. Execution and defect logging are pending. The requirements are practice assumptions, not official ParaBank specifications. No pass/fail results or defects are claimed before testing.

Only fictional customer information and demo accounts will be used. No real banking credentials or client data are kept in this repository.
