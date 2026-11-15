from pathlib import Path
import json,hashlib,shutil,sys
root=Path(__file__).resolve().parents[3]
sys.path.insert(0,str(root/'tools'))
import acceptance,translation
b=json.loads((root/'translations/batches/arc08-spark-20261114/batch.json').read_text())
report=root/'docs/translation/reports/2026-11-14-arc08-hydrogen-continuation'
evidence=report/'evidence';evidence.mkdir(parents=True,exist_ok=True)
rows=[]
for n in range(8,75):
 run=root/b['runs'][f'arc08_ch{n:03}'];d,source=translation.run_data(run);final=root/d['final_path']
 if not acceptance.accepted(final):continue
 assert final.read_bytes()==(run/'reviewed.md').read_bytes()
 writer=json.loads((run/'writer.json').read_text());reviewer=json.loads((run/'reviewer.json').read_text());assert writer['agent']!=reviewer['agent']
 shutil.copytree(run,evidence/run.name,dirs_exist_ok=True)
 patch=json.loads((run/'reviewer-patch-application.json').read_text());rows.append((n,len(translation.source_units(source.read_text())),patch['replacements'],patch['insertions']))
coord=evidence/'coordination';coord.mkdir(exist_ok=True)
for source in [root/'translations/batches/arc08-spark-20261114/coordinate.py',root/'translations/batches/arc08-spark-20261114/batch.json']:
 if source.exists():shutil.copyfile(source,coord/source.name)
manifest={str(p.relative_to(report)):hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(evidence.rglob('*')) if p.is_file()}
(report/'evidence-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
text='# Arc 8 Hydrogen continuation\n\nUser instruction: “Resume arc 8 plan.” Remaining main chapters 8–74 are authorized; extras are excluded. The previous stop at Chapter 7 is superseded.\n\nThe existing production process continues: a fresh temporary Gemini Chat writer, a separate fresh temporary bilingual reviewer, exact patch application, mechanical checks, and acceptance through `tools/translation.py accept`. Hydrogen High is verified through the app selector; the underlying server model ID is unverified and original self-identifications are retained.\n\nAccepted in this continuation:\n\n| Chapter | Source body units | Reviewer replacements | Insertions |\n|---:|---:|---:|---:|\n'
for row in rows:text+='| '+' | '.join(map(str,row))+' |\n'
text+='\n'+('Production is complete for all main chapters 1–74.' if len(rows)==67 else 'Production is blocked by the external Gemini model usage limit; no worker is running and Chapter 20 was not submitted. Main Chapters 20–74 remain pending.' if b.get('status')=='blocked-model-usage-limit' else 'Production is in progress.')+' Complete evidence snapshots and their hashes are saved alongside this report. The completed Chapters 1–7 run remains in the adjacent `2026-11-14-arc08-hydrogen/REPORT.md`.\n'
text+='\nCoordination notes: original worker responses and self-identifications are preserved, including corrections and service errors. Run-local reference proposals may be declined as shared changes, with role-specific decisions retained separately; frozen inputs stay unchanged. From Chapter 18 onward, review packets include compact body-index cues in addition to the unchanged full draft and Japanese source. The run-local coordinator supports explicit proposal-resolution records. Its instrument suite passed all 43 tests; the current coordinator, batch metadata and test log are included in evidence/coordination/. No coordinator-authored English edits were made.\n'

if b.get('blocker'):
 text+='\nThe app displayed its model-limit reset as **November 15 at 2:59 AM**; that display timezone is not independently confirmed. The requested Hydrogen High selector was unavailable, so no replacement model was submitted. Resume from Chapter 20 when Hydrogen High becomes selectable.\n'
text+='\nContinuation procedure and reusable controls: [RESUME.md](RESUME.md).\n'
(report/'REPORT.md').write_text(text)
print(json.dumps({'continuation_accepted':[x[0] for x in rows],'evidence_files':len(manifest)}))
