#!/usr/bin/env python3
"""Run-local mechanical coordination; chapter prose never prints to stdout."""
from pathlib import Path
import datetime
import hashlib
import json
import re
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / 'tools'))
import acceptance
import batch_status
import translation

BATCH = Path(__file__).with_name('batch.json')
EFFORT = 'high (app selector)'
MODEL = 'Gemini 4 Neon (app selector; underlying ID unverified)'


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def save_json(path, value):
    temporary = path.with_suffix(path.suffix + '.tmp')
    temporary.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n')
    temporary.replace(path)


def cli(*args):
    subprocess.run([sys.executable, str(ROOT / 'tools/translation.py'), *map(str, args)],
                   cwd=ROOT, check=True)


def run_for(chapter):
    batch = json.loads(BATCH.read_text())
    identity = f'arc08_ch{chapter:03}'
    if (chapter > batch['requested_stop_chapter'] or
            identity not in batch['active_scope']):
        raise ValueError('Chapter is outside the active authorization')
    run = ROOT / batch['runs'][identity]
    data, source = translation.run_data(run)
    return identity, run, data, source


def update_batch(status, chapter):
    batch = json.loads(BATCH.read_text())
    rows = batch_status.arc_rows(8)
    review_ready = status == 'chat-review-ready'
    next_chapter = chapter if review_ready else chapter + 1
    finished = next_chapter > batch['requested_stop_chapter']
    batch.update(status=status,
                 accepted=['arc08_ch' + chapter for chapter, _, _, done in rows if done],
                 accepted_count=sum(done for _, _, _, done in rows),
                 active_worker=None,
                 next_chapter=None if finished else next_chapter,
                 next_role=None if finished else 'reviewer' if review_ready else 'writer',
                 current_wave=[f'arc08_ch{chapter:03}'] if review_ready else [],
                 updated_utc=datetime.datetime.now(datetime.timezone.utc).isoformat())
    save_json(BATCH, batch)


def worker_attribution(run, role, chapter):
    batch = json.loads(BATCH.read_text())
    selector = batch['active_selector']
    if selector != 'Neon High':
        raise ValueError('Active model does not match the authorized Neon continuation')
    dispatch = json.loads((run / f'{role}-ui-dispatch.json').read_text())
    capture = json.loads((run / f'{role}-ui-evidence.json').read_text())
    dispatch_id = dispatch.get('dispatch_id')
    if (dispatch.get('fresh_temporary_chat') is not True or
            dispatch.get('exact_input_match_verified') is not True or
            dispatch.get('byte_exact_utf8_match') is not True or
            dispatch.get('model_ui_at_submission') != selector or
            capture.get('model_ui_at_capture') != selector or
            f'button Description: {selector}, Choose model,' not in dispatch.get('selector_line_at_submission', '') or
            f'button Description: {selector}, Choose model,' not in capture.get('selector_line_at_capture', '') or
            not dispatch_id or capture.get('dispatch_id') != dispatch_id or
            dispatch.get('response_format') != capture.get('response_format') or
            dispatch.get('prompt_sha256') != digest(run / f'chat-{role}-prompt.txt') or
            capture.get('raw_sha256') != digest(run / f'{role}-response-raw.txt')):
        raise ValueError('Missing matching Neon High dispatch and capture evidence')
    if role == 'reviewer':
        assembly = run / 'writer-segments.json'
        if assembly.exists():
            writer_ids = {part['dispatch_id'] for part in json.loads(assembly.read_text())['segments']}
        else:
            writer_ids = {json.loads((run / 'writer-ui-dispatch.json').read_text())['dispatch_id']}
        if dispatch_id in writer_ids:
            raise ValueError('Reviewer and writer require separate fresh chats')
    agent = f'gemini-chat-neon-arc08-ch{chapter:03}-{role}-{dispatch_id}'
    return agent, MODEL


def resolved_proposals(run, role, completion):
    proposals = completion.get('reference_proposals', [])
    if not proposals:
        return []
    path = run / f'{role}-reference-proposal-resolution.json'
    if not path.exists():
        return []
    record = json.loads(path.read_text())
    if (record.get('original_proposals') != proposals or
            record.get('status') != 'resolved' or
            record.get('frozen_packet_changed') is not False or
            record.get('candidate_changes_required') is not False or
            not record.get('decision')):
        raise ValueError('Proposal resolution is incomplete or requires a fresh run/worker repair')
    return proposals


