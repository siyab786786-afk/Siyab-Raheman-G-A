import csv,json,hashlib,sqlite3,collections,statistics
from pathlib import Path
WINS=[1,1000,5000,10000,60000,120000,180000,300000]
names={1:'1ms',1000:'1s',5000:'5s',10000:'10s',60000:'1m',120000:'2m',180000:'3m',300000:'5m'}
rows=list(csv.DictReader(open('heartbeat-event-register.csv')))
data=json.load(open('heartbeat-summary.json'))
events=[]
for r in rows:
 events.append((r['record'],int(r['beat_serial_within_record']),int(r['elapsed_sample_ms']),int(r['previous_RR_interval_ms']) if r['previous_RR_interval_ms'] else None))
assert len(events)==3191 and sum(e[3] is not None for e in events)==3186
con=sqlite3.connect(':memory:');con.execute('create table events(record text, serial integer, t_ms integer, rr_ms integer, primary key(record,serial))');con.executemany('insert into events values(?,?,?,?)',events)
sql="""WITH b AS (
SELECT record, CAST(t_ms / :width AS INTEGER) * :width AS start_ms, serial,t_ms,rr_ms
FROM events
), r AS (
SELECT *,ROW_NUMBER() OVER(PARTITION BY record,start_ms ORDER BY CASE WHEN rr_ms IS NULL THEN 1 ELSE 0 END, t_ms,serial) AS first_valid,
ROW_NUMBER() OVER(PARTITION BY record,start_ms ORDER BY CASE WHEN rr_ms IS NULL THEN 1 ELSE 0 END, t_ms DESC,serial DESC) AS last_valid
FROM b
)
SELECT record,start_ms,COUNT(*) AS beat_count,COUNT(rr_ms) AS rr_count,
MIN(serial) AS first_event,MAX(serial) AS last_event,
MIN(t_ms) AS first_event_ms,MAX(t_ms) AS last_event_ms,
MAX(CASE WHEN first_valid=1 THEN rr_ms END) AS open_rr_ms,
MAX(rr_ms) AS high_rr_ms,MIN(rr_ms) AS low_rr_ms,
MAX(CASE WHEN last_valid=1 THEN rr_ms END) AS close_rr_ms
FROM r GROUP BY record,start_ms ORDER BY record,start_ms;"""
Path('heartbeat-candle-validation.sql').write_text(sql)
fields=['record','window','width_ms','start_ms','end_exclusive_ms','partial_final_window','beat_count','rr_count','first_event','last_event','first_event_ms','last_event_ms','open_rr_ms','high_rr_ms','low_rr_ms','close_rr_ms','open_bpm','high_bpm','low_bpm','close_bpm','previous_sha256','candle_sha256']
stats={};candles=[]
for w in WINS:
 groups=collections.defaultdict(list)
 for rec,ser,t,rr in events:groups[(rec,t//w*w)].append((ser,t,rr))
 sqlrows=con.execute(sql,{'width':w}).fetchall()
 pyrows=[]
 for (rec,start),e in sorted(groups.items()):
  e.sort(key=lambda a:(a[1],a[0]));values=[a[2] for a in e if a[2] is not None]
  pyrows.append((rec,start,len(e),len(values),e[0][0],e[-1][0],e[0][1],e[-1][1],values[0] if values else None,max(values) if values else None,min(values) if values else None,values[-1] if values else None))
 assert pyrows==sqlrows,(w,len(pyrows),len(sqlrows))
 recs=sorted(data['recordings']); possible=len(recs)*((300000+w-1)//w); occupied=len(pyrows); null_rr=sum(x[3]==0 for x in pyrows)
 stats[names[w]]={'occupied_windows':occupied,'possible_windows':possible,'empty_windows':possible-occupied,'windows_with_no_RR':null_rr,'beat_count':sum(x[2] for x in pyrows),'rr_count':sum(x[3] for x in pyrows),'python_sql_exact_rows':len(pyrows)}
 prev_by={}
 lookup={(x[0],x[1]):x for x in pyrows}
 # Sparse 1ms file, explicit empty windows only for larger frames.
 keys=sorted(lookup) if w==1 else [(rec,t) for rec in recs for t in range(0,300000,w)]
 for rec,start in keys:
  a=lookup.get((rec,start),(rec,start,0,0,None,None,None,None,None,None,None,None))
  op,hi,lo,cl=a[8:12]; prev=prev_by.get(rec,'0'*64)
  bpm=lambda v:round(60000/v,9) if v is not None and v>0 else None
  row=dict(zip(fields[:16],[rec,names[w],w,start,min(start+w,300000),start+w>300000,*a[2:12]]))
  row.update(dict(zip(fields[16:20],[bpm(op),bpm(lo),bpm(hi),bpm(cl)])))
  row['previous_sha256']=prev
  # Hash canonical numeric/boolean/null fields; include original annotation hash
  envelope={'candle':row,'source_annotation_sha256':data['recordings'][rec]['sha256']}
  digest=hashlib.sha256(json.dumps(envelope,sort_keys=True,separators=(',',':')).encode()).hexdigest()
  row['candle_sha256']=digest;prev_by[rec]=digest;candles.append(row)
 stats[names[w]]['chain_last_sha256']=prev_by
with open('heartbeat-candle-register.csv','w',newline='') as f:
 wr=csv.DictWriter(f,fieldnames=fields);wr.writeheader();wr.writerows(candles)
with open('heartbeat-candle-summary.json','w') as f:json.dump({'source':'PhysioNet adfecgdb v1.0.0, DOI 10.13026/C2RP4B; 5 independent 300-second records at 1000 Hz','units':'OHLC are RR intervals in ms, BPM=60000/RR. A beat is assigned by its recorded R-wave marker; interval refers to this and prior R-wave. Empty windows have null values, not zero. 1ms only occupied windows stored; larger frames all windows are stored including those empty.','hash':'SHA-256 over compact sorted JSON {candle: row excluding candle_sha256,source_annotation_sha256: original annotation file SHA}; per-record per-window chain, previous SHA zero for first row.','stats':stats,'total_candle_rows':len(candles)},f,indent=2)
print(json.dumps({k:{kk:vv for kk,vv in v.items() if kk!='chain_last_sha256'} for k,v in stats.items()},indent=2))
print('r01 first 1s',next(x for x in candles if x['record']=='r01' and x['window']=='1s'))
print('r01 1m',[(x['start_ms'],x['open_rr_ms'],x['high_rr_ms'],x['low_rr_ms'],x['close_rr_ms'],x['beat_count']) for x in candles if x['record']=='r01' and x['window']=='1m'])
