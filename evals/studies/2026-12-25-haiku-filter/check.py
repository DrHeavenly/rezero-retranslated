#!/usr/bin/env python3
"""Opus steps after scan.py. `find`: Opus low checks paragraphs with summed Haiku score >= MIN. `judge`: Opus low rules on each fix. Neither edits finals."""
import sys,json,re,os,glob,subprocess,threading,time,hashlib,collections
from concurrent.futures import ThreadPoolExecutor
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..')); os.chdir(ROOT); sys.path.insert(0,'tools')
from jptext import paragraphs
W='translations/work/haiku-scan/'; STEP=sys.argv[1]; STOP=float(os.environ.get('STOP','0.84')); N=int(os.environ.get('N','6')); LIMIT=int(os.environ.get('LIMIT','0')); MIN=int(os.environ.get('MIN','4')); DRY='--dry' in sys.argv; EMPTY=os.environ['EMPTY']
SYS=open(W+f'prompt-{STEP}.txt').read()+open('glossary/arc_8.md').read()
C={}
for a in (7,8,9,10):
    for f in sorted(glob.glob(f'final_chapters/arc_{a}/arc*_ch*_final.md')):
        i=os.path.basename(f)[:-9]; C[i]=([s.strip() for s in open(f'raws_jp/arc_{a}/{i}_jp.md').read().splitlines() if s.strip()],paragraphs(open(f).read()))
rd=lambda p:[json.loads(l) for l in open(p)] if os.path.exists(p) else []
def scores():
    S=collections.defaultdict(dict)
    for r in rd(W+'calls.jsonl'):
        for p,(v,why) in r['s'].items(): S[(r['ch'],int(p))][r['p']]=v
    return {k:(v['a']+v['c'] if len(v)==2 else 2*max(v.values())) for k,v in S.items()}
jobs=[]
if STEP=='find':
    S=scores(); print('paragraphs scored',len(S),'of',sum(len(c[0]) for c in C.values()),{t:sum(v>=t for v in S.values()) for t in (3,4,5,6,8)})
    seen={(r['ch'],n) if isinstance(n,int) else tuple(n) for r in rd(W+'find.jsonl') for n in r['q']}
    for lo,hi in ((8,99),(6,8),(5,6),(4,5)):          # strongest flags first; calls mix chapters, ids are per call
        if lo<MIN: continue
        ks=[(i,n) for i,(jp,en) in C.items() for n in range(1,len(jp)) if lo<=S.get((i,n),0)<hi and (i,n) not in seen]
        for x in range(0,len(ks),19):
            q=ks[x:x+19]; u=[]; last=None
            for z,(i,n) in enumerate(q):
                jp,en=C[i]
                if (i,n-1)!=last: u.append(f'(context, {i}) {jp[n-1]}\n{en[n-1]}')
                u.append(f'CHECK [{z}] {jp[n]}\n{en[n]}'); last=(i,n)
            jobs.append((f'>={lo}',q,'\n\n'.join(u)))
else:
    F=[]; judged={(i,n) for r in rd(W+'judge.jsonl') for i,n,q in r['q']}
    for r in rd(W+'find.jsonl'):
        for q in r['out']:
            z=int(q['p'])
            if isinstance(r['q'][0],int): i,n=r['ch'],z; ok=n in r['q']
            else: ok=0<=z<len(r['q']); i,n=r['q'][z] if ok else (None,0)
            if ok and q['fix'].strip()!=C[i][1][n].strip() and (i,n) not in judged: F.append((i,n,q))
    F.sort(key=lambda x:(x[0],x[1])); print('fixes to judge',len(F),collections.Counter(q['type'] for _,_,q in F))
    for x in range(0,len(F),15):
        b=F[x:x+15]; u=''
        for z,(i,n,q) in enumerate(b):
            jp,en=C[i]; u+=f"ITEM {z}\nBefore: {jp[n-1]}\n{en[n-1]}\nJapanese: {jp[n]}\nPublished: {en[n]}\nAfter: "+(f'{jp[n+1]}\n{en[n+1]}' if n+1<len(jp) else '(end)')+f"\nProposed: {q['fix']}\nReason: {q['problem']}\n\n"
        jobs.append((b[0][0],[[i,n,q] for i,n,q in b],u))
OUT=W+STEP+'.jsonl'; done={r['h'] for r in rd(OUT)}; H=lambda j:hashlib.sha256((SYS+j[2]).encode()).hexdigest()[:16]
todo=[j for j in jobs if H(j) not in done]; print(STEP,'calls',len(jobs),'to do',len(todo),flush=True)
if DRY: sys.exit()
if os.environ.get("SHUFFLE"): __import__("random").Random(1).shuffle(todo)
if LIMIT: todo=todo[:LIMIT]
lock=threading.Lock(); st=dict(stop=None,u=0,w=0,n=0,bad=0,row=0,cost=0,f=0); out=open(OUT,'a'); t0=time.time()
def run(j):
    if st['stop']: return
    r=''
    try: r=subprocess.run(['claude','-p','--model','opus','--effort','low','--tools','','--strict-mcp-config','--setting-sources','','--disable-slash-commands','--no-session-persistence','--output-format','stream-json','--verbose','--system-prompt',SYS],input=j[2],capture_output=True,text=True,cwd=EMPTY,timeout=400).stdout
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
        ok=o is not None and all(isinstance(q,dict) for q in o) and (STEP=='find' or sorted(q.get('id',-1) for q in o)==list(range(len(j[1]))))
        if ok: out.write(json.dumps({'h':H(j),'ch':j[0],'q':j[1],'out':o},ensure_ascii=False)+'\n'); out.flush(); st['n']+=1; st['row']=0; st['f']+=len(o)
        else:
            st['bad']+=1; st['row']+=1; print('BAD',j[0],str((res or {}).get('result'))[:150],flush=True)
            if st['row']>=5: st['stop']=st['stop'] or '5 failures in a row'
        if st['u']>=STOP: st['stop']=st['stop'] or f"session usage {st['u']:.0%}"
        if st['n']%25==0: print(f"{st['n']}/{len(todo)} {round(time.time()-t0)}s items {st['f']} session {st['u']:.0%} week {st['w']:.0%} list ${st['cost']:.2f}",flush=True)
with ThreadPoolExecutor(N) as ex: list(ex.map(run,todo))
print(f"END stop={st['stop']} ok {st['n']} bad {st['bad']} items {st['f']} {round(time.time()-t0)}s session {st['u']:.0%} week {st['w']:.0%} list ${st['cost']:.2f}",flush=True)
