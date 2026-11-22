#!/usr/bin/env python3
"""Snapshot Neon progress while preserving the historical Hydrogen evidence."""
from pathlib import Path
import json
import shutil
import sys

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / 'tools'))
import acceptance
import references
import translation

BATCH_DIR = Path(__file__).parent
REPORT = ROOT / 'docs/translation/reports/2026-11-14-arc08-hydrogen-continuation'
EVIDENCE = REPORT / 'evidence'
COORDINATION = EVIDENCE / 'coordination'


def read_json(path):
    return json.loads(path.read_text())


def copy_evidence(source, target):
    if target.exists():
        if acceptance.digest(target) != acceptance.digest(source):
            raise ValueError(f'Evidence already exists with different bytes: {target.relative_to(ROOT)}')
        return
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(source, target)


def snapshot_run(run, destination):
    for source in sorted(run.rglob('*')):
        if source.is_file():
            copy_evidence(source, destination / source.relative_to(run))


def verify_reference_packet(run, data, source):
    packet = read_json(run / 'references.json')
    saved = packet['records']
    current = {record['id']: record for record in references.library(source)}
    assert (run / 'references.md').read_text() == references.render(saved), run.name
    for record in saved:
        actual = current[record['id']]
        assert all(record[key] == actual[key] for key in ('text', 'section', 'file_sha256')), run.name
    saved_ids = {record['id'] for record in saved}
    for record in packet.get('explicitly_excluded_records', []):
        assert record['id'] not in saved_ids, run.name
        assert current[record['id']]['file_sha256'] == record['file_sha256'], run.name
    for name, sha in data['profile_sha256'].items():
        assert acceptance.digest(ROOT / 'docs/translation' / name) == sha, run.name


