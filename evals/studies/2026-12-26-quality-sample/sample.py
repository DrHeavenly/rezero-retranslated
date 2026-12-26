#!/usr/bin/env python3
"""Random-sample quality measurement of Arcs 7-10. `read opus|sonnet` : independent bilingual reads of the same random passages. `judge`: Opus low grades every finding. Never edits finals."""
import sys,json,re,os,glob,subprocess,threading,time,hashlib,random,collections
from concurrent.futures import ThreadPoolExecutor
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..')); os.chdir(ROOT); sys.path.insert(0,'tools')
from jptext import paragraphs
W='translations/work/quality-sample/'; STEP=sys.argv[1]; WHO=sys.argv[2] if STEP=='read' else 'opus'
STOP=float(os.environ.get('STOP','0.80')); N=int(os.environ.get('N','6')); LIMIT=int(os.environ.get('LIMIT','0')); EMPTY=os.environ['EMPTY']; LEN=20; PER=20
SYS=open(W+f'prompt-{STEP}.txt').read()+open('glossary/arc_8.md').read()
C={}
for a in (7,8,9,10):
    for f in sorted(glob.glob(f'final_chapters/arc_{a}/arc*_ch*_final.md')):
        i=os.path.basename(f)[:-9]; C[i]=([s.strip() for s in open(f'raws_jp/arc_{a}/{i}_jp.md').read().splitlines() if s.strip()],paragraphs(open(f).read()))
def stratum(i):
    a=int(i[3:5]); n=int(re.search(r'ch(\d+)',i).group(1)); return ('A7 1-40' if n<=40 else 'A7 41+') if a==7 else f'A{a}'
if not os.path.exists(W+'sample.json'):
    R=random.Random(20261226); S=collections.defaultdict(list)
    for i,(jp,en) in C.items():
        assert len(jp)==len(en),i
        for x in range(1,len(jp)-LEN+1,LEN): S[stratum(i)].append((i,x))
    P=[(k,i,x) for k in sorted(S) for i,x in R.sample(S[k],PER)]
    json.dump(dict(passages=P,frame={k:len(v)*LEN for k,v in S.items()},paragraphs={k:sum(len(C[i][0])-1 for i in C if stratum(i)==k) for k in S}),open(W+'sample.json','w'))
