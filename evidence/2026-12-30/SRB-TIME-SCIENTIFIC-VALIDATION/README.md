# SRBMPR | SRB TIME
## Independent temporal-provenance validation: cardiac surgery-associated AKI and ischemic heart disease ECGs

**Siyab Raheman — Founder & Framework Developer**  
**Raziya Raheman — Co-Founder & Time Researcher**  
**Evidence stamp:** SRB-TIME-2026-12-30-CLINICAL-VALIDATION-01 · Version 1 · 30 December 2026 (GST)

**Research-only technical report; not peer reviewed.** Two distinct source cohorts are evaluated separately. The work tests source-record integrity and temporal observability, not the ability to diagnose, predict death, prolong life, or choose surgical timing.

## Study 1 — Cardiac surgery-associated acute kidney injury
### Abstract
**Background:** Models predicting acute kidney injury after cardiac surgery depend on the availability of each measured predictor by the intended prediction instant.  
**Objective:** Independently review the reproducibility and observation-window provenance of a recent systematic review and one included open-data source study.  
**Methods:** Reconciled the original 2026 Aftab et al. article (coauthored by Prof. Lim Soo Kun), supplement and 2025 Xu et al. public supporting CSVs. Recounted cohorts, risk categories and available fields; checked published window and geographic descriptions.  
**Results:** 45 studies, 81 training model estimates, 162 validation estimates, 20 high-risk, 13 unclear, 12 low-risk study classifications match the supplement. All three Xu tables have 1,304 rows each, each with 916 development / 388 validation and 1,028 AKI / 276 non-AKI labels. 1,304 heart-rate summaries range from 49.5 to 114.8333359 bpm. No patient-level clinical event timestamps, usable patient linkage key or explicitly named age predictor were present in the CSVs.  
**Conclusion:** Selected aggregate evidence is reproducible. Individual temporal eligibility, exact event chronology and complete final model replication are not established.

### Results table
| SRB evidence ID | Original source measure | Result | Time status |
|---|---|---|---|
| SRB-REV-01 | Included studies | 45 matched | Study aggregate; no clinical event time |
| SRB-REV-02 | Reported surgery patients | 401,579 reported; not independently deduplicated | Aggregate |
| SRB-REV-03 | Training / validation estimates | 81 / 162 | Matched supplement |
| SRB-REV-04 | Pooled AUCs | 0.83 / 0.76 | Consistent with supplement; not full replication |
| SRB-REV-05 | PROBAST risk categories | 20 high, 13 unclear, 12 low | Matched |
| SRB-XU-01 | Q1 / Q2 / Q3 | 1,304 rows each; 3,912 summaries, not separate patients | No individual time |
| SRB-XU-02 | Cohort groups | 916 development / 388 validation | No individual time |
| SRB-XU-03 | AKI outcome | 1,028 AKI / 276 non-AKI | No individual ascertainment time |
| SRB-XU-04 | Q2 heart-rate field | 1,304 summary values | Not continuous beats |
| SRB-XU-05 | Q3 age field | No explicitly named age column among 36 fields | Missing input |

Meta-analysis heterogeneity is reported as 98.2% and 98.7% in training and validation; the supplementary certainty assessment labels all six pooled outcomes very low. These are reasons to test independently, not evidence of wrongdoing.

### Recorded time window
```
T0 − 48 hours                  T0                  T0 + 24 hours
     OPEN                 SURGERY REFERENCE             CLOSE
       |-------------------------|-------------------------|
            Declared laboratory extraction interval
```
The diagram reflects a stated interval, not a recovered individual event timeline. Q1 first, Q2 mean, Q3 maximum; source summaries cannot establish when individual laboratory samples or heart-rate measurements occurred.

