#!/usr/bin/env python3
"""One production interface: prepare, attest, check, accept, repair, revoke, status.

Workers write draft.md/reviewed.md in a run. Only accept places a canonical final.
Final-pass runs (prepare-final) seed draft.md from an accepted or exception-published
final, add a nuance checker over the reviewer's changed blocks, and accept check/final.md
(or reviewed.md with accept --no-checker, which the receipt records).
repair applies exact listed block edits to published finals and claims no new review.
"""
from pathlib import Path
import argparse
import datetime
import difflib
import hashlib
import json
import os
import re
import sys
import tempfile
import shutil

from acceptance import ROOT, POLICY, accepted, canonical_final, digest, receipt_path
from jptext import is_divider, paragraphs, JP_CHAR
import references

PROFILES = ['01_translating.md', '02_revising.md', 'output.md']
FINAL_PROFILES = ['03_final_pass.md', '03_final_check.md', 'output.md']
WHOLE_WRITER_SCOPE = 'complete-translation-and-self-check'
SEGMENT_WRITER_SCOPE = 'complete-assigned-segment-translation-and-self-check'
ASSEMBLED_WRITER_SCOPE = 'assembled-complete-translation-with-segment-self-checks'

def now():return datetime.datetime.now(datetime.timezone.utc).isoformat()

def atomic_json(path, data):atomic_bytes(path,(json.dumps(data,ensure_ascii=False,indent=2)+'\n').encode())

def atomic_bytes(path,data):
    path.parent.mkdir(parents=True,exist_ok=True)
    fd,name=tempfile.mkstemp(prefix='.'+path.name+'.',dir=path.parent)
    try:
        with os.fdopen(fd,'wb') as f:f.write(data);f.flush();os.fsync(f.fileno())
        os.replace(name,path)
    finally:
        if os.path.exists(name):os.unlink(name)

def run_data(run):
    run=run.resolve();rel=run.relative_to(ROOT).as_posix()
    if not re.fullmatch(r'(translations/work|evals/runs)/[A-Za-z0-9][A-Za-z0-9_.-]*',rel):raise ValueError('Run must be directly inside translations/work or evals/runs')
    d=json.loads((run/'run.json').read_text())
    if d['schema']!=1 or d['policy']!=POLICY:raise ValueError('Unsupported run profile')
    if d['kind'] not in ['production','evaluation'] or (d['kind']=='production')!=rel.startswith('translations/work/'):raise ValueError('Run kind/location mismatch')
    source=ROOT/d['source_path']
    if canonical_final(source,ROOT).relative_to(ROOT).as_posix()!=d['final_path']:raise ValueError('Mismatched canonical identity')
    if digest(source)!=d['source_sha256']:raise ValueError('Japanese source changed since preparation')
    if digest(run/'references.md')!=d['reference_sha256']:raise ValueError('Reference packet changed; prepare a fresh run')
    for name,h in d['profile_sha256'].items():
        if digest(run/'profiles'/name)!=h:raise ValueError('Run profile snapshot changed')
    return d,source

def prepare(source,run_id=None,kind='production',include=(),exclude_references=(),profiles=PROFILES):
    source=source.resolve();final=canonical_final(source,ROOT)
    if not source.is_file():raise ValueError('Japanese source is missing')
    run_id=run_id or source.stem.removesuffix('_jp')+'-'+datetime.datetime.now().strftime('%Y%m%d-%H%M%S')
    if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9_.-]*',run_id):raise ValueError('Invalid run ID')
    run=ROOT/('translations/work' if kind=='production' else 'evals/runs')/run_id
    if run.exists():raise ValueError('Run already exists; resume it rather than overwrite')
    records,names=references.select(source,include)
    excluded_ids=set(exclude_references)
    excluded=[{'id':r['id'],'file_sha256':r['file_sha256']} for r in records if r['id'] in excluded_ids]
    if {r['id'] for r in excluded}!=excluded_ids:
        raise ValueError('Excluded reference IDs must match records selected for this source')
    records=[r for r in records if r['id'] not in excluded_ids]
    reference_data={'records':records,'matched_names':names,'selection':'lexical whole-record selection; targeted lookup required for missing facts'}
    if excluded:reference_data['explicitly_excluded_records']=excluded
    run.mkdir(parents=True);(run/'profiles').mkdir()
    for name in profiles:shutil.copyfile(ROOT/'docs/translation'/name,run/'profiles'/name)
    (run/'references.md').write_text(references.render(records))
    atomic_json(run/'references.json',reference_data)
    data={'schema':1,'kind':kind,'policy':POLICY,'created_utc':now(),'source_path':source.relative_to(ROOT).as_posix(),'source_sha256':digest(source),'final_path':final.relative_to(ROOT).as_posix(),'reference_sha256':digest(run/'references.md'),'profile_sha256':{name:digest(run/'profiles'/name) for name in profiles}}
    atomic_json(run/'run.json',data)
    return {'run':run.relative_to(ROOT).as_posix(),'source':data['source_path'],'final':data['final_path'],'reference_records':len(records),'reference_words':len((run/'references.md').read_text().split())}

def source_units(text):
    lines=[s.strip() for s in text.splitlines() if s.strip()]
    return lines[1:]

def english_units(text):
    blocks=paragraphs(text)
    return blocks[1:] if blocks and blocks[0].startswith('# ') else blocks

def beat(text,japanese=False):
    s=text.strip()
    if not japanese and s.startswith('*') and s.endswith('*'):s=s[1:-1].strip()
    s=s.strip('「」『』“”"').strip()
    allowed='―ー—–─….!?！？。　 '
    if s and all(c in allowed for c in s) and any(c in '―ー—–─' for c in s):return sum(c in '―ー—–─' for c in s)
    return None

