#!/usr/bin/env python3
"""Speaker-label test: each model labels whole chapters. Writes labels to the git-ignored work folder; never touches dialogue_speakers/ or finals."""
import sys,json,re,os,glob,subprocess,time
from concurrent.futures import ThreadPoolExecutor
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..')); os.chdir(ROOT); sys.path.insert(0,'tools')
from pathlib import Path
import dialogue_speaker_map as D
W='translations/work/speaker-labels/'; SYS=open(os.path.join(ROOT,'evals/studies/2026-12-26-speaker-labels/prompt.txt')).read()
CH=['arc07_ch023','arc07_ch076','arc08_ch055','arc09_ch017','arc10_ch021','arc10_ch028']
ARMS={'haiku-a':('haiku','medium'),'haiku-b':('haiku','medium'),'opus':('opus','low')}
def final(c): return f'final_chapters/arc_{int(c[3:5])}/{c}_final.md'
def paras(p): return D.paragraphs(D.body_text(Path(p).read_text()))
def load(c):
    en=paras(final(c)); jp=[x.strip() for x in open(f'raws_jp/arc_{int(c[3:5])}/{c}_jp.md').read().splitlines() if x.strip()][1:]
    assert len(en)==len(jp),c
    return en,jp
def prompt(c):
    en,jp=load(c); fs=sorted(glob.glob(f'final_chapters/arc_{int(c[3:5])}/arc*_final.md')); k=fs.index(final(c))
    out=['END OF THE PREVIOUS CHAPTER (context only)']+(paras(fs[k-1])[-12:] if k else [])+['CHAPTER']; n=0
    for e,j in zip(en,jp):
        if D.is_dialogue(e): n+=1; out.append(f'[D{n}] {e}\nJP: {j}')
        else: out.append(e)
    return '\n\n'.join(out),n
def run(a):
    c,arm=a; dst=W+f'{c}.{arm}.json'
    if os.path.exists(dst): return
    p,n=prompt(c); m,e=ARMS[arm]; t=time.time()
    r=subprocess.run(['claude','-p','--model',m,'--effort',e,'--tools','','--strict-mcp-config','--setting-sources','','--disable-slash-commands','--no-session-persistence','--output-format','json','--system-prompt',SYS],input=p,capture_output=True,text=True,cwd=os.environ['EMPTY'],timeout=540).stdout
    try:
        d=json.loads(r); d=d[-1] if isinstance(d,list) else d; x=d['result']; L=json.loads(x[x.index('{'):x.rindex('}')+1])
        miss=[i for i in range(1,n+1) if str(i) not in L]; extra=len(L)-(n-len(miss))
        json.dump(dict(labels=[L.get(str(i)) for i in range(1,n+1)],cost=d['total_cost_usd'],sec=round(time.time()-t),usage=d['usage'],models=list(d.get('modelUsage',{}))),open(dst,'w'),ensure_ascii=False)
        print(c,arm,n,'missing',len(miss),'extra',extra,f"${d['total_cost_usd']:.3f}",round(time.time()-t),'s',list(d.get('modelUsage',{})),flush=True)
    except Exception as ex: print('BAD',c,arm,ex,r[:300],flush=True)
if __name__=='__main__':
    if '--dry' in sys.argv:
        for c in CH: p,n=prompt(c); print(c,n,len(p))
    else:
        with ThreadPoolExecutor(6) as ex: list(ex.map(run,[(c,a) for a in ARMS for c in CH]))
