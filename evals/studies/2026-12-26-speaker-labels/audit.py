#!/usr/bin/env python3
"""Mechanical checks on a finished labelling run: names used before the text gives them, odd label variants, and heavy ??? use."""
import sys,json,re,glob,os,collections
sys.path.insert(0,'tools')
import label_speakers as L
ids=[os.path.basename(p)[:-13] for p in sorted(glob.glob(str(L.OUT/f'{sys.argv[1]}*.settled.json')))]
tot=collections.Counter(); early=[]; per={}
for c in ids:
    en,jp,ix=L.load(c); v=json.loads((L.OUT/f'{c}.settled.json').read_text())['labels']; assert len(v)==len(ix),c
    prev=L.before(c); tail='\n'.join(L.paras(prev)[-12:]) if prev else ''; per[c]=v; tot.update(v)
    for n,k in enumerate(ix):
        x=v[n]
        if x=='???' : continue
        w=re.escape(x.split()[-1]); seen='\n'.join(en[:k])+tail
        if not re.search(w,seen,re.I): early.append((c,n+1,x,'in line' if re.search(w,en[k],re.I) else 'later' if re.search(w,'\n'.join(en[k+1:]),re.I) else 'never',en[k][:90],(en[k+1] if k+1<len(en) else '')[:150]))
print(len(ids),'chapters',sum(tot.values()),'lines',tot['???'],'???'); print(len(tot),'labels'); print(tot.most_common(400))
print('\nHEAVY ???',[(c,v.count('???'),len(v)) for c,v in per.items() if v.count('???')>max(8,.12*len(v))])
print('\nEARLY',len(early),collections.Counter(e[3] for e in early))
for e in early: print(e)