def mechanical(raw,en,final_name,pins=None):
    errors=[];jp=source_units(raw);blocks=paragraphs(en);ep=english_units(en)
    if not blocks or not blocks[0].startswith('# ') or '\n' in blocks[0]:errors.append({'check':'heading','paragraph':0,'reason':'One English H1 must be the first block'})
    ch=re.fullmatch(r'arc\d+_ch(\d+)([a-z]?)_final\.md',final_name)
    if ch and blocks:
        title=re.match(r'# Chapter (\d+)([A-Za-z]?)\b',blocks[0])
        if not title or int(title[1])!=int(ch[1]) or title[2].lower()!=ch[2]:errors.append({'check':'identity','paragraph':0,'reason':'Heading must identify the assigned chapter number and variant'})
    a=['divider' if is_divider(s) else 'paragraph' for s in jp];b=['divider' if s=='***' else 'paragraph' for s in ep]
    if a!=b:errors.append({'check':'structure','reason':'Paragraph/divider sequence differs','source_units':len(a),'english_units':len(b),'coordinates':[i for i,(x,y) in enumerate(zip(a,b),1) if x!=y]})
    if blocks and ('\"' in blocks[0] or "'" in blocks[0] or '...' in blocks[0] or JP_CHAR.search(blocks[0])):errors.append({'check':'heading-typography','paragraph':0,'reason':'Use English and the output typography in the title'})
    for n,s in enumerate(ep,1):
        if s=='***':continue
        if s.startswith('#') or '```' in s or re.search(r'<[/A-Za-z][^>]*>',s):errors.append({'check':'markdown','paragraph':n,'reason':'Body must contain prose, not headings/code/HTML'})
        if re.match(r'>|[-+*]\s',s) or '\\' in s or '`' in s:errors.append({'check':'markdown','paragraph':n,'reason':'Body must contain prose, not quotes/lists/escapes/code'})
        if '**' in s:errors.append({'check':'bold','paragraph':n,'reason':'Bold is outside the output profile'})
        if '"' in s or "'" in s or '...' in s:errors.append({'check':'typography','paragraph':n,'reason':'Use curly quotes/apostrophes and single ellipses'})
        if re.search(r'\w\s+—|—\s+\w',s):errors.append({'check':'dash-spacing','paragraph':n,'reason':'Close em dashes to adjacent words'})
        if JP_CHAR.search(s):errors.append({'check':'untranslated-script','paragraph':n,'reason':'Japanese script remains in English prose'})
        if len(re.findall(r'(?<!\\)\*',s))%2:errors.append({'check':'emphasis','paragraph':n,'reason':'Unbalanced italic markers'})
        spoken=s[1:-1].strip() if s.startswith('*') and s.endswith('*') else s
        if n<=len(jp) and beat(jp[n-1],True) is not None and (beat(s)!=beat(jp[n-1],True) or (jp[n-1].startswith(('「','『')) and not (spoken.startswith('“') and spoken.endswith('”')))):errors.append({'check':'wordless-beat','paragraph':n,'reason':'Preserve the source wordless beat and its dash count'})
    for pin in pins or []:
        coords=pin['source_units'];token=pin['source_token'];english=pin['english'];count=pin['count']
        if not token or not english or not coords or any(not isinstance(n,int) or n<1 or n>len(jp) for n in coords):raise ValueError('Invalid repetition pin')
        if sum(jp[n-1].count(token) for n in coords)!=count or any(n>len(ep) for n in coords) or sum(ep[n-1].count(english) for n in coords if n<=len(ep))!=count:errors.append({'check':'repetition-pin','source_units':coords,'reason':'Declared source and English occurrence counts must both match'})
    return {'errors':errors,'source_body_units':len(jp),'english_body_units':len(ep),'source_dividers':a.count('divider'),'english_dividers':b.count('divider')}

def check(run,normalize=False):
    data,source=run_data(run)
    candidate=next(run/n for n in ['check/final.md','reviewed.md','draft.md'] if (run/n).exists() or n=='draft.md')
    en=candidate.read_text()
    if normalize:
        changed=re.sub(r"(?<=\w)'(?=\w)",'’',en).replace('...','…')
        if changed!=en:atomic_bytes(candidate,changed.encode());en=changed
    pins=json.loads((run/'pins.json').read_text()) if (run/'pins.json').exists() else []
    result=mechanical(source.read_text(),en,Path(data['final_path']).name,pins)
    if data.get('pass')=='final':result['surface_warnings']=surface_warnings(run/'draft.md',candidate,run/'source_jp.md')
    result.update(schema=1,checked_utc=now(),candidate=candidate.relative_to(run).as_posix(),output_sha256=digest(candidate),source_sha256=data['source_sha256'],reference_sha256=data['reference_sha256'],profile_sha256=data['profile_sha256'],pins_sha256=digest(run/'pins.json') if (run/'pins.json').exists() else None,semantic_accuracy='not measured by this command')
    atomic_json(run/'checks.json',result)
    return result

def validate_writer_segments(run, data, source, model, effort):
    manifest = run / 'writer-segments.json'
    segments = json.loads(manifest.read_text())['segments']
    if not isinstance(segments, list) or len(segments) < 2:
        raise ValueError('Segmented writing requires separate handoffs for at least two source segments')
    raw_parts, english_parts, agents = [], [], []
    for index, segment in enumerate(segments, 1):
        folder = run / 'segments' / f'{index:02d}'
        raw = (folder / 'source.txt').read_bytes()
        english = (folder / 'draft.md').read_bytes()
        agent = segment.get('agent')
        if (not isinstance(agent, str) or not agent.strip() or agent in agents or
                segment['model'] != model or segment['effort'] != effort or
                segment['scope'] != SEGMENT_WRITER_SCOPE or segment['unresolved_material_issues'] != 0 or
                segment['reference_sha256'] != data['reference_sha256'] or
                segment['source_sha256'] != digest(folder / 'source.txt') or
                segment['output_sha256'] != digest(folder / 'draft.md') or
                not raw.strip() or not english.strip() or not english.endswith(b'\n') or
                english.endswith(b'\n\n') or english.startswith(b'# ') != (index == 1) or
                (index < len(segments) and not raw.endswith(b'\n'))):
            raise ValueError(f'Incomplete or stale writer handoff for segment {index}')
        raw_parts.append(raw)
        english_parts.append(english)
        agents.append(agent)
    if b''.join(raw_parts) != source.read_bytes():
        raise ValueError('Writer segments must cover the exact Japanese source in order')
    if b'\n'.join(english_parts) != (run / 'draft.md').read_bytes():
        raise ValueError('Draft differs from the exact assembly of writer segments')
    return {'manifest_sha256': digest(manifest), 'agents': agents}


