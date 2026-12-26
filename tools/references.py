#!/usr/bin/env python3
"""Whole-record reference selection; no raw text is printed or copied into a packet."""
from pathlib import Path
import json
import re
import hashlib

ROOT = Path(__file__).resolve().parent.parent
JP_TERM = re.compile(r'[ぁ-んァ-ヶー一-鿿]{2,}')

def records(path):
    section = ''; block = []; start = 0; table_header = None
    def emit():
        if not block: return None
        return {'id': f'{path.relative_to(ROOT)}:{start}', 'section': section, 'text': '\n'.join(block).strip()}
    for n, line in enumerate(path.read_text().splitlines(), 1):
        if line.startswith('#'):
            if block:
                yield emit(); block = []
            section = line.lstrip('#').strip(); table_header = None
        elif line.startswith('- ') or line.startswith('|'):
            if block:
                yield emit(); block = []
            if line.startswith('|'):
                if re.fullmatch(r'[| :\-]+', line): continue
                if table_header is None:
                    table_header = line; continue
                yield {'id': f'{path.relative_to(ROOT)}:{n}', 'section': section, 'text': table_header+'\n'+line}
            else:
                start = n; block = [line]
        elif block:
            block.append(line)
    if block: yield emit()

def library(source=None):
    paths = [ROOT/'GLOSSARY.md', ROOT/'REZERO_KNOWLEDGE_BASE.md', ROOT/'glossary/false_friends.md', ROOT/'glossary/idiom_register.md']
    if source:
        arc = re.search(r'arc_(\d+)', str(source))
        section = ROOT/'glossary'/('arc_'+arc[1]+'.md' if arc else 'if_routes.md')
        # Characters and terms recur across Arcs 7+; earlier main-arc records still match lexically.
        if arc and int(arc[1]) > 7:
            paths += [ROOT/'glossary'/f'arc_{n}.md' for n in range(7, int(arc[1]))]
        if section.exists(): paths.append(section)
        if arc and int(arc[1]) >= 7: paths.append(ROOT/'glossary/if_routes.md')
        # Arc 8 holds the settled Arc 7-10 renderings, which the IF routes share.
        if not arc: paths.append(ROOT/'glossary/arc_8.md')
    else:
        paths += list((ROOT/'glossary').glob('*.md'))
    for path in dict.fromkeys(paths):
        if path.exists():
            for record in records(path):
                if any(t in record['section'].lower() for t in ['standing rules','status','open questions','fan-translation availability','cross-section names']): continue
                record['file_sha256'] = hashlib.sha256(path.read_bytes()).hexdigest()
                # Canonical KB facts are lookup data; routine packets only need the name.
                if source is not None and path.name == 'REZERO_KNOWLEDGE_BASE.md' and record['text'].startswith('- **'):
                    label = re.search(r'\*\*(.*?)\*\*', record['text'])
                    if label: record['text'] = '- **'+label[1]+'** (canonical spelling)'
                yield record

def select(source, include=()):
    raw = source.read_text(); alias_file = ROOT/'glossary/aliases.json'
    aliases = json.loads(alias_file.read_text()) if alias_file.exists() else {}
    names = {name for name, tokens in aliases.items() if any(t in raw for t in tokens)} | set(include)
    chosen = []
    for record in library(source):
        text = record['text']; heading = record['section']; title = text.splitlines()[0]
        # IF variant voices are conditional, never imported into a main-story voice.
        if 'variant' in title.lower() and any(t+' IF variant' in title for t in ['Pride','Wrath','Greed']):
            route = next(t.lower() for t in ['Pride','Wrath','Greed'] if t+' IF variant' in title)
            if source.name != 'if_'+route+'_jp.md': continue
        matched = sorted({t for t in JP_TERM.findall(text) if t in raw})
        name_match = sorted(n for n in names if re.search(r'(?<![A-Za-z])'+re.escape(n)+r'(?![A-Za-z])', title))
        if matched or name_match:
            record['matched_terms'] = matched; record['matched_names'] = name_match; chosen.append(record)
    return chosen, sorted(names)

def render(selected):
    result = ['# Relevant reference records', '', 'These are scoped project choices, not a story synopsis. Apply each within its stated source/character scope. Source meaning and withholding govern. Selection is lexical, not proof of complete context; use targeted lookup for missing facts.', '']
    for r in selected:
        result += ['## '+r['id']+' — '+r['section'], r['text'], '']
    return '\n'.join(result)+'\n'

if __name__ == '__main__':
    import argparse
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('query');args=p.parse_args()
    found=[r for r in library() if args.query.casefold() in (r['section']+' '+r['text']).casefold()]
    print(render(found))
