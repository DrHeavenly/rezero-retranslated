#!/usr/bin/env python3
"""Print a chapter with the agreed labels, for a direct check of lines the models did not dispute."""
import sys,json
from label import *
c=sys.argv[1]; a,b=(int(x) for x in sys.argv[2].split('-')); en,jp=load(c)
s=[json.load(open(W+f'{c}.{m}.json'))['labels'] for m in ARMS]; n=0
for e,j in zip(en,jp):
    if D.is_dialogue(e):
        n+=1; l=[x[n-1] for x in s]
        if a<=n<=b: print(f"D{n} [{l[0] if len(set(l))==1 else ' | '.join(l)}] {e[:170]} // {j[-34:]}")
    elif a<=n<=b: print('   ',e[:150])