def attest(run,role,agent,model,effort,unresolved,complete,segmented=False):
    data,source=run_data(run)
    if data.get('pass')=='final':return attest_final(run,data,role,agent,model,effort,unresolved,complete)
    if not complete:raise ValueError('Attest only after completing the entire assigned reading/comparison')
    if role not in ['writer','reviewer'] or not all(isinstance(v,str) and v.strip() for v in [agent,model,effort]):raise ValueError('Record the actual role, agent, model and effort')
    if unresolved<0:raise ValueError('Unresolved count cannot be negative')
    candidate=run/('draft.md' if role=='writer' else 'reviewed.md')
    if segmented and role != 'writer':
        raise ValueError('Independent review must cover the entire source')
    scope = WHOLE_WRITER_SCOPE
    if segmented:
        scope = ASSEMBLED_WRITER_SCOPE
        segments = validate_writer_segments(run, data, source, model, effort)
    if role=='reviewer':
        writer=json.loads((run/'writer.json').read_text())
        if writer['agent']==agent or agent in writer.get('segments', {}).get('agents', []):raise ValueError('Reviewer must be a fresh, separate agent')
        if writer['output_sha256']!=digest(run/'draft.md'):raise ValueError('Draft changed after writer handoff')
        scope = 'complete-source-review'
    evidence={'role':role,'agent':agent,'model':model,'effort':effort,'scope':scope,'completed_utc':now(),'source_sha256':data['source_sha256'],'reference_sha256':data['reference_sha256'],'output_sha256':digest(candidate),'unresolved_material_issues':unresolved}
    if segmented:evidence['segments']=segments
    if role=='reviewer':evidence['draft_sha256']=digest(run/'draft.md')
    atomic_json(run/(role+'.json'),evidence)
    return {'role':role,'recorded':True,'unresolved_material_issues':unresolved}

def accept_saved_repair(run,data,source,result,replace):
    """Apply authorized saved-file repairs while preserving unaccepted status."""
    final=canonical_final(source,ROOT)
    if not replace or not final.is_file():raise ValueError('Saved repair requires an existing final and --replace')
    if receipt_path(final).exists():raise ValueError('A production receipt controls this final; use the production revision workflow')
    evidence=json.loads((run/'repair.json').read_text())
    if evidence.get('scope')!='requested-saved-repairs' or not all(isinstance(evidence.get(k),str) and evidence[k].strip() for k in ['agent','authorization']):raise ValueError('Explicit repair authorization and actual repairer required')
    findings=evidence.get('finding_ids')
    if not isinstance(findings,list) or not findings or not all(isinstance(x,str) and x.strip() for x in findings):raise ValueError('Repair findings required')
    if evidence.get('unresolved_material_issues')!=0:raise ValueError('Resolve material repair issues before applying')
    if evidence.get('baseline_sha256')!=digest(final) or digest(run/'draft.md')!=digest(final):raise ValueError('Saved final changed since repair preparation')
    if evidence.get('output_sha256')!=result['output_sha256'] or evidence.get('source_sha256')!=data['source_sha256'] or evidence.get('reference_sha256')!=data['reference_sha256']:raise ValueError('Stale repair evidence')
    exceptions=ROOT/'docs/publication-exceptions.json';manifest=None;entry=None
    if exceptions.exists():
        manifest=json.loads(exceptions.read_text())
        if manifest.get('schema')!=1:raise ValueError('Unsupported publication exception manifest')
        entry=next((x for x in manifest['entries'] if x['final_path']==data['final_path']),None)
        if entry and (entry['source_path']!=data['source_path'] or entry['source_sha256']!=data['source_sha256'] or entry['output_sha256']!=digest(final)):raise ValueError('Existing publication exception is stale')
    backup=ROOT/'archive/superseded'/run.name
    backup.mkdir(parents=True,exist_ok=False);shutil.copy2(final,backup/final.name)
    (run/'changes.diff').write_text(''.join(difflib.unified_diff((run/'draft.md').read_text().splitlines(True),(run/'reviewed.md').read_text().splitlines(True),fromfile=data['final_path']+' (saved)',tofile=data['final_path']+' (repaired)')))
    record={'schema':1,'kind':'saved-repair','applied_utc':now(),'production_acceptance':False,'source_path':data['source_path'],'final_path':data['final_path'],'baseline_sha256':evidence['baseline_sha256'],'output_sha256':result['output_sha256'],'source_sha256':data['source_sha256'],'backup_path':backup.relative_to(ROOT).as_posix(),'evidence':evidence}
    atomic_bytes(final,(run/'reviewed.md').read_bytes())
    if entry:
        entry.update(output_sha256=result['output_sha256'],last_repair={'run':run.relative_to(ROOT).as_posix(),'baseline_sha256':evidence['baseline_sha256'],'authorization':evidence['authorization'],'applied_utc':record['applied_utc']})
        atomic_json(exceptions,manifest)
    atomic_json(run/'repair-applied.json',record)
    return {'repaired':data['final_path'],'backup':record['backup_path'],'production_acceptance':False,'existing_publication_exception_updated':bool(entry)}

