import csv,json,hashlib,sqlite3
data=[('Linear',26,642),('Clonal interference / branched',11,301),('Late or undetected',10,0)]
db=sqlite3.connect(':memory:');db.execute('create table categories(label text, observed int, simulated int)');db.executemany('insert into categories values(?,?,?)',data)
a,b=db.execute('select sum(observed),sum(simulated) from categories').fetchone();assert (a,b)==(47,943)
prev='0'*64;rows=[]
for i,(label,o,s) in enumerate(data,1):
 d={'block_id':f'SRBMPR-AML-SOURCE-00016-{i:03d}','category':label,'observed_count':o,'observed_total':a,'observed_percent':round(o/a*100,9),'source_reported_simulated_count':s,'source_reported_simulated_total':b,'simulated_percent':round(s/b*100,9),'difference_percentage_points':round((o/a-s/b)*100,9),'source_doi':'10.1038/s41586-026-11269-x','source_location':'Figure 5b; Clonal evolutionary histories','previous_sha256':prev}
 prev=hashlib.sha256(json.dumps(d,sort_keys=True,separators=(',',':')).encode()).hexdigest();d['sha256']=prev;rows.append(d)
with open('AML-published-aggregate-comparison.csv','w',newline='') as f:wr=csv.DictWriter(f,fieldnames=rows[0]);wr.writeheader();wr.writerows(rows)
open('AML-published-aggregate-comparison.json','w').write(json.dumps({'source_reported_counts_not_raw_patient_data':rows,'validation':'Python & SQLite sums 47, 943; no model rerun, no participant-level data obtained'},indent=2))
print(rows)
