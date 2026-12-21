# Defect reporting and tracking

Use GitHub Issues to maintain an actual defect record. Search for duplicates before raising a new issue.

## Bug report format

**Title:** [Module] Short description of the issue

- Defect ID:
- Linked test case / requirement:
- Environment, browser version and build:
- Precondition and non-sensitive test data:
- Steps to reproduce:
  1. 
  2. 
  3. 
- Expected result:
- Actual result:
- Reproducibility (attempts / failures):
- Severity:
- Priority (proposed):
- Evidence: screenshot or recording, with personal information removed
- Status: New

## Severity and priority
| Severity | Meaning |
| --- | --- |
| Critical | Core transaction integrity compromised or essential banking workflow unavailable |
| High | Important functional flow fails; no reasonable workaround |
| Medium | Partial functionality fails or workaround exists |
| Low | Cosmetic or minor usability issue |

Priority is the urgency of fixing an issue, not its impact. Propose P1, P2 or P3 based on impact, frequency and business risk; record any triage decision.

## Lifecycle
New → Triaged → Assigned → In Progress → Fixed → Ready for Retest

- Retest passes: Closed, after relevant regression checks.
- Retest fails: Reopened, with fresh evidence and the build tested.
- Duplicate, rejected or deferred: record reason and reference.

For a public demo, a developer may not be available. Leave a confirmed defect open unless an actual fix is provided. Never label a planned scenario as an observed defect.

## Defect log
| ID | Test case | Summary | Severity | Priority | Status | Evidence | Retest |
| --- | --- | --- | --- | --- | --- | --- | --- |
| — | — | No defects recorded yet | — | — | — | — | — |
