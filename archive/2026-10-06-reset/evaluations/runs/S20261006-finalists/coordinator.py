"""Sealed experiment utilities. Never print translation prose."""
from pathlib import Path
import hashlib, itertools, json, random, re, shutil, sys
RUN=Path(__file__).resolve().parent

def read(name): return json.loads((RUN/name).read_text())
def save(name,data):
    p=RUN/name;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(data,indent=2)+'\n')
def blocks(path): return [p.strip() for p in re.split(r'\n\s*\n',path.read_text().strip()) if p.strip()]
def body(path): return [p for p in blocks(path) if not p.startswith('#') and p!='***']
def freeze(item, extension=False):
    arms=['N','X','R'] if extension else ['N','C','R','P']+(['N2','C2','F'] if item in ['J02','J03'] else [])
    expected=[f'{a}-{item}.md' for a in arms]
    if any(not (RUN/'candidates'/f).exists() for f in expected):raise ValueError('Missing completed candidate')
    folder=f'blind/extension/{item}' if extension else f'blind/{item}'
    dest=RUN/folder
    if (dest/'map.json').exists(): raise ValueError('Frozen blind item already exists')
    dest.mkdir(parents=True,exist_ok=True)
    groups={}
    for name in expected:
        data=(RUN/'candidates'/name).read_bytes();h=hashlib.sha256(data).hexdigest()
        groups.setdefault(h,[]).append(name)
    seed=610600+int(item[-2:])+(1000 if extension else 0);rng=random.Random(seed);grouped=list(groups.values());rng.shuffle(grouped)
    mapping={}; labels=[]
    for i,names in enumerate(grouped):
        label=f'T{i+1:02d}';labels.append(label);mapping[label]=names
        shutil.copyfile(RUN/'candidates'/names[0],dest/f'{label}.md')
    orders={}
    for who in ['source1','source2','english']:
        order=labels[:];rng.shuffle(order);orders[who]=order
    pairs=[]
    for i,(a,b) in enumerate(itertools.combinations(labels,2)):
        if rng.randrange(2):a,b=b,a
        pairs.append({'pair_id':f'Q{i+1:02d}','A':a,'B':b})
    rng.shuffle(pairs)
    base='N' if extension else 'C'
    before=next(k for k,v in mapping.items() if f'{base}-{item}.md' in v)
    changes=[]
    for a in (['X'] if extension else ['R','P']):
        after=next(k for k,v in mapping.items() if f'{a}-{item}.md' in v)
        x=blocks(RUN/'candidates'/f'{base}-{item}.md');y=blocks(RUN/'candidates'/f'{a}-{item}.md')
        xb=[p for p in x if not p.startswith('#') and p!='***'];yb=[p for p in y if not p.startswith('#') and p!='***']
        if len(xb)!=len(yb):raise ValueError('Review paragraph count changed')
        coords=[n for n,(p,q) in enumerate(zip(xb,yb),1) if p!=q]
        if x[0]!=y[0]:coords=[0]+coords
        changes.append({'pair_id':f'K{len(changes)+1:02d}','before_label':before,'after_label':after,'changed_coordinates':coords})
    save(f'{folder}/map.json',{'seed':seed,'mapping':mapping,'candidate_sha256':{f:hashlib.sha256((RUN/'candidates'/f).read_bytes()).hexdigest() for f in expected}})
    save(f'{folder}/assignments.json',{'item_id':item,'labels':labels,'orders':orders,'pairs':pairs,'expected_body_paragraphs':next(x['body_paragraphs'] for x in read('manifest.json')['items'] if x['id']==item)})
    save(f'{folder}/changes.json',{'item_id':item,'pairs':changes})
    print(json.dumps({'item':item,'artifacts':len(expected),'unique_texts':len(labels),'changed_paragraphs':sum(len(p['changed_coordinates']) for p in changes)}))

def check(item, extension=False):
    folder=f'blind/extension/{item}' if extension else f'blind/{item}'
    prefix='extension-' if extension else ''
    task=read(f'{folder}/assignments.json');labels=set(task['labels']);n=task['expected_body_paragraphs'];out={}
    for role in ['source1','source2','english']:
        p=RUN/'scores'/f'{prefix}{role}-{item}.json'
        if not p.exists():out[role]='missing';continue
        d=json.loads(p.read_text());assert set(d['labels'])==labels;assert {e['label'] for e in d['entries']}==labels;assert len(d['entries'])==len(labels)
        for e in d['entries']:
            c=e['coverage'];assert c['body_paragraphs_total']==n
            if role=='english':assert c['full_output_read'] and c['title_read'] and c['body_paragraphs_read']==n and not c['unread_coordinates']
            else:assert c['full_source_read'] and c['full_output_read'] and c['title_compared'] and c['body_paragraphs_compared']==n and c['full_source_comparison_completed'] and c['dividers_and_beats_compared'] and not c['unreviewed_coordinates']
        if role=='english':
            expected={p['pair_id']:(p['A'],p['B']) for p in task['pairs']}
            assert len(d['pairwise'])==len(expected) and {p['pair_id']:(p['A'],p['B']) for p in d['pairwise']}==expected
        out[role]={'labels':len(labels),'issues':sum(len(e.get('issues',[])) for e in d['entries']),'uncertainties':sum(len(e.get('uncertainties',[])) for e in d['entries'])}
    adj=RUN/'scores'/f'{prefix}adjudicate-{item}.json'
    if adj.exists():
        d=json.loads(adj.read_text());assert set(d['labels'])==labels;assert {e['label'] for e in d['entries']}==labels
        c=d['coverage'];assert c['full_source_read'] and c['all_outputs_read'] and not c['unreviewed_coordinates'];assert c['reported_findings_total']==c['reported_findings_decided'];assert c['changed_paragraphs_total']==c['changed_paragraphs_verified']
        expected={(p['pair_id'],i) for p in read(f'{folder}/changes.json')['pairs'] for i in p['changed_coordinates']}
        assert {(x['pair_id'],x['body_paragraph']) for x in d['changes']}==expected and len(d['changes'])==len(expected)
        out['adjudicate']={'coverage':c,'counts':{e['label']:e['counts'] for e in d['entries']},'change_components':{k:sum(x['classification']==k for p in d['changes'] for x in p['components']) for k in ['necessary_source','clarity','optional','introduced','unknown']}}
    save(f'scores/{prefix}check-{item}.json',out);print(json.dumps({'item':item,**out}))
if __name__=='__main__':
    {'freeze':freeze,'check':check}[sys.argv[1]](sys.argv[2], '--extension' in sys.argv[3:])
