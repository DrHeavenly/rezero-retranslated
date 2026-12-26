from ev import *
L=lambda t:pickle.load(open(D+f'/flag/hks_{t}.pkl','rb'))
w=lambda d,k:len(d[k][0])+len(d[k][1])
rm=[k for k in lab if lab[k]=='real-meaning']; rw=[k for k in lab if lab[k]=='real-wording']
def line(nm,d,F,sets):
    T=sum(w(d,k) for k in d); print(f'{nm:34s} {len(F)/len(d):4.0%} paras {sum(w(d,k) for k in F)/T:4.0%} text |',' '.join(f'{a} {sum(k in F for k in s)}/{len(s)}' for a,s in sets.items()))
new={(i,n):(j,e) for i in [f'arc07_ch00{x}' for x in range(1,7)] for n,(j,e) in enumerate(zip(C[i][1],C[i][2]))}
F={}
for m in ('opus','sonnet'):
    for x in range(1,7):
        i=f'arc07_ch00{x}'
        for r in json.load(open(f'{D}/full/found_{m}/{i}.json')): F.setdefault((i,int(r['p'])),{})[m]=r
M={1:[138,442],2:[177,232],3:[72,104,203,240],4:[154,156],5:[69,152,215,317],6:[33,41,99,119,217,261,280]}
mean=[(f'arc07_ch00{c}',p) for c in M for p in M[c]]
both=[k for k in F if len(F[k])==2]; op=[k for k in F if 'opus' in F[k]]; so=[k for k in F if 'sonnet' in F[k]]
print('new chapters',len(new),'paras; readers found opus',len(op),'sonnet',len(so),'; of my 21 real meaning ones opus has',sum(k in op for k in mean),'sonnet',sum(k in so for k in mean))
for nm,d,A,B,sets in (('TEST',test,L('med'),L('medC'),{'planted':list(key),'real-mean':rm,'real-word':rw}),('TEST(leaky B)',test,L('med'),L('medB'),{'planted':list(key),'real-mean':rm,'real-word':rw}),('NEW',new,L('newA'),L('newC'),{'real-mean':mean,'both':both,'opus':op,'sonnet':so})):
    print('---',nm,len(A),len(B))
    for a,b in ((9,2),(9,3),(2,9),(2,2),(2,3),(3,3),(3,4)):
        line(f'A>={a} or C>={b}'.replace('A>=9 or ','').replace(' or C>=9',''),d,{k for k in d if A.get(k,9)>=a or B.get(k,9)>=b},sets)
    s={k:A.get(k,9)+B.get(k,9) for k in d}
    for t in (3,4,5): line(f'sum>={t}',d,{k for k in d if s[k]>=t},sets)
