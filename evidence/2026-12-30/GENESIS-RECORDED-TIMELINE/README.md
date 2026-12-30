# SRBMPR — Who validates the validator?
## Recorded observation, procedure entry and closure: an independent research question

![Recorded historical non-cardiac procedure timeline](recorded-timeline.svg)

**Research status: descriptive data integrity and chronology, not an established medical timing rule.**

In a public, anonymized VitalDB example (case 1, age 77), the beginning of the recording is represented as elapsed time zero. The operation was **non-cardiac surgery**, and the source records 5,455 numeric heart-rate samples.

| Recorded event | Relative time |
|---|---|
| Anesthesia start | −00:09:12 |
| Observation anchor | 00:00:00 |
| Procedure start (entry) | 00:27:48 |
| Procedure end (closure) | 02:52:48 |
| Anesthesia end | 03:00:48 |
| Last recorded heart-rate reading | 03:02:20.800 |
| Case recording end | 03:12:22 |

Recorded procedure duration: 02:25:00. Heart-rate range: 57–139 BPM. No in-hospital death recorded for this case. These relative timestamps are not wall-clock times or a biological origin.

### Age-stratified archive
The separate private research archive covers a complete index of 6,388 historical case records and 6,387 listed numeric heart-rate tracks. 103 complete original pulse-track files were downloaded: one sample for each of 85 available exact ages (5–89), ten infant recordings and eight cases with age top-coded as greater than 89. Exact ages 1–4 and 90–100 were not present in this source. These are different patients' short recordings, not continuous year-by-year life histories. No missing age has been filled with another patient's data.

### Independent review question
Can a research method that preserves age, observation origin, original time, measured values, event entry, event closure and subsequent recorded outcomes detect independently adjudicated data-quality problems beyond ordinary chronological plausibility checks?

The observation anchor is a recorded reference point. A recurring biological Genesis, an optimal incision or stopping time, a clinical restart rule, prevention of death and a shared market/biological mechanism have not been demonstrated. The existing WHO surgical safety checklist already describes safety checks around induction of anesthesia, incision and completion. No clinician should delay, stop or restart medical treatment on the basis of this exploratory diagram.

### Original source and integrity
- [Lee and Jung, VitalDB v1.0.0 (PhysioNet, CC BY 4.0)](https://doi.org/10.13026/czw8-9p62)
- [Original clinical data CSV](https://physionet.org/files/vitaldb/1.0.0/clinical_data.csv) SHA-256: `7d6edb471e5eee3fde75e417084240c97bdbf6eff41cbd61e5dace44f1585ecf`
- [Case 1 numeric heart-rate source track](https://api.vitaldb.net/6326f61f2b89f8afb550c102fd1b9c9e44249fe0) SHA-256 of original archived compressed bytes: `e6a6e75661a4c839892d8e7a5e97a2efe748cb754667a598307d03f3376a4dcd`
- [Original publication](https://doi.org/10.1038/s41597-022-01411-5)
- [WHO Surgical Safety Checklist](https://www.who.int/docs/default-source/patient-safety/9789241598590-eng-checklist.pdf)

SHA-256 checks file integrity, not clinical validity. We invite qualified independent reviewers to examine the source, critique the interpretation and provide evidence that supports or challenges the research question.

Siyab Raheman — Founder & Framework Developer  
Raziya Raheman — Co-Founder & Time Researcher  
SRBMPR / SRB-256
