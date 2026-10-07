#!/usr/bin/env python3
"""Canonical identity and receipt validation shared by all Python status tools."""
from pathlib import Path
import hashlib
import json
import re

ROOT = Path(__file__).resolve().parent.parent
POLICY_CONFIG = json.loads((ROOT/'docs/translation/acceptance-policy.json').read_text())
POLICY = POLICY_CONFIG['active']

def digest(path): return hashlib.sha256(path.read_bytes()).hexdigest()

def canonical_final(source, root=ROOT):
    root=root.resolve();source=source.resolve();rel=source.relative_to(root).as_posix()
    m=re.fullmatch(r'raws_jp/arc_(\d+)/arc(\d+)_ch(\d+[a-z]?)_jp\.md',rel)
    if m and int(m[1])==int(m[2]):
        return root/f'final_chapters/arc_{int(m[1])}/arc{int(m[2]):02d}_ch{m[3]}_final.md'
    m=re.fullmatch(r'raws_jp/arc_(\d+)/extras/arc(\d+)_ext(\d+)_[a-z0-9_]+_jp\.md',rel)
    if m and int(m[1])==int(m[2]):
        return root/f'final_chapters/arc_{int(m[1])}/arc{int(m[2]):02d}_int{m[3]}_final.md'
    m=re.fullmatch(r'raws_jp/if/if_([a-z0-9_]+)_jp\.md',rel)
    if m:return root/f'final_if_routes/if_{m[1]}_final.md'
    raise ValueError('Source is not a canonical Japanese chapter, extra or IF part')

def receipt_path(final):return Path(str(final)+'.acceptance.json')

def accepted(final, root=ROOT):
    try:
        root=root.resolve();final=final.resolve();rel=final.relative_to(root).as_posix()
        data=json.loads(receipt_path(final).read_text())
        source=root/data['source_path']
        return bool(type(data['schema']) is int and data['schema']==1 and data['kind']=='production' and data['policy'] in POLICY_CONFIG['accepted'] and data['revoked'] is False and data['final_path']==rel and source.is_file() and canonical_final(source,root)==final and data['source_sha256']==digest(source) and data['output_sha256']==digest(final) and re.fullmatch(r'[a-f0-9]{64}',data['source_sha256']) and data['evidence']['review_scope']=='complete-source-review' and data['evidence']['checks']=='passed' and isinstance(data['evidence']['writer']['agent'],str) and bool(data['evidence']['writer']['agent']) and isinstance(data['evidence']['reviewer']['agent'],str) and bool(data['evidence']['reviewer']['agent']) and data['evidence']['writer']['agent']!=data['evidence']['reviewer']['agent'])
    except (OSError,ValueError,KeyError,TypeError):return False
