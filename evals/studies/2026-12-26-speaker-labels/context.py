#!/usr/bin/env python3
"""Print labels from the full run in context: context.py arc07_ch010:1-20 arc07_ch049:81"""
import sys,json
sys.path.insert(0,'tools')
import label_speakers as L
for a in sys.argv[1:]:
    c,r=a.split(':'); lo,hi=(int(x) for x in (r.split('-')*2)[:2]); en,jp,ix=L.load(c); hi=min(hi,len(ix))
    v=json.loads((L.OUT/f'{c}.settled.json').read_text())['labels']; num={k:n for n,k in enumerate(ix)}
    print('=====',a)
    for k in range(max(0,ix[lo-1]-3),min(len(en),ix[hi-1]+3)): print(f'D{num[k]+1} [{v[num[k]]}] {en[k][:170]}' if k in num else '    '+en[k][:230])
