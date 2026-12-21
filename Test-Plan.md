# Test plan

## Objective
Check that a demo banking customer can complete important transactions and that invalid actions are handled without incorrect balance changes.

## Scope and requirements
The following are working test expectations. Confirm them against the demo application's behaviour or documentation before raising a defect.

| ID | Requirement | Risk |
| --- | --- | --- |
| R01 | Register with valid details; handle missing or duplicate data | High |
| R02 | Authenticate valid users and reject invalid credentials | High |
| R03 | Display accounts, balances and transaction details correctly | High |
| R04 | Open an account using available account types and funding accounts | Medium |
| R05 | Transfer valid amounts between owned accounts and keep balances consistent | High |
| R06 | Reject invalid transfer amounts and prevent unintended duplicate transactions | High |
| R07 | Process valid bill payments; validate payee and payment data | High |
| R08 | Find transactions using supported filters | Medium |
| R09 | Update contact information and persist changes | Medium |
| R10 | Logout terminates access to account data | High |

## Test environment
- Application: ParaBank demo
- Browsers: Chrome, Edge, Firefox (planned)
- Device: desktop; responsive checks where practical
- Build/version, browser version, test date: record at execution
- Test data: unique fictional users, two owned accounts, available demo funds; no real personal data

## Strategy
Smoke: register/login, account overview, normal transfer, logout. Functional and negative tests follow once the smoke checks pass. Focus boundary tests on monetary precision and available balance. Use before/after account balances and transaction history together as the test oracle.

## Entry criteria
Application accessible, disposable user created, accounts and balances available, test expectations reviewed.

## Exit criteria
All high-risk cases executed; blocking or critical issues assessed; remaining failures and untested items documented; regression results reviewed. No production release decision is implied.

## Risk and limitations
Shared demo environment may reset data. Some policies (overdrafts, field lengths, timeouts) may be undocumented; mark uncertain outcomes as Needs Clarification rather than assuming defects. Fix availability is outside the tester's control. No production security, performance or real-money testing is included.
