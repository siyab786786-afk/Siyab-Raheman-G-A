SRBMPR | VALIDATION 00001 | BLACKROCK Q3 2026
WHO VALIDATES THE VALIDATOR?
Siyab Raheman — Founder & Framework Developer
Raziya Raheman — Co-Founder & Time Researcher

SOURCE LINKS (SEC EDGAR)
1. Filing record: https://www.sec.gov/Archives/edgar/data/2012383/0002012383-26-003985-index.htm
2. Original downloadable filing ZIP: https://www.sec.gov/Archives/edgar/data/2012383/000201238326003985/0002012383-26-003985.zip
3. Report cover XML: https://www.sec.gov/Archives/edgar/data/2012383/000201238326003985/primary_doc.xml
4. Cover human-readable: https://www.sec.gov/Archives/edgar/data/2012383/000201238326003985/xslForm13F_X02/primary_doc.xml
5. Raw holdings information-table XML: https://www.sec.gov/Archives/edgar/data/2012383/000201238326003985/form13fInfoTable.xml
6. Complete submission text: https://www.sec.gov/Archives/edgar/data/2012383/000201238326003985/0002012383-26-003985.txt
7. Issuer filing history: https://www.sec.gov/edgar/browse/?CIK=2012383

WHAT WAS DONE
Downloaded the exact SEC ZIP, preserved its SHA-256 and validated all archive members. Parsed all 50,911 infoTable elements; preserved values (USD), quantity and units, issuer, class, CUSIP, put/call, manager/discretion, voting columns and original element position. Every CSV row contains the starting byte offset, byte length and SHA-256 of the exact raw XML element, not a recalculated trading record.
Grouped by issuer, class, CUSIP and put/call (not issuer alone). The source and aggregate values reconcile exactly: USD 6,791,591,104,981 (difference $0). 5,805 distinct groups. Top ten sum USD 2,078,808,810,533 (30.60856843% of reported total). The 10 chart numbers match to nearest 0.1 billion; all eight visible external-chart numbers match to nearest billion. The last two entries in that screenshot were not shown and cannot be compared from the screenshot.
Report period 30 September 2026; filed 13 November 2026; SEC displayed acceptance 15:52:08. The SEC filing is reported positions, not AUM, executed trades, a price target, or SEC certification of accuracy. Alphabet classes A and C are separate groups.

FILES
01-SEC-all-50911-rows.csv: all records, no sampling. Use CUSIP as text to preserve leading zeroes.
02-all-security-groups.csv: 5,805 grouped records, ranked by reported value.
03-top10-image-reconciliation.csv: exact figures and rounding comparison.
04-manager-register.csv: manager sequence and names as filed.
05-reconciliation.json: source hashes, totals and scope.
reproduce.py: standard-library Python, no dependencies. With the SEC ZIP in the same directory, run:
  python reproduce.py 0002012383-26-003985.zip derived
To independently check a row, read the original ZIP form13fInfoTable.xml member, slice bytes at its zero-based offset for the listed length, then calculate SHA-256; compare to the matching CSV row. Then independently parse/sum values and compare with the cover.
