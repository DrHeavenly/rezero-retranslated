import sys; from ev import *
from concurrent.futures import ThreadPoolExecutor
A=pickle.load(open(D+'/flag/hks_newA.pkl','rb')); B=pickle.load(open(D+'/flag/hks_newC.pkl','rb')); SY=open(D+'/flag/sys_o.txt').read()
REAL={'arc07_ch003':[72,104,203,240],'arc07_ch006':[33,41,99,119,217,261,280]}
def go(a):
    tag,i,ns=a; jp,en=C[i][1],C[i][2]; f=lambda n,s='':f'{s}[{n}] {jp[n]}\n{en[n]}'
    if tag=='flag':
        near=sorted({m for n in ns for m in (n-1,n) if m>=0}); u='Another reader thought each paragraph marked CHECK may contain a problem. Decide each one yourself, one at a time; many are fine. Unmarked paragraphs are context.\n\n'+'\n\n'.join(f(n,'CHECK ' if n in ns else '') for n in near)
    else: u='Check every paragraph, one at a time.\n\n'+'\n\n'.join(f(n) for n in ns)
    r=subprocess.run(['claude','-p','--model','opus','--effort','low','--tools','','--strict-mcp-config','--setting-sources','','--disable-slash-commands','--no-session-persistence','--output-format','json','--system-prompt',SY],input=u,capture_output=True,text=True,cwd=D+'/flag/empty',timeout=200)
    d=json.loads(r.stdout); t=d['result']; return tag,i,d['total_cost_usd'],d['usage']['output_tokens'],json.loads(t[t.index('['):t.rindex(']')+1]) if '[' in t else []
J=[]
for i in REAL:
    fl=[n for n in range(len(C[i][1])) if A.get((i,n),9)+B.get((i,n),9)>=3]; J+=[('flag',i,fl[x:x+19]) for x in range(0,len(fl),19)]
    print(i,len(C[i][1]),'flagged',len(fl),'real flagged',[n for n in REAL[i] if n in fl])
n6=len(C['arc07_ch006'][1]); J+=[('whole',"arc07_ch006",list(range(x,min(x+61,n6)))) for x in range(0,n6,61)]
R=list(ThreadPoolExecutor(5).map(go,J)); pickle.dump(R,open(D+'/flag/op2.pkl','wb'))
for tag,i in (('flag','arc07_ch003'),('flag','arc07_ch006'),('whole','arc07_ch006')):
    r=[x for x in R if x[:2]==(tag,i)]; fs=[q for x in r for q in x[4]]; ps={int(q['p']) for q in fs}
    print(f'\n== {tag} {i}: calls {len(r)} cost ${sum(x[2] for x in r):.2f} out {sum(x[3] for x in r)} findings {len(fs)} | real caught {[n for n in REAL[i] if n in ps]} of {len(REAL[i])}')
    for q in fs: print('  ',q['p'],q['type'],q['problem'][:170])
