from feat import *
from align import jtok,etok
import random
random.seed(5)
NM=re.compile(r"(?<![.!?“—] )(?<!^)\b[A-Z][a-z]{2,}\b")
cont=[w for k in random.sample(list(train),4000) for w in re.findall(r"\b[a-z]{5,}\b",train[k][1])]
allN=[w for k in random.sample(list(train),6000) for w in NM.findall(train[k][1])]
def corrupt(e,typ):
    if typ==0: # drop a clause
        p=re.split(r'(?<=[,.;!?])\s+',e)
        if len(p)<2: return None
        x=random.randrange(len(p)); 
        if len(p[x].split())<4: return None
        return ' '.join(p[:x]+p[x+1:])
    if typ==1:
        n=list(dict.fromkeys(NM.findall(e)))
        if len(n)>=2: a,b=random.sample(n,2); return re.sub(rf'\b({a}|{b})\b',lambda m:b if m.group()==a else a,e)
        if n: return re.sub(rf'\b{n[0]}\b',random.choice(allN),e)
    if typ==2:
        for a,b in ((r' not\b',''),(r"n’t\b",''),(r'\b(was|is|were|had|could|would) ',r'\1 not ')):
            m=list(re.finditer(a,e))
            if m: m=random.choice(m); return e[:m.start()]+m.expand(b)+e[m.end():]
    if typ==3:
        m=list(re.finditer(r'\b[a-z]{5,}\b',e))
        if m: m=random.choice(m); return e[:m.start()]+random.choice(cont)+e[m.end():]
ks=[k for k in random.sample(list(train),24000) if len(train[k][0])>8]
DD={};TK['syn']={};Y={}
for q,k in enumerate(ks):
    j,e=train[k]; y=0
    if q%2:
        e2=corrupt(e,random.choice([0,1,1,2,3,3]))
        if not e2 or e2==e: continue
        e=e2;y=1
    DD[k]=(j,e); TK['syn'][k]=(TK['train'][k][0],etok(e)); Y[k]=y
Fs={k:feats(k,'syn',DD) for k in DD}; N=list(next(iter(Fs.values())))
X=np.array([[Fs[k][n] for n in N] for k in DD]); y=np.array([Y[k] for k in DD])
from sklearn.ensemble import HistGradientBoostingClassifier as H
m=H(max_iter=200,learning_rate=.06,max_leaf_nodes=15,l2_regularization=1).fit(X,y)
K=list(test); Ft={k:feats(k,'test',test) for k in K}
p=dict(zip(K,m.predict_proba(np.array([[Ft[k][n] for n in N] for k in K]))[:,1])); pickle.dump(p,open(D+'/flag/combo.pkl','wb'))
from ev import ev,by
print(len(y),y.mean()); ev('combo',p,K,full=True)
ev('combo/len',{k:p[k]/(len(test[k][0])+25)**.3 for k in K},K,full=True)
by(p,K,.2,True); by(p,K,.3,True)
