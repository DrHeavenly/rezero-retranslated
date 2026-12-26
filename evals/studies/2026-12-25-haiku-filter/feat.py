from base import *
import numpy as np
TK=pickle.load(open(D+'/flag/tok.pkl','rb')); VJ,VE,uid,tEJ,tJE,s=pickle.load(open(D+'/flag/ibm.pkl','rb')); nE=len(VE)+1
IJ={i:w for w,i in VJ.items()}
def S(a,b):
    q=(a[:,None]*nE+b[None,:]).ravel(); p=np.searchsorted(uid,q); p[p>=len(uid)]=0
    return np.where(uid[p]==q,s[p],0).reshape(len(a),len(b))
def ids(V,w): 
    u=list(dict.fromkeys(V[x] for x in w if x in V)); return np.array(u,dtype=np.int64)
def cov(k,d):
    j,e=TK[d][k]; a,b=ids(VJ,j),ids(VE,e)
    if not len(a) or not len(b): return a,np.zeros(len(a)),b,np.zeros(len(b))
    m=S(a,b); return a,m.max(1),b,m.max(0)
hJ=collections.defaultdict(list); hE=collections.defaultdict(list)
for k in train:
    a,ca,b,cb=cov(k,'train')
    for x,c in zip(a,ca): hJ[x].append(c)
    for x,c in zip(b,cb): hE[x].append(c)
for h in (hJ,hE):
    for x in h: h[x]=np.sort(h[x])
def sur(h,x,c):
    v=h[x]; n=len(v); return -np.log((np.searchsorted(v,c+1e-9,'right')+.5)/(n+1))
names={x for x,w in IJ.items() if w.startswith('K:')}
EN={}  # english ids that are names
for w,i in VE.items(): pass
o=np.argsort(uid%nE,kind='stable'); 
uj=uid//nE; ue=uid%nE
best=np.zeros(nE); np.maximum.at(best,ue,s); isb=(s>=best[ue]-1e-12)&(s>.35)
ENn={int(e) for j,e in zip(uj[isb],ue[isb]) if int(j) in names}
L=np.array([[len(j),len(e.split())] for j,e in train.values()],float); dlg=np.array([j[0] in '「『' for j,e in train.values()])
def lr(j,e): return np.log((len(e.split())+2)/(len(j)+4))
# length ratio percentile among similar lengths/type
B={}
for (j,e) in train.values(): B.setdefault((j[0] in '「『',min(6,int(np.log2(len(j)+1)))),[]).append(lr(j,e))
B={k:np.sort(v) for k,v in B.items()}
NUM={'一':1}
def feats(k,d,DD):
    j,e=DD[k]; a,ca,b,cb=cov(k,d); sa=np.array([sur(hJ,x,c) for x,c in zip(a,ca)]); sb=np.array([sur(hE,x,c) for x,c in zip(b,cb)])
    v=B[(j[0] in '「『',min(6,int(np.log2(len(j)+1))))]; q=(np.searchsorted(v,lr(j,e))+.5)/(len(v)+1)
    na=np.array([x in names for x in a],bool); nb=np.array([x in ENn for x in b],bool)
    tj,te=TK[d][k]; dn=tj.count('_NEG')-te.count('_NEG')
    t=lambda x:np.sort(x)[::-1]
    f=dict(short=-np.log(q),long=-np.log(1-q),maxJ=sa.max(initial=0),maxE=sb.max(initial=0),
      top3J=t(sa)[:3].sum() if len(sa) else 0,top3E=t(sb)[:3].sum() if len(sb) else 0,sumJ=(sa-1).clip(0).sum(),sumE=(sb-1).clip(0).sum(),
      meanJ=sa.mean() if len(sa) else 0,meanE=sb.mean() if len(sb) else 0,
      nameJ=sa[na].max(initial=0),nameE=sb[nb].max(initial=0),negJ=max(dn,0),negE=max(-dn,0),len=np.log(len(j)))
    return f
if __name__=='__main__':
    F={k:feats(k,'test',test) for k in test}
    import random; random.seed(1)
    pickle.dump(F,open(D+'/flag/ftest.pkl','wb')); K=list(test)
    from sklearn.metrics import roc_auc_score as A
    X={n:np.array([F[k][n] for k in K]) for n in F[K[0]]}
    groups=['omission','meaning','actor','addition','awkward','real-meaning','real-wording']
    print('AUC'.ljust(8),*[g[:12].rjust(13) for g in groups])
    neg=np.array([k not in lab for k in K])
    for n,x in X.items():
        r=[]
        for g in groups:
            p=np.array([lab.get(k)==g for k in K]); m=p|neg; r.append(A(p[m],x[m]))
        print(n.ljust(8),*[f'{v:13.2f}' for v in r])
