# Test execution and closure report

**Method:** Node.js VM with minimal DOM adapter executing the original script and invoking form handlers. Not a full browser run.

**Run date (UTC):** 2026-12-21T14:00:41.681Z  
**Runtime:** Node.js v24.24.0

| Metric | Build 1.0 | Build 1.1 |
| --- | ---: | ---: |
| Planned | 35 | 35 |
| Executed | 35 | 35 |
| Passed | 33 | 35 |
| Failed | 2 | 0 |
| Pass rate | 94.3% | 100% |

## Case-level results

| Case | Scenario | Build 1.0 | Build 1.1 | Observation |
| --- | --- | --- | --- | --- |
| AUTH-01 | Valid login | Pass | Pass | Assertions matched on both builds. |
| AUTH-02 | Wrong password | Pass | Pass | Assertions matched on both builds. |
| AUTH-03 | Unknown user | Pass | Pass | Assertions matched on both builds. |
| AUTH-04 | Blank username | Pass | Pass | Assertions matched on both builds. |
| AUTH-05 | Blank password | Pass | Pass | Assertions matched on both builds. |
| ACC-01 | Opening balances | Pass | Pass | Assertions matched on both builds. |
| ACC-02 | Empty history | Pass | Pass | Assertions matched on both builds. |
| XFER-01 | Normal transfer | Pass | Pass | Assertions matched on both builds. |
| XFER-02 | Minimum cent | Pass | Pass | Assertions matched on both builds. |
| XFER-03 | Full balance | Pass | Pass | Assertions matched on both builds. |
| XFER-04 | Reverse transfer | Pass | Pass | Assertions matched on both builds. |
| XFER-05 | Zero | Pass | Pass | Assertions matched on both builds. |
| XFER-06 | Negative | Fail | Pass | 1.0 accepted -10; 1.1 rejected; BUG-001 |
| XFER-07 | Blank | Pass | Pass | Assertions matched on both builds. |
| XFER-08 | Non-numeric | Pass | Pass | Assertions matched on both builds. |
| XFER-09 | Three decimals | Pass | Pass | Assertions matched on both builds. |
| XFER-10 | Above balance | Pass | Pass | Assertions matched on both builds. |
| XFER-11 | Same account | Pass | Pass | Assertions matched on both builds. |
| BILL-01 | Valid bill payment | Pass | Pass | Assertions matched on both builds. |
| BILL-02 | Mismatched confirmation | Fail | Pass | 1.0 accepted mismatch; 1.1 rejected; BUG-002 |
| BILL-03 | Missing payee | Pass | Pass | Assertions matched on both builds. |
| BILL-04 | Non-numeric account | Pass | Pass | Assertions matched on both builds. |
| BILL-05 | Zero amount | Pass | Pass | Assertions matched on both builds. |
| BILL-06 | Negative amount | Pass | Pass | Assertions matched on both builds. |
| BILL-07 | Insufficient funds | Pass | Pass | Assertions matched on both builds. |
| BILL-08 | Blank amount | Pass | Pass | Assertions matched on both builds. |
| HIST-01 | Filter All | Pass | Pass | Assertions matched on both builds. |
| HIST-02 | Filter Transfer | Pass | Pass | Assertions matched on both builds. |
| HIST-03 | Filter Bill payment | Pass | Pass | Assertions matched on both builds. |
| HIST-04 | Empty filter | Pass | Pass | Assertions matched on both builds. |
| PROF-01 | Valid profile update | Pass | Pass | Assertions matched on both builds. |
| PROF-02 | Blank name | Pass | Pass | Assertions matched on both builds. |
| PROF-03 | Invalid phone | Pass | Pass | Assertions matched on both builds. |
| SESS-01 | Logout | Pass | Pass | Assertions matched on both builds. |
| SESS-02 | Reset demo | Pass | Pass | Assertions matched on both builds. |

## Conclusion

70 checks were executed across two builds. The two failing baseline cases passed on the fixed build; all 35 fixed-build checks passed. Raw messages, balances and transaction states are available in [execution.json](execution.json). This is a training-quality logic run, not a full visual browser test or real banking release sign-off.

## Interactive browser verification

Both baseline defects were independently reproduced on the deployed GitHub Pages app and passed targeted retesting on build 1.1. Normal $10 transfer and $10 bill payment regression checks also passed. See [Browser Evidence](Browser-Evidence.md) for the observed balances, results and screenshots. The remaining cases were executed at handler/state level only.