def checkpoint():
    batch = read_json(BATCH_DIR / 'batch.json')
    preflight = read_json(COORDINATION / 'neon-preflight.json')
    before = ROOT / preflight['hydrogen_snapshot']
    historical = read_json(before / 'evidence-manifest.json')
    assert all(acceptance.digest(REPORT / path) == sha for path, sha in historical.items())
    assert all(acceptance.digest(ROOT / path) == sha
               for path, sha in preflight['preexisting_accepted_file_hashes'].items())
    rows = []
    accepted = []
    for chapter in range(1, 75):
        identity = f'arc08_ch{chapter:03}'
        run = ROOT / batch['runs'][identity]
        data, source = translation.run_data(run)
        if chapter >= 46:
            verify_reference_packet(run, data, source)
        final = ROOT / data['final_path']
        if not acceptance.accepted(final):
            continue
        accepted.append(chapter)
        assert final.read_bytes() == (run / 'reviewed.md').read_bytes(), identity
        writer = read_json(run / 'writer.json')
        reviewer = read_json(run / 'reviewer.json')
        receipt = read_json(acceptance.receipt_path(final))
        assert writer['agent'] != reviewer['agent'], identity
        if chapter >= 46:
            transports = [('reviewer', reviewer, run)]
            if writer['scope'] == translation.ASSEMBLED_WRITER_SCOPE:
                segments = read_json(run / 'writer-segments.json')['segments']
                actual = translation.validate_writer_segments(run, data, source, writer['model'], writer['effort'])
                assert writer['segments'] == actual and reviewer['agent'] not in actual['agents'], identity
                for index, segment in enumerate(segments, 1):
                    folder = run / 'segments' / f'{index:02d}'
                    assert segment == read_json(folder / 'writer.json'), identity
                    transports.append(('writer', segment, folder))
            else:
                transports.append(('writer', writer, run))
            for role, attestation, folder in transports:
                dispatch = read_json(folder / f'{role}-ui-dispatch.json')
                capture = read_json(folder / f'{role}-ui-evidence.json')
                assert dispatch['dispatch_id'] == capture['dispatch_id'], identity
                assert dispatch['model_ui_at_submission'] == capture['model_ui_at_capture'] == 'Neon High', identity
                assert dispatch['prompt_sha256'] == acceptance.digest(folder / f'chat-{role}-prompt.txt'), identity
                assert capture['raw_sha256'] == acceptance.digest(folder / f'{role}-response-raw.txt'), identity
                if folder != run:
                    assert dispatch['dispatch_id'] == attestation['dispatch_id'], identity
            for role, attestation in [('writer', writer), ('reviewer', reviewer)]:
                assert receipt['evidence'][role]['agent'] == attestation['agent'], identity
                assert receipt['evidence'][role]['model'] == attestation['model'] == 'Gemini 4 Neon (app selector; underlying ID unverified)', identity
                assert receipt['evidence'][role]['effort'] == attestation['effort'] == 'high (app selector)', identity
            snapshot_run(run, EVIDENCE / 'neon' / run.name)
        if chapter >= 8:
            patch = read_json(run / 'reviewer-patch-application.json')
            rows.append((chapter, 'Hydrogen High' if chapter <= 45 else 'Neon High',
                         len(translation.source_units(source.read_text())),
                         patch['replacements'], patch['insertions']))
    assert accepted == list(range(1, len(accepted) + 1))
    assert len(accepted) == batch['accepted_count']
    blocker = batch.get('blocker')
    next_chapter = batch['next_chapter']
    next_role = batch['next_role']
    if next_chapter:
        run = ROOT / batch['runs'][f'arc08_ch{next_chapter:03}']
        for handoff in sorted((run / 'segments').glob('*/writer.json')):
            folder = handoff.parent
            snapshot_run(folder, EVIDENCE / 'neon' / 'segments' / run.name / folder.name)
    if blocker and next_chapter:
        snapshot_run(run, EVIDENCE / 'neon' / 'blocked' / blocker['evidence_directory'] / run.name)

    for name in ('batch.json', 'chat-controls.mjs', 'coordinate.py', 'checkpoint.py'):
        shutil.copyfile(BATCH_DIR / name, COORDINATION / f'neon-current-{name}')
    validation = {
        'frozen_runs_verified': 74,
        'neon_frozen_packets_match_current_references_and_profiles': 29,
        'historical_evidence_hashes_verified': len(historical),
        'historical_final_and_receipt_hashes_verified': len(preflight['preexisting_accepted_file_hashes']),
        'accepted_receipts_and_matching_reviewed_bytes': len(accepted),
        'independent_writer_reviewer_identities_verified': len(accepted),
        'neon_accepted': [chapter for chapter in accepted if chapter >= 46],
        'pending_chapters': list(range(len(accepted) + 1, 75)),
        'next_role': next_role, 'active_worker': batch['active_worker'], 'blocker': blocker,
    }
    translation.atomic_json(COORDINATION / 'neon-current-validation.json', validation)
    manifest = {str(path.relative_to(REPORT)): acceptance.digest(path)
                for path in sorted(EVIDENCE.rglob('*')) if path.is_file()}
    translation.atomic_json(REPORT / 'evidence-manifest.json', manifest)

    text = [
        '# Arc 8 Gemini continuation', '',
        'Chapters 1–45 were accepted during the Hydrogen continuation. The user authorized Gemini 4 Neon High for both roles on Chapters 46–74.',
        '',
        'Each new chapter uses a fresh temporary Gemini Chat writer and a separate fresh bilingual reviewer, exact worker-authored patches when needed, mechanical checks, and CLI acceptance. Attribution comes from the visible app selector at dispatch and capture. The app does not independently expose the server model ID.',
        '',
        '| Chapter | Chat selector | Source body units | Reviewer replacements | Insertions |',
        '|---:|:---|---:|---:|---:|',
    ]
    text.extend('| ' + ' | '.join(map(str, row)) + ' |' for row in rows)
    text.extend(['', f'**{len(accepted)}/74 main chapters accepted.**'])
    if next_chapter:
        text.append(f'Next role is Chapter {next_chapter} {next_role}. Chapters {next_chapter}–74 remain pending.')
    if batch['active_worker']:
        text.append(f'The Chapter {next_chapter} {next_role} is running with Neon High.')
    for recovery in batch['recovery_history']:
        if recovery.get('report_summary'):
            evidence_path = (ROOT / recovery['evidence']).relative_to(REPORT)
            text.extend(['', f"{recovery['report_summary']} [Attempt evidence]({evidence_path})."])
    if blocker:
        text.extend(['', blocker['description']])
    text.extend([
        '',
        'The first seven chapters have their own [production report](../2026-11-14-arc08-hydrogen/REPORT.md). Chapter 46’s four Hydrogen High captures and previous stop are preserved in the original chapter evidence and the pre-Neon coordination snapshot.',
        '',
        'See the [continuation procedure](RESUME.md), [current validation](evidence/coordination/neon-current-validation.json) and [evidence manifest](evidence-manifest.json).',
    ])
    (REPORT / 'REPORT.md').write_text('\n'.join(text) + '\n')
    print(json.dumps({'accepted': len(accepted), 'neon_accepted': validation['neon_accepted'],
                      'next_chapter': next_chapter, 'next_role': next_role, 'evidence_files': len(manifest)}))


if __name__ == '__main__':
    checkpoint()
