#!/usr/bin/env python3
"""Regression tests for the compact production interface and publication predicate."""
from pathlib import Path
import copy
import json
import os
import shutil
import subprocess
import tempfile
import unittest
from unittest.mock import patch
import acceptance as ac
import references as refs
import settled_terms
import translation as tr

PROJECT=Path(__file__).resolve().parent.parent
JP='# Japanese title\n\nスバル。\n\n※※※\n\n「――」\n'
EN='# Chapter 7 — Test\n\nSubaru.\n\n***\n\n“——”\n'

class ProductionTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory();self.root=Path(self.temp.name).resolve()
        self.patches=[patch.object(tr,'ROOT',self.root),patch.object(refs,'ROOT',self.root)]
        for p in self.patches:p.start()
        docs=self.root/'docs/translation';docs.mkdir(parents=True)
        for n in set(tr.PROFILES+tr.FINAL_PROFILES)|{'acceptance-policy.json'}:shutil.copyfile(PROJECT/'docs/translation'/n,docs/n)
        (self.root/'glossary').mkdir();(self.root/'glossary/aliases.json').write_text('{"Subaru":["スバル"]}')
        (self.root/'GLOSSARY.md').write_text('# Glossary\n\n## Voice notes\n- **Subaru** — informal.\n\n  Keep interruptions.\n- **Emilia** — warm.\n')
        (self.root/'REZERO_KNOWLEDGE_BASE.md').write_text('# Names\n\n## Cast\n- **Subaru** — spoiler text excluded from routine names.\n')
        self.raw=self.root/'raws_jp/arc_7/arc07_ch007_jp.md';self.raw.parent.mkdir(parents=True);self.raw.write_text(JP)
    def tearDown(self):
        for p in reversed(self.patches):p.stop()
        self.temp.cleanup()
    def make_run(self,kind='production'):
        out=tr.prepare(self.raw,'test',kind);return self.root/out['run']
    def complete(self,run):
        (run/'draft.md').write_text(EN);tr.attest(run,'writer','writer-1','fixture-model','test',0,True)
        (run/'reviewed.md').write_text(EN);tr.attest(run,'reviewer','reviewer-1','fixture-model','test',0,True)
    def publish(self):
        run=self.make_run();self.complete(run);tr.accept(run);return run,ac.canonical_final(self.raw,self.root)
    def test_canonical_ab_variant(self):
        p=self.raw.with_name('arc07_ch054b_jp.md');self.assertEqual(ac.canonical_final(p,self.root).name,'arc07_ch054b_final.md')
    def test_canonical_extra(self):
        p=self.raw.parent/'extras/arc07_ext01_makuai_jp.md';self.assertEqual(ac.canonical_final(p,self.root).name,'arc07_int01_final.md')
    def test_if_parts_have_distinct_identity(self):
        a=ac.canonical_final(self.root/'raws_jp/if/if_mimagau_jp.md',self.root);b=ac.canonical_final(self.root/'raws_jp/if/if_mimagau_2_jp.md',self.root);self.assertNotEqual(a,b)
    def test_wrong_arc_rejected(self):
        with self.assertRaises(ValueError):ac.canonical_final(self.raw.with_name('arc06_ch007_jp.md'),self.root)
    def test_archive_and_eval_source_rejected(self):
        for name in ['archive/arc07_ch007_jp.md','evals/runs/x/arc07_ch007_jp.md']:
            with self.assertRaises(ValueError):ac.canonical_final(self.root/name,self.root)
    def test_prepare_isolated_no_final(self):
        run=self.make_run();self.assertTrue((run/'references.md').exists());self.assertFalse(ac.canonical_final(self.raw,self.root).exists());self.assertEqual(self.raw.read_text(),JP)
    def test_prepare_no_overwrite(self):
        self.make_run()
        with self.assertRaises(ValueError):self.make_run()
    def test_whole_voice_record_and_unrelated_exclusion(self):
        chosen,names=refs.select(self.raw);text=refs.render(chosen);self.assertIn('Keep interruptions.',text);self.assertNotIn('Emilia',text);self.assertNotIn('spoiler text',text);self.assertIn('Subaru',names)
    def test_targeted_lookup_keeps_complete_kb_record(self):
        self.assertTrue(any('spoiler text' in r['text'] for r in refs.library()))
    def test_table_record_keeps_header_and_cell(self):
        p=self.root/'glossary/arc_7.md';p.write_text('# Terms\n\n## Names\n| JP | English |\n|---|---|\n| スバル | Subaru |\n| 未使用 | Other |\n');text=refs.render(refs.select(self.raw)[0]);self.assertIn('| JP | English |',text);self.assertIn('| スバル | Subaru |',text);self.assertNotIn('Other',text)
    def test_later_arc_selects_matching_earlier_arc_record(self):
        (self.root/'glossary/arc_7.md').write_text('# Names\n\n## Cast\n- **スバル → Subaru** — arc 7 record.\n- **未使用 → Other** — unrelated.\n')
        raw=self.root/'raws_jp/arc_9/arc09_ch001_jp.md';raw.parent.mkdir(parents=True);raw.write_text(JP)
        text=refs.render(refs.select(raw)[0]);self.assertIn('arc 7 record',text);self.assertNotIn('unrelated',text)
    def test_clean_mechanics(self):self.assertEqual(tr.mechanical(JP,EN,'arc07_ch007_final.md')['errors'],[])
    def test_variant_heading_identity(self):
        en=EN.replace('Chapter 7','Chapter 54B')
        self.assertEqual(tr.mechanical(JP,en,'arc07_ch054b_final.md')['errors'],[])
        for title in ['Chapter 54','Chapter 54A','Chapter 55B']:
            self.assertTrue(any(e['check']=='identity' for e in tr.mechanical(JP,en.replace('Chapter 54B',title),'arc07_ch054b_final.md')['errors']))
    def test_italic_wordless_beat_preserves_count_and_quotes(self):
        self.assertEqual(tr.mechanical(JP,EN.replace('“——”','*“——”*'),'arc07_ch007_final.md')['errors'],[])
        for beat in ['*“—”*','*——*']:
            self.assertTrue(any(e['check']=='wordless-beat' for e in tr.mechanical(JP,EN.replace('“——”',beat),'arc07_ch007_final.md')['errors']))
    def test_structure_cancellation_caught(self):
        en='# Chapter 7 — Test\n\n***\n\nSubaru.\n\n“——”\n';self.assertTrue(any(e['check']=='structure' for e in tr.mechanical(JP,en,'arc07_ch007_final.md')['errors']))
    def test_wordless_count(self):self.assertTrue(any(e['check']=='wordless-beat' for e in tr.mechanical(JP,EN.replace('——','—'),'arc07_ch007_final.md')['errors']))
    def test_wordless_quote_preserved(self):
        self.assertTrue(any(e['check']=='wordless-beat' for e in tr.mechanical(JP,EN.replace('“——”','——'),'arc07_ch007_final.md')['errors']))
    def test_title_typography(self):
        self.assertTrue(any(e['check']=='heading-typography' for e in tr.mechanical(JP,EN.replace('— Test',"— Subaru's Test"),'arc07_ch007_final.md')['errors']))
    def test_wrong_heading_number(self):self.assertTrue(any(e['check']=='identity' for e in tr.mechanical(JP,EN.replace('Chapter 7','Chapter 8'),'arc07_ch007_final.md')['errors']))
    def test_markdown_outside_the_profile(self):
        for body in ['> Subaru.','- Subaru.','Sub`aru`.','\\*Subaru.\\*']:
            self.assertTrue(any(e['check']=='markdown' for e in tr.mechanical(JP,EN.replace('Subaru.',body),'arc07_ch007_final.md')['errors']))
    def test_bad_typography(self):self.assertTrue(any(e['check']=='typography' for e in tr.mechanical(JP,EN.replace('Subaru.','Subaru\'s...'),'arc07_ch007_final.md')['errors']))
    def test_repetition_pin(self):
        pins=[{'source_token':'スバル','english':'Subaru','count':1,'source_units':[1]}];self.assertEqual(tr.mechanical(JP,EN,'arc07_ch007_final.md',pins)['errors'],[]);pins[0]['count']=2;self.assertTrue(tr.mechanical(JP,EN,'arc07_ch007_final.md',pins)['errors'])
    def test_partial_attestation_rejected(self):
        run=self.make_run();(run/'draft.md').write_text(EN)
        with self.assertRaises(ValueError):tr.attest(run,'writer','a','m','unknown',0,False)
    def test_blank_worker_metadata_rejected(self):
        run=self.make_run();(run/'draft.md').write_text(EN)
        for agent,model in [('', 'm'),('a','  ')]:
            with self.assertRaises(ValueError):tr.attest(run,'writer',agent,model,'test',0,True)
    def test_incomplete_writer_scope_blocks_accept(self):
        run=self.make_run();self.complete(run);p=run/'writer.json';d=json.loads(p.read_text());d['scope']='partial';p.write_text(json.dumps(d))
        with self.assertRaises(ValueError):tr.accept(run)
    def test_self_review_rejected(self):
        run=self.make_run();(run/'draft.md').write_text(EN);tr.attest(run,'writer','a','m','test',0,True);(run/'reviewed.md').write_text(EN)
        with self.assertRaises(ValueError):tr.attest(run,'reviewer','a','m','test',0,True)
    def test_segmented_writer_requires_exact_coverage_and_independent_review(self):
        run = self.make_run()
        data, _ = tr.run_data(run)
        assignments = zip(JP.split('※※※'), EN.split('***'))
        records = []
        for index, (source, draft) in enumerate(assignments, 1):
            folder = run / 'segments' / f'{index:02d}'
            folder.mkdir(parents=True)
            (folder / 'source.txt').write_text(source if index == 1 else '※※※' + source)
            (folder / 'draft.md').write_text(draft.rstrip() + '\n' if index == 1 else '***' + draft)
            records.append({'agent': f'writer-{index}', 'model': 'm', 'effort': 'test',
                            'scope': tr.SEGMENT_WRITER_SCOPE, 'unresolved_material_issues': 0,
                            'reference_sha256': data['reference_sha256'],
                            'source_sha256': ac.digest(folder / 'source.txt'),
                            'output_sha256': ac.digest(folder / 'draft.md')})
        tr.atomic_json(run / 'writer-segments.json', {'segments': records})
        (run / 'draft.md').write_text(EN + '\n')
        with self.assertRaisesRegex(ValueError, 'exact assembly'):
            tr.attest(run, 'writer', 'writer-group', 'm', 'test', 0, True, segmented=True)
        (run / 'draft.md').write_text(EN)
        tr.attest(run, 'writer', 'writer-group', 'm', 'test', 0, True, segmented=True)
        (run / 'reviewed.md').write_text(EN)
        with self.assertRaisesRegex(ValueError, 'fresh, separate'):
            tr.attest(run, 'reviewer', 'writer-2', 'm', 'test', 0, True)
        tr.attest(run, 'reviewer', 'reviewer-1', 'm', 'test', 0, True)
        tr.accept(run)
        final = ac.canonical_final(self.raw, self.root)
        self.assertTrue(ac.accepted(final, self.root))
        self.assertEqual(json.loads(ac.receipt_path(final).read_text())['evidence']['writer']['scope'],
                         tr.ASSEMBLED_WRITER_SCOPE)
    def test_source_change_blocks_run(self):
        run=self.make_run();self.raw.write_text(JP+'\n追加。\n')
        with self.assertRaises(ValueError):tr.run_data(run)
    def test_packet_change_blocks_run(self):
        run=self.make_run();(run/'references.md').write_text('changed')
        with self.assertRaises(ValueError):tr.run_data(run)
    def test_profile_snapshot_change_blocks_run(self):
        run=self.make_run();(run/'profiles/output.md').write_text('changed')
        with self.assertRaises(ValueError):tr.run_data(run)
    def test_changed_handoff_blocks_accept(self):
        run=self.make_run();self.complete(run);(run/'reviewed.md').write_text(EN.replace('Subaru.','Subaru!'))
        with self.assertRaises(ValueError):tr.accept(run)
    def test_unresolved_blocks_accept(self):
        run=self.make_run();self.complete(run);tr.attest(run,'reviewer','reviewer-1','m','test',1,True)
        with self.assertRaises(ValueError):tr.accept(run)
    def test_eval_cannot_publish(self):
        run=self.make_run('evaluation');self.complete(run)
        with self.assertRaises(ValueError):tr.accept(run)
    def test_receipt_and_edit_invalidation(self):
        run,final=self.publish();self.assertTrue(ac.accepted(final,self.root));final.write_text(EN.replace('Subaru.','Subaru!'));self.assertFalse(ac.accepted(final,self.root))
    def saved_repair(self):
        run=self.make_run();final=ac.canonical_final(self.raw,self.root);final.parent.mkdir(parents=True);final.write_text(EN)
        (run/'draft.md').write_text(EN);(run/'reviewed.md').write_text(EN.replace('Subaru.','Natsuki Subaru.'))
        data=json.loads((run/'run.json').read_text())
        evidence={'scope':'requested-saved-repairs','agent':'repairer','authorization':'Owner requests the noted correction','finding_ids':['fixture-1'],'unresolved_material_issues':0,'baseline_sha256':ac.digest(final),'output_sha256':ac.digest(run/'reviewed.md'),'source_sha256':data['source_sha256'],'reference_sha256':data['reference_sha256']}
        (run/'repair.json').write_text(json.dumps(evidence))
        return run,final,evidence
    def test_saved_repair_keeps_original_and_does_not_mint_acceptance(self):
        run,final,_=self.saved_repair();out=tr.accept(run,True,True)
        self.assertEqual(final.read_text(),EN.replace('Subaru.','Natsuki Subaru.'))
        self.assertEqual((self.root/out['backup']/final.name).read_text(),EN)
        self.assertFalse(ac.receipt_path(final).exists());self.assertFalse(ac.accepted(final,self.root))
        self.assertFalse(out['production_acceptance']);self.assertTrue((run/'repair-applied.json').exists())
    def test_saved_repair_requires_authorization_and_fresh_evidence(self):
        run,final,original=self.saved_repair()
        for key,value in [('authorization',''),('finding_ids',[]),('unresolved_material_issues',1),('output_sha256','0'*64),('baseline_sha256','0'*64)]:
            evidence={**original,key:value};(run/'repair.json').write_text(json.dumps(evidence))
            with self.assertRaises(ValueError):tr.accept(run,True,True)
            self.assertEqual(final.read_text(),EN)
        (run/'repair.json').write_text(json.dumps(original))
        with self.assertRaises(ValueError):tr.accept(run,False,True)
        final.write_text(EN.replace('Subaru.','Subaru!'))
        with self.assertRaises(ValueError):tr.accept(run,True,True)
    def test_saved_repair_cannot_bypass_production_receipt(self):
        run,final,_=self.saved_repair();ac.receipt_path(final).write_text('{}')
        with self.assertRaises(ValueError):tr.accept(run,True,True)
    def test_saved_repair_updates_only_existing_exact_byte_exception(self):
        run,final,evidence=self.saved_repair()
        manifest=self.root/'docs/publication-exceptions.json'
        entry={'source_path':self.raw.relative_to(self.root).as_posix(),'final_path':final.relative_to(self.root).as_posix(),'source_sha256':ac.digest(self.raw),'output_sha256':ac.digest(final)}
        manifest.write_text(json.dumps({'schema':1,'entries':[entry]}))
        out=tr.accept(run,True,True);updated=json.loads(manifest.read_text())['entries']
        self.assertEqual(len(updated),1);self.assertEqual(updated[0]['output_sha256'],ac.digest(final))
        self.assertEqual(updated[0]['last_repair']['baseline_sha256'],evidence['baseline_sha256'])
        self.assertTrue(out['existing_publication_exception_updated']);self.assertFalse(ac.accepted(final,self.root))
    def repair_plan(self,final,**change):
        edit={'final':final.relative_to(self.root).as_posix(),'block':1,'findings':['name'],'before':'Subaru.','after':'Natsuki Subaru.'}
        plan={'agent':'repairer','authorization':'Owner requests repairs','edits':[{**edit,**change}]}
        path=self.root/'edits.json';path.write_text(json.dumps(plan));return path
    def test_repair_keeps_receipt_evidence_and_claims_no_review(self):
        _,final=self.publish();before=json.loads(ac.receipt_path(final).read_text());plan=self.repair_plan(final)
        self.assertTrue(tr.repair(plan,'R1')['dry_run']);self.assertEqual(final.read_text(),EN)
        out=tr.repair(plan,'R1',True);after=json.loads(ac.receipt_path(final).read_text())
        self.assertEqual(final.read_text(),EN.replace('Subaru.','Natsuki Subaru.'));self.assertTrue(ac.accepted(final,self.root))
        self.assertEqual(after['evidence'],before['evidence']);self.assertEqual(after['accepted_utc'],before['accepted_utc'])
        self.assertEqual(after['repairs'][0]['scope'],'listed-block-repairs-without-new-review');self.assertEqual(after['repairs'][0]['blocks'],[1])
        self.assertEqual((self.root/out['backup']/final.name).read_text(),EN);self.assertTrue((self.root/out['backup']/'edits.json').exists())
        with self.assertRaises(ValueError):tr.repair(plan,'R1',True)
    def test_repair_rejects_bad_edits_without_writing(self):
        _,final=self.publish()
        for change in [{'before':'Emilia.'},{'after':'Subaru.'},{'after':'A.\n\nB.'},{'after':'"Subaru."'},{'findings':[]},{'block':3,'before':'“——”','after':'“—”'},{'block':9}]:
            with self.assertRaises(ValueError):tr.repair(self.repair_plan(final,**change),'R1',True)
            self.assertEqual(final.read_text(),EN)
        self.assertFalse((self.root/'archive/superseded/R1').exists())
        final.write_text(EN.replace('***\n\n','***\n\n\n'))
        with self.assertRaises(ValueError):tr.repair(self.repair_plan(final),'R1',True)
    def test_repair_needs_provenance_and_updates_exact_exception(self):
        final=ac.canonical_final(self.raw,self.root);final.parent.mkdir(parents=True);final.write_text(EN);plan=self.repair_plan(final)
        with self.assertRaises(ValueError):tr.repair(plan,'R1',True)
        manifest=self.root/'docs/publication-exceptions.json'
        entry={'source_path':self.raw.relative_to(self.root).as_posix(),'final_path':final.relative_to(self.root).as_posix(),'source_sha256':ac.digest(self.raw),'output_sha256':ac.digest(final)}
        manifest.write_text(json.dumps({'schema':1,'entries':[entry]}));tr.repair(plan,'R1',True)
        updated=json.loads(manifest.read_text())['entries'][0]
        self.assertEqual(updated['output_sha256'],ac.digest(final));self.assertEqual(updated['last_repair']['run'],'R1');self.assertFalse(ac.receipt_path(final).exists())
    def test_accept_repo_relative_run(self):
        run=self.make_run();self.complete(run);previous=Path.cwd()
        try:
            os.chdir(self.root)
            tr.accept(run.relative_to(self.root))
        finally:os.chdir(previous)
        final=ac.canonical_final(self.raw,self.root)
        self.assertTrue(ac.accepted(final,self.root))
        self.assertEqual(json.loads(ac.receipt_path(final).read_text())['evidence']['run'],'translations/work/test')
    def test_source_edit_invalidates_acceptance(self):
        run,final=self.publish();self.raw.write_text(JP+'追加。\n');self.assertFalse(ac.accepted(final,self.root))
    def test_revoke(self):
        run,final=self.publish();tr.revoke(final,'fixture');self.assertFalse(ac.accepted(final,self.root))
    def test_existing_final_requires_replace(self):
        run,final=self.publish()
        with self.assertRaises(ValueError):tr.accept(run)
        tr.accept(run,True);self.assertTrue((self.root/'archive/superseded/test'/final.name).exists())
    def test_no_receipt_no_legacy_fallback(self):
        final=ac.canonical_final(self.raw,self.root);final.parent.mkdir(parents=True);final.write_text(EN);self.assertFalse(ac.accepted(final,self.root))
    def test_python_typescript_receipt_parity(self):
        run,final=self.publish();original=json.loads(ac.receipt_path(final).read_text());cases=[]
        cases.append(copy.deepcopy(original))
        for key,value in [('revoked',True),('kind','evaluation'),('policy','unknown'),('output_sha256','0'*64),('final_path','archive/copied_final.md'),('schema',2),('schema',True)]:
            d=copy.deepcopy(original);d[key]=value;cases.append(d)
        d=copy.deepcopy(original);d['evidence']['reviewer']['agent']=d['evidence']['writer']['agent'];cases.append(d)
        results=[]
        for d in cases:
            ac.receipt_path(final).write_text(json.dumps(d));results.append(ac.accepted(final,self.root))
        ac.receipt_path(final).write_text(json.dumps(original));fixture=self.root/'cases.json';fixture.write_text(json.dumps({'final':str(final),'cases':cases}))
        js="const fs=require('fs');const ts=require(process.argv[1]);const {pathToFileURL}=require('url');const src=fs.readFileSync(process.argv[2],'utf8');fs.writeFileSync('gate.mjs',ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText);import(pathToFileURL(process.cwd()+'/gate.mjs').href).then(g=>{const f=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));const out=f.cases.map(c=>{fs.writeFileSync(f.final+'.acceptance.json',JSON.stringify(c));return g.isGatedFinal(f.final)});console.log(JSON.stringify(out))});"
        proc=subprocess.run(['node','-e',js,str(PROJECT/'node_modules/typescript'),str(PROJECT/'lib/publicationGate.ts'),str(fixture)],cwd=self.root,text=True,capture_output=True)
        self.assertEqual(proc.returncode,0,proc.stderr);self.assertEqual(json.loads(proc.stdout),results);self.assertTrue(results[0]);self.assertTrue(all(v is False for v in results[1:]))
    def test_site_exception_pins_bytes_and_respects_receipts(self):
        final=ac.canonical_final(self.raw,self.root);final.parent.mkdir(parents=True);final.write_text(EN)
        entry={'source_path':self.raw.relative_to(self.root).as_posix(),'final_path':final.relative_to(self.root).as_posix(),'source_sha256':ac.digest(self.raw),'output_sha256':ac.digest(final)}
        manifest=self.root/'docs/publication-exceptions.json';manifest.write_text(json.dumps({'schema':1,'entries':[entry]}))
        fixture=self.root/'exception-case.json';fixture.write_text(json.dumps({'final':str(final),'raw':str(self.raw),'manifest':str(manifest)}))
        js="""
const fs=require('fs');const ts=require(process.argv[1]);const {pathToFileURL}=require('url');
fs.writeFileSync('gate.mjs',ts.transpileModule(fs.readFileSync(process.argv[2],'utf8'),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText);
import(pathToFileURL(process.cwd()+'/gate.mjs').href).then(g=>{
  const f=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
  const en=fs.readFileSync(f.final),jp=fs.readFileSync(f.raw),manifest=JSON.parse(fs.readFileSync(f.manifest));
  const results=[g.isGatedFinal(f.final),g.isPublishedFinal(f.final),g.publicationSourcePath(f.final)];
  fs.writeFileSync(f.final,Buffer.concat([en,Buffer.from('Changed.')]));results.push(g.isPublishedFinal(f.final));fs.writeFileSync(f.final,en);
  fs.writeFileSync(f.raw,Buffer.concat([jp,Buffer.from('追加。')]));results.push(g.isPublishedFinal(f.final));fs.writeFileSync(f.raw,jp);
  const archived=process.cwd()+'/archive/copied_final.md';fs.mkdirSync(process.cwd()+'/archive');fs.writeFileSync(archived,en);
  results.push(g.isPublishedFinal(archived));
  const bad=structuredClone(manifest);bad.entries[0].final_path='archive/copied_final.md';fs.writeFileSync(f.manifest,JSON.stringify(bad));results.push(g.isPublishedFinal(archived));
  fs.writeFileSync(f.manifest,JSON.stringify(manifest));fs.writeFileSync(f.final+'.acceptance.json',JSON.stringify({revoked:true}));results.push(g.isPublishedFinal(f.final));fs.unlinkSync(f.final+'.acceptance.json');
  fs.writeFileSync(f.manifest,JSON.stringify({schema:1,entries:[]}));results.push(g.isPublishedFinal(f.final));
  fs.writeFileSync(f.manifest,'invalid JSON');results.push(g.isPublishedFinal(f.final));fs.unlinkSync(f.manifest);results.push(g.isPublishedFinal(f.final));
  console.log(JSON.stringify(results));
});
"""
        proc=subprocess.run(['node','-e',js,str(PROJECT/'node_modules/typescript'),str(PROJECT/'lib/publicationGate.ts'),str(fixture)],cwd=self.root,text=True,capture_output=True)
        self.assertEqual(proc.returncode,0,proc.stderr)
        self.assertEqual(json.loads(proc.stdout),[False,True,entry['source_path'],False,False,False,False,False,False,False,False])
        self.assertFalse(ac.accepted(final,self.root))
    def final_review(self,run,reviewed,changes=1):
        (run/'reviewed.md').write_text(reviewed)
        blocks=json.loads((run/'run.json').read_text())['blocks']
        (run/'review.json').write_text(json.dumps({'coverage':{'english_read_first':True,'complete_source_read':True,'complete_source_comparison':True,'changes_rechecked':True,'blocks_compared':blocks},'changes':[{}]*changes,'unresolved':[]}))
        tr.attest(run,'reviewer','sol-review','sol','high',0,True)
    def final_check(self,run,final,decisions,agent='sol-check'):
        tr.build_changes(run);(run/'check/final.md').write_text(final)
        (run/'check/check.json').write_text(json.dumps({'coverage':{'blocks_listed':len(decisions),'blocks_checked':len(decisions),'complete':True},'decisions':decisions}))
        tr.attest(run,'checker',agent,'sol','high',0,True)
    def test_final_pass_from_receipt_keeps_writer_and_records_checker(self):
        _,final=self.publish();before=final.read_text()
        out=tr.prepare_final(self.raw,'fp');run=self.root/out['run'];self.assertEqual(out['seed'],'receipt')
        self.assertEqual((run/'draft.md').read_text(),before);self.assertIn('[1] JP: スバル。\n[1] EN: Subaru.',(run/'aligned.md').read_text())
        self.final_review(run,EN.replace('Subaru.','Subaru, then.'))
        self.final_check(run,EN.replace('Subaru.','Subaru, then!'),[{'block':1,'decision':'amend'}])
        tr.accept(run,True)
        self.assertEqual(final.read_text(),EN.replace('Subaru.','Subaru, then!'));self.assertTrue(ac.accepted(final,self.root))
        r=json.loads(ac.receipt_path(final).read_text())['evidence']
        self.assertEqual((r['writer']['agent'],r['reviewer']['agent'],r['checker']['agent']),('writer-1','sol-review','sol-check'))
        self.assertEqual((self.root/'archive/superseded/fp'/final.name).read_text(),before)
    def test_final_pass_changes_lists_context(self):
        self.publish();run=self.root/tr.prepare_final(self.raw,'fp')['run']
        self.final_review(run,EN.replace('Subaru.','Subaru, then.'));self.assertEqual(tr.build_changes(run)['changed_blocks'],1)
        text=(run/'check/changes.md').read_text();self.assertIn('## Block 1',text);self.assertIn('JP [0]: # Japanese title',text);self.assertIn('**Reviewed EN**: Subaru, then.',text)
    def test_final_pass_without_changes_needs_no_checker(self):
        _,final=self.publish();run=self.root/tr.prepare_final(self.raw,'fp')['run']
        self.final_review(run,EN,0);self.assertEqual(tr.accept(run,True)['changed_blocks'],0);self.assertTrue(ac.accepted(final,self.root))
    def test_final_pass_no_checker_accepts_review_and_records_it(self):
        _,final=self.publish();run=self.root/tr.prepare_final(self.raw,'fp')['run'];reviewed=EN.replace('Subaru.','Subaru, then.')
        self.final_review(run,reviewed)
        with self.assertRaisesRegex(ValueError,'checker handoff'):tr.accept(run,True)
        self.assertEqual(tr.accept(run,True,no_checker=True)['changed_blocks'],1)
        self.assertEqual(final.read_text(),reviewed);self.assertTrue(ac.accepted(final,self.root))
        r=json.loads(ac.receipt_path(final).read_text())['evidence'];self.assertIsNone(r['checker']);self.assertTrue(r['final_pass']['checker_skipped'])
    def test_final_pass_no_checker_refuses_existing_checker_output(self):
        self.publish();run=self.root/tr.prepare_final(self.raw,'fp')['run']
        self.final_review(run,EN.replace('Subaru.','Subaru, then.'));self.final_check(run,EN.replace('Subaru.','Subaru, then!'),[{'block':1,'decision':'amend'}])
        with self.assertRaisesRegex(ValueError,'checker output'):tr.accept(run,True,no_checker=True)
    def test_final_pass_checker_must_be_fresh_and_exact(self):
        self.publish();run=self.root/tr.prepare_final(self.raw,'fp')['run']
        self.final_review(run,EN.replace('Subaru.','Subaru, then.'))
        with self.assertRaisesRegex(ValueError,'fresh'):self.final_check(run,EN.replace('Subaru.','Subaru, then.'),[{'block':1,'decision':'keep'}],'sol-review')
        (run/'check/final.md').write_text(EN.replace('Subaru.','Subaru, then.').replace('Test','Trial'))
        with self.assertRaisesRegex(ValueError,'block 0'):tr.attest(run,'checker','sol-check','sol','high',0,True)
        (run/'check/final.md').write_text(EN.replace('Subaru.','Subaru, then.'))
        (run/'check/check.json').write_text(json.dumps({'coverage':{'blocks_listed':1,'blocks_checked':1,'complete':True},'decisions':[{'block':1,'decision':'revert'}]}))
        with self.assertRaisesRegex(ValueError,'block 1'):tr.attest(run,'checker','sol-check','sol','high',0,True)
        with self.assertRaises(ValueError):tr.accept(run,True)
    def test_final_pass_rejects_incomplete_review_and_changed_seed(self):
        _,final=self.publish();run=self.root/tr.prepare_final(self.raw,'fp')['run']
        (run/'reviewed.md').write_text(EN);(run/'review.json').write_text(json.dumps({'coverage':{'english_read_first':True,'complete_source_read':True,'complete_source_comparison':False,'changes_rechecked':True,'blocks_compared':4},'changes':[]}))
        with self.assertRaisesRegex(ValueError,'coverage'):tr.attest(run,'reviewer','sol-review','sol','high',0,True)
        self.final_review(run,EN,0);final.write_text(EN.replace('Subaru.','Subaru!'))
        with self.assertRaisesRegex(ValueError,'changed since'):tr.accept(run,True)
    def test_final_pass_on_exception_updates_manifest_without_receipt(self):
        final=ac.canonical_final(self.raw,self.root);final.parent.mkdir(parents=True);final.write_text(EN)
        manifest=self.root/'docs/publication-exceptions.json'
        manifest.write_text(json.dumps({'schema':1,'entries':[{'source_path':self.raw.relative_to(self.root).as_posix(),'final_path':final.relative_to(self.root).as_posix(),'source_sha256':ac.digest(self.raw),'output_sha256':ac.digest(final)}]}))
        out=tr.prepare_final(self.raw,'fp');run=self.root/out['run'];self.assertEqual(out['seed'],'exception')
        self.final_review(run,EN.replace('Subaru.','Subaru, then.'));self.final_check(run,EN.replace('Subaru.','Subaru, then.'),[{'block':1,'decision':'keep'}])
        tr.accept(run,True);entry=json.loads(manifest.read_text())['entries'][0]
        self.assertEqual(entry['output_sha256'],ac.digest(final));self.assertEqual(entry['last_final_pass']['run'],'translations/work/fp')
        self.assertFalse(ac.receipt_path(final).exists());self.assertEqual(final.read_text(),EN.replace('Subaru.','Subaru, then.'))
    def test_final_pass_needs_valid_provenance(self):
        final=ac.canonical_final(self.raw,self.root);final.parent.mkdir(parents=True);final.write_text(EN)
        with self.assertRaisesRegex(ValueError,'neither'):tr.prepare_final(self.raw,'fp')
        final.unlink();run,final=self.publish();tr.revoke(final,'fixture')
        with self.assertRaisesRegex(ValueError,'stale or revoked'):tr.prepare_final(self.raw,'fp')
    def test_final_pass_surface_warnings(self):
        self.publish();run=self.root/tr.prepare_final(self.raw,'fp')['run']
        self.final_review(run,EN.replace('Subaru.','then Subaru'))
        self.final_check(run,EN.replace('Subaru.','then Subaru'),[{'block':1,'decision':'keep'}])
        reasons={w['reason'] for w in tr.check(run)['surface_warnings']};self.assertEqual(reasons,{'starts lowercase','no closing punctuation'})
    def test_dialogue_attribution_paragraph_key(self):
        # Same vectors as paragraphKey in lib/dialogueAssist.ts; the site matches labels by these keys.
        import dialogue_speaker_map as dsm
        self.assertEqual(dsm.paragraph_key('> \u201cHi,\u201d   said\n> Subaru.'),'7243c171d682b26c')
        self.assertEqual(dsm.paragraph_key('- \u201cHello.\u201d'),'b3bc106680420269')
    def test_label_suspects(self):
        import label_voices
        jp=['「俺だ」']*20+['「私だ」']*20;en=['“It is me.”']*40;labels=['Subaru']*20+['Rem']*19+['Subaru'];ix=[2*i for i in range(39)]+[77]
        text=lambda x:[y for z in x for y in (z,'Narration.')]
        found=label_voices.suspects({'c':(text(en),text(jp),ix[:-1]+[78],labels)})
        self.assertEqual(list(found['c']),[39]);self.assertIn('私 is rare for Subaru',found['c'][39])
        found=label_voices.suspects({'c':(['“A.”','“B.”','Said.','“C.”'],['「あ」']*4,[0,1,3],['Rem']*3)})
        self.assertEqual(list(found['c']),[1])
    def test_settled_terms_check_catches_drift(self):
        data={'terms':[{'jp':'飛竜','en':'[Ff]lying dragon','exceptions':['c:3']}],'never':[r'\b[Ww]yverns?\b']}
        text=[('c',1,'飛竜だ','A flying dragon.'),('c',2,'飛竜だ','A wyvern.'),('c',3,'飛竜だ','It flew.'),('c',4,'犬だ','A dog.')]
        missing,retired=settled_terms.problems(data,text)
        self.assertEqual(missing,{'飛竜':[('c:2','A wyvern.')]});self.assertEqual([r[0] for r in retired],['c:2'])
    def test_published_finals_keep_settled_terms(self):
        if not (PROJECT/'raws_jp').is_dir():self.skipTest('needs the raws in raws_jp/')
        data=json.loads(settled_terms.DATA.read_text());text=list(settled_terms.blocks());self.assertGreater(len(text),90000)
        missing,retired=settled_terms.problems(data,text)
        self.assertEqual((missing,retired),({},[]),'See python3 tools/settled_terms.py')
    def test_skill_symlink(self):self.assertEqual((PROJECT/'.agents/skills').resolve(),(PROJECT/'.claude/skills').resolve())

if __name__=='__main__':unittest.main(verbosity=2)