def require_complete(completion, fields, settled=()):
    for field in fields:
        if completion.get(field) is not True:
            raise ValueError(f'Worker did not attest {field}')
    if completion.get('unresolved_material_issues') != 0:
        raise ValueError('Material issues remain; preserve and resolve the worker report')
    if completion.get('reference_proposals') and completion['reference_proposals'] != settled:
        raise ValueError('Reconcile worker reference proposals before continuing')


def writer_complete(chapter):
    _, run, _, source = run_for(chapter)
    if (run / 'reviewer.json').exists():
        raise ValueError('Reviewer handoff already exists; use review-complete or inspect status')
    agent, model = worker_attribution(run, 'writer', chapter)
    response = json.loads((run / 'writer-response.json').read_text())
    require_complete(response['completion'], ['full_source_read', 'full_references_read',
                     'complete_translation', 'full_source_self_comparison', 'english_read'],
                     resolved_proposals(run, 'writer', response['completion']))
    capture = json.loads((run / 'writer-ui-evidence.json').read_text())
    expected = response['draft_markdown']
    draft = run / 'draft.md'
    if capture.get('response_format') == 'markdown-fence-and-completion-json':
        original_draft = run / ('draft-before-writer-correction.md'
                                if '_transport_composition' in response else 'draft.md')
        if capture.get('draft_sha256') != digest(original_draft):
            raise ValueError('Original Markdown fence payload differs from captured writer output')
        matches_capture = draft.read_bytes() == expected.encode('utf-8')
    else:
        matches_capture = draft.read_text() == expected.rstrip() + '\n'
    if not matches_capture:
        raise ValueError('Draft differs from captured writer output; inspect before attesting')
    cli('check', run)
    shutil.copyfile(run / 'checks.json', run / 'writer-checks.json')
    cli('attest', run, 'writer', '--agent', agent, '--model', model,
        '--effort', EFFORT, '--complete')
    prepare_review(chapter, run, source, agent, model, 'writer-response.json')


def prepare_review(chapter, run, source, agent, model, completion_path):
    shutil.copyfile(run / 'draft.md', run / 'reviewed.md')
    count = len(translation.source_units(source.read_text()))
    first = BATCH.with_name('reviewer-intro.txt').read_text()
    intro = first.split('<REVIEWER_PROFILE>', 1)[0].replace('204', str(count)).replace('205', str(count + 1))
    intro = intro.replace('scoped references, targeted canonical lookup,', 'scoped references,')
    clarification = BATCH.with_name('scope-clarification.txt')
    if chapter >= 4 and clarification.exists():
        intro += '\n' + clarification.read_text() + '\n'
    disposition = run / 'writer-reference-proposal-resolution.json'
    if disposition.exists():
        decision = json.loads(disposition.read_text())['decision']
        intro += ('\n<WRITER_REFERENCE_PROPOSAL_DISPOSITION>\n' + decision +
                  '\nVerify the candidate under the unchanged frozen references and source; '
                  'repair any departure from those existing rules.\n'
                  '</WRITER_REFERENCE_PROPOSAL_DISPOSITION>\n')
    parts = [intro]
    for tag, path in [('REVIEWER_PROFILE', run / 'profiles/02_revising.md'),
                      ('OUTPUT_PROFILE', run / 'profiles/output.md'),
                      ('SCOPED_REFERENCES', run / 'references.md'),
                      ('COMPLETE_ENGLISH_DRAFT', run / 'draft.md'),
                      ('COMPLETE_JAPANESE_SOURCE', source)]:
        parts.append(f'<{tag}>\n' + path.read_text() + f'</{tag}>\n')
    # Transport cues only: the complete draft above remains byte-for-byte intact.
    # Count every body block, including standalone dialogue beats and dividers.
    body = translation.english_units((run / 'draft.md').read_text())
    cue_intro = ('<ENGLISH_BODY_INDEX_CUES>\n'
                 'These are counting aids, not prose additions. Index every blank-line-delimited '
                 'body block, including wordless dialogue and scene markers; exclude the heading. '
                 'Copy each old paragraph exactly from COMPLETE_ENGLISH_DRAFT.\n')
    for prefix, stride in ((12, 1), (4, 1), (8, 5)):
        cues = [[index, block[:prefix]] for index, block in enumerate(body, 1)
                if index in (1, len(body)) or index % stride == 0]
        cue = cue_intro + json.dumps(cues, ensure_ascii=False) + '\n</ENGLISH_BODY_INDEX_CUES>\n'
        prompt = '\n'.join([*parts, cue, '<END_OF_REVIEW_PACKET>\n'])
        if len(prompt) <= 98_662:
            break
    (run / 'chat-reviewer-prompt.txt').write_text(prompt)
    save_json(run / 'writer-transport.json', {
        'agent': agent, 'interface': 'fresh temporary Gemini Chat',
        'model_attribution': model, 'effort_attribution': EFFORT,
        'worker_completion': completion_path,
        'coordinator_authored_english_changes': False,
        'local_checks_and_attestation_executed_by': 'coordinator on behalf of reported worker scope',
        'draft_sha256': digest(run / 'draft.md')})
    update_batch('chat-review-ready', chapter)
    print(json.dumps({'chapter': chapter, 'writer_checked': True, 'body_units': count,
                      'review_prompt_chars': len(prompt)}))


