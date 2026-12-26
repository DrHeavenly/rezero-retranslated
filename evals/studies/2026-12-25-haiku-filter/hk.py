# lean Haiku scorer: no tools, no project files, paragraphs inline
import sys; from base import *
import time
if os.environ.get('SET')=='new':
    T6=[f'arc07_ch00{x}' for x in range(1,7)]; test={(i,n):(j,e) for i in T6 for n,(j,e) in enumerate(zip(C[i][1],C[i][2]))}
from concurrent.futures import ThreadPoolExecutor
SYS=open(D+'/flag/'+os.environ.get('SYSF','sys.txt')).read()
def chunks(lim=5200):
    out=[]
    for i in T6:
        ks=[k for k in test if k[0]==i]; cur=[];n=0
        for k in ks:
            s=len(test[k][0])*2+len(test[k][1])
            if cur and n+s>lim: out.append(cur);cur=[];n=0
            cur.append(k);n+=s
        if cur: out.append(cur)
    return out
def call(ks,model,effort):
    i,a=ks[0]; pre=[(i,z) for z in range(max(0,a-3),a)]
    f=lambda k:f'[{k[1]}] {test[k][0]}\n{test[k][1]}'
    u=('Earlier lines, for context only (do not score):\n'+'\n\n'.join(test[k][0]+'\n'+test[k][1] for k in pre)+'\n\n' if pre else '')+'Score these paragraphs:\n\n'+'\n\n'.join(map(f,ks))
    cmd=['claude','-p','--model',model,'--tools','','--strict-mcp-config','--setting-sources','','--disable-slash-commands','--no-session-persistence','--output-format','json','--system-prompt',SYS]+(['--effort',effort] if effort else [])
    r=subprocess.run(cmd,input=u,capture_output=True,text=True,cwd=D+'/flag/empty',timeout=240)
    try: return ks,json.loads(r.stdout)
    except Exception: return ks,{'is_error':True,'result':(r.stdout+r.stderr)[:400]}
if __name__=='__main__':
    tag,model,effort,n=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]); C_=chunks(); print('chunks',len(C_))
    pick=C_ if n==0 else C_[1:1+n]; t=time.time(); p=D+f'/flag/hk_{tag}.pkl'; R=pickle.load(open(p,'rb')) if os.path.exists(p) else {}
    todo=[c for c in pick if (c[0] not in R)]
    with ThreadPoolExecutor(6) as ex:
        for ks,d in ex.map(lambda c:call(c,model,effort),todo):
            if d.get('is_error'): print('ERR',ks[0],str(d.get('result'))[:200],flush=True); continue
            R[ks[0]]=(ks,d); pickle.dump(R,open(p,'wb'))
    S={}
    for ks,d in R.values():
        for m in re.finditer(r'^\W*(\d+)\W+(\d)\b(.*)$',d['result'],re.M):
            k=(ks[0][0],int(m[1])); 
            if k in ks: S[k]=int(m[2])
    pickle.dump(S,open(D+f'/flag/hks_{tag}.pkl','wb'))
    U=collections.Counter()
    for ks,d in R.values():
        for a,b in d['usage'].items():
            if isinstance(b,int): U[a]+=b
        U['cost$x1000']+=round(1000*d.get('total_cost_usd',0))
    print('calls',len(R),'paragraphs',sum(len(v[0]) for v in R.values()),'scored',len(S),dict(U),round(time.time()-t),'s')
    if n: d=list(R.values())[0][1]; print(d['result'][:900]); print({k:d[k] for k in d if k not in('result','usage')})
