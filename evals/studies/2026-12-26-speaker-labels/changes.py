#!/usr/bin/env python3
"""Print what --recheck changed, in context: changes.py arc08 [part/parts]"""
import sys,json
sys.path.insert(0,'tools')
import label_speakers as L
ps=sorted(L.OUT.glob(f'{sys.argv[1]}*.settled.json')); i,of=(int(x) for x in (sys.argv[2] if len(sys.argv)>2 else '1/1').split('/')); jobs=[]
for p in ps:
    d=json.loads(p.read_text()); jobs+=[(p.name[:-13],r,d['labels']) for r in d.get('rechecked',[])]
size=-(-len(jobs)//of)
for c,(n,old,new),v in jobs[(i-1)*size:i*size]:
    en,jp,ix=L.load(c); num={k:m for m,k in enumerate(ix)}; k0=ix[n-1]; print(f'## {c} D{n}: {old} -> {new}')
    for k in range(max(0,k0-3),min(len(en),k0+3)): print((f'  [{v[num[k]]}] ' if k in num else '  - ')+en[k][:130]+(' | '+jp[k][:60] if k==k0 else ''))