### Reproducibility questions
| Evidence ID | Observation | Classification |
|---|---|---|
| SRB-XU-06 | A patient example says the postoperative INR is within 48 hours; stated extraction closes at +24 hours. An event within 48 hours could also be within 24. | Clarification required; not a proven violation |
| SRB-XU-07 | The final Q3 model lists age as a predictor; Q3 public CSV has no explicitly named age field. | Reproduction input unavailable |
| SRB-XU-08 | Review Table 1 lists China for Xu; source Methods describe Boston, USA clinical data. Author geography and cohort geography may be different definitions. | Clarify geography coding |
| SRB-REV-06 | Supplement Table S7 caption describes 162 estimates as training; main text identifies validation. | Documentary discrepancy; no allegation |

### Original sources
- [Aftab et al. (2026), BMC Medical Informatics and Decision Making](https://doi.org/10.1186/s12911-026-03358-8), published 3 March 2026.
- [Xu et al. (2025), PLOS ONE](https://doi.org/10.1371/journal.pone.0325151).
- [Xu supporting-data ZIP](https://journals.plos.org/plosone/article/file?id=10.1371/journal.pone.0325151.s006&type=supplementary).

## Study 2 — Ischemic heart disease: documented ECG observation windows
### Abstract
**Background:** [WHO's cause-of-death fact sheet](https://www.who.int/news-room/fact-sheets/detail/the-top-10-causes-of-death), updated 2 October 2026, estimates 9.5 million ischemic heart disease deaths in 2023 (16% globally).  
**Objective:** Test whether the observation structure of publicly available ECG records labeled with the myocardial infarction (MI) diagnostic superclass is recoverable from source data. This diagnostic label does not identify all ischemic heart disease or individual clinical outcomes.  
**Methods:** Downloaded PTB-XL v1.0.3 metadata and diagnostic-code table. Parsed source ECG codes, selected MI-class diagnostic codes, grouped by source participant and sorted recorded starts. Calculated adjacent intervals without modifying timestamps. Independently verified one MI-class recording at both published sampling rates against the WFDB headers.  
**Results:** 21,799 unique ECG records from 18,869 participants; 5,469 MI-labeled records from 4,670 participants, all with source recording times. 593 participants had repeat MI-labeled recordings, yielding 799 adjacent start intervals. All 24 lead-level data checksums and all 24 initial values matched headers for the sampled recording.  
**Conclusion:** Elapsed observation windows are recoverable. Calendar dates were shifted for privacy; neither illness onset, intervention time, nor death can be derived from these ECG starts.

### Observation intervals
| Evidence ID | At or below | Number of adjacent intervals (cumulative) |
|---|---:|---:|
| SRB-ECG-01 | 1, 3, 6, or 9 seconds | 0 |
| SRB-ECG-02 | 1 minute | 0 |
| SRB-ECG-03 | 3 minutes | 13 |
| SRB-ECG-04 | 6 minutes | 15 |
| SRB-ECG-05 | 9 minutes | 15 |
| SRB-ECG-06 | 1 hour | 17 |
| SRB-ECG-07 | 3 hours | 22 |
| SRB-ECG-08 | 6 hours | 26 |
| SRB-ECG-09 | 9 hours | 27 |
| SRB-ECG-10 | 24 hours | 80 |
| SRB-ECG-11 | 3 days | 201 |
| SRB-ECG-12 | 6 days | 329 |
| SRB-ECG-13 | 9 days | 420 |

Cumulative counts share the same denominator of 799 adjacent intervals. These are gaps between observed ECG starts, not continuous physiological monitoring.

### Waveform integrity — one source record at two resolutions
| Measure | 100 Hz | 500 Hz |
|---|---:|---:|
| Sample frames | 1,000 | 5,000 |
| Leads | 12 | 12 |
| Lead values | 12,000 | 60,000 |
| Native sampling interval | 10 ms | 2 ms |
| First sample | 0 s | 0 s |
| Last sample | 9.990 s | 9.998 s |
| Exclusive close | 10 s | 10 s |
| Checksums / initial-values matching | 12/12 each | 12/12 each |
Time bins at 1, 3, 6 and 9 seconds are defined within each recorded 10-second interval; no observed microsecond resolution. Opening is the recording reference, not biological genesis.

### Sources
- [PTB-XL v1.0.3, PhysioNet](https://physionet.org/content/ptb-xl/1.0.3/), [dataset DOI](https://doi.org/10.13026/kfzx-aw45), [original Scientific Data article](https://doi.org/10.1038/s41597-020-0495-6).
- [Source metadata CSV](https://physionet.org/files/ptb-xl/1.0.3/ptbxl_database.csv); [source annotation CSV](https://physionet.org/files/ptb-xl/1.0.3/scp_statements.csv).

## SRB TIME verification protocol
1. Assign a deterministic record ID, preserving all prior IDs when the source is unchanged. An evidence ID identifies an observation or source-derived check, not a person or financial asset.
2. Retain native clinical timestamp or elapsed seconds and measurement precision. A missing event time is null, never zero.
3. Separate native event time, documentation time, source-declared eligibility window, research run time and output receipt.
4. Flag measurements outside declared windows only if their actual event timestamps are available; otherwise report TIME_NOT_AVAILABLE.
5. Use independent datasets and independent reviewers; do not join unrelated participants.
6. Freeze methodology and compare against appropriate baselines on governed holdout data before claiming clinical prediction or performance.

### Evidence stamp and reproducibility
Public script `verify.py` uses only the three linked source CSV/ZIP downloads, and outputs aggregate JSON. Re-running reproduces the Xu source-table counts and PTB metadata counts listed here. The review-table counts were separately reconciled with the published supplement; the waveform test was separately executed. It generates a **private-only** optional 25,711-row local identifier ledger: all 3,912 existing Xu IDs reproduced and 21,799 new PTB ECG IDs generated. These are record IDs, not unique patients. No row-level data is included in this public release. The separate waveform test checks the first MI-labeled source recording selected by source order.

| File | SHA-256 |
|---|---|
| Original review PDF | dd31c39cb0733f3823f255dca937451e9a42b551d3de4bd2ed342ace6e2b1654 |
| Original review supplement | 2e1a701e04dbe9aa44c23d38c75d22bf220b67b3d2d0dfd8432ddf8fd7e49140 |
| Xu supporting-data ZIP | 1f3a6d70e620ed6b085212e66590a55e1245a01b5893ed30c3c9d7f36972f5d4 |
| PTB metadata | 7600de9c1b27d181d850b3c6038a35d7c3ddb6bb33b702e3a20252a6859d216b |
| PTB annotation table | ad05b0b1fcae83bb1230755ad9cfc7c96f303feddc08a4a9ad5bdc9ca63bac8f |
| Tested 100 Hz waveform | 8fbb29fe211d4fbfd718111c459efdcb6788bb5e9598a30961d98d54c7d490e7 |
| Tested 500 Hz waveform | 119d2eaf8e8aaa4a091f9f76523bf559691cfd8dd4d936cf724af1f630357233 |
| Aggregate verification code | 13f1d23e188a1a57ad39e188193215972d7c7d32880ec514be85a8345ba5b198 |
| Aggregate results JSON | 804edb1ffe624b173c09b59e97e4fc1d18197431681cb97ddebae6df15a7b7a5 |

```bash
python verify.py xu-source.zip ptbxl_database.csv scp_statements.csv
```

### Limitations and next study
This is a retrospective, independent data-provenance audit, not a replication of clinical prediction performance. No diagnosis, treatment, surgery timing, prognosis, mortality causation, biological lifespan or claim of clinical superiority follows from these results. A prospective clinical study needs an ethics-reviewed protocol, verified access to actual event timestamps, relevant clinical experts, predefined evaluation metrics, appropriate baselines and independently governed external cohorts. Request clarification from the original authors without alleging fault.

**Public evidence; independent scientific correction invited.**