P=json.load(open(W+'sample.json'))['passages']
if os.environ.get('CONTROL'):   # known errors planted in the same text, same passage size, same prompts
    PL={}
    for i,n,t,old,new in json.load(open('evals/studies/2026-12-25-line-readers/planted.json')):
        jp,en=C[i]
        if en[n].strip()==old.strip() and n>0: PL[(i,n)]=(t,new)
    P=[]; used=set(); R=random.Random(7)
    for (i,n) in sorted(PL):
        if (i,n) in used: continue
        x=max(1,min(n-R.randrange(0,LEN//2),len(C[i][0])-LEN)); P.append(('control',i,x)); used|={(i,m) for m in range(x,x+LEN)}
    P=R.sample(P,min(len(P),int(os.environ['CONTROL']))); cov=[k for k in PL if any(k[0]==i and x<=k[1]<x+LEN for _,i,x in P)]
    for (i,n) in cov: C[i][1][n]=PL[(i,n)][1]
    W+='control-'; json.dump([[i,n,PL[(i,n)][0],PL[(i,n)][1]] for i,n in cov],open(W+'planted.json','w'),ensure_ascii=False); print('planted usable',len(PL),'covered',len(cov),collections.Counter(PL[k][0] for k in cov))
rd=lambda p:[json.loads(l) for l in open(p)] if os.path.exists(p) else []
jobs=[]
if STEP=='read':
    OUT=W+f'read-{WHO}.jsonl'
    for k,i,x in P:
        jp,en=C[i]; u=[f'(context) {jp[n]}\n{en[n]}' for n in range(max(0,x-3),x)]+[f'[{n}] {jp[n]}\n{en[n]}' for n in range(x,x+LEN)]
        jobs.append(((k,i,x),'\n\n'.join(u)))
    random.Random(2).shuffle(jobs)
else:
    OUT=W+'judge.jsonl'
    for k,i,x in P:
        F=[]
        for w in ('opus','sonnet'):
            for r in rd(W+f'read-{w}.jsonl'):
                if r['key']==[k,i,x]: F+=[(w,q) for q in r['out'] if x<=int(q['p'])<x+LEN and q['fix'].strip()!=C[i][1][int(q['p'])].strip()]
        F.sort(key=lambda t:int(t[1]['p']))
        if not F: continue
        jp,en=C[i]; u='PASSAGE\n'+'\n\n'.join(f'[{n}] {jp[n]}\n{en[n]}' for n in range(max(0,x-6),min(len(jp),x+LEN+3)))+'\n\nFINDINGS\n'+'\n\n'.join(f"ITEM {z} on [{q['p']}]\nClaim: {q['problem']}\nProposed: {q['fix']}" for z,(w,q) in enumerate(F))
        jobs.append(((k,i,x,[[w,q] for w,q in F]),u))
H=lambda j:hashlib.sha256((SYS+j[1]).encode()).hexdigest()[:16]
done={r['h'] for r in rd(OUT)}; todo=[j for j in jobs if H(j) not in done]; print(STEP,WHO,'calls',len(jobs),'to do',len(todo),'chars/call',sum(len(j[1]) for j in jobs)//max(1,len(jobs)),'sys',len(SYS),flush=True)
if '--dry' in sys.argv: sys.exit()
if LIMIT: todo=todo[:LIMIT]
M={'opus':('opus','low'),'sonnet':('sonnet','medium')}[WHO]
lock=threading.Lock(); st=dict(stop=None,u=0,w=0,n=0,bad=0,row=0,cost=0,f=0); out=open(OUT,'a'); t0=time.time()
def run(j):
    if st['stop']: return
    r=''
    try: r=subprocess.run(['claude','-p','--model',M[0],'--effort',M[1],'--tools','','--strict-mcp-config','--setting-sources','','--disable-slash-commands','--no-session-persistence','--output-format','stream-json','--verbose','--system-prompt',SYS],input=j[1],capture_output=True,text=True,cwd=EMPTY,timeout=400).stdout
    except subprocess.TimeoutExpired: pass
    res=util=o=None
    for l in r.splitlines():
        try: d=json.loads(l)
        except ValueError: continue
        if d.get('type')=='rate_limit_event': util=d['rate_limit_info']
        if d.get('type')=='result': res=d
    if res and not res.get('is_error'):
        t=res['result']
        try: o=json.loads(t[t.index('['):t.rindex(']')+1],strict=False)
        except ValueError: pass
    with lock:
        if util:
            w=util.get('unifiedWindows',{}); st['u']=max(st['u'],w.get('five_hour',{}).get('utilization',0)); st['w']=max(st['w'],w.get('seven_day',{}).get('utilization',0))
            if util.get('status') not in ('allowed','allowed_warning'): st['stop']=st['stop'] or f"limit status {util.get('status')}"
        if res: st['cost']+=res.get('total_cost_usd',0)
        ok=o is not None and all(isinstance(q,dict) for q in o) and (STEP=='read' or sorted(q.get('id',-1) for q in o)==list(range(len(j[0][3]))))
        if ok: out.write(json.dumps({'h':H(j),'key':list(j[0]),'out':o},ensure_ascii=False)+'\n'); out.flush(); st['n']+=1; st['row']=0; st['f']+=len(o)
        else:
            st['bad']+=1; st['row']+=1; print('BAD',j[0][:3],str((res or {}).get('result'))[:150],flush=True)
            if st['row']>=5: st['stop']=st['stop'] or '5 failures in a row'
        if st['u']>=STOP: st['stop']=st['stop'] or f"session usage {st['u']:.0%}"
        if st['n']%20==0: print(f"{st['n']}/{len(todo)} {round(time.time()-t0)}s items {st['f']} session {st['u']:.0%} week {st['w']:.0%} list ${st['cost']:.2f}",flush=True)
with ThreadPoolExecutor(N) as ex: list(ex.map(run,todo))
print(f"END {WHO} stop={st['stop']} ok {st['n']} bad {st['bad']} items {st['f']} {round(time.time()-t0)}s session {st['u']:.0%} week {st['w']:.0%} list ${st['cost']:.2f}",flush=True)
