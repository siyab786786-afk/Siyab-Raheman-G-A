import csv,json,hashlib,sqlite3
from pathlib import Path
src=json.load(open('heartbeat-summary.json'))
def canonical(x):return json.dumps(x,sort_keys=True,separators=(',',':'),ensure_ascii=True).encode()
con=sqlite3.connect(':memory:');con.execute('create table beats(record text, event_id integer, elapsed_ms integer, rr_ms integer, source_sha256 text, previous_sha256 text, block_sha256 text, primary key(record,event_id))')
with open('heartbeat-event-register.csv') as f, open('heartbeat-block-register.csv') as h:
 r=csv.DictReader(f);chain=csv.DictReader(h);last='';prev='0'*64;ends={};n=0
 for row,provided in zip(r,chain,strict=True):
  record=row['record']
  if record!=last:prev='0'*64;last=record
  block={'record':record,'event_id':int(row['beat_serial_within_record']),'elapsed_ms':int(row['elapsed_sample_ms']),'source_annotation_sha256':src['recordings'][record]['sha256'],'previous_sha256':prev}
  digest=hashlib.sha256(canonical(block)).hexdigest()
  assert provided['block_sha256']==digest and provided['previous_sha256']==prev and provided['record']==record and int(provided['event_id'])==block['event_id'] and int(provided['elapsed_ms'])==block['elapsed_ms']
  con.execute('insert into beats values(?,?,?,?,?,?,?)',(record,block['event_id'],block['elapsed_ms'],int(row['previous_RR_interval_ms']) if row['previous_RR_interval_ms'] else None,block['source_annotation_sha256'],prev,digest));prev=digest;ends[record]=digest;n+=1
sql=Path('heartbeat-validation.sql').read_text()
results={}
for k,q in [('all_records',sql.split('-- per minute')[0]),('per_minute',sql.split('-- per minute')[1].split('-- gaps')[0]),('interval_reconciliation',sql.split('-- gaps')[1])]:
 cur=con.execute(q.strip());results[k]=[dict(zip([d[0] for d in cur.description],row)) for row in cur]
assert n==3191 and sum(x['beat_count'] for x in results['all_records'])==3191 and sum(x['beat_count'] for x in results['per_minute'])==3191
assert results['interval_reconciliation'][0]['interval_mismatches']==0
results['sha256_verified_blocks']=n;results['chain_last_hash']=ends
Path('heartbeat-sql-results.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))