def prepare_segments(chapter, boundaries):
    _, run, _, source = run_for(chapter)
    if (run / 'draft.md').exists():
        raise ValueError('This run already has a writer draft')
    lines = source.read_bytes().splitlines(keepends=True)
    nonempty = [index for index, line in enumerate(lines) if line.strip()]
    units = translation.source_units(source.read_text())
    if len(nonempty) != len(units) + 1 or len(boundaries) < 1 or (
            boundaries != sorted(set(boundaries)) or not 0 < boundaries[0] <= boundaries[-1] < len(units)):
        raise ValueError('Segment boundaries must be sorted source-body paragraph break indices')
    breaks = [0, *(nonempty[end + 1] for end in boundaries), len(lines)]
    ends = [0, *boundaries, len(units)]
    reminders = BATCH.with_name('writer-intro-template.txt').read_text().split('\n\nYou are the fresh writer', 1)[0]
    profiles = [('WRITER_PROFILE', run / 'profiles/01_translating.md'),
                ('OUTPUT_PROFILE', run / 'profiles/output.md'),
                ('SCOPED_REFERENCES', run / 'references.md')]
    contract = ''.join(f'<{tag}>\n{path.read_text()}</{tag}>\n\n' for tag, path in profiles)
    plan = []
    for index, (left, right) in enumerate(zip(breaks, breaks[1:]), 1):
        folder = run / 'segments' / f'{index:02d}'
        folder.mkdir(parents=True, exist_ok=False)
        raw = b''.join(lines[left:right])
        (folder / 'source.txt').write_bytes(raw)
        first, last = ends[index - 1] + 1, ends[index]
        dividers = [number for number in range(first, last + 1) if translation.is_divider(units[number - 1])]
        heading = (f'Begin with the one heading # Chapter {chapter} — Translated Title.'
                   if index == 1 else 'This is a continuation. Begin with the first assigned body block and omit any heading.')
        intro = (
            f"You are the fresh English writer for Arc 8 Chapter {chapter}, source body blocks {first}–{last} "
            f"of {len(units)}. Translate every supplied Japanese line in order using the frozen profiles and references. "
            "Work independently without browsing, other translations, tools or agents. Compare every English block with "
            "its Japanese and read the whole segment's English before returning it. Report material uncertainty. "
            f"{heading} Use blank lines between all blocks and *** at each supplied divider, including a divider at the end "
            f"of this segment if present. Expect {last - first + 1} body blocks and divider positions {dividers}.\n\n"
            "Return a ```markdown code fence with the exact segment, then a ```json code fence with this honest "
            'completion object and no other text. Set each completion flag based only on your assigned segment. '
            '{"assigned_source_read":true,"full_references_read":true,"complete_assigned_translation":true,'
            '"assigned_source_self_comparison":true,"english_read":true,"unresolved_material_issues":0,'
            '"reference_proposals":[],"model":"actual model if known, otherwise unknown",'
            '"effort":"actual setting if known, otherwise unknown"}.\n\n'
        )
        prompt = (reminders + '\n\n' + intro + contract + '<ASSIGNED_JAPANESE_SOURCE>\n').encode()
        prompt += raw + b'</ASSIGNED_JAPANESE_SOURCE>\n<END_OF_WRITER_PACKET>\n'
        (folder / 'chat-writer-prompt.txt').write_bytes(prompt)
        plan.append({'segment': index, 'first_body_unit': first, 'last_body_unit': last, 'dividers': dividers,
                     'source_sha256': digest(folder / 'source.txt'), 'prompt_sha256': digest(folder / 'chat-writer-prompt.txt')})
    save_json(run / 'segment-plan.json', plan)
    print(json.dumps({'chapter': chapter, 'segments': plan}))


