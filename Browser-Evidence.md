# Browser execution evidence

Live target: [Finch Bank QA Sandbox](https://achal1218.github.io/Banking-Manual-Testing/). Tested using interactive Chrome browser actions on 21 December 2026. Synthetic data and simulated balances only.

These browser checks are separate from the 70 logic-harness runs in the execution report.

| Case | Build | Observed outcome | Status | Evidence |
| --- | --- | --- | --- | --- |
| AUTH-01 / ACC-01 | 1.0, 1.1 | Demo login works; opening balances $1,000 and $500 | Pass | Initial state verified in browser |
| XFER-06 | 1.0 | Negative $10 accepted; Checking $1,010; Savings $490; negative ledger entry | Fail | [Screenshot](BUG-001-baseline.jpg) |
| BILL-02 | 1.0 | Mismatched payee account confirmation accepted; Checking $990; bill posted | Fail | [Screenshot](BUG-002-baseline.jpg) |
| XFER-06 | 1.1 | Positive-amount error; no debit or credit | Pass | [Validation](BUG-001-retest.jpg) |
| BILL-02 | 1.1 | Account mismatch error; no debit | Pass | [Validation](BUG-002-retest.jpg) |
| Ledger after both negative checks | 1.1 | Checking $1,000; Savings $500; no entries | Pass | [Screenshot](Fixed-ledger.jpg) |
| XFER-01 | 1.1 | $10 transfer succeeds; Checking $990; Savings $510 | Pass | [Screenshot](Regression-transfer.jpg) |
| BILL-01 / combined ledger regression | 1.1 | Valid $10 bill succeeds after normal transfer; Checking $980; Savings $510; both ledger records visible | Pass | [Screenshot](Regression-bill.jpg) |

## Observed negative transfer (1.0)
![Negative transfer ledger](BUG-001-baseline.jpg)

## Transfer fix (1.1)
![Transfer validation](BUG-001-retest.jpg)

## Observed payee mismatch payment (1.0)
![Incorrectly posted bill](BUG-002-baseline.jpg)

## Payee mismatch fix (1.1)
![Payee confirmation validation](BUG-002-retest.jpg)

## Unchanged balances after retesting
![Fixed ledger](Fixed-ledger.jpg)

## Positive regression checks
![Valid transfer](Regression-transfer.jpg)
![Valid bill payment and combined ledger](Regression-bill.jpg)
