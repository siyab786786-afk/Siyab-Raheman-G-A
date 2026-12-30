from pathlib import Path
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Rectangle

OUT=Path(__file__).parent
BG='#101114'; PANEL='#191d23'; WHITE='#f3f4f6'; MUTED='#b5bec9'; RED='#ff626b'; CYAN='#7fd4ed'; GOLD='#e6bd79'; LINE='#4e5968'
plt.rcParams['font.family']='DejaVu Sans'
plt.rcParams['svg.fonttype']='none'
fig=plt.figure(figsize=(10.8,14.4),dpi=150,facecolor=BG)
ax=fig.add_axes([0,0,1,1]); ax.set_xlim(0,1080); ax.set_ylim(1440,0); ax.axis('off')
def tx(x,y,s,sz=19,color=WHITE,weight='normal',ha='left'):
    ax.text(x,y,s,fontsize=sz,color=color,fontweight=weight,ha=ha,va='center')
def line(xs,ys,color=LINE,lw=2,**kw): ax.plot(xs,ys,color=color,lw=lw,**kw)
def card(y,h): ax.add_patch(FancyBboxPatch((55,y),970,h,boxstyle='round,pad=0,rounding_size=23',facecolor=PANEL,edgecolor='#343b47',lw=1.3))

tx(60,46,'SRBMPR  /  SRB TIME',23,RED,'bold')
tx(60,108,'GENESIS: TIME BEFORE MOVEMENT',31,WHITE,'bold')
tx(60,155,'Documented source time • proposed H/L structure',18,MUTED)
card(205,298)
tx(84,237,'01   BITCOIN MAINNET  |  VERIFIED REFERENCE',20,GOLD,'bold')
tx(84,276,'Block 0   ·   03 Jan 2009   ·   18:15:05 UTC',20,WHITE,'bold')
tx(84,309,'Header nonce: 2,083,236,893   |   80-byte header hash reproduced',15,MUTED)
x=[105,387,674,966]; y=391
for i,(a,b) in enumerate(zip(x,x[1:])):
    ax.add_patch(Rectangle((a,y-39),b-a,31,facecolor=['#28353e','#303a48','#28353e'][i],edgecolor=LINE));tx((a+b)/2,y-23,f'WINDOW {i+1}  •  {90+i} days',14,CYAN,'bold','center')
line([x[0],x[-1]],[y,y],WHITE,2.4)
for v,lab in zip(x,['03 JAN','03 APR','03 JUL','03 OCT']):
    line([v,v],[y-9,y+10],WHITE,2);tx(v,y+29,lab,15,WHITE,'bold','center');tx(v,y+54,'2009',12,MUTED,ha='center')
tx(84,473,'3-month segments calculated from the same Genesis reference; not recorded market prices.',13,MUTED)

card(522,306)
tx(84,553,'02   LEFT  |  TOP-DOWN GENESIS',20,RED,'bold');tx(84,585,'Proposed sequence, schematic only',14,MUTED)
P=[140,337,534,731,928];YL=[636,746,636,746,636]
line([110,968],[636,636],LINE,1,ls='--');line([110,968],[746,746],LINE,1,ls='--');line(P,YL,RED,4)
for i,(a,b) in enumerate(zip(P,YL)):
    ax.scatter(a,b,s=110,facecolor=BG,edgecolor=RED,linewidth=2.6,zorder=3);tx(a,b-24 if i%2==0 else b+26,'H' if i%2==0 else 'L',19,WHITE,'bold','center')
tx(127,801,'GENESIS / H → L first',13,RED,'bold');tx(966,801,'time →',14,MUTED,'bold','right')

card(846,254)
tx(84,875,'03   RIGHT  |  SEPARATE MIRROR FAMILY',20,CYAN,'bold');tx(84,907,'L → H → L → H → L  •  never merge families',14,MUTED)
YR=[1016,948,1016,948,1016];line(P,YR,CYAN,4)
for i,(a,b) in enumerate(zip(P,YR)):
    ax.scatter(a,b,s=100,facecolor=BG,edgecolor=CYAN,linewidth=2.4,zorder=3);tx(a,b+23 if i%2==0 else b-24,'L' if i%2==0 else 'H',16,WHITE,'bold','center')
tx(966,1072,'time →',14,MUTED,'bold','right')

card(1118,214)
tx(84,1147,'04   ECG  |  MEASURED OBSERVATION TIME',20,GOLD,'bold')
tx(84,1181,'PTB-XL: recorded 10-second sample window (not biological Genesis)',15,MUTED)
ECG=[105,363,621,879,965];line([105,965],[1218,1218],WHITE,2.8)
for v,lab in zip(ECG,['0 s','3 s','6 s','9 s','10 s']):
    line([v,v],[1209,1227],WHITE,2);tx(v,1243,lab,14,WHITE,'bold','center')
tx(84,1281,'Native sampling: 100 Hz = 10 ms   |   500 Hz = 2 ms',15,CYAN)
tx(84,1308,'Same time-axis convention does not establish a shared biological mechanism.',13,MUTED)

tx(60,1361,'Siyab Raheman  •  Founder & Framework Developer',14,WHITE,'bold')
tx(60,1388,'Raziya Raheman  •  Co-Founder & Time Researcher',14,WHITE)
tx(60,1416,'SRB-GENESIS-2026-12-31-DIAGRAM-01  |  Sources: Bitcoin Core, PTB-XL v1.0.3',11,MUTED)
fig.savefig(OUT/'SRB-TIME-BITCOIN-GENESIS-DIAGRAM.png',facecolor=BG,dpi=150)
fig.savefig(OUT/'SRB-TIME-BITCOIN-GENESIS-DIAGRAM.svg',facecolor=BG)
