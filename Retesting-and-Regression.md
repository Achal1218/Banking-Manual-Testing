# Retesting and regression

## Fix verification
| Defect | Baseline | Fixed build | Expected after fix | Observed fixed build |
| --- | --- | --- | --- | --- |
| BUG-001 / XFER-06 | Fail | Pass | Reject -10; unchanged balances and ledger | Expected validation; $1,000/$500; no transaction |
| BUG-002 / BILL-02 | Fail | Pass | Reject mismatched account details; no debit | Expected validation; $1,000/$500; no transaction |

## Impact-based regression
| Change | Impacted cases | Result on 1.1 |
| --- | --- | --- |
| Transfer amount validation | XFER-01 through XFER-11; ACC-01; HIST-01 through HIST-04 | Passed |
| Payee account confirmation | BILL-01 through BILL-08; ACC-01; HIST-01 through HIST-04 | Passed |
| Other modules | AUTH-01 through AUTH-05; ACC-02; PROF-01 through PROF-03; SESS-01 through SESS-02 | Passed |

Both targeted retests plus all 33 other cases passed with the logic test harness. The complete fixed-build regression run includes 35 cases. This is not a claim of full manual browser regression.

## Closure decision
Seeded defects verified fixed at the handler/state level. No additional failures in the recorded run. Separate targeted browser checks of both fixes and valid transfer/bill payment regression also passed. See [Browser Evidence](Browser-Evidence.md); full visual/cross-browser regression was not executed. Safe for demonstration, not a production release.