def accept(run,replace=False,saved_repair=False,no_checker=False):
    run=run.resolve()
    data,source=run_data(run)
    if data['kind']!='production':raise ValueError('Evaluation candidates cannot become production finals')
    if data.get('pass')=='final':return accept_final(run,data,source,replace,no_checker)
    if no_checker:raise ValueError('--no-checker applies only to final-pass runs')
    result=check(run)
    if result['candidate']!='reviewed.md' or result['errors']:raise ValueError('Complete source review and passing mechanical checks required')
    if saved_repair:return accept_saved_repair(run,data,source,result,replace)
    writer=json.loads((run/'writer.json').read_text());reviewer=json.loads((run/'reviewer.json').read_text())
    for evidence,role,name in [(writer,'writer','draft.md'),(reviewer,'reviewer','reviewed.md')]:
        if evidence['role']!=role or evidence['source_sha256']!=data['source_sha256'] or evidence['reference_sha256']!=data['reference_sha256'] or evidence['output_sha256']!=digest(run/name) or evidence['unresolved_material_issues']!=0:raise ValueError('Incomplete, stale or unresolved worker handoff')
    if writer['scope']==ASSEMBLED_WRITER_SCOPE:
        segments = validate_writer_segments(run, data, source, writer['model'], writer['effort'])
        if segments != writer.get('segments') or reviewer['agent'] in segments['agents']:
            raise ValueError('Stale segmented writer evidence or a reviewer who wrote a segment')
    elif writer['scope']!=WHOLE_WRITER_SCOPE:
        raise ValueError('Complete writer self-check required')
    if not all(isinstance(e.get(k),str) and e[k].strip() for e in [writer,reviewer] for k in ['agent','model','effort']):raise ValueError('Actual worker identities and settings required')
    if reviewer['scope']!='complete-source-review' or reviewer['draft_sha256']!=writer['output_sha256'] or writer['agent']==reviewer['agent']:raise ValueError('Independent full-source review required')
    final=canonical_final(source,ROOT)
    if final.exists() and not replace:raise ValueError('Final exists; replacement must be explicitly requested with --replace')
    if final.exists():
        backup=ROOT/'archive/superseded'/run.name
        backup.mkdir(parents=True,exist_ok=False);shutil.copy2(final,backup/final.name)
        if receipt_path(final).exists():shutil.copy2(receipt_path(final),backup/receipt_path(final).name)
    receipt={'schema':1,'kind':'production','policy':POLICY,'revoked':False,'accepted_utc':now(),'source_path':data['source_path'],'source_sha256':data['source_sha256'],'final_path':data['final_path'],'output_sha256':result['output_sha256'],'reference_sha256':data['reference_sha256'],'profile_sha256':data['profile_sha256'],'evidence':{'run':run.relative_to(ROOT).as_posix(),'review_scope':'complete-source-review','checks':'passed','check_record_sha256':digest(run/'checks.json'),'writer':writer,'reviewer':reviewer}}
    (run/'changes.diff').write_text(''.join(difflib.unified_diff((run/'draft.md').read_text().splitlines(True),(run/'reviewed.md').read_text().splitlines(True),fromfile='draft.md',tofile='reviewed.md')))
    # Output first, then receipt: a crash cannot publish unchecked changed bytes.
    atomic_bytes(final,(run/'reviewed.md').read_bytes());atomic_json(receipt_path(final),receipt)
    data['accepted_utc']=receipt['accepted_utc'];data['accepted_output_sha256']=receipt['output_sha256'];atomic_json(run/'run.json',data)
    return {'accepted':data['final_path'],'receipt':receipt_path(final).relative_to(ROOT).as_posix()}

# ---- Final pass: reviewer over an existing final, then a nuance checker on changed blocks ----

FINAL_REVIEW_SCOPE = 'complete-final-pass-review'
FINAL_CHECK_SCOPE = 'complete-changed-block-check'
CHECK_FILES = {'source_jp.md': 'source_jp.md', 'input_en.md': 'draft.md', 'reviewed.md': 'reviewed.md',
               'references.md': 'references.md', 'output.md': 'profiles/output.md',
               '03_final_check.md': 'profiles/03_final_check.md'}


def jp_blocks(text):
    """Title line plus body units, so block N pairs with English paragraph N."""
    return [s.strip() for s in text.splitlines() if s.strip()]


def changed_blocks(a, b):
    if len(a) != len(b):
        raise ValueError('Block count changed; keep one English block per Japanese block')
    return [i for i, (x, y) in enumerate(zip(a, b)) if x != y]


def final_seed(final, data):
    """The provenance a final pass builds on: a valid production receipt or an exact-byte exception."""
    if receipt_path(final).exists():
        if not accepted(final, ROOT):
            raise ValueError('The final has a stale or revoked receipt; resolve it before a final pass')
        receipt = json.loads(receipt_path(final).read_text())
        return {'kind': 'receipt', 'final_sha256': digest(final), 'receipt_sha256': digest(receipt_path(final)),
                'prior_run': receipt['evidence']['run'], 'writer': receipt['evidence']['writer']}
    manifest = ROOT/'docs/publication-exceptions.json'
    entries = json.loads(manifest.read_text())['entries'] if manifest.exists() else []
    entry = next((x for x in entries if x['final_path'] == data['final_path']), None)
    if not entry or entry['source_sha256'] != data['source_sha256'] or entry['output_sha256'] != digest(final):
        raise ValueError('The final has neither a valid receipt nor a matching publication exception')
    return {'kind': 'exception', 'final_sha256': digest(final), 'writer': None}


