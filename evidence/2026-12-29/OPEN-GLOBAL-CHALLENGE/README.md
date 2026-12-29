# Open Global Science Challenge — evidence and review guide

Siyab Raheman — Founder & Framework Developer  
Raziya Raheman — Co-Founder & Time Researcher

29 December 2026 | SRB-256 / SRBMPR | Independent research invitation

## The challenge

Test the original record, clock, unit, sequence, calculation and missing observations. Show the exact record where a result holds or fails. Please return a reproducible counterexample or a corrected method. I will examine the evidence and incorporate a supported correction. I invite questions and independent replication across finance, banking, real estate, medicine, mathematics, computing and social science.

The proposed degree and examination are a research and curriculum proposal. No government accreditation, clinical approval or universal timing rule is claimed. Clinical care must remain with qualified clinicians using established evidence and local rules.

## Financial evidence

The SEC September–November 2026 Form 13F data set contains 8,998 filings for the 30 September 2026 report period, covering 8,881 distinct CIKs and 3,683,657 information-table rows in this filter. Comparing each filing's table count and value sum with its summary gives 8,658 matches and 340 differences. Amendments are separate and may overlap. These are reported holdings, not trades or a measurement of every bank worldwide.

The selected-originals.csv register compares 25 selected filing accessions to separately downloaded original ZIPs. Twenty match the XML cover, XML table and flattened values under the stated checks. Five require review. All 25 original table counts and sums matched their flattened counterparts. The five cover-versus-table differences are retained in the CSV, including a one-dollar difference in each of two Wellington filings. Selection is not a random sample. A difference alone does not establish its cause or wrongdoing.

BlackRock original ZIP SHA-256
43d6f2a6759b5d0502d164e1beeee41d568e30c2bf99733e75d5447db5b100ae

BlackRock XML table 50,911 rows, USD 6,791,591,104,981. Cover difference USD 0.

- [Original BlackRock filing ZIP](https://www.sec.gov/Archives/edgar/data/2012383/000201238326003985/0002012383-26-003985.zip)
- [SEC 13F data sets](https://www.sec.gov/data-research/sec-markets-data/form-13f-data-sets)
- [Exact data set ZIP](https://www.sec.gov/files/datastandardsinnovation/data/form-13f-data-sets/01sep2026-30nov2026_form13f.zip)

Data set SHA-256
868ed5ea0a7d18a0077ed0402e3d4ec33ed46a022b1bfa19dad7e6931adbcffc

Download the two ZIPs from the links and run Python 3 in this directory.

    python3 verify_13f.py dataset.zip blackrock.zip

The script prints hashes, counts and totals. The CSV records individual original ZIP hashes and source URLs. For each original, inspect the XML element whose root is informationTable and compare its infoTable count and value sum to the primary_doc.xml summary. The SEC notes its flattened data may contain extraction errors and is not a substitute for the filings.

## Clinical and biological observations

The prior [public evidence](https://github.com/siyab786786-afk/Siyab-Raheman-G-A/tree/cdbb890d25191111cc735117503885a33e0baada/evidence/2026-12-29/SRB256-CODED-VISUAL-EVIDENCE) and [VitalDB](https://physionet.org/content/vitaldb/1.0.0/) give context. In the archived VitalDB ledger, 6,335 of 6,388 recorded operation intervals were fully inside the recorded anesthesia interval. Fifty-three were not, including one nonpositive anesthesia duration. Deidentified offsets and charting precision limit interpretation. These are record-order discrepancies. No harm, cardiac-surgery timing rule or benefit was established.

The archived fetal ECG annotation replay has 5 recordings, 3,191 markers and 3,186 within-record intervals. [Original PhysioNet source](https://physionet.org/content/adfecgdb/1.0.0/). Annotations are not independent waveform detection or a diagnosis.

The cell-source metadata audit has 234 sequencing runs and 204 sample IDs from mouse projects PRJNA554729 and PRJNA655981. The 20,186,198,167 count is sequencing reads, not cells. Collection times and treatment effects were not established. [Original paper](https://pubmed.ncbi.nlm.nih.gov/36638792/).

## Thirty proposed teaching and testing examples

Each row connects an observed behaviour to a method. These examples are open to revision and have not been clinically validated.

| No. | Behaviour | Proposed method |
|---|---|---|
| 01 | Event origin | Audit source and reference clock |
| 02 | Event order | Reconcile timestamp sequences |
| 03 | Level change | Compare values in common units |
| 04 | Sampling cadence | Measure intervals and coverage |
| 05 | Event frequency | Count events per exposure time |
| 06 | Duration | Subtract observed start from end |
| 07 | Variability | Calculate quantiles and IQR |
| 08 | Rate of change | Calculate finite differences |
| 09 | Direction | Estimate signed slope on a fixed interval |
| 10 | State change | Estimate a transition matrix |
| 11 | Recurrence | Test lagged autocorrelation |
| 12 | Boundary contact | Prespecify touch and crossing rules |
| 13 | Lead or lag | Compare predeclared lagged signals |
| 14 | Synchrony | Compare clocks with stated tolerance |
| 15 | Missing events | Keep a missingness ledger |
| 16 | Measurement drift | Compare against calibration references |
| 17 | Repeated observations | Analyse within-person changes |
| 18 | Beat interval | Calculate elapsed ECG R-R intervals |
| 19 | Pulse discrepancy | Compare paired ECG and peripheral pulse |
| 20 | Procedure stages | Audit recorded stage boundaries |
| 21 | Follow-up | Record censoring and observation time |
| 22 | Group differences | Compare defined strata |
| 23 | Exposure and outcome | Record confounders and test sensitivity |
| 24 | Price structure | Construct OHLC from ordered source events |
| 25 | Time aggregation | Reconcile nested time windows |
| 26 | Holdings changes | Compare dated filings and amendments |
| 27 | Financial exposure | Evaluate stated loss scenarios |
| 28 | Generalisation | Test on later held-out periods |
| 29 | Classification error | Report confusion and calibration |
| 30 | Reproducibility | Hash sources and independently recompute |

## Questions for institutions

- What clock, unit, sampling interval and uncertainty do you use for each decision?
- In clinical care, what patient-specific observations and established criteria inform timing, and how are exceptions recorded? No intervention is proposed from this retrospective audit.
- Which independent reference, outcome and blinded test would demonstrate a useful improvement or refute this method?
- For education authorities in the UAE, England, the United States, Canada and elsewhere, which institution or regulator could review a proposed interdisciplinary degree and examination? What accreditation and entry requirements apply?
- For banks and real-estate institutions, which raw records, version histories and reporting timestamps can an independent reviewer inspect lawfully?

Please reply with the source, record identifier, timestamp basis, calculation, result and missing information. Protect patient and customer confidentiality. Any prospective clinical study requires appropriate oversight and approvals.
