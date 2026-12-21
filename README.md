# Finch Bank – Manual QA Testing

A self-contained banking QA practice project covering the full defect lifecycle, from requirement analysis and test design to bug reporting, fixing, retesting and regression.

## Demo application

[Open the demo on GitHub Pages](https://achal1218.github.io/Banking-Manual-Testing/) (verified live), or download and open [index.html](index.html) in a browser. No server or database is required.

- **Username:** `qa.demo`
- **Password:** `Demo123!`
- **Build 1.0:** intentionally includes two known defects for training.
- **Build 1.1:** contains the fixes and is the default when opening the app.
- **Reset demo:** restores the starting balances and clears transactions.

This is a fully simulated app. No real money, banking accounts, real credentials or personal information are used. All changes are in memory and reset on reload.

## Quality results

| Check | Build 1.0 | Build 1.1 |
| --- | ---: | ---: |
| Cases checked | 35 | 35 |
| Passed | 33 | 35 |
| Failed | 2 | 0 |
| Pass rate | 94.3% | 100% |

These are actual results from a local JavaScript logic test harness running the app's original form handlers with a minimal simulated DOM. The two defects were also reproduced and retested through interactive Chrome browser checks. Valid transfer and bill payment regression checks passed in the browser. See [browser screenshots and evidence](Browser-Evidence.md). These are training results, not production release approval.

## Project documentation

| File | Purpose |
| --- | --- |
| [Test Plan](Test-Plan.md) | Scope, requirements, test data, risks |
| [Test Cases](Test-Cases.md) | 35 steps-based manual checks |
| [RTM](RTM.md) | Requirement coverage and results |
| [Defect Tracking](Defect-Tracking.md) | Observed seeded defects and evidence |
| [Retesting & Regression](Retesting-and-Regression.md) | Fix verification and impact analysis |
| [Test Execution](Test-Execution.md) | Run results, metrics, closure decision |
| [Raw evidence](execution.json) | Actual messages, balances and transaction records |
| [Browser evidence](Browser-Evidence.md) | Actual defect, retest and regression screenshots |

## Reproduce

Open build 1.0, follow a failing test case, switch to build 1.1, and repeat the same steps. For independent repeatable logic verification, run `node verify-logic.cjs` (no dependencies). For real browser replay, install Node.js and run `npm install`, `npx playwright install chromium`, then `npm run test:browser`. Browser replay is separate from the recorded logic results.

The implementation is a training sandbox, not a production banking system. Login is fictional, and no data is transmitted. 
