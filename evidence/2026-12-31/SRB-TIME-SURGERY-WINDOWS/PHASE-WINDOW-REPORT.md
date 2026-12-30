# SRBMPR | SRB TIME — One phase, one recorded interval

**Siyab Raheman — Founder & Framework Developer**  
**Raziya Raheman — Co-Founder & Time Researcher**  
**Stamp: SRB-PHASE-2026-12-31**

Source: [VitalDB v1.0.0](https://physionet.org/content/vitaldb/1.0.0/) clinical metadata. Each of 6,388 source cases has three separate documented intervals. They are not 19,164 separate patients.

| Source-recorded component | Opening field | Closing field | Positive durations | Median observed duration |
|---|---|---|---:|---:|
| Case observation | casestart | caseend | 6,388 | 2h 45m 24.5s |
| Anesthesia | anestart | aneend | 6,387 | 2h 55m |
| Operation | opstart | opend | 6,388 | 1h 50m |

**19,164 distinct phase IDs**, retaining each of the six original time fields within its source case. A negative time can denote a documented event before case zero. The phases can overlap and their durations must not be added as if sequential.

One anesthesia interval has a non-positive duration and an implausibly large negative end value; it remains unaltered and is flagged for source-data clarification. 2,037 anesthesia ends lie after the source case end; 53 operation ends lie after the recorded anesthesia end (including potentially invalid source records). No operation lies outside the recorded case interval, and none starts before recorded anesthesia start. These findings are comparisons of recorded fields; timing definitions and source completeness require clarification. They are **not proof of clinical error, negligence or causation**.

Original source SHA-256: `7d6edb471e5eee3fde75e417084240c97bdbf6eff41cbd61e5dace44f1585ecf`.

[Aggregate results](PHASE-WINDOW-SUMMARY.json) · [Reproduction script](phase_window_register.py).
Run `python phase_window_register.py clinical_data.csv` with the official source data obtained under applicable terms. Local private phase ledger generation is optional; no row-level records are published here.

Individual organ-level times (heart/eye/kidney/other body parts), birth times, treatment timings, and exact wall-clock dates are not supplied by these six fields. No such values are invented. The intervals describe recorded events; they do not determine an appropriate procedure duration or timing. Clinical decisions remain with qualified clinicians.