def prepare_final(source, run_id=None, include=(), exclude_references=()):
    source = source.resolve()
    final = canonical_final(source, ROOT)
    if not final.is_file():
        raise ValueError('A final pass needs an existing final')
    run_id = run_id or source.stem.removesuffix('_jp') + '-final-' + datetime.datetime.now().strftime('%Y%m%d-%H%M%S')
    seed = final_seed(final, {'final_path': final.relative_to(ROOT).as_posix(), 'source_sha256': digest(source)})
    out = prepare(source, run_id, 'production', include, exclude_references, profiles=FINAL_PROFILES)
    run = ROOT/out['run']
    jp, en = jp_blocks(source.read_text()), paragraphs(final.read_text())
    if len(jp) != len(en):
        raise ValueError('Final and source blocks do not align')
    shutil.copyfile(source, run/'source_jp.md')
    shutil.copyfile(final, run/'draft.md')
    (run/'aligned.md').write_text('\n\n'.join(f'[{i}] JP: {j}\n[{i}] EN: {e}' for i, (j, e) in enumerate(zip(jp, en))) + '\n')
    data = json.loads((run/'run.json').read_text())
    data.update({'pass': 'final', 'seed': seed, 'draft_sha256': digest(run/'draft.md'),
                 'aligned_sha256': digest(run/'aligned.md'), 'blocks': len(jp)})
    atomic_json(run/'run.json', data)
    out.update(seed=seed['kind'], blocks=len(jp))
    return out


def final_inputs(run, data):
    if digest(run/'draft.md') != data['draft_sha256'] or digest(run/'source_jp.md') != data['source_sha256']:
        raise ValueError('Final-pass draft or source copy changed')


def build_changes(run):
    """Make check/: the checker's folder, with changes.md listing each changed block in context."""
    data, _ = run_data(run)
    if data.get('pass') != 'final':
        raise ValueError('Not a final-pass run')
    final_inputs(run, data)
    reviewer = json.loads((run/'reviewer.json').read_text())
    if reviewer['output_sha256'] != digest(run/'reviewed.md'):
        raise ValueError('reviewed.md changed after the reviewer handoff')
    jp, dr, rv = jp_blocks((run/'source_jp.md').read_text()), paragraphs((run/'draft.md').read_text()), paragraphs((run/'reviewed.md').read_text())
    idx = changed_blocks(dr, rv)
    folder = run/'check'
    if folder.exists():
        raise ValueError('check/ already exists; resume it rather than rebuild')
    folder.mkdir()
    for name, src in CHECK_FILES.items():
        shutil.copyfile(run/src, folder/name)
    out = [f'# Changed blocks — {len(idx)}\n']
    for i in idx:
        out.append(f'## Block {i}\n')
        for j in range(max(0, i - 1), min(len(jp), i + 2)):
            out.append(f"{'**JP**' if j == i else f'JP [{j}]'}: {jp[j]}\n")
        out.append(f'**Input EN**: {dr[i]}\n\n**Reviewed EN**: {rv[i]}\n')
    (folder/'changes.md').write_text('\n'.join(out))
    return {'check_folder': folder.relative_to(ROOT).as_posix(), 'changed_blocks': len(idx)}


def validate_review(run, data):
    review = json.loads((run/'review.json').read_text())
    cov = review['coverage']
    if not all(cov.get(k) is True for k in ['english_read_first', 'complete_source_read', 'complete_source_comparison', 'changes_rechecked']) or cov.get('blocks_compared') not in (data['blocks'], data['blocks'] - 1):
        raise ValueError('review.json does not report complete coverage')
    return review


def validate_check(run, data):
    """The checker saw exactly the reviewed run, decided every changed block, and touched nothing else."""
    folder = run/'check'
    for name, src in CHECK_FILES.items():
        if digest(folder/name) != digest(run/src):
            raise ValueError(f'check/{name} differs from the run copy')
    dr, rv, fn = (paragraphs((p).read_text()) for p in [run/'draft.md', run/'reviewed.md', folder/'final.md'])
    idx = changed_blocks(dr, rv)
    changed_blocks(rv, fn)
    report = json.loads((folder/'check.json').read_text())
    cov = report['coverage']
    decisions = {d['block']: d['decision'] for d in report['decisions']}
    if cov.get('complete') is not True or cov.get('blocks_listed') != len(idx) or cov.get('blocks_checked') != len(idx) or sorted(decisions) != idx or len(report['decisions']) != len(idx):
        raise ValueError('check.json must decide every changed block exactly once')
    for i in range(len(rv)):
        d = decisions.get(i)
        ok = (fn[i] == rv[i] if d in (None, 'keep') else fn[i] == dr[i] if d == 'revert' else d == 'amend' and fn[i] != rv[i])
        if not ok:
            raise ValueError(f'final.md block {i} does not match its check decision ({d or "unchanged"})')
    return report, idx


