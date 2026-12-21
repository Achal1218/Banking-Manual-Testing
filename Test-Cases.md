# Manual test cases

Use fresh demo state for each case. These are manual replay instructions; recorded results are from the logic harness.

| Case ID | Requirement | Scenario | Test data | Steps | Expected result | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| AUTH-01 | R01 | Valid login | qa.demo / Demo123! | Enter valid credentials and submit | Welcome; overview is displayed | High |
| AUTH-02 | R01 | Wrong password | ["qa.demo","wrong"] | Enter specified credentials; submit | Invalid credentials; user remains signed out | High |
| AUTH-03 | R01 | Unknown user | ["unknown","Demo123!"] | Enter specified credentials; submit | Invalid credentials; user remains signed out | High |
| AUTH-04 | R01 | Blank username | ["","Demo123!"] | Enter specified credentials; submit | Invalid credentials; user remains signed out | High |
| AUTH-05 | R01 | Blank password | ["qa.demo",""] | Enter specified credentials; submit | Invalid credentials; user remains signed out | High |
| ACC-01 | R02 | Opening balances | Fresh demo | Sign in; Overview | Checking $1,000; Savings $500 | High |
| ACC-02 | R02 | Empty history | Fresh demo | Sign in and open History | No matching transactions | Medium |
| XFER-01 | R03 | Normal transfer | 10 Checking → Savings | Sign in; select accounts; enter amount; submit; inspect balances/history | Success; Checking 990 and Savings 510; one transfer | High |
| XFER-02 | R03 | Minimum cent | 0.01 Checking → Savings | Sign in; select accounts; enter amount; submit; inspect balances/history | Success; Checking 999.99 and Savings 500.01; one transfer | High |
| XFER-03 | R03 | Full balance | 1000 Checking → Savings | Sign in; select accounts; enter amount; submit; inspect balances/history | Success; Checking 0 and Savings 1500; one transfer | High |
| XFER-04 | R03 | Reverse transfer | 25 Savings → Checking | Sign in; select accounts; enter amount; submit; inspect balances/history | Success; Checking 1025 and Savings 475; one transfer | High |
| XFER-05 | R04 | Zero | 0 | Sign in; submit specified transfer; review balances/history | Enter a positive amount with up to two decimal places. Balances unchanged; no transaction | High |
| XFER-06 | R04 | Negative | -10 | Sign in; submit specified transfer; review balances/history | Enter a positive amount with up to two decimal places. Balances unchanged; no transaction | High |
| XFER-07 | R04 | Blank | (blank) | Sign in; submit specified transfer; review balances/history | Enter a positive amount with up to two decimal places. Balances unchanged; no transaction | High |
| XFER-08 | R04 | Non-numeric | abc | Sign in; submit specified transfer; review balances/history | Enter a positive amount with up to two decimal places. Balances unchanged; no transaction | High |
| XFER-09 | R04 | Three decimals | 1.001 | Sign in; submit specified transfer; review balances/history | Enter a positive amount with up to two decimal places. Balances unchanged; no transaction | High |
| XFER-10 | R04 | Above balance | 1000.01 | Sign in; submit specified transfer; review balances/history | Insufficient funds. Balances unchanged; no transaction | High |
| XFER-11 | R04 | Same account | 5 | Sign in; submit specified transfer; review balances/history | Choose different accounts. Balances unchanged; no transaction | High |
| BILL-01 | R05 | Valid bill payment | Demo Utilities; 12345/12345; $10 | Sign in; enter bill details; submit; inspect balance/history | Payment accepted; Checking $990; one bill record | High |
| BILL-02 | R06 | Mismatched confirmation | {"confirm":"54321"} | Sign in; enter otherwise valid bill details with specified input; submit; inspect balance/history | Account numbers do not match. No payment posted | High |
| BILL-03 | R06 | Missing payee | {"payee":""} | Sign in; enter otherwise valid bill details with specified input; submit; inspect balance/history | Enter valid payee details. No payment posted | High |
| BILL-04 | R06 | Non-numeric account | {"number":"ABCD","confirm":"ABCD"} | Sign in; enter otherwise valid bill details with specified input; submit; inspect balance/history | Enter valid payee details. No payment posted | High |
| BILL-05 | R06 | Zero amount | {"amount":"0"} | Sign in; enter otherwise valid bill details with specified input; submit; inspect balance/history | Enter a positive amount with up to two decimal places. No payment posted | High |
| BILL-06 | R06 | Negative amount | {"amount":"-5"} | Sign in; enter otherwise valid bill details with specified input; submit; inspect balance/history | Enter a positive amount with up to two decimal places. No payment posted | High |
| BILL-07 | R06 | Insufficient funds | {"amount":"1000.01"} | Sign in; enter otherwise valid bill details with specified input; submit; inspect balance/history | Insufficient funds. No payment posted | High |
| BILL-08 | R06 | Blank amount | {"amount":""} | Sign in; enter otherwise valid bill details with specified input; submit; inspect balance/history | Enter a positive amount with up to two decimal places. No payment posted | High |
| HIST-01 | R07 | Filter All | One transfer and one bill | Complete both transactions; History; select All | 2 matching transaction(s) | Medium |
| HIST-02 | R07 | Filter Transfer | One transfer and one bill | Complete both transactions; History; select Transfer | 1 matching transaction(s) | Medium |
| HIST-03 | R07 | Filter Bill payment | One transfer and one bill | Complete both transactions; History; select Bill payment | 1 matching transaction(s) | Medium |
| HIST-04 | R07 | Empty filter | One transfer only | Transfer 10; History; filter Bill payment | No matching records | Medium |
| PROF-01 | R08 | Valid profile update | Alex Test; 5551234 | Sign in; Profile; update name and phone; Save; revisit | Both fields persist in session | Medium |
| PROF-02 | R08 | Blank name | ["","5550100"] | Sign in; Profile; submit specified details | Validation; original profile remains | Medium |
| PROF-03 | R08 | Invalid phone | ["Demo Customer","abc"] | Sign in; Profile; submit specified details | Validation; original profile remains | Medium |
| SESS-01 | R09 | Logout | Authenticated user | Click logout | Sign-in screen; account controls hidden | High |
| SESS-02 | R09 | Reset demo | A completed transfer | Reset; sign in again | Initial balances; no transaction | Medium |
