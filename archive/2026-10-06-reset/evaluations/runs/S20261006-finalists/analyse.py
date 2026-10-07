"""Decode frozen findings and measured workflow use; metadata output only."""
from pathlib import Path
import collections, json, re
R=Path(__file__).resolve().parent
load=lambda p:json.loads((R/p).read_text())
items=['J01','J02','J03','J04'];axes=['critical','major','minor','clarity'];fields=['uncached_input_tokens','cached_input_tokens','output_tokens','reasoning_output_tokens_subset','model_response_records']
zero=lambda:{k:0 for k in fields}
def plus(*rows):return {k:sum(x[k] for x in rows) for k in fields}
def select_usage(u):return {'uncached_input':u['uncached_input_tokens'],'cached_input':u['cached_input_tokens'],'output':u['output_tokens']}
agents={a['agent_path']:a for a in load('telemetry/agents.json')['agents']}
def agent(n):
    if n=='/root/s2_n_j02':return load('telemetry/n-j02-before-reuse.json')
    return agents[n]
quality={};changes={};issues={};pairs={}
for item in items:
    check=load(f'scores/check-{item}.json')
    if set(check)!={'source1','source2','english','adjudicate'} or any(v=='missing' for v in check.values()):raise ValueError('Incomplete core coverage')
    mapping=load(f'blind/{item}/map.json')['mapping'];d=load(f'scores/adjudicate-{item}.json')
    quality[item]={};issues[item]={}
    for e in d['entries']:
        for name in mapping[e['label']]:
            arm=name.split('-')[0];quality[item][arm]=e['counts'];issues[item][arm]=[{k:i.get(k) for k in ['id','status','kind','severity','source_coordinates','origin']} for i in e['issues']]
            for u in e.get('uncertainties',[]):
                if not any(z['id']==u.get('id') for z in issues[item][arm]):
                    issues[item][arm].append({k:u.get(k) for k in ['id','kind','severity','source_coordinates','origin']} | {'status':'uncertain'})
    pairs[item]=[]
    for p in load(f'scores/english-{item}.json')['pairwise']:
        pairs[item].append({'pair_id':p['pair_id'],'A':mapping[p['A']],'B':mapping[p['B']],'choice':p['choice'],'basis':p['basis']})
    changes[item]=[]
    for p in d['changes']:
        changes[item].append({'before':mapping[p['before_label']],'after':mapping[p['after_label']],'body_paragraph':p['body_paragraph'],'components':[{k:x.get(k) for k in ['classification','subtype','mechanically_required','linked_defect_ids','severity']} for x in p['components']]})
# Independent posthoc house diagnostics do not change semantic endpoints.
original_house_counts={i:{a:c['house'] for a,c in v.items()} for i,v in quality.items()}
house_uncertain={}
for f in load('scores/house-corrections.json')['overrides']:
    if f['status']=='confirmed':continue
    item=f['item'];mapping=load(f'blind/{item}/map.json')['mapping']
    for name in mapping[f['label']]:
        arm=name.split('-')[0];quality[item][arm]['house']-=1
        if f['status']=='uncertain':house_uncertain.setdefault(item,{}).setdefault(arm,0);house_uncertain[item][arm]+=1
