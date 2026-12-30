#!/usr/bin/env python3
"""Public aggregate duration check, based on VitalDB clinical_data.csv.
Usage: python surgery_window_audit.py clinical_data.csv
No clinical recommended duration; only recorded elapsed seconds.
"""
import csv,sys,hashlib,statistics,math,json
from pathlib import Path

p=Path(sys.argv[1]); rows=list(csv.DictReader(p.open(encoding='utf-8-sig'))); d=[]; missing=0; invalid=0
for r in rows:
    try: a,b=float(r['opstart']),float(r['opend'])
    except (ValueError,TypeError): missing+=1;continue
    if not (math.isfinite(a) and math.isfinite(b)): missing+=1;continue
    if b<=a: invalid+=1;continue
    d.append(b-a)
limits=[60,180,360,540,3600,10800,21600,32400]
result={'source':'https://physionet.org/content/vitaldb/1.0.0/','original_source_sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'source_rows':len(rows),'unique_case_ids':len({r['caseid'] for r in rows}),'valid_positive_durations':len(d),'missing_durations':missing,'nonpositive_durations':invalid,'minimum_seconds':min(d),'median_seconds':statistics.median(d),'maximum_seconds':max(d),'cumulative_duration_leq_seconds':{str(x):sum(t<=x for t in d) for x in limits},'over_9_hours':sum(t>32400 for t in d),'interpretation':'Recorded procedure start/end difference; not a treatment recommendation, target duration, cause of outcome, or proof of clinical error.'}
print(json.dumps(result,indent=2,sort_keys=True))
