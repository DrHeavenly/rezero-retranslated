#!/usr/bin/env python3
"""Agreement between label sets, and the disputed lines in context (`show <chapter>`)."""
import sys,json,collections
from label import *
A=['haiku-a','haiku-b','opus']
def sets(c): return {a:json.load(open(W+f'{c}.{a}.json')) for a in A}
if len(sys.argv)<2:
    T=collections.Counter()
    for c in CH:
        s=sets(c); L=list(zip(*(s[a]['labels'] for a in A))); r=collections.Counter(n=len(L),hh=sum(x[0]==x[1] for x in L),ho=sum(x[0]==x[2] for x in L),ho2=sum(x[1]==x[2] for x in L),all3=sum(len(set(x))==1 for x in L),hh_not_o=sum(x[0]==x[1]!=x[2] for x in L)); T+=r
        print(c,dict(r)); print('   ',{a:dict(collections.Counter(s[a]['labels']).most_common(14)) for a in A})
    print(dict(T)); print('cost',{a:round(sum(sets(c)[a]['cost'] for c in CH),3) for a in A})
else:
    c=sys.argv[1]; en,jp=load(c); s=sets(c); n=0; ix=[]
    for k,e in enumerate(en):
        if D.is_dialogue(e): ix.append(k)
    bad=[n for n,k in enumerate(ix) if len({s[a]['labels'][n] for a in A})>1]; want=set()
    for n in bad: want|=set(range(max(0,ix[n]-3),min(len(en),ix[n]+3)))
    last=None; num={k:n for n,k in enumerate(ix)}
    for k in sorted(want):
        if last is not None and k!=last+1: print('   ...')
        last=k; n=num.get(k)
        if n is None: print('   ',en[k][:260])
        else:
            l=[s[a]['labels'][n] for a in A]; print(f"{'>>' if n in bad else '  '} D{n+1} [{' | '.join(l) if n in bad else l[0]}] {en[k][:260]}"+(f' // {jp[k][:120]}' if n in bad else ''))