def attest_final(run, data, role, agent, model, effort, unresolved, complete):
    if not complete:
        raise ValueError('Attest only after completing the entire assigned reading/comparison')
    if role not in ['reviewer', 'checker'] or not all(isinstance(v, str) and v.strip() for v in [agent, model, effort]):
        raise ValueError('Final passes attest reviewer then checker, with actual agent, model and effort')
    if unresolved < 0:
        raise ValueError('Unresolved count cannot be negative')
    final_inputs(run, data)
    prior = (data['seed'].get('writer') or {}).get('agent')
    evidence = {'role': role, 'agent': agent, 'model': model, 'effort': effort, 'completed_utc': now(),
                'source_sha256': data['source_sha256'], 'reference_sha256': data['reference_sha256'],
                'draft_sha256': data['draft_sha256'], 'unresolved_material_issues': unresolved}
    if role == 'reviewer':
        if agent == prior:
            raise ValueError('Reviewer must be a fresh agent, not the original writer')
        review = validate_review(run, data)
        evidence.update(scope=FINAL_REVIEW_SCOPE, output_sha256=digest(run/'reviewed.md'), report_sha256=digest(run/'review.json'),
                        changes_reported=len(review['changes']), unresolved_listed=len(review.get('unresolved', [])))
    else:
        reviewer = json.loads((run/'reviewer.json').read_text())
        if agent in (prior, reviewer['agent']):
            raise ValueError('Checker must be a fresh agent, separate from the reviewer and writer')
        if reviewer['output_sha256'] != digest(run/'reviewed.md'):
            raise ValueError('reviewed.md changed after the reviewer handoff')
        report, idx = validate_check(run, data)
        counts = {k: sum(d['decision'] == k for d in report['decisions']) for k in ['keep', 'amend', 'revert']}
        evidence.update(scope=FINAL_CHECK_SCOPE, reviewed_sha256=digest(run/'reviewed.md'), output_sha256=digest(run/'check/final.md'),
                        report_sha256=digest(run/'check/check.json'), changed_blocks=len(idx), decisions=counts)
    atomic_json(run/(role + '.json'), evidence)
    return {'role': role, 'recorded': True, 'unresolved_material_issues': unresolved}


def surface_warnings(draft, candidate, source=None):
    """Cheap English read of changed blocks: fragment starts and missing end marks.

    A block whose Japanese ends in 、 legitimately leads into the next line, so it needs no end mark."""
    warnings = []
    jp = jp_blocks(source.read_text()) if source else []
    for i, (a, b) in enumerate(zip(paragraphs(draft.read_text()), paragraphs(candidate.read_text()))):
        if a == b or i == 0 or b == '***':
            continue
        core = b.strip('*').lstrip('“‘(—…')
        if core[:1].islower():
            warnings.append({'block': i, 'reason': 'starts lowercase'})
        if not re.search(r'[.!?…—”’)]\**$', b) and not (i < len(jp) and jp[i].endswith('、')):
            warnings.append({'block': i, 'reason': 'no closing punctuation'})
    return warnings


def accept_final(run, data, source, replace, no_checker=False):
    final = canonical_final(source, ROOT)
    seed = data['seed']
    final_inputs(run, data)
    if not replace:
        raise ValueError('A final pass replaces an existing final; pass --replace')
    if digest(final) != seed['final_sha256']:
        raise ValueError('The final changed since this final pass was prepared')
    if seed['kind'] == 'receipt' and (not accepted(final, ROOT) or digest(receipt_path(final)) != seed['receipt_sha256']):
        raise ValueError('The receipt changed since this final pass was prepared')
    if seed['kind'] == 'exception':
        final_seed(final, data)
    reviewer = json.loads((run/'reviewer.json').read_text())
    if reviewer['scope'] != FINAL_REVIEW_SCOPE or reviewer['output_sha256'] != digest(run/'reviewed.md') or reviewer['report_sha256'] != digest(run/'review.json'):
        raise ValueError('Stale or incomplete reviewer handoff')
    changes = changed_blocks(paragraphs((run/'draft.md').read_text()), paragraphs((run/'reviewed.md').read_text()))
    checker = None
    if no_checker and ((run/'checker.json').exists() or (run/'check/final.md').exists()):
        raise ValueError('This run has checker output; accept it with the checker or remove it first')
    if changes and not no_checker:
        if not (run/'checker.json').exists():
            raise ValueError('Changed blocks need a checker handoff')
        checker = json.loads((run/'checker.json').read_text())
        validate_check(run, data)
        if checker['scope'] != FINAL_CHECK_SCOPE or checker['output_sha256'] != digest(run/'check/final.md') or checker['reviewed_sha256'] != reviewer['output_sha256'] or checker['report_sha256'] != digest(run/'check/check.json'):
            raise ValueError('Stale or incomplete checker handoff')
    for e in [reviewer, checker]:
        if e and (e['source_sha256'] != data['source_sha256'] or e['reference_sha256'] != data['reference_sha256'] or e['unresolved_material_issues'] != 0):
            raise ValueError('Stale or unresolved worker handoff')
    result = check(run)
    candidate = 'check/final.md' if changes and not no_checker else 'reviewed.md'
    if result['candidate'] != candidate or result['errors']:
        raise ValueError(f'{candidate} must be the candidate and pass mechanical checks')
    backup = ROOT/'archive/superseded'/run.name
    backup.mkdir(parents=True, exist_ok=False)
    shutil.copy2(final, backup/final.name)
    if receipt_path(final).exists():
        shutil.copy2(receipt_path(final), backup/receipt_path(final).name)
    (run/'changes.diff').write_text(''.join(difflib.unified_diff((run/'draft.md').read_text().splitlines(True), (run/candidate).read_text().splitlines(True), fromfile='draft.md', tofile=candidate)))
    final_pass = {'run': run.relative_to(ROOT).as_posix(), 'seed': seed, 'reviewer': reviewer, 'checker': checker, 'checker_skipped': bool(changes and no_checker),
                  'check_record_sha256': digest(run/'checks.json'), 'surface_warnings': result['surface_warnings']}
    applied = now()
    if seed['kind'] == 'receipt':
        receipt = {'schema': 1, 'kind': 'production', 'policy': POLICY, 'revoked': False, 'accepted_utc': applied,
                   'source_path': data['source_path'], 'source_sha256': data['source_sha256'], 'final_path': data['final_path'],
                   'output_sha256': result['output_sha256'], 'reference_sha256': data['reference_sha256'], 'profile_sha256': data['profile_sha256'],
                   'evidence': {'run': final_pass['run'], 'review_scope': 'complete-source-review', 'checks': 'passed',
                                'check_record_sha256': final_pass['check_record_sha256'], 'writer': seed['writer'],
                                'reviewer': reviewer, 'checker': checker, 'final_pass': {'seed_final_sha256': seed['final_sha256'], 'prior_receipt_sha256': seed['receipt_sha256'], 'prior_run': seed['prior_run'], 'checker_skipped': final_pass['checker_skipped']}}}
        atomic_bytes(final, (run/candidate).read_bytes())
        atomic_json(receipt_path(final), receipt)
    else:
        manifest_path = ROOT/'docs/publication-exceptions.json'
        manifest = json.loads(manifest_path.read_text())
        entry = next(x for x in manifest['entries'] if x['final_path'] == data['final_path'])
        atomic_bytes(final, (run/candidate).read_bytes())
        entry.update(output_sha256=result['output_sha256'], last_final_pass={'run': final_pass['run'], 'baseline_sha256': seed['final_sha256'], 'applied_utc': applied})
        atomic_json(manifest_path, manifest)
    final_pass.update(applied_utc=applied, output_sha256=result['output_sha256'], backup_path=backup.relative_to(ROOT).as_posix(),
                      production_receipt=seed['kind'] == 'receipt')
    atomic_json(run/'final-pass-applied.json', final_pass)
    data.update(accepted_utc=applied, accepted_output_sha256=result['output_sha256'])
    atomic_json(run/'run.json', data)
    return {'accepted': data['final_path'], 'seed': seed['kind'], 'changed_blocks': len(changes), 'blocks': data['blocks'],
            'surface_warnings': result['surface_warnings'], 'backup': final_pass['backup_path']}