usage={}
prep=plus(*(agent(n) for n in ['/root/s2_packets_12','/root/s2_packets_34']))
n=plus(*(agent(f'/root/s2_n_{i.lower()}') for i in items),agent('/root/s2_mech_n123'))
c=plus(*(agent(f'/root/s2_c_{i.lower()}') for i in items),agent('/root/s2_mech_c23'),load('telemetry/c-mechanical-reuse-segment.json')['usage_delta'])
usage['N']=n;usage['C']=c
for a in ['R','P']:usage[a]=plus(c,*(agent(f'/root/s2_{a.lower()}_{i.lower()}') for i in items))
rows=[{'name':a,'eligible':True,'per_item':{i:{k:quality[i][a][k] for k in axes} for i in items},'usage':select_usage(plus(usage[a],prep))} for a in ['N','C','R','P']]
repeat=[{'item':i,'arm':a,'base':{k:quality[i][a][k] for k in axes},'repeat':{k:quality[i][a+'2'][k] for k in axes}} for i in ['J02','J03'] for a in ['N','C']]
code=re.search(r'```python\n(.*?)\n```',(R/'DESIGN.md').read_text(),re.S).group(1);ns={};exec(code,ns);select=ns['select'];selection=select(rows,repeat);strict=select(rows,repeat,True)
envelopes={a:sum(max(abs(p['base'][a]-p['repeat'][a]) for p in repeat if p['item']==i) for i in ['J02','J03']) for a in axes}
totals={a:{k:sum(quality[i][a][k] for i in items) for k in ['critical','major','minor','clarity','house','uncertain']} for a in ['N','C','R','P']}
q=lambda a:tuple(totals[a][k] for k in axes)
review=min(['R','P'],key=lambda a:(q(a),usage[a]['output_tokens'],usage[a]['uncached_input_tokens'],usage[a]['cached_input_tokens'],a))
strict_review=selection['strict'] in ['R','P']
benefit={k:totals['C'][k]-totals[review][k] for k in axes}
trigger_a=(strict_review and totals[review]['critical']<=totals['C']['critical'] and ((benefit['critical']>0 or benefit['major']>0) or benefit['minor']>envelopes['minor'] or benefit['clarity']>envelopes['clarity']))
trigger_b=any(abs(totals['N'][k]-totals['C'][k])>envelopes[k] for k in ['critical','major'])
# Hypothetical conservative bounds, not additional confirmed findings.
adverse={}
for severity in ['minor','major']:
    rr=json.loads(json.dumps(rows))
    for row in rr:
        for i in items:
            arm=row['name'];already={n for issue in issues[i][arm] if issue['status']=='uncertain' and issue['kind']!='house' for n in issue['source_coordinates']}
            unknown_coords={p['body_paragraph'] for p in changes[i] if p['after'][0].startswith(arm+'-') and any(x['classification']=='unknown' for x in p['components'])}
            row['per_item'][i][severity]+=sum(z['status']=='uncertain' and z['kind']!='house' for z in issues[i][arm])+len(unknown_coords-already)
    adverse[severity]=select(rr,repeat)
f_usage=plus(agent('/root/s2_f_j02'),agent('/root/s2_f_j03'),agent('/root/s2_mech_f23'))
result={'chapters':4,'artifacts':22,'original_house_counts':original_house_counts,'posthoc_house_uncertain':house_uncertain,'quality_per_item':quality,'totals':totals,'rows':rows,'fresh_repeat_pairs':repeat,'envelopes_all_axes':envelopes,'selection':selection,'zero_tolerance_selection':strict,'common_preparation_usage':prep,'workflow_execution_usage_excluding_common':usage,'workflow_usage_with_common':{a:plus(u,prep) for a,u in usage.items()},'F_two_anchor_execution_usage':f_usage,'review_change_components':changes,'reader_pairs_descriptive':pairs,'issue_metadata':issues,'uncertain_source_counts':{i:{a:sum(z['status']=='uncertain' and z['kind']!='house' for z in v) for a,v in aa.items()} for i,aa in issues.items()},'uncertainty_bound_definition':'Conservative scenario: every unresolved source finding and every unknown review-change paragraph not already covered by one is adverse, once each. Not confirmed errors.', 'uncertainty_adverse_bound_selections':adverse,'extension_trigger':{'triggered':bool(trigger_a or trigger_b),'condition_a':bool(trigger_a),'condition_b':bool(trigger_b),'selected_review_method':review,'benefit_over_C':benefit,'repeat_envelopes':envelopes}}
(R/'scores/summary.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({k:result[k] for k in ['totals','selection','zero_tolerance_selection','extension_trigger']}))
