"""Decode final extension metadata without emitting source or English evidence."""
from pathlib import Path
import collections, json, re
R=Path(__file__).resolve().parent
load=lambda p:json.loads((R/p).read_text())
items=['J01','J02','J03','J04'];arms=['N','X','R'];axes=['critical','major','minor','clarity']
fields=['uncached_input_tokens','cached_input_tokens','output_tokens','reasoning_output_tokens_subset','model_response_records']
def plus(*rows):return {k:sum(x[k] for x in rows) for k in fields}
core=load('scores/summary.json');agents={x['agent_path']:x for x in load('telemetry/agents.json')['agents']}
quality={};issues={};changes={};pairs={}
for item in items:
    check=load(f'scores/extension-check-{item}.json')
    if set(check)!={'source1','source2','english','adjudicate'} or any(v=='missing' for v in check.values()):raise ValueError('Incomplete extension coverage')
    mapping=load(f'blind/extension/{item}/map.json')['mapping'];d=load(f'scores/extension-adjudicate-{item}.json')
    quality[item]={};issues[item]={}
    for e in d['entries']:
        for name in mapping[e['label']]:
            arm=name.split('-')[0];quality[item][arm]=e['counts']
            issues[item][arm]=[{k:i.get(k) for k in ['id','status','kind','severity','source_coordinates','english_coordinates','origin']} for i in e['issues']]
            # Some adjudicators use the explicit unresolved-record array.
            for u in e.get('uncertainties',[]):
                if any(z['id']==u.get('id') for z in issues[item][arm]):continue
                issues[item][arm].append({'id':u.get('id'), 'status':'uncertain','kind':u.get('kind','meaning'),'severity':u.get('severity'),'source_coordinates':u.get('source_coordinates',[]),'english_coordinates':u.get('english_coordinates',[])})
    changes[item]=[{'before':mapping[p['before_label']],'after':mapping[p['after_label']],'body_paragraph':p['body_paragraph'],'components':[{k:x.get(k) for k in ['classification','subtype','mechanically_required','linked_defect_ids','severity']} for x in p['components']]} for p in d['changes']]
    pairs[item]=[{'pair_id':p['pair_id'],'A':mapping[p['A']],'B':mapping[p['B']],'choice':p['choice'],'basis':p['basis']} for p in load(f'scores/extension-english-{item}.json')['pairwise']]
usage={a:core['workflow_usage_with_common'][a] for a in ['N','R']}
usage['X']=plus(usage['N'],*(agents[f'/root/s2_x_{i.lower()}'] for i in items),agents['/root/s2_mech_x3'])
rows=[{'name':a,'eligible':True,'per_item':{i:{k:quality[i][a][k] for k in axes} for i in items},'usage':{'uncached_input':usage[a]['uncached_input_tokens'],'cached_input':usage[a]['cached_input_tokens'],'output':usage[a]['output_tokens']}} for a in arms]
code=re.search(r'```python\n(.*?)\n```',(R/'DESIGN.md').read_text(),re.S).group(1);ns={};exec(code,ns);select=ns['select'];repeat=core['fresh_repeat_pairs']
totals={a:{k:sum(quality[i][a][k] for i in items) for k in axes+['house','uncertain']} for a in arms}
adverse={};cumulative_adverse={}
for severity in ['minor','major']:
    rr=json.loads(json.dumps(rows))
    for row in rr:
        for i in items:
            arm=row['name'];already={n for z in issues[i][arm] if z['status']=='uncertain' and z['kind']!='house' for n in z['source_coordinates']}
            unknown={p['body_paragraph'] for p in changes[i] if p['after'][0].startswith(arm+'-') and any(x['classification']=='unknown' for x in p['components'])}
            row['per_item'][i][severity]+=sum(z['status']=='uncertain' and z['kind']!='house' for z in issues[i][arm])+len(unknown-already)
    adverse[severity]=select(rr,repeat)
    cumulative=json.loads(json.dumps(rr))
    for row in cumulative:
        arm=row['name']
        if arm not in ['N','R']:continue
        for i in items:
            covered={n for z in issues[i][arm] if z['status']=='uncertain' and z['kind']!='house' for n in z['source_coordinates']}
            prior=[z for z in core['issue_metadata'][i][arm] if z['status']=='uncertain' and z['kind']!='house' and not set(z['source_coordinates'])&covered]
            row['per_item'][i][severity]+=len(prior)
            for z in prior:covered.update(z['source_coordinates'])
            prior_unknown={p['body_paragraph'] for p in core['review_change_components'][i] if p['after'][0].startswith(arm+'-') and any(z['classification']=='unknown' for z in p['components'])}
            row['per_item'][i][severity]+=len(prior_unknown-covered)
    cumulative_adverse[severity]=select(cumulative,repeat)
drift={i:{a:{k:quality[i][a][k]-core['quality_per_item'][i][a][k] for k in axes+['house','uncertain']} for a in ['N','R']} for i in items}
components=collections.Counter(x['classification'] for c in changes.values() for p in c for x in p['components'])
result={'chapters':4,'new_artifacts':4,'total_generated_artifacts':26,'quality_per_item':quality,'totals':totals,'rows':rows,'selection':select(rows,repeat),'zero_tolerance_selection':select(rows,repeat,True),'workflow_usage_with_common':usage,'review_change_components':changes,'change_component_totals':dict(components),'reader_pairs_descriptive':pairs,'issue_metadata':issues,'uncertain_source_counts':{i:{a:sum(z['status']=='uncertain' and z['kind']!='house' for z in v) for a,v in aa.items()} for i,aa in issues.items()},'fresh_control_difference_from_core':drift,'uncertainty_adverse_bound_selections':adverse,'cumulative_control_uncertainty_bound_selections':cumulative_adverse,'cumulative_bound_note':'Additional conservative scenario carries forward unresolved core source findings and unknown review changes on byte-identical N/R controls, deduplicated by overlapping coordinates against fresh findings; omitted fresh reports are not interpreted as resolutions. These are hypothetical adverse counts, not confirmed errors.','uncertainty_bound_definition':core['uncertainty_bound_definition'],'repeat_envelope_note':'Core fresh-draft repeat envelope retained as preregistered descriptive convention; extension control drift separately exposed; zero-tolerance result also reported.'}
(R/'scores/summary-extension.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps({k:result[k] for k in ['totals','selection','zero_tolerance_selection','change_component_totals','fresh_control_difference_from_core','uncertainty_adverse_bound_selections']}))
