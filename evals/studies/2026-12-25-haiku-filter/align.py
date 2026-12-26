from base import *
import numpy as np, fugashi, snowballstemmer, time
tg=fugashi.Tagger(); st=snowballstemmer.stemmer('english')
STOP=set("a an the of to in on at and or but as it its is was were be been being that this these those with for by from had has have do did does would could will can may might so if then than there here his her him he she they them their i you we me my your our us s t d ll re ve m into out up down over what which who when where how all just even only also very own about more some any one such no-op itself himself herself themselves shall should must".split())
NEG={'not','no','never','nothing','none','nobody','neither','nor','cannot','without','nowhere'}
def etok(s):
    s=s.replace('’',"'").lower(); s=re.sub(r"\b(can|won|shan)'t\b",r'\1 not',s); s=re.sub(r"n't\b",' not',s); s=s.replace('cannot','can not')
    w=re.findall(r"[a-zà-ÿ]+(?:-[a-zà-ÿ]+)*|\d+",s); out=[]
    for x in w:
        for y in ([x] if len(x.split('-'))==1 else x.split('-')):
            if y in STOP: continue
            out.append('_NEG' if y in NEG else st.stemWord(y))
    return out
KATA=re.compile(r'[ァ-ヴー・]{2,}')
def jtok(s):
    out=[]; pos=0
    def tk(x):
        for w in tg(x):
            p=w.feature.pos1; l=(w.feature.lemma or w.surface).split('-')[0]
            if w.surface in('ない','なかっ','なく','なけれ','ん','ぬ','ず','まい','無い','なし') and p in('助動詞','形容詞'): out.append('_NEG'); continue
            if p in('名詞','動詞','形容詞','副詞','形状詞','代名詞','接尾辞','連体詞','感動詞','接頭辞') and w.feature.pos2 not in('非自立可能',) or (p=='動詞' and re.search('[一-龥]',w.surface)): out.append(l)
    for m in KATA.finditer(s):
        tk(s[pos:m.start()]); out.extend('K:'+x for x in m.group().split('・') if x); pos=m.end()
    tk(s[pos:]); return out
if __name__=='__main__':
    t0=time.time()
    tok={k:(jtok(j),etok(e)) for d in (train,test) for k,(j,e) in d.items()}
    # context: keep keys distinct
    TK={'train':{k:tok[k] for k in train},'test':{k:tok[k] for k in test}}
    pickle.dump(TK,open(D+'/flag/tok.pkl','wb')); print('tok',time.time()-t0)
    def vocab(ix):
        c=collections.Counter(w for v in TK['train'].values() for w in set(v[ix])); return {w:i+1 for i,w in enumerate(w for w,n in c.items() if n>=3)}
    VJ,VE=vocab(0),vocab(1); print(len(VJ),len(VE))
    def pairs(d,fix):
        P=[];J=[];E=[]
        for p,(j,e) in enumerate(d.values()):
            a=np.unique(np.array([VJ.get(w,0) for w in j],dtype=np.int64)); b=np.unique(np.array([VE.get(w,0) for w in e],dtype=np.int64)); a=a[a>0]; b=b[b>0]
            a=np.r_[0,a]; b=np.r_[0,b]
            J.append(np.repeat(a,len(b)));E.append(np.tile(b,len(a)));P.append(np.full(len(a)*len(b),p))
        return map(np.concatenate,(P,J,E))
    P,J,E=pairs(TK['train'],0); nE=len(VE)+1; nJ=len(VJ)+1
    uid,inv=np.unique(J.astype(np.int64)*nE+E,return_inverse=True); uj=uid//nE; ue=uid%nE; print('pairs',len(P),'uniq',len(uid),time.time()-t0)
    def em(cond,out,nc,no,uc,uo):
        # p(out|cond), 0 = NULL cond
        ok=out>0; t=np.ones(len(uid)); grp=P*no+out; g,gi=np.unique(grp,return_inverse=True)
        for it in range(8):
            w=t[inv]*ok; z=np.bincount(gi,w); w/=np.maximum(z[gi],1e-12)
            c=np.bincount(inv,w,len(uid)); tot=np.bincount(uc,c,nc); t=np.maximum(c-0.3,0)/np.maximum(tot[uc],1e-9)
        return t
    tEJ=em(J,E,nJ,nE,uj,ue); print('em1',time.time()-t0); tJE=em(E,J,nE,nJ,ue,uj); print('em2',time.time()-t0)
    s=np.sqrt(tEJ*tJE); s[(uj==0)|(ue==0)]=0
    pickle.dump((VJ,VE,uid,tEJ,tJE,s),open(D+'/flag/ibm.pkl','wb'))
    IE={i:w for w,i in VE.items()}
    for q in ['右足','兄','死ぬ','塔','K:スバル','_NEG','三','微笑む','帝都']:
        if q in VJ:
            m=uj==VJ[q]; o=np.argsort(-s[m])[:6]; print(q,[(IE.get(x),round(float(y),3)) for x,y in zip(ue[m][o],s[m][o])])