# ---- Wording repairs: exact, listed block edits to finals that already carry provenance ----

def repair(edits_path, run_id, apply=False):
    """Apply an authorized list of exact block replacements to published finals.

    Each edit names the final, block, finding IDs and full before/after text. Nothing else can change.
    A receipt keeps its writer/reviewer evidence and gains a `repairs` entry, which claims no new review;
    an exception-published final has its exact bytes and `last_repair` updated. Everything is validated
    before anything is written, and the prior finals, receipts and edit list go to archive/superseded/<run>/."""
    if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9_.-]*', run_id):
        raise ValueError('Invalid run ID')
    plan = json.loads(edits_path.read_text())
    if not all(isinstance(plan.get(k), str) and plan[k].strip() for k in ['agent', 'authorization']):
        raise ValueError('Record the actual repairer and the explicit authorization')
    if not isinstance(plan.get('edits'), list) or not plan['edits']:
        raise ValueError('Listed edits required')
    backup = ROOT/'archive/superseded'/run_id
    if backup.exists():
        raise ValueError('Repair run already exists; use a new ID')
    manifest_path = ROOT/'docs/publication-exceptions.json'
    manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else {'entries': []}
    entries = {e['final_path']: e for e in manifest['entries']}
    grouped = {}
    for e in plan['edits']:
        if not isinstance(e.get('findings'), list) or not e['findings'] or not all(isinstance(x, str) and x.strip() for x in e['findings']):
            raise ValueError('Every edit needs finding IDs')
        blocks = grouped.setdefault(e['final'], {})
        if e['block'] in blocks:
            raise ValueError(f"{e['final']} block {e['block']}: list one edit per block")
        blocks[e['block']] = e
    ready, applied, edits_sha = [], now(), digest(edits_path)
    for rel, blocks in sorted(grouped.items()):
        final = (ROOT/rel).resolve()
        if final.relative_to(ROOT.resolve()).as_posix() != rel or not final.is_file():
            raise ValueError(f'{rel}: not an existing final')
        receipt = None
        if receipt_path(final).exists():
            if not accepted(final, ROOT):
                raise ValueError(f'{rel}: stale or revoked receipt; resolve it first')
            receipt = json.loads(receipt_path(final).read_text())
            source = ROOT/receipt['source_path']
        else:
            entry = entries.get(rel)
            if not entry or entry['output_sha256'] != digest(final) or entry['source_sha256'] != digest(ROOT/entry['source_path']):
                raise ValueError(f'{rel}: neither a valid receipt nor a matching publication exception')
            source = ROOT/entry['source_path']
        if canonical_final(source, ROOT) != final:
            raise ValueError(f'{rel}: mismatched canonical identity')
        text = final.read_text()
        body = paragraphs(text)
        if '\n\n'.join(body) != text.strip():
            raise ValueError(f'{rel}: unexpected block separation')
        for i, e in blocks.items():
            if type(i) is not int or not 0 <= i < len(body) or body[i] != e['before']:
                raise ValueError(f'{rel} block {i}: before text does not match the final')
            if not e['after'].strip() or e['after'] == e['before'] or paragraphs(e['after']) != [e['after']]:
                raise ValueError(f'{rel} block {i}: after text must be one changed block')
            body[i] = e['after']
        out = '\n\n'.join(body) + text[len(text.rstrip()):]
        errors = mechanical(source.read_text(), out, final.name)['errors']
        old = mechanical(source.read_text(), text, final.name)['errors']
        if any(x not in old for x in errors):
            raise ValueError(f'{rel}: repair fails mechanical checks: {[x for x in errors if x not in old]}')
        baseline = digest(final)
        output = hashlib.sha256(out.encode()).hexdigest()
        record = {'run': run_id, 'applied_utc': applied, 'agent': plan['agent'], 'authorization': plan['authorization'],
                  'scope': 'listed-block-repairs-without-new-review', 'baseline_sha256': baseline, 'output_sha256': output,
                  'edits_sha256': edits_sha, 'blocks': sorted(blocks), 'findings': sorted({f for e in blocks.values() for f in e['findings']})}
        ready.append((rel, final, text, out, receipt, record))
    if not apply:
        return {'dry_run': True, 'finals': len(ready), 'blocks': len(plan['edits'])}
    backup.mkdir(parents=True)
    shutil.copyfile(edits_path, backup/'edits.json')
    diffs = []
    for rel, final, text, out, receipt, record in ready:
        shutil.copy2(final, backup/final.name)
        if receipt:
            shutil.copy2(receipt_path(final), backup/receipt_path(final).name)
        diffs += difflib.unified_diff(text.splitlines(True), out.splitlines(True), fromfile=rel, tofile=rel, n=0)
    (backup/'changes.diff').write_text(''.join(diffs))
    for rel, final, text, out, receipt, record in ready:
        atomic_bytes(final, out.encode())
        if receipt:
            record['prior_receipt_sha256'] = digest(receipt_path(final))
            receipt['output_sha256'] = record['output_sha256']
            receipt.setdefault('repairs', []).append(record)
            atomic_json(receipt_path(final), receipt)
        else:
            entries[rel].update(output_sha256=record['output_sha256'], last_repair=record)
            atomic_json(manifest_path, manifest)
    return {'repaired_finals': len(ready), 'blocks': len(plan['edits']), 'receipts_kept': sum(bool(r[4]) for r in ready),
            'exceptions_updated': sum(not r[4] for r in ready), 'backup': backup.relative_to(ROOT).as_posix()}


