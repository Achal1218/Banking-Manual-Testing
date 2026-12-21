# Test plan

## Objective
Verify functional banking workflows and demonstrate defect reporting, retesting and regression against known test requirements.

## Requirements
| ID | Expected behaviour | Risk |
| --- | --- | --- |
| R01 | Accept correct demo credentials and reject invalid/blank credentials | High |
| R02 | Display opening balances and transaction history accurately | High |
| R03 | Transfer valid positive amounts between different accounts, recording exact changes | High |
| R04 | Reject zero, negative, invalid precision, excessive amounts and same-account transfers | High |
| R05 | Process valid bill payment, update source balance and record the transaction | High |
| R06 | Reject missing/invalid payee data, mismatched account numbers and invalid amounts | High |
| R07 | Filter transaction history by type, including empty results | Medium |
| R08 | Save valid contact details in the session and reject invalid updates | Medium |
| R09 | Logout hides account controls; reset restores initial demo state | High |

## Test data
Demo login: qa.demo / Demo123!; Checking: $1,000; Savings: $500; fictional payee Demo Utilities; matching account numbers 12345 / 12345. Use fresh sessions for independent cases.

## Approach
Run valid login, opening balances, transfer and bill payment smoke checks first. Test positive workflows and negative inputs, monetary boundaries (0, 0.01, available balance and balance + 0.01), history filters and profile validation. Compare balances and ledger entries before and after each transaction. Repeat baseline failures on the fixed build, then execute the complete regression set.

## Entry and exit
Entry: app source available, both versions identifiable and test data reset. Exit: all planned checks run in the selected test method; known defects verified; remaining risks and environment limits documented.

## Limitations
No real backend, registration, actual authentication service, API, database, production security, real-money, browser matrix or performance coverage. The execution evidence is from a Node.js VM with a minimal DOM adapter; it verifies the app's form handlers and state, not visual rendering. Targeted Chrome browser checks were also completed for both defects, retests and normal transaction regression; see [Browser Evidence](Browser-Evidence.md). Other manual steps can be independently replayed.