def segment_payload(folder):
    raw = (folder / 'writer-response-raw.txt').read_bytes().decode()
    match = re.fullmatch(r'```markdown\r?\n([\s\S]*?\n)```[ \t]*\r?\n(?:[ \t]*\r?\n)*```json\r?\n([\s\S]*?)\r?\n```[ \t\r\n]*', raw)
    if match:
        return match[1], json.loads(match[2])
    # Native Copy response can omit both fences. Pin the exact Markdown widget bytes and
    # read the separate JSON suffix from the complete copy after confirming the prefix.
    widget_file = folder / 'writer-widget-copy.txt'
    if widget_file.is_file():
        widget = widget_file.read_bytes().decode()
        evidence = json.loads((folder / 'writer-widget-copy.json').read_text())
        prefix = widget.rstrip('\n')
        if (evidence['sha256'] == digest(widget_file) and evidence['matches_markdown_prefix'] is True and
                evidence['selector'] == 'Neon High' and not evidence['has_completion_keys'] and
                raw.startswith(prefix) and re.match(r'^\n{2,}\{', raw[len(prefix):])):
            return widget, json.loads(raw[len(prefix):])
    raise ValueError('Expected complete Markdown and JSON with verifiable payload boundaries')


def complete_segment(chapter, index):
    _, run, data, _ = run_for(chapter)
    plan = json.loads((run / 'segment-plan.json').read_text())
    if not 1 <= index <= len(plan):
        raise ValueError('Invalid segment assignment')
    folder = run / 'segments' / f'{index:02d}'
    assigned = plan[index - 1]
    raw_source = folder / 'source.txt'
    agent, model = worker_attribution(folder, 'writer', chapter)
    if (assigned['prompt_sha256'] != digest(folder / 'chat-writer-prompt.txt') or
            assigned['source_sha256'] != digest(raw_source)):
        raise ValueError('Prepared source slice or writer prompt changed')
    english, completion = segment_payload(folder)
    require_complete(completion, ['assigned_source_read', 'full_references_read', 'complete_assigned_translation',
                     'assigned_source_self_comparison', 'english_read'], resolved_proposals(folder, 'writer', completion))
    if (not all(isinstance(completion.get(key), str) and completion[key] for key in ['model', 'effort']) or
            not isinstance(completion.get('reference_proposals'), list)):
        raise ValueError('Segment writer omitted self-reported model, effort or reference proposal list')
    if (index == 1 and not english.startswith(f'# Chapter {chapter} — ') or
            index != 1 and english.startswith('# ')):
        raise ValueError('Segment title differs from the assigned heading contract')
    check_raw = raw_source.read_text()
    check_english = english
    if index != 1:
        check_raw = '# Segment\n\n' + check_raw
        check_english = f'# Chapter {chapter} — Segment\n\n' + check_english
    checks = translation.mechanical(check_raw, check_english, Path(data['final_path']).name)
    save_json(folder / 'writer-checks.json', checks)
    if checks['errors']:
        print(json.dumps({'chapter': chapter, 'segment': index, 'checks': checks['errors']}))
        raise ValueError('Segment requires a writer-authored mechanical repair')
    (folder / 'draft.md').write_bytes(english.encode())
    dispatch = json.loads((folder / 'writer-ui-dispatch.json').read_text())
    handoff = {
        'agent': agent, 'model': model, 'effort': EFFORT, 'scope': translation.SEGMENT_WRITER_SCOPE,
        'dispatch_id': dispatch['dispatch_id'], 'unresolved_material_issues': 0,
        'reference_sha256': data['reference_sha256'], 'source_sha256': assigned['source_sha256'],
        'output_sha256': digest(folder / 'draft.md'), 'reported_completion': completion,
        'first_body_unit': assigned['first_body_unit'], 'last_body_unit': assigned['last_body_unit'],
    }
    save_json(folder / 'writer.json', handoff)
    print(json.dumps({'chapter': chapter, 'segment': index, 'writer_checked': True,
                      'body_units': checks['source_body_units'], 'draft_sha256': handoff['output_sha256']}))


