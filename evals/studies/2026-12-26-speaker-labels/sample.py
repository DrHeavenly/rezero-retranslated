#!/usr/bin/env python3
"""Random windows of labelled dialogue to read cold: sample.py arc08 [windows] [seed]"""
import sys,json,random
sys.path.insert(0,'tools')
import label_speakers as L
a,w,seed=sys.argv[1],int((sys.argv[2:] or [14])[0]),int((sys.argv[3:] or [1])[0]); random.seed(f'{a}{seed}')
pool=[]
for p in sorted(L.OUT.glob(f'{a}*.settled.json')):
    v=json.loads(p.read_text())['labels']; pool+=[(p.name[:-13],s) for s in range(0,max(1,len(v)-11),12)]
for c,s in sorted(random.sample(pool,min(w,len(pool)))):
    en,jp,ix=L.load(c); v=json.loads((L.OUT/f'{c}.settled.json').read_text())['labels']; num={k:n for n,k in enumerate(ix)}; e=min(s+12,len(ix)); print(f'## {c} D{s+1}-{e}')
    for k in range(max(0,ix[s]-2),min(len(en),ix[e-1]+2)):
        print(f'[{v[num[k]]}] {en[k][:120]} | {jp[k][:45]}' if k in num else '  - '+en[k][:150])
