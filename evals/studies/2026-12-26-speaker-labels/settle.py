#!/usr/bin/env python3
"""Second step: Opus low settles only the lines where the two Haiku passes differ, from excerpts instead of the whole chapter."""
import sys,json,collections
from label import *
RULES=SYS[SYS.index('Rules'):SYS.index('Work through')]
S='''You settle who speaks certain lines of dialogue in an English translation of the Japanese web novel Re:Zero. Two readers labelled a chapter; you get only the places where they differ, as excerpts. Lines marked [D12 ?] need your decision and show both candidates; other dialogue shows its agreed label. The Japanese follows after "JP:": pronouns, sentence endings and forms of address often settle who is talking. Neither candidate has to be right.

'''+RULES+'''If the candidates are two names for the same speaker, pick the one the narration uses near the line, and use one form throughout.
Reply with only a JSON object with one entry per marked line, for example {"12":"Subaru","47":"???"}'''
def go(c):
    en,jp=load(c); A,B=(json.load(open(W+f'{c}.{m}.json'))['labels'] for m in ('haiku-a','haiku-b')); ix=[k for k,e in enumerate(en) if D.is_dialogue(e)]
    bad=[n for n in range(len(ix)) if A[n]!=B[n]]; want=sorted({k for n in bad for k in range(max(0,ix[n]-8),min(len(en),ix[n]+6))}); num={k:n for n,k in enumerate(ix)}; out=['Labels used in the chapter: '+', '.join(x for x,_ in collections.Counter(A+B).most_common())]; last=None
    for k in want:
        if last is not None and k!=last+1: out.append('[…]')
        last=k; n=num.get(k)
        out.append(en[k] if n is None else f'[D{n+1} ? {A[n]} / {B[n]}] {en[k]}\nJP: {jp[k]}' if n in bad else f'[{A[n]}] {en[k]}')
    t=time.time(); p='\n\n'.join(out)
    d=json.loads(subprocess.run(['claude','-p','--model','opus','--effort','low','--tools','','--strict-mcp-config','--setting-sources','','--disable-slash-commands','--no-session-persistence','--output-format','json','--system-prompt',S],input=p,capture_output=True,text=True,cwd=os.environ['EMPTY'],timeout=300).stdout)
    d=d[-1] if isinstance(d,list) else d; x=d['result']; L=json.loads(x[x.index('{'):x.rindex('}')+1]); json.dump(dict(labels=L,cost=d['total_cost_usd']),open(W+f'{c}.settled.json','w'),ensure_ascii=False)
    O=json.load(open(W+f'{c}.opus.json'))['labels']
    return c,len(bad),len(p),d['total_cost_usd'],round(time.time()-t),[f"D{n+1} {A[n]} / {B[n]} -> {L.get(str(n+1))}"+('' if L.get(str(n+1))==O[n] else f'   (whole-chapter Opus: {O[n]})') for n in bad]
if __name__=='__main__':
    with ThreadPoolExecutor(6) as ex:
        tot=0
        for r in ex.map(go,CH): tot+=r[3]; print(*r[:5]); print('\n'.join('   '+x for x in r[5]))
    print('cost',round(tot,3))
