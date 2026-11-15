from pathlib import Path
import json,sys,hashlib
root=Path(__file__).resolve().parents[3];sys.path.insert(0,str(root/'tools'));import translation
chapter=int(sys.argv[1]);p=root/f'translations/work/arc08-ch{chapter:03}-chat-20261114'
a=json.loads((p/'writer-initial-response.json').read_text());c=json.loads((p/'writer-correction-response.json').read_text())
for k in ['full_source_read','full_references_read','complete_translation','full_source_self_comparison','english_read']:assert c['completion'][k] is True
assert c['completion']['unresolved_material_issues']==0 and not c['completion']['reference_proposals'];assert c['replacements'] and not c['insertions']
before=(p/'draft-before-writer-correction.md').read_bytes();assert (p/'draft.md').read_bytes()==before
blocks=translation.paragraphs(before.decode());indexes=set()
for patch in c['replacements']:
 i=patch['index'];assert isinstance(i,int) and 1<=i<len(blocks) and i not in indexes;indexes.add(i)
 assert blocks[i]==patch['old'] and len(patch['new'])==1 and '\n' not in patch['new'][0] and patch['new'][0].strip()
 blocks[i]=patch['new'][0]
after='\n\n'.join(blocks)+'\n';(p/'draft.md').write_text(after);a['draft_markdown']=after
a['_transport_composition']={'original':'writer-initial-response.json','exact_writer_authored_correction':'writer-correction-response.json','coordinator_authored_english_changes':False};a['completion']=dict(a['completion'],**c['completion'])
(p/'writer-response.json').write_text(json.dumps(a,ensure_ascii=False,indent=2)+'\n')
(p/'writer-patch-application.json').write_text(json.dumps({'before_sha256':hashlib.sha256(before).hexdigest(),'after_sha256':hashlib.sha256(after.encode()).hexdigest(),'all_exact_old_preconditions_matched':True,'replacements':len(c['replacements']),'indexes':sorted(indexes),'coordinator_authored_english_changes':False},indent=2)+'\n')
print(json.dumps({'writer_authored_exact_patches_applied':len(c['replacements']),'chapter':chapter}))