def complete_segments(chapter):
    _, run, _, source = run_for(chapter)
    if (run / 'reviewed.md').exists():
        raise ValueError('Review is already prepared')
    plan = json.loads((run / 'segment-plan.json').read_text())
    folders = [run / 'segments' / f"{item['segment']:02d}" for item in plan]
    handoffs = [json.loads((folder / 'writer.json').read_text()) for folder in folders]
    dispositions = []
    for folder, handoff in zip(folders, handoffs):
        agent, _ = worker_attribution(folder, 'writer', chapter)
        if agent != handoff['agent']:
            raise ValueError('Segment handoff identity has changed')
        resolution = folder / 'writer-reference-proposal-resolution.json'
        if resolution.exists():
            record = json.loads(resolution.read_text())
            dispositions.append(record['decision'])
    if dispositions:
        save_json(run / 'writer-reference-proposal-resolution.json', {
            'status': 'resolved', 'frozen_packet_changed': False, 'candidate_changes_required': False,
            'decision': '\n'.join(dict.fromkeys(dispositions))
        })
    candidate = b'\n'.join((folder / 'draft.md').read_bytes() for folder in folders)
    draft = run / 'draft.md'
    if draft.exists() and draft.read_bytes() != candidate:
        raise ValueError('Existing production draft differs from exact segment assembly')
    translation.atomic_bytes(draft, candidate)
    manifest = run / 'writer-segments.json'
    save_json(manifest, {'segments': handoffs})
    agent = f"gemini-chat-neon-arc08-ch{chapter:03}-writer-group-{digest(manifest)[:16]}"
    cli('check', run)
    shutil.copyfile(run / 'checks.json', run / 'writer-checks.json')
    cli('attest', run, 'writer', '--agent', agent, '--model', MODEL,
        '--effort', EFFORT, '--complete', '--segmented')
    prepare_review(chapter, run, source, agent, MODEL, manifest.name)


