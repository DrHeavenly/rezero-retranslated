# data: train = corpus minus six test chapters; test = pre-repair text (d06b9993) with the 60 planted errors
import sys,json,re,subprocess,pickle,os,collections
D='/private/tmp/claude-501/-Users-user-dev-rezero-retranslated/afd6de77-ad83-4b3c-ae67-16533eb137fe/scratchpad'
sys.path[:0]=[D,'tools']
from wb import C,paragraphs
T6=['arc07_ch014','arc07_ch060','arc08_ch021','arc09_ch014','arc09_ch025','arc10_ch013']
key={(a,n):(k,o,x) for a,n,k,o,x in json.load(open(D+'/s6/key.json'))}
real={}
for e in json.load(open(D+'/planF.json'))['edits']:
    i=os.path.basename(e['final'])[:-9]; real[(i,e['block'])]='real-wording' if e['findings'][0] in('clumsy sentence','誤解 is a noun echo') else 'real-meaning'
test={}
for i in T6:
    en=paragraphs(subprocess.run(['git','show',f'd06b9993:{C[i][0]}'],capture_output=True,text=True,check=True).stdout)
    jp=C[i][1]; assert len(en)==len(jp)
    for n,(j,e) in enumerate(zip(jp,en)):
        if (i,n) in key: assert e==key[(i,n)][1],(i,n); e=key[(i,n)][2]
        test[(i,n)]=(j,e)
train={(i,n):(j,e) for i,(f,jp,en) in C.items() if i not in T6 for n,(j,e) in enumerate(zip(jp,en))}
lab={k:key[k][0] for k in key}
for k,v in real.items():
    lab.setdefault(k,v)
if __name__=='__main__': print(len(train),len(test),collections.Counter(lab.values()))
