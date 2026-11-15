#!/usr/bin/env python3
"""Run-local mechanical coordination; chapter prose never prints to stdout."""
from pathlib import Path
import datetime
import hashlib
import json
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / 'tools'))
import acceptance
import batch_status
import translation

BATCH = Path(__file__).with_name('batch.json')
MODEL = 'Gemini 4 Hydrogen (app selector; underlying ID unverified)'
EFFORT = 'high (app selector)'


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
    if chapter > batch.get('requested_stop_chapter', 74):
        raise ValueError('Chapter exceeds the user-requested stop boundary')
    identity = f'arc08_ch{chapter:03}'
    run = ROOT / batch['runs'][identity]
    data, source = translation.run_data(run)
    return identity, run, data, source


def update_batch(status, current=None):
    batch = json.loads(BATCH.read_text())
    rows = batch_status.arc_rows(8)
    batch.update(status=status,
                 accepted=['arc08_ch' + chapter for chapter, _, _, done in rows if done],
                 accepted_count=sum(done for _, _, _, done in rows),
                 current_wave=[current] if current else [],
                 updated_utc=datetime.datetime.now(datetime.timezone.utc).isoformat())
    save_json(BATCH, batch)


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
    identity, run, data, source = run_for(chapter)
    response = json.loads((run / 'writer-response.json').read_text())
    require_complete(response['completion'], ['full_source_read', 'full_references_read',
                     'complete_translation', 'full_source_self_comparison', 'english_read'],
                     resolved_proposals(run, 'writer', response['completion']))
    expected = response['draft_markdown'].rstrip() + '\n'
    if (run / 'draft.md').read_text() != expected:
        raise ValueError('Draft differs from captured writer output; inspect before attesting')
    cli('check', run)
    shutil.copyfile(run / 'checks.json', run / 'writer-checks.json')
    agent = f'gemini-chat-arc08-ch{chapter:03}-writer-20261114'
    cli('attest', run, 'writer', '--agent', agent, '--model', MODEL,
        '--effort', EFFORT, '--complete')
    if (run / 'reviewer.json').exists():
        raise ValueError('Reviewer handoff already exists; use review-complete or inspect status')
    shutil.copyfile(run / 'draft.md', run / 'reviewed.md')
    count = len(translation.source_units(source.read_text()))
    first = (ROOT / 'translations/work/arc08-ch001-spark-20261114/chat-reviewer-prompt.txt').read_text()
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
    cues = [[index, block[:12]]
            for index, block in enumerate(translation.english_units((run / 'draft.md').read_text()), 1)]
    parts.append('<ENGLISH_BODY_INDEX_CUES>\n'
                 'These are counting aids, not prose additions. Index every blank-line-delimited '
                 'body block, including wordless dialogue and scene markers; exclude the heading. '
                 'Copy each old paragraph exactly from COMPLETE_ENGLISH_DRAFT.\n' +
                 json.dumps(cues, ensure_ascii=False) + '\n</ENGLISH_BODY_INDEX_CUES>\n')
    parts.append('<END_OF_REVIEW_PACKET>\n')
    prompt = '\n'.join(parts)
    (run / 'chat-reviewer-prompt.txt').write_text(prompt)
    save_json(run / 'writer-transport.json', {
        'agent': agent, 'interface': 'fresh temporary Gemini Chat',
        'model_attribution': MODEL, 'effort_attribution': EFFORT,
        'worker_completion': 'writer-response.json',
        'coordinator_authored_english_changes': False,
        'local_checks_and_attestation_executed_by': 'coordinator on behalf of reported worker scope',
        'draft_sha256': digest(run / 'draft.md')})
    update_batch('chat-review-ready', identity)
    print(json.dumps({'chapter': chapter, 'writer_checked': True, 'body_units': count,
                      'review_prompt_chars': len(prompt)}))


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
    identity, run, data, source = run_for(chapter)
    final = ROOT / data['final_path']
    if acceptance.accepted(final):
        update_batch('accepted', identity)
        print(json.dumps({'chapter': chapter, 'already_accepted': True}))
        return
    response = json.loads((run / 'reviewer-response.json').read_text())
    require_complete(response['completion'], ['full_english_read', 'full_source_read',
                     'complete_source_comparison', 'all_changed_paragraphs_source_checked'],
                     resolved_proposals(run, 'reviewer', response['completion']))
    changes = apply_review(run, response)
    cli('check', run)
    agent = f'gemini-chat-arc08-ch{chapter:03}-reviewer-20261114'
    save_json(run / 'reviewer-transport.json', {
        'agent': agent, 'interface': 'fresh temporary Gemini Chat, separate from writer',
        'model_attribution': MODEL, 'effort_attribution': EFFORT,
        'worker_completion': 'reviewer-response.json',
        'model_self_identification_is_not_a_server_receipt': True,
        'local_checks_and_attestation_executed_by': 'coordinator on behalf of reported worker scope',
        'applied_changes': changes})
    (run / 'proposal-resolution.md').write_text(
        'No remaining writer/reviewer proposals or material unresolved issues. '
        'Existing frozen canonical records govern. Any original proposals and '
        'their decisions remain in the role-specific reference-proposal-resolution.json records.\n')
    cli('attest', run, 'reviewer', '--agent', agent, '--model', MODEL,
        '--effort', EFFORT, '--complete')
    arguments = ['accept', run]
    if final.exists():
        batch = json.loads(BATCH.read_text())
        baseline = {r['path']: r['sha256'] for r in batch['existing_saved_finals']}
        if baseline.get(data['final_path']) != digest(final):
            raise ValueError('Existing final differs from the authorized saved baseline')
        arguments.append('--replace')
    cli(*arguments)
    update_batch('accepted', identity)
    print(json.dumps({'chapter': chapter, 'accepted': True,
                      'replacements': changes['replacements'], 'insertions': changes['insertions']}))


if __name__ == '__main__':
    if len(sys.argv) != 3 or sys.argv[1] not in ['writer-complete', 'review-complete']:
        raise SystemExit('Usage: coordinate.py {writer-complete,review-complete} CHAPTER')
    number = int(sys.argv[2])
    (writer_complete if sys.argv[1] == 'writer-complete' else review_complete)(number)
