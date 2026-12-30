# SRBMPR | COUNTRY 001 — USA — Recorded time and outcomes

**30 December 2026 | Retrospective data integrity research**  
**Siyab Raheman — Founder & Framework Developer**  
**Raziya Raheman — Co-Founder & Time Researcher**

Two different source datasets, kept separate throughout. This is a research evidence register, not a medical alert, diagnosis, treatment rule, or prediction.

## A. CARES: Ten closed calendar years, 2016–2025

[Original report index](https://mycares.net/sitepages/data.jsp) · [Source CSV and SHA-256 receipts](annual-registry.csv) · [Diagram](survival-diagram.svg)

![Published survival to hospital discharge](survival-diagram.svg)

| Calendar year | Reported eligible non-traumatic OHCA cases | Admitted | Discharged alive | Published survival % |
|---:|---:|---:|---:|---:|
| [2016](https://mycares.net/sitepages/uploads/2017/2016%20Non-Traumatic%20National%20Summary%20Report.pdf) | 61,647 | 17,803 | 6,670 | 10.8 |
| [2017](https://mycares.net/sitepages/uploads/2018/2017%20Non-Traumatic%20National%20Summary%20Report.pdf) | 76,215 | 21,414 | 7,949 | 10.4 |
| [2018](https://mycares.net/sitepages/uploads/2019/2018%20Non-Traumatic%20National%20Summary%20Report.pdf) | 81,864 | 23,083 | 8,490 | 10.4 |
| [2019](https://mycares.net/sitepages/uploads/2020/2019%20Non-Traumatic%20National%20Summary%20Report.pdf) | 100,956 | 28,188 | 10,641 | 10.5 |
| [2020](https://mycares.net/sitepages/uploads/2021/2020%20Non-Traumatic%20National%20Summary%20Report.pdf) | 127,376 | 30,608 | 11,419 | 9.0 |
| [2021](https://mycares.net/sitepages/uploads/2022/2021%20Non-Traumatic%20National%20Summary%20Report.pdf) | 146,924 | 36,294 | 13,403 | 9.1 |
| [2022](https://mycares.net/sitepages/uploads/2023/2022%20Non-Traumatic%20National%20Summary%20Report.pdf) | 147,736 | 36,782 | 13,794 | 9.3 |
| [2023](https://mycares.net/sitepages/uploads/2024/2023%20National%20Non-Traumatic%20CARES%20Summary%20Report.pdf) | 139,822 | 36,492 | 14,300 | 10.2 |
| [2024](https://mycares.net/sitepages/uploads/2025/CARES%202024%20Non-Traumatic%20National%20Summary%20Report%20.pdf) | 137,119 | 35,181 | 14,390 | 10.5 |
| [2025](https://mycares.net/sitepages/uploads/2026/CARES%202025%20Non-Traumatic%20National%20Summary%20Report.pdf) | 140,427 | 35,588 | 14,768 | 10.5 |

Total reported eligible registry cases 1,160,086; admitted 301,433; discharged alive 115,824. Ten original PDF files downloaded and the named count fields independently extracted. The percentage is recomputed as discharged alive / reported eligible cases × 100, retaining the published rounded percentage.

This is participating U.S. CARES registry coverage, not a complete census, unique-person count or explanation of cause. Coverage and case mix change. No closed 2026 annual report or authenticated live data is provided.

## B. MIMIC-IV Clinical Database Demo v2.2: 100 de-identified patients, Boston, USA

[Original source and downloadable data](https://physionet.org/content/mimic-iv-demo/2.2/) · [DOI 10.13026/dp1f-ex47](https://doi.org/10.13026/dp1f-ex47) · [original source checksums](https://physionet.org/files/mimic-iv-demo/2.2/SHA256SUMS.txt).

Johnson et al. (2023), PhysioNet, Open Data Commons ODbL 1.0. This is a separately selected dataset, **not** a subset of CARES and not a cardiac-arrest-specific cohort. Source calendar dates are shifted. No cross-patient time alignment is justified.

| Verified source-derived measurement | Count |
|---|---:|
| Patients | 100 |
| Admissions | 275 |
| ICU stays | 140 |
| ICU procedure records | 1,468 |
| Chart event rows | 668,862 |
| Numeric heart rate observations (item 220045) | 13,913 |
| Populated one-hour windows, grouped separately by patient/admission/ICU stay | 12,033 |
| Hospital admissions with documented death time | 15 |
| Negative admission durations | 0 |
| Recorded death timestamp after recorded discharge | 4 |

Observed timestamp differences for the four flagged admissions: 20h50m, 22h20m, 22h50m, 23h07m. These are documentation flags, not established mistakes in care or causation. All source timestamps remain as supplied; no missing observations are interpolated. The per-hour first/max/min/last recorded BPM are descriptive summaries only, not continuous ECG. Original dataset is available from the licensed repository; patient-level records are not republished in this public summary.

## C. Questions for independent clinicians and researchers

1. Can the original source clocks, definitions, time precision, and monitoring gaps be independently audited?
2. What administrative or device recording practices explain apparent timestamp boundary differences?
3. Does prespecified provenance auditing detect more independently verified inconsistencies than conventional auditing at the same false-positive rate?
4. What qualified institutional, ethics and data-access pathway supports a fair evaluation?

A result no better than the comparison method would not support added value. The data-integrity checks do not establish SRBMPR clinical validity or a biological clock that determines death.

## الملخص العربي

تم التحقق من عشرة تقارير سنوية أصلية لسجل CARES في الولايات المتحدة من 2016 إلى 2025. بلغ مجموع الحالات المؤهلة المسجلة 1,160,086، وخرج 115,824 على قيد الحياة. هذه إحصاءات السجل وليست تعداداً لكل السكان.

وبشكل منفصل، تم التحقق من 100 سجل لمريض منزوع الهوية في النسخة التجريبية العامة من MIMIC-IV: 275 دخولاً إلى المستشفى، و140 إقامة في العناية المركزة، و13,913 قياساً رقمياً لمعدل ضربات القلب. توجد أربع فروق زمنية بين وقت الخروج المسجل ووقت الوفاة المسجل، وهي مسائل توثيق للمراجعة وليست دليلاً على خطأ طبي. لا يجوز دمج المجموعتين أو اختلاق البيانات المفقودة أو تفسير التواريخ المزاحة كتوقيت حقيقي. لا توجد ادعاءات بتنبؤ الوفاة أو تحديد توقيت العلاج. نطلب مراجعة علمية مستقلة والتعاون مع المتخصصين.

**SRBMPR / SRB-256 — WHO VALIDATES THE VALIDATOR?**
