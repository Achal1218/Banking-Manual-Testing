# Manual test cases

All cases are planned. Expectations are practice hypotheses until confirmed. Use only fictional data and owned demo accounts. Record actual results and evidence in the execution log.

## Registration

| Case ID | Scenario | Preconditions / data | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- | --- |
| REG-01 | Valid registration | Unique fictional user | Enter all valid fields and submit. | Registration succeeds; account overview or welcome is displayed. | High |
| REG-02 | Required first name | Valid data except blank first name | Submit registration. | Required-field feedback; no new registration. | Medium |
| REG-03 | Required username | Valid data except blank username | Submit registration. | Username validation; no account created. | High |
| REG-04 | Duplicate username | Existing demo user | Register a second user with the same username. | Duplicate is rejected; existing account unchanged. | High |
| REG-05 | Password mismatch | Password and confirmation differ | Submit valid form with mismatch. | Mismatch feedback; registration not completed. | High |
| REG-06 | Blank password | Valid data except blank password and confirmation | Submit registration. | Required password feedback; account not created. | High |

## Authentication

| Case ID | Scenario | Preconditions / data | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- | --- |
| AUTH-01 | Valid login | Registered user | Enter valid username and password; submit. | Authenticated account overview opens. | High |
| AUTH-02 | Wrong password | Registered user | Enter correct username and incorrect password. | Login rejected; account data not shown. | High |
| AUTH-03 | Unknown username | Unregistered fictional username | Enter unknown username and any disposable password. | Login rejected; no account information displayed. | High |
| AUTH-04 | Empty username | Blank username and nonempty password | Submit login form. | Login prevented; no authenticated session. | High |
| AUTH-05 | Empty password | Existing username and blank password | Submit login form. | Login prevented; no authenticated session. | High |
| AUTH-06 | Password case | Existing mixed-case password | Change only password letter case; submit. | Incorrect password rejected. | High |

## Accounts

| Case ID | Scenario | Preconditions / data | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- | --- |
| ACC-01 | Account overview | Logged-in user with accounts | Open Accounts Overview; compare listed balances to account detail. | Owned accounts appear; overview and detail agree. | High |
| ACC-02 | Open checking account | Eligible funding account | Open New Account; choose checking and funding account; submit. | New account confirmation and new account in overview. | High |
| ACC-03 | Open savings account | Eligible funding account | Open New Account; choose savings and funding account; submit. | Savings account is created and visible. | Medium |
| ACC-04 | Account detail navigation | At least one account | Click the account number from overview. | Details refer to the selected account. | High |
| ACC-05 | Balance after new account | Record source and opening balances | Create a new account using existing funding account; recheck both. | Balances and opening funding transaction reconcile to configured rules. | High |

## Transfers

| Case ID | Scenario | Preconditions / data | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- | --- |
| XFER-01 | Transfer between accounts | Two accounts A and B; A has sufficient funds | Record balances; transfer 10.00 A→B; revisit both accounts. | A decreases and B increases by 10.00; matching transaction entries. | High |
| XFER-02 | Minimum positive amount | A and B with sufficient funds | Transfer 0.01 A→B; inspect balances. | If cent transfers supported, exact 0.01 change; otherwise documented validation. | High |
| XFER-03 | Zero amount | A and B | Enter 0; submit; compare balances. | No funds moved and no unintended transaction. | High |
| XFER-04 | Negative amount | A and B | Enter -10; submit; compare balances. | Rejected; neither balance changes. | High |
| XFER-05 | Blank amount | A and B | Leave amount blank and submit. | Validation shown; no balance change. | High |
| XFER-06 | Non-numeric amount | A and B | Enter abc; submit. | Validation or blocked input; no transaction. | High |
| XFER-07 | Excess precision | A and B | Enter 1.001; submit and inspect balances. | Reject or apply documented precision rules consistently; clarify if undefined. | Medium |
| XFER-08 | Full available balance | A and B; record available balance | Transfer exactly available balance; inspect both accounts. | Outcome matches documented available-funds policy; ledger reconciles. | High |
| XFER-09 | Above available balance | A and B; record available balance | Transfer available balance + 0.01; inspect results. | Outcome follows verified overdraft policy; no unexplained balance change. | High |
| XFER-10 | Duplicate submit | A and B; sufficient funds | Submit once; if page allows rapid repeat click, check history. | One intended transfer; any duplicates investigated against requirements. | High |

## Bill payment

| Case ID | Scenario | Preconditions / data | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- | --- |
| BILL-01 | Valid bill payment | Fictional payee, funded account | Enter valid payee and matching account numbers; pay 5.00. | Payment confirmation and correctly reduced account balance. | High |
| BILL-02 | Missing payee name | Otherwise valid payee | Leave payee name blank and submit. | Validation shown; no payment posted. | Medium |
| BILL-03 | Mismatched payee accounts | Different account and verify account values | Submit bill payment. | Mismatch rejected; no funds deducted. | High |
| BILL-04 | Blank payment amount | Valid payee | Leave payment amount blank and submit. | Payment rejected; no funds deducted. | High |
| BILL-05 | Negative payment amount | Valid payee | Enter -5 and submit. | Invalid amount rejected; balance unchanged. | High |
| BILL-06 | Payment history | Completed valid payment | Open account detail and locate payment entry. | Transaction amount, account and description reconcile with payment. | High |

## Transaction history

| Case ID | Scenario | Preconditions / data | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- | --- |
| HIST-01 | Find known transaction ID | Previously created transaction ID | Open Find Transactions; search by ID. | Matching transaction only is returned with correct details. | High |
| HIST-02 | Find by amount | Known transfer or payment amount | Search by amount on the relevant account. | Matching transaction entries appear. | Medium |
| HIST-03 | No matching transactions | Unused amount or ID | Search by unsupported match value in valid format. | Empty result or clear no-match feedback; no unrelated data. | Medium |

## Profile

| Case ID | Scenario | Preconditions / data | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- | --- |
| PROF-01 | Update address | Logged-in disposable user | Update fictional street/city and submit; revisit profile. | New values are displayed and persisted. | Medium |
| PROF-02 | Update phone | Fictional phone number | Change phone and save; log out and back in; revisit profile. | Updated value persists. | Medium |

## Session

| Case ID | Scenario | Preconditions / data | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- | --- |
| SESS-01 | Logout | Logged-in user | Click logout; inspect page. | Session ends and login is required. | High |
| SESS-02 | Browser back after logout | Logged-out user with prior account page | Use browser back; refresh if needed. | Protected account data is not retrievable after session termination. | High |
