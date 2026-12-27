import re,html,json,random,glob,os,sys
ROOT=__import__('os').path.abspath(__file__+'/../../../..')+'/'; R=random.Random(20261228)
J=('※','△','▼','◆','＊','*')
def norm(p):
    p=re.sub(r'\[\d+\]','',p).replace('\xa0',' ')
    m=re.match(r"^[^\[\]“”\"]{1,60}?:\s*(\[.*)$",p,re.S)
    if m: p=m[1]
    if p.startswith('['): p='“'+p[1:].rstrip(); p=p[:-1]+'”' if p.endswith(']') else p
    p=p.replace('[','“').replace(']','”')
    p=p.replace('「','“').replace('」','”').replace('『','').replace('』','')
    T=r"(?:[A-Z?][\w?&’'.\- ]{0,40}?|\?+)"
    p=re.sub(r'^'+T+r'\s*:\s*(?=[“"])','',p); p=re.sub(r'^([“"])'+T+r'\s*:\s*',r'\1',p)
    p=re.sub(r'\*+|_{2,}','',p); p=re.sub(r'\s*[―—–─]{1,}\s*','—',p); p=p.replace('...','…').replace("'",'’')
    p=re.sub(r'"([^"]*)"',r'“\1”',p); p=re.sub(r'‘([^’]*)’(?!\w)',r'‘\1’',p); return re.sub(r'\s+',' ',p).strip()
def wct(k):
    if k.startswith('7-'): P=open(f'git7/{int(k[2:]):03}.md').read().split('\n\n'); cred=''
    elif k=='if-pride':
        P=[]; cred='PDF on WCT site'
        for l in open('pride_raw.md').read().split('Translation Notes:')[0].splitlines():
            l=l.strip()
            if not l: continue
            if P and not re.search(r'[.!?…”"’\]—–-]$',P[-1]) and not (l[0] in '“"' and P[-1][-1] in ':,'): P[-1]+=' '+l
            else: P.append(l)
    else:
        h=open(f'html/{k}.html',errors='ignore').read()
        if 'indefinitely stop' in h: return None,''
        h=re.sub(r'<sup.*?</sup>','',h,flags=re.S); b=h[h.find('entry-content'):]
        P=[html.unescape(re.sub('<[^>]+>','',re.sub(r'<br\s*/?>','\n\n',x))) for x in re.findall(r'<p[ >].*?</p>',b,re.S)]
        P=[y for x in P for y in x.split('\n\n')]; cred=' '.join(x.strip() for x in P[:14] if re.search(r'ranslat|dited|heck',x))[:300]
    def untag(x):
        m=re.match(r'^(?:[A-Z][\w’&-]*(?: [A-Z&][\w’&-]*){0,2}|\?+)\s*:\s*(\S.*)$',x); return '“'+m[1].strip('“”')+'”' if m else x
    return [untag(norm(x)) for x in P if x.strip() and not x.strip().startswith(J) and not x.strip().startswith('#')],cred
def ours(k):
    if k.startswith('if-'): b=ROOT+f'raws_jp/if/if_{k[3:]}_jp.md',ROOT+f'final_if_routes/if_{k[3:]}_final.md'
    else: a,c=k.split('-'); n=f'arc{int(a):02}_ch{int(c):03}'; b=ROOT+f'raws_jp/arc_{a}/{n}_jp.md',ROOT+f'final_chapters/arc_{a}/{n}_final.md'
    jp=[x.strip() for x in open(b[0]).read().splitlines() if x.strip()]; en=[x.strip() for x in re.split(r'\n\s*\n',open(b[1]).read()) if x.strip()]
    assert len(jp)==len(en),k; return jp,en
STOP=set('the a an of to and in that was it he his her she i you is for on with as at had but not be this from they by'.split())
tok=lambda s:set(re.findall(r'[a-z]{2,}',s.lower().replace('’','')))-STOP
def align(en,w):
    E=[tok(x) for x in en]; W=[tok(x) for x in w]; n,m=len(E),len(W); D=[[0]*(m+1) for _ in range(n+1)]
    def s(i,j):
        a,b=E[i],W[j]
        if not a or not b: return .15 if a==b else 0
        return max(0,len(a&b)/(min(len(a),len(b))+2)*(1 if min(len(a),len(b))/max(len(a),len(b))>.3 else .4)-.08)
    S=[[s(i,j) if abs(i/n-j/m)<.12 else 0 for j in range(m)] for i in range(n)]
    for i in range(1,n+1):
        for j in range(1,m+1): D[i][j]=max(D[i-1][j],D[i][j-1],D[i-1][j-1]+S[i-1][j-1])
    M={}; i,j=n,m
    while i and j:
        if S[i-1][j-1]>0 and abs(D[i][j]-D[i-1][j-1]-S[i-1][j-1])<1e-9: M[i-1]=j-1; i-=1; j-=1
        elif D[i][j]==D[i-1][j]: i-=1
        else: j-=1
    return M
def passages(k,num):
    global R
    if not k.startswith('7-'): R=random.Random('20261228'+k)
    w,cred=wct(k)
    if not w: return []
    jp,en=ours(k); M=align(en,w); cov=len(M)/len(en); out=[]; taken=set(); N=6
    st=list(range(2,len(jp)-N-1)); R.shuffle(st)
    for s in st:
        r=range(s,s+N); L=sum(len(jp[i]) for i in r)
        if not 170<=L<=480 or any(jp[i].startswith(('※','△','＊','*','◆')) for i in r) or taken&set(r): continue
        if s not in M or s+N-1 not in M or sum(i in M for i in r)<N-1 or not N-1<=M[s+N-1]-M[s]+1<=N+1: continue
        if s-1 in M and M[s-1]!=M[s]-1: continue
        if s+N in M and M[s+N]!=M[s+N-1]+1: continue
        taken|=set(r); out.append(dict(id=f'{k}:{s}',key=k,s=s,jp=[jp[i] for i in r],ours=[norm(en[i]) for i in r],wct=w[M[s]:M[s+N-1]+1],before=jp[max(0,s-4):s],ourflip=R.random()<.5))
        if len(out)==num: break
    print(k,'ours',len(en),'wct',len(w),'aligned %.2f'%cov,'got',len(out),cred[:140]); return out
if __name__=='__main__':
    pick=[p[0] for p in json.load(open('pick.json'))]; P=[]
    for a in ('7','8','9','10'):
        n=0
        for k in [k for k in pick if k.startswith(a+'-') and (a!='7' or not 54<=int(k[2:])<=59)]:
            if n==25: break
            if a!='7' and not os.path.exists(f'html/{k}.html'): continue
            try: q=passages(k,1)
            except Exception as e: print(k,'ERR',repr(e)[:100]); continue
            P+=q; n+=len(q)
    for k in [k for k in pick if k.startswith('if-') and os.path.exists(ROOT+f'raws_jp/if/if_{k[3:]}_jp.md') and (k=='if-pride' or os.path.exists(f'html/{k}.html'))]:
        P+=passages(k,int(os.environ.get('IFN','8')))
    old={p['id']:p for p in json.load(open('p7.json'))}; assert all(p==old[p['id']] for p in P if p['id'] in old) and set(old)<={p['id'] for p in P},'arc 7 changed'
    json.dump(P,open('passages.json','w'),ensure_ascii=False,indent=1); print(len(P))
