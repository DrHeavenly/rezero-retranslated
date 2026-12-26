#!/usr/bin/env python3
"""Haiku suspicion scan of the published Arc 7-10 finals. Scores only; never edits text.
Resumable: every finished call is one line in calls.jsonl. Stops at STOP share of the 5-hour window."""
import sys,json,re,os,glob,subprocess,threading,time,hashlib
from concurrent.futures import ThreadPoolExecutor
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..')); os.chdir(ROOT); sys.path.insert(0,'tools')
from jptext import paragraphs
W='translations/work/haiku-scan/'; STOP=float(os.environ.get('STOP','0.485')); N=int(os.environ.get('N','16')); LIMIT=int(os.environ.get('LIMIT','0'))
EMPTY=os.environ['EMPTY']; PR={p:open(W+f'prompt-{p}.txt').read() for p in 'ac'}
jobs=[]
for a in (7,8,9,10):
    for f in sorted(glob.glob(f'final_chapters/arc_{a}/arc*_ch*_final.md')):
        i=os.path.basename(f)[:-9]; en=paragraphs(open(f).read()); jp=[s.strip() for s in open(f'raws_jp/arc_{a}/{i}_jp.md').read().splitlines() if s.strip()]; assert len(en)==len(jp),i
        cur=[];n=0;ch=[]
        for k in range(len(jp)):
            s=len(jp[k])*2+len(en[k])
            if cur and n+s>5200: ch.append(cur);cur=[];n=0
            cur.append(k);n+=s
        if cur: ch.append(cur)
        for ks in ch:
            pre=range(max(0,ks[0]-3),ks[0])
            u=('Earlier lines, for context only (do not score):\n'+'\n\n'.join(jp[z]+'\n'+en[z] for z in pre)+'\n\n' if pre else '')+'Score these paragraphs:\n\n'+'\n\n'.join(f'[{z}] {jp[z]}\n{en[z]}' for z in ks)
            for p in 'ac': jobs.append((i,p,ks[0],ks[-1],u,hashlib.sha256((PR[p]+u).encode()).hexdigest()[:16]))
done=set()
if os.path.exists(W+'calls.jsonl'):
    for l in open(W+'calls.jsonl'):
        done.add(json.loads(l)['h'])
todo=[j for j in jobs if j[5] not in done]; print(f'calls {len(jobs)}, done {len(jobs)-len(todo)}, to do {len(todo)}',flush=True)
if LIMIT: todo=todo[:LIMIT]
lock=threading.Lock(); st={'stop':None,'u':0,'w':0,'n':0,'bad':0,'cost':0,'row':0}; out=open(W+'calls.jsonl','a'); t0=time.time()
def memfree(): return int(re.search(r'(\d+)%',subprocess.run(['memory_pressure'],capture_output=True,text=True).stdout.splitlines()[-1]).group(1))
def run(j):
    if st['stop']: return
    i,p,a,b,u,h=j
    cmd=['claude','-p','--model','haiku','--effort','medium','--tools','','--strict-mcp-config','--setting-sources','','--disable-slash-commands','--no-session-persistence','--output-format','stream-json','--verbose','--system-prompt',PR[p]]
    try: r=subprocess.run(cmd,input=u,capture_output=True,text=True,cwd=EMPTY,timeout=240).stdout
    except subprocess.TimeoutExpired: r=''
    res=None;util=None
    for l in r.splitlines():
        try: d=json.loads(l)
        except ValueError: continue
        if d.get('type')=='rate_limit_event':
            x=d['rate_limit_info']; util=x
        if d.get('type')=='result': res=d
    with lock:
        if util:
            w=util.get('unifiedWindows',{}); st['u']=max(st['u'],w.get('five_hour',{}).get('utilization',0)); st['w']=max(st['w'],w.get('seven_day',{}).get('utilization',0))
            if util.get('status') not in ('allowed','allowed_warning'): st['stop']=st['stop'] or f"limit status {util.get('status')}"
        S={}
        if res and not res.get('is_error'):
            for m in re.finditer(r'^\W*(\d+)\W+(\d)\b[ \t]*(.*)$',res['result'],re.M):
                if a<=int(m[1])<=b: S[int(m[1])]=[int(m[2]),m[3].strip()]
            st['cost']+=res.get('total_cost_usd',0)
        if len(S)>=0.8*(b-a+1):
            out.write(json.dumps({'h':h,'ch':i,'p':p,'a':a,'b':b,'s':S},ensure_ascii=False)+'\n'); out.flush(); st['n']+=1; st['row']=0
        else:
            st['bad']+=1; st['row']+=1; print('BAD',i,p,a,str((res or {}).get('result'))[:150],flush=True)
            if st['row']>=8: st['stop']=st['stop'] or '8 failures in a row'
        if st['u']>=STOP: st['stop']=st['stop'] or f"session usage {st['u']:.0%}"
        if st['n']%200==0 and st['n']:
            f=memfree(); print(f"{st['n']}/{len(todo)} {i} {round(time.time()-t0)}s session {st['u']:.0%} week {st['w']:.0%} list ${st['cost']:.2f} mem free {f}%",flush=True)
            if f<12: st['stop']=st['stop'] or f'memory {f}% free'
with ThreadPoolExecutor(N) as ex: list(ex.map(run,todo))
print(f"END stop={st['stop']} ok {st['n']} bad {st['bad']} {round(time.time()-t0)}s session {st['u']:.0%} week {st['w']:.0%} list ${st['cost']:.2f}",flush=True)
