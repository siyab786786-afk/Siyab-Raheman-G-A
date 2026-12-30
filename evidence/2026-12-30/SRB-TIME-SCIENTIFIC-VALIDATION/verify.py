#!/usr/bin/env python3
"""Independent aggregate audit. Public sources, Python standard library only.
Run: python verify.py xu-source.zip ptbxl_database.csv scp_statements.csv
Optional --private-ledger writes record-level research identifiers locally; never publish it.
"""
import argparse,ast,collections,csv,datetime,hashlib,io,json,zipfile
from pathlib import Path

def digest(b): return hashlib.sha256(b).hexdigest()
def core(source,native): return 'SRB-'+digest((source+'|'+str(native)).encode())[:24].upper()
def read_csv(b): return list(csv.DictReader(io.StringIO(b.decode('utf-8-sig'))))

def main():
    p=argparse.ArgumentParser(description=__doc__); p.add_argument('xu'); p.add_argument('ptb'); p.add_argument('scp'); p.add_argument('--private-ledger',type=Path); a=p.parse_args()
    results={'source_sha256':{k:digest(Path(v).read_bytes()) for k,v in [('xu_zip',a.xu),('ptb_metadata',a.ptb),('scp_statements',a.scp)]},'xu':{},'ptb':{}}
    ledger=[]
    with zipfile.ZipFile(a.xu) as z:
        for name in sorted(n for n in z.namelist() if n.endswith('.csv')):
            original=z.read(name); rows=read_csv(original); cols=list(rows[0]); groups=collections.Counter(r['group'] for r in rows); outcomes=collections.Counter(r.get('aki',r.get('aki_stage')) for r in rows)
            q=name.split('/')[1].split()[0]; entry={'rows':len(rows),'fields':len(cols),'group_counts':dict(groups),'aki_counts':dict(outcomes),'age_column_present':'age' in {c.lower() for c in cols},'declared_lab_window_hours':[-48,24],'individual_event_timestamps_available':False,'patient_linkage_key_available':False}
            if 'heart_rate_1' in cols:
                hr=[float(r['heart_rate_1']) for r in rows if r['heart_rate_1']]; entry['hr_summary']={'n':len(hr),'min':min(hr),'max':max(hr)}
            results['xu'][q]=entry
            if a.private_ledger:
                source_sha=digest(original)
                for i,_ in enumerate(rows,2):
                    existing_id='SRB-TIME-'+digest(f'Xu2025:{q}|{source_sha}|{i}'.encode())[:32]
                    ledger.append([existing_id,'XU-2025:'+q,str(i),'','','','','TIME_NOT_AVAILABLE','Declared lab interval −48h/+24h; exact time not in public CSV'])
    meta=read_csv(Path(a.ptb).read_bytes()); scp=read_csv(Path(a.scp).read_bytes()); codes={r[''] for r in scp if r['diagnostic_class']=='MI' and float(r['diagnostic'] or 0)==1}
    selected=[r for r in meta if codes.intersection(ast.literal_eval(r['scp_codes']))]; groups=collections.defaultdict(list)
    for r in selected:
        if r['recording_date']: groups[r['patient_id']].append(datetime.datetime.fromisoformat(r['recording_date']))
    gaps=[]
    for g in groups.values():
        g.sort();gaps.extend((b-a).total_seconds() for a,b in zip(g,g[1:]))
    bounds=[1,3,6,9,60,180,360,540,3600,10800,21600,32400,86400,259200,518400,777600]
    results['ptb']={'total_records':len(meta),'unique_ecg_ids':len({r['ecg_id'] for r in meta}),'unique_patients':len({r['patient_id'] for r in meta}),'mi_records':len(selected),'mi_patients':len({r['patient_id'] for r in selected}),'mi_timestamps_present':sum(bool(r['recording_date']) for r in selected),'mi_repeat_patients':sum(len(v)>1 for v in groups.values()),'adjacent_start_intervals':len(gaps),'cumulative_gap_count_by_seconds':{str(b):sum(x<=b for x in gaps) for b in bounds},'calendar_times':'patient-specific privacy shift','source_window_seconds':10}
    if a.private_ledger:
        mi_ids={r['ecg_id'] for r in selected}
        for r in meta:
            stamp=r['recording_date']; ledger.append([core('PTBXL-1.0.3',r['ecg_id']),'PTBXL-1.0.3',r['ecg_id'],stamp,'0','10','MI-label' if r['ecg_id'] in mi_ids else 'non-MI-label','SHIFTED_TIME_RECORDED' if stamp else 'TIME_NOT_AVAILABLE','10s source recording; not disease onset, treatment or death'])
        with a.private_ledger.open('w',newline='',encoding='utf-8') as f:
            w=csv.writer(f);w.writerow(['srb_core_id','source','source_record_id','recorded_start_shifted','relative_open_seconds','relative_close_exclusive_seconds','source_label','time_status','interpretation']);w.writerows(ledger)
        assert len({r[0] for r in ledger})==len(ledger)
    print(json.dumps(results,indent=2,sort_keys=True,ensure_ascii=False))

if __name__=='__main__': main()
