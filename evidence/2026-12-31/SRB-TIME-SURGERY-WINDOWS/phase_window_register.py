#!/usr/bin/env python3
"""Audit source-recorded case, anesthesia and surgery intervals separately.
Run: python phase_window_register.py clinical_data.csv [--private-ledger phases.csv]
Source: VitalDB v1.0.0. No biological origin or clinical timing recommendation.
"""
import argparse,csv,hashlib,json,statistics,math
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('--private-ledger',type=Path);a=p.parse_args()
sha=hashlib.sha256(a.source.read_bytes()).hexdigest()
rows=list(csv.DictReader(a.source.open(encoding='utf-8-sig')))
phases={'CASE':('casestart','caseend'),'ANESTHESIA':('anestart','aneend'),'OPERATION':('opstart','opend')}
metrics={}; ledger=[]
for phase,(start,end) in phases.items():
    d=[]; neg_start=0; missing=0; nonpositive=0; starts=[]; ends=[]
    for row in rows:
        s,e=row[start],row[end]; duration=''; state='MISSING_TIME'
        try: sv,ev=float(s),float(e); finite=math.isfinite(sv) and math.isfinite(ev)
        except (ValueError,TypeError): finite=False
        if finite:
            duration=ev-sv; starts.append(sv);ends.append(ev);neg_start+=sv<0
            if duration>0:d.append(duration);state='OBSERVED_POSITIVE_INTERVAL'
            else:nonpositive+=1;state='NONPOSITIVE_INTERVAL_REVIEW'
        else:missing+=1
        if a.private_ledger:
            base='SRB-VITAL-CASE-'+row['caseid']; key=base+'-'+phase
            canonical=json.dumps({'id':key,'source_sha256':sha,'source_start_field':start,'source_end_field':end,'start':s,'end':e},sort_keys=True,separators=(',',':'))
            ledger.append([key,base,phase,start,end,s,e,duration,state,hashlib.sha256(canonical.encode()).hexdigest()])
    metrics[phase]={'source_fields':[start,end],'records':len(rows),'valid_positive_intervals':len(d),'missing':missing,'nonpositive':nonpositive,'starts_before_case_zero':neg_start,'minimum_duration_seconds':min(d) if d else None,'median_duration_seconds':statistics.median(d) if d else None,'maximum_duration_seconds':max(d) if d else None,'source_start_min_seconds':min(starts) if starts else None,'source_start_max_seconds':max(starts) if starts else None,'source_end_min_seconds':min(ends) if ends else None,'source_end_max_seconds':max(ends) if ends else None}
cross={'records_with_all_six_finite_times':0,'anesthesia_end_after_case_end':0,'operation_outside_case':0,'operation_starts_before_anesthesia':0,'operation_ends_after_anesthesia_end':0}
for r in rows:
    try: cs,ce,ans,ane,ops,ope=[float(r[k]) for k in ('casestart','caseend','anestart','aneend','opstart','opend')]
    except (ValueError,TypeError):continue
    if not all(map(math.isfinite,(cs,ce,ans,ane,ops,ope))):continue
    cross['records_with_all_six_finite_times']+=1
    cross['anesthesia_end_after_case_end']+=ane>ce
    cross['operation_outside_case']+=(ops<cs or ope>ce)
    cross['operation_starts_before_anesthesia']+=ops<ans
    cross['operation_ends_after_anesthesia_end']+=ope>ane
if a.private_ledger:
    with a.private_ledger.open('w',newline='',encoding='utf8') as f:
        w=csv.writer(f);w.writerow(['phase_record_id','original_case_id','phase','native_start_field','native_end_field','start_elapsed_seconds','end_elapsed_seconds','duration_seconds','time_status','local_sha256']);w.writerows(ledger)
    assert len({r[0] for r in ledger})==len(ledger)==len(rows)*len(phases)
print(json.dumps({'source':'https://physionet.org/content/vitaldb/1.0.0/','source_sha256':sha,'unique_cases':len({r['caseid'] for r in rows}),'phase_records':len(rows)*len(phases),'phases':metrics,'cross_boundary_counts':cross,'note':'Intervals overlap by design. Counts are phase records, not additional patients. Times are source elapsed seconds, not clock dates. Negative anesthesia start can precede case zero. Cross-boundary differences require field-definition review and are not medical-error findings. Missing values remain missing. No anatomical part timings or treatment recommendations inferred.'},indent=2,sort_keys=True))