def apply_review(run, response):
    path = run / 'reviewed.md'
    record = run / 'reviewer-patch-application.json'
    if record.exists():
        previous = json.loads(record.read_text())
        if digest(path) == previous['after_sha256']:
            return previous
        raise ValueError('Reviewed candidate changed after patch application')
    original = path.read_text()
    blocks = translation.paragraphs(original)
    if not blocks or not blocks[0].startswith('# Chapter '):
        raise ValueError('Reviewed candidate has no valid heading')
    body = blocks[1:]
    replacements, insertions = {}, {}
    already_desired = []
    for operation in response['replacements']:
        index = operation['index']
        if not isinstance(index, int) or not 1 <= index <= len(body) or index in replacements or index in already_desired:
            raise ValueError('Invalid or repeated replacement index')
        new = operation['new']
        if not isinstance(new, list) or not new or any(not isinstance(s, str) or not s.strip() or '\n' in s for s in new):
            raise ValueError('Replacement must contain complete single-line paragraphs')
        if body[index - 1] != operation['old']:
            if len(new) == 1 and body[index - 1] == new[0]:
                already_desired.append(index)
                continue
            raise ValueError(f'Exact old-block precondition failed at body unit {index}')
        replacements[index] = new
    for operation in response['insertions']:
        index = operation['before_index']
        if not isinstance(index, int) or not 1 <= index <= len(body) + 1 or index in insertions:
            raise ValueError('Invalid or repeated insertion index')
        new = operation['blocks']
        if not isinstance(new, list) or not new or any(not isinstance(s, str) or not s.strip() or '\n' in s for s in new):
            raise ValueError('Insertion must contain complete single-line paragraphs')
        insertions[index] = new
    output = []
    for index in range(1, len(body) + 2):
        output.extend(insertions.get(index, []))
        if index <= len(body):
            output.extend(replacements.get(index, [body[index - 1]]))
    shutil.copyfile(path, run / 'reviewed-before-reviewer-patches.md')
    candidate = blocks[0] + '\n\n' + '\n\n'.join(output) + '\n'
    temporary = path.with_suffix('.md.tmp')
    temporary.write_text(candidate)
    temporary.replace(path)
    evidence = {'before_sha256': hashlib.sha256(original.encode()).hexdigest(),
                'after_sha256': digest(path), 'all_exact_old_preconditions_matched': not already_desired,
                'all_applied_old_preconditions_matched': True,
                'already_desired_noop_indices': already_desired,
                'replacements': len(replacements), 'insertions': len(insertions),
                'coordinator_authored_english_changes': False}
    save_json(record, evidence)
    return evidence


def review_complete(chapter):
    _, run, data, _ = run_for(chapter)
    final = ROOT / data['final_path']
    if acceptance.accepted(final):
        update_batch('accepted', chapter)
        print(json.dumps({'chapter': chapter, 'already_accepted': True}))
        return
    agent, model = worker_attribution(run, 'reviewer', chapter)
    response = json.loads((run / 'reviewer-response.json').read_text())
    require_complete(response['completion'], ['full_english_read', 'full_source_read',
                     'complete_source_comparison', 'all_changed_paragraphs_source_checked'],
                     resolved_proposals(run, 'reviewer', response['completion']))
    changes = apply_review(run, response)
    cli('check', run)
    save_json(run / 'reviewer-transport.json', {
        'agent': agent, 'interface': 'fresh temporary Gemini Chat, separate from writer',
        'model_attribution': model, 'effort_attribution': EFFORT,
        'worker_completion': 'reviewer-response.json',
        'model_self_identification_is_not_a_server_receipt': True,
        'local_checks_and_attestation_executed_by': 'coordinator on behalf of reported worker scope',
        'applied_changes': changes})
    (run / 'proposal-resolution.md').write_text(
        'No remaining writer/reviewer proposals or material unresolved issues. '
        'Existing frozen canonical records govern. Any original proposals and '
        'their decisions remain in the role-specific reference-proposal-resolution.json records.\n')
    cli('attest', run, 'reviewer', '--agent', agent, '--model', model,
        '--effort', EFFORT, '--complete')
    arguments = ['accept', run]
    if final.exists():
        batch = json.loads(BATCH.read_text())
        baseline = {r['path']: r['sha256'] for r in batch['existing_saved_finals']}
        if baseline.get(data['final_path']) != digest(final):
            raise ValueError('Existing final differs from the authorized saved baseline')
        arguments.append('--replace')
    cli(*arguments)
    update_batch('accepted', chapter)
    print(json.dumps({'chapter': chapter, 'accepted': True,
                      'replacements': changes['replacements'], 'insertions': changes['insertions']}))


if __name__ == '__main__':
    command, number, *arguments = sys.argv[1:]
    if command == 'prepare-segments' and arguments:
        prepare_segments(int(number), [int(end) for end in arguments])
    elif command == 'segment-complete' and len(arguments) == 1:
        complete_segment(int(number), int(arguments[0]))
    elif command in ['writer-complete', 'review-complete', 'segments-complete'] and not arguments:
        {'writer-complete': writer_complete, 'review-complete': review_complete,
         'segments-complete': complete_segments}[command](int(number))
    else:
        raise SystemExit('Usage: coordinate.py {writer-complete,review-complete,segments-complete} CHAPTER, '
                         'prepare-segments CHAPTER END [END ...], or segment-complete CHAPTER SEGMENT')
