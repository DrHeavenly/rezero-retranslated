import json,subprocess,tempfile,threading,sys,os,time
from concurrent.futures import ThreadPoolExecutor
SY=open('system.txt').read(); P=json.load(open('passages.json')); STOP=float(os.environ.get('STOP','.8')); who=sys.argv[1]; F=f'j-{who}.jsonl'
done={json.loads(l)['id'] for l in open(F)} if os.path.exists(F) else set(); lock=threading.Lock(); st=dict(stop=0,cost=0,use=0,n=0,bad=0); out=open(F,'a'); t0=time.time()
def one(p):
    if p['id'] in done or st['stop']: return
    oursA=p['ourflip']==(who=='opus'); a,b=(p['ours'],p['wct']) if oursA else (p['wct'],p['ours'])
    u='Before:\n'+'\n'.join(p['before'])+'\n\nJAPANESE\n'+'\n'.join(p['jp'])+'\n\nVERSION A\n'+'\n\n'.join(a)+'\n\nVERSION B\n'+'\n\n'.join(b)
    for _ in range(2):
        try:
            with tempfile.TemporaryDirectory() as d:
                if who=='opus':
                    o=subprocess.run(['claude','-p','--model','opus','--effort','low','--tools','','--strict-mcp-config','--setting-sources','','--disable-slash-commands','--no-session-persistence','--output-format','stream-json','--verbose','--system-prompt',SY],input=u,capture_output=True,text=True,cwd=d,timeout=300).stdout; t=''
                    for l in o.splitlines():
                        try: x=json.loads(l)
                        except ValueError: continue
                        if x.get('type')=='result': t=x.get('result') or ''; st['cost']+=x.get('total_cost_usd',0); model=list(x.get('modelUsage',{}))
                        if x.get('type')=='rate_limit_event':
                            i=x['rate_limit_info']; st['use']=max(st['use'],i.get('unifiedWindows',{}).get('five_hour',{}).get('utilization',0))
                            if st['use']>=STOP or i.get('status') not in('allowed','allowed_warning'): st['stop']=1
                else:
                    r=subprocess.run(['codex','exec','--skip-git-repo-check','--ephemeral','-s','read-only','-m','gpt-6.2-sol','-c','model_reasoning_effort=high','-o',d+'/o.txt','-'],input=SY+'\n\nUse no tools.\n\n'+u,capture_output=True,text=True,cwd=d,timeout=400); model=['gpt-6.2-sol']
                    t=open(d+'/o.txt').read() if os.path.exists(d+'/o.txt') else ''
                    if not t: err=(r.stderr or r.stdout)[-300:]; print(err); st['stop']|='limit' in err.lower()
            v=json.loads(t[t.index('{'):t.rindex('}')+1]); m={'A':'ours' if oursA else 'wct','B':'wct' if oursA else 'ours','tie':'tie'}
            r=dict(id=p['id'],aligned=v['aligned'],model=model,**{c:m[v[c]] for c in('fidelity','completeness','fluidity','prose','voice','overall')},**{m[s]+'_errors':v[s+'_errors'] for s in 'AB'})
            with lock: out.write(json.dumps(r,ensure_ascii=False)+'\n'); out.flush(); st['n']+=1
            return
        except Exception as e: st['bad']+=1; print(p['id'],repr(e)[:120])
        if st['bad']>8: st['stop']=1
with ThreadPoolExecutor(int(os.environ.get('N','4'))) as x: list(x.map(one,P))
print(who,st,'%.0fs'%(time.time()-t0))
