# SRBMPR | SRB TIME — Surgery duration and observation scale
**Siyab Raheman — Founder & Framework Developer**  
**Raziya Raheman — Co-Founder & Time Researcher**  
**Stamp:** SRB-SURG-TIME-2026-12-31

[Diagram](SRB-TIME-SURGERY-WINDOWS.svg) · [Aggregate results](SURGERY-WINDOW-RESULTS.json) · [Reproduction script](surgery_window_audit.py)

## Method
Read original VitalDB clinical_data.csv, subtract opstart from opend for each unique case, retain missing or invalid times without filling values, and tally disjoint intervals. Reconciled the source start/end fields against the existing SRB register: 6,388/6,388 exact text-field matches. All 6,388 recorded durations were positive, no missing. Source SHA-256: 7d6edb471e5eee3fde75e417084240c97bdbf6eff41cbd61e5dace44f1585ecf.

## Observation results
Minimum 85 seconds; median 6,600 seconds; maximum 57,300 seconds. Case counts:
| Observed elapsed duration | Cases |
|---|---:|
| ≤3 minutes | 3 |
| >3–9 minutes | 9 |
| >9 minutes–1 hour | 1,688 |
| >1–3 hours | 2,973 |
| >3–6 hours | 1,492 |
| >6–9 hours | 202 |
| >9 hours | 21 |
| **Total** | **6,388** |

The time scale describes documented operation length. It is not a recommendation for surgery scheduling or duration. LEFT and RIGHT sequence families, if assessed in subsequent research, must be kept separate and measured from their own observed events. This audit does not test such sequences, determine medical outcomes, prove causation, or identify the correct time to operate.

Source: [VitalDB v1.0.0](https://physionet.org/content/vitaldb/1.0.0/). Obtain the clinical metadata from the original public dataset (subject to its terms) and run `python surgery_window_audit.py clinical_data.csv`. No individual clinical records are republished.
