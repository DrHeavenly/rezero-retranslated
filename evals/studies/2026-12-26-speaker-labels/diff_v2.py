#!/usr/bin/env python3
"""Lines where the stricter tool run (v2) differs from the first settled result, in context."""
import sys,json
from label import *
for c in CH:
    en,jp=load(c); ix=[k for k,e in enumerate(en) if D.is_dialogue(e)]
    a,b=(json.load(open(W+f'{c}.{m}.json'))['labels'] for m in ('haiku-a','haiku-b')); s=json.load(open(W+f'{c}.settled.json'))['labels']
    old=[a[n] if a[n]==b[n] else s[str(n+1)] for n in range(len(ix))]; v=json.load(open(W+f'v2/{c}.settled.json')); new=v['labels']
    print('#####',c,'asked',len(v['asked']))
    for n,k in enumerate(ix):
        if old[n]!=new[n]:
            print(f"D{n+1} {old[n]} -> {new[n]}{'' if n+1 in v['asked'] else ' (not asked)'}\n    < {en[k-1][-150:] if k else ''}\n    = {en[k][:130]}\n    > {en[k+1][:170] if k+1<len(en) else ''}")
