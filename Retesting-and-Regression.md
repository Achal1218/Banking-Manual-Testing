# Retesting and regression

## Retesting process
1. Confirm issue ID, fixed build and original reproduction steps.
2. Use the same data conditions where possible.
3. Repeat the original steps and verify expected behaviour.
4. Compare new evidence against the original defect.
5. Close only if the defect is resolved; reopen if still reproducible.
6. Execute impacted regression tests separately.

## Retest log
| Defect ID | Original case | Fixed build | Retest date | Result | Evidence | Status |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | Not started | — | Pending fix |

## Regression selection

| Change area | Regression cases | Reason |
| --- | --- | --- |
| Login / registration | REG-01–06, AUTH-01–06, SESS-01–02 | Authentication and session impact |
| Account creation | ACC-01–05, XFER-01, HIST-01 | New accounts should be usable and visible |
| Transfer validation | XFER-01–10, ACC-01, HIST-01–03 | Protect balance and transaction integrity |
| Bill payment | BILL-01–06, ACC-01, HIST-01 | Check availability of correct payment record |
| Profile update | PROF-01–02, AUTH-01, SESS-01 | Contact details must persist without affecting login |

## Regression record
For each selected test case, record actual result, Pass/Fail/Blocked and evidence in the execution log. If a new issue appears, raise a separate defect and link the affected change.

Retesting proves a particular fix works; regression looks for unintended effects elsewhere.
