# Defect tracking

Both defects are deliberately seeded in the training build (1.0) and observed during actual handler checks and interactive browser testing. They are not defects in a real bank.

| ID | Summary | Severity | Priority | Case | Build 1.1 status |
| --- | --- | --- | --- | --- | --- |
| BUG-001 | Negative transfer amount accepted | Critical | P1 | XFER-06 | Verified in logic checks |
| BUG-002 | Mismatched payee account confirmation accepted | High | P1 | BILL-02 | Verified in logic checks |

## BUG-001 – Negative fund transfer accepted

**Environment:** Finch Bank 1.0, fresh demo session; Node.js VM form-handler execution.  
**Precondition:** Checking $1,000; Savings $500; no transactions.

Steps for manual reproduction:
1. Sign in with demo credentials.
2. Open Transfer; select Checking and Savings.
3. Enter -10 and submit.
4. Inspect message, balances and history.

**Expected:** reject nonpositive amount; balances remain $1,000/$500; no transaction.  
**Observed 1.0:** "Transfer completed." Checking $1,010; Savings $490; TX-001 has amount -$10.  
**Impact:** reverses intended money movement in the fictional ledger.  
**Fix:** build 1.1 rejects negative transfer amounts before changing either account.  
**Observed retest:** validation displayed, balances unchanged, no transactions.  
**Evidence:** [execution.json](execution.json), XFER-06 records for both builds; [baseline browser screenshot](BUG-001-baseline.jpg), [fixed browser screenshot](BUG-001-retest.jpg).  
**Status:** Closed in the simulated defect lifecycle after successful logic and targeted browser retest.

## BUG-002 – Mismatched payee account confirmation accepted

**Environment:** Finch Bank 1.0, fresh demo session; Node.js VM form-handler execution.  
**Precondition:** Checking $1,000; no transactions.

Steps for manual reproduction:
1. Sign in and open Bill Pay.
2. Enter payee Demo Utilities, account 12345, confirmation 54321, amount $10.
3. Submit; inspect message, balance and history.

**Expected:** "Account numbers do not match." No debit or bill record.  
**Observed 1.0:** "Bill payment completed." Checking $990; TX-001 bill payment for $10 recorded.  
**Impact:** incorrect payee account confirmation is not caught before payment processing.  
**Fix:** build 1.1 compares both account number fields before posting a payment.  
**Observed retest:** mismatch message; Checking $1,000, Savings $500; no transaction.  
**Evidence:** [execution.json](execution.json), BILL-02 records for both builds; [baseline browser screenshot](BUG-002-baseline.jpg), [fixed browser screenshot](BUG-002-retest.jpg).  
**Status:** Closed in the simulated defect lifecycle after successful logic retest and regression.

## Workflow
New → Triaged → Assigned → Fixed → Ready for Retest → Closed. Reopen if the same failure persists. A new regression issue receives its own defect ID. Severity describes impact; priority describes urgency. No actual developer assignment or external release is implied.