def revoke(final,reason):
    data=json.loads(receipt_path(final).read_text())
    if canonical_final(ROOT/data['source_path'],ROOT)!=final.resolve():raise ValueError('Noncanonical final')
    data.update(revoked=True,revoked_utc=now(),revocation_reason=reason);atomic_json(receipt_path(final),data)
    return {'revoked':str(final.relative_to(ROOT))}

def status(arc=None):
    paths=list((ROOT/'raws_jp').glob(f'arc_{arc or "*"}/arc*_ch*_jp.md'))
    if arc is None or arc=='if':paths=list((ROOT/'raws_jp/if').glob('*_jp.md')) if arc=='if' else paths+list((ROOT/'raws_jp/if').glob('*_jp.md'))
    rows=[]
    for raw in sorted(paths):
        final=canonical_final(raw,ROOT);rows.append({'source':raw.relative_to(ROOT).as_posix(),'final':final.relative_to(ROOT).as_posix(),'state':'accepted' if accepted(final,ROOT) else 'stale' if final.exists() else 'pending'})
    return rows

def main():
    p=argparse.ArgumentParser(description=__doc__);subs=p.add_subparsers(dest='command',required=True)
    x=subs.add_parser('prepare');x.add_argument('source',type=Path);x.add_argument('--run');x.add_argument('--kind',choices=['production','evaluation'],default='production');x.add_argument('--include',action='append',default=[]);x.add_argument('--exclude-reference',action='append',default=[],help='Omit this selected record ID from the new frozen packet')
    x=subs.add_parser('prepare-final',help='Seed a final-pass run from an accepted or exception-published final');x.add_argument('source',type=Path);x.add_argument('--run');x.add_argument('--include',action='append',default=[]);x.add_argument('--exclude-reference',action='append',default=[])
    x=subs.add_parser('changes',help='Build check/ for the nuance checker after the final-pass reviewer attests');x.add_argument('run',type=Path)
    x=subs.add_parser('check');x.add_argument('run',type=Path);x.add_argument('--normalize',action='store_true')
    x=subs.add_parser('attest');x.add_argument('run',type=Path);x.add_argument('role',choices=['writer','reviewer','checker']);x.add_argument('--agent',required=True);x.add_argument('--model',required=True);x.add_argument('--effort',default='unknown');x.add_argument('--unresolved',type=int,default=0);x.add_argument('--complete',action='store_true');x.add_argument('--segmented',action='store_true',help='Attest exact assembly with separate complete writer self-checks for every source segment')
    x=subs.add_parser('accept');x.add_argument('run',type=Path);x.add_argument('--replace',action='store_true');x.add_argument('--no-checker',action='store_true',help='Final pass only: accept reviewed.md without a nuance checker, and record that');x.add_argument('--saved-repair',action='store_true',help='Apply explicitly requested saved-file repairs with repair.json evidence; preserve unaccepted status')
    x=subs.add_parser('repair',help='Apply an authorized list of exact block edits to published finals, keeping their provenance');x.add_argument('edits',type=Path);x.add_argument('--run',required=True);x.add_argument('--apply',action='store_true',help='Write the validated repairs; without it, only validate')
    x=subs.add_parser('revoke');x.add_argument('final',type=Path);x.add_argument('--reason',required=True)
    x=subs.add_parser('status');x.add_argument('arc',nargs='?')
    a=p.parse_args()
    try:
        if a.command=='prepare':out=prepare(a.source,a.run,a.kind,a.include,a.exclude_reference)
        elif a.command=='prepare-final':out=prepare_final(a.source,a.run,a.include,a.exclude_reference)
        elif a.command=='changes':out=build_changes(a.run.resolve())
        elif a.command=='attest':out=attest(a.run,a.role,a.agent,a.model,a.effort,a.unresolved,a.complete,a.segmented)
        elif a.command=='accept':out=accept(a.run,a.replace,a.saved_repair,a.no_checker)
        elif a.command=='repair':out=repair(a.edits.resolve(),a.run,a.apply)
        elif a.command=='revoke':out=revoke(a.final.resolve(),a.reason)
        elif a.command=='status':out=status(a.arc)
        else:
            d=check(a.run,a.normalize);out={'candidate':d['candidate'],'blocking_errors':len(d['errors']),'checks':d['errors'],'surface_warnings':d.get('surface_warnings',[]),'semantic_accuracy':d['semantic_accuracy']};print(json.dumps(out,ensure_ascii=False,indent=2));return int(bool(d['errors']))
        print(json.dumps(out,ensure_ascii=False,indent=2));return 0
    except (OSError,ValueError,KeyError,TypeError,json.JSONDecodeError) as e:print('Error: '+str(e),file=sys.stderr);return 1

if __name__=='__main__':sys.exit(main())
