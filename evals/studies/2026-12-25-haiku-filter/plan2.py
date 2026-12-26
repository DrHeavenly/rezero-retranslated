import sys,json;sys.path[:0]=['translations/work/haiku-scan','/private/tmp/claude-501/-Users-user-dev-rezero-retranslated/afd6de77-ad83-4b3c-ae67-16533eb137fe/scratchpad']
from judged import items,C
# usage: plan2.py <start> <end> <out> <choices.json>  choices: {"no":[idx],"sub":{idx:[old,new]},"text":{idx:full}}
a,b,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]; ch=json.load(open(sys.argv[4])); E=[]; bad=0
for z,(i,n,q,o,f) in enumerate(items()):
    if not a<=z<b or o['verdict']=='reject' or z in ch['no']: continue
    s=ch['sub'].get(str(z)); f=ch['text'].get(str(z),f)
    if s:
        if f.count(s[0])!=1: print('BAD SUB',z,f); bad=1
        f=f.replace(s[0],s[1])
    if f==C[i][2][n]: print('same',z); continue
    E.append({'final':C[i][0],'block':n,'findings':[q['problem']],'before':C[i][2][n],'after':f})
E.sort(key=lambda e:(e['final'],e['block'])); assert not bad and len({(e['final'],e['block']) for e in E})==len(E)
json.dump({'agent':'Claude Opus 5.6','authorization':'User request 2026-12-25: Haiku scan of Arcs 7-10, flagged paragraphs checked and judged by Opus, confirmed fixes applied','edits':E},open(out,'w'),ensure_ascii=False,indent=1); print(len(E),len({e['final'] for e in E}))
