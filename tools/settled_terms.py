#!/usr/bin/env python3
"""Check that the published English of Arcs 7-10 keeps the settled names and terms.

tools/settled_terms.json holds `terms` (Japanese pattern, English pattern, and `exceptions`: reviewed
paragraphs that leave the term out on purpose) and `never` (retired English forms). A paragraph whose
Japanese has a term must have its English, unless it is a listed exception.

  python3 tools/settled_terms.py            list problems, exit 1 if there are any
  python3 tools/settled_terms.py --record   after reading each problem: list the current ones as exceptions
"""
import json, re, sys
from pathlib import Path
from jptext import paragraphs

ROOT = Path(__file__).resolve().parent.parent
DATA = Path(__file__).with_suffix('.json')


def blocks(root=ROOT, arcs=(7, 8, 9, 10)):
    """Yield (chapter, n, Japanese, English); block 0 is the title."""
    for arc in arcs:
        for final in sorted((root/f'final_chapters/arc_{arc}').glob('arc*_final.md')):
            chapter = final.name[:-len('_final.md')]
            receipt = Path(f'{final}.acceptance.json')
            if receipt.is_file():
                raw = root/json.loads(receipt.read_text())['source_path']
            else:
                raw = root/f'raws_jp/arc_{arc}/{chapter}_jp.md'
            jp = [s.strip() for s in raw.read_text().splitlines() if s.strip()]
            en = paragraphs(final.read_text())
            if len(jp) != len(en):
                raise ValueError(f'{chapter}: {len(jp)} Japanese and {len(en)} English paragraphs')
            for n, pair in enumerate(zip(jp, en)):
                yield (chapter, n, *pair)


def problems(data, text):
    """Return (missing, retired): {japanese: [(place, English)]} and [(place, form, English)]."""
    terms = [(t['jp'], re.compile(t['jp']), re.compile(t['en']), set(t.get('exceptions', []))) for t in data['terms']]
    never = [(p, re.compile(p)) for p in data['never']]
    missing, retired = {}, []
    for chapter, n, jp, en in text:
        place = f'{chapter}:{n}'
        for key, source, target, exceptions in terms:
            if source.search(jp) and not target.search(en) and place not in exceptions:
                missing.setdefault(key, []).append((place, en))
        retired += [(place, p, en) for p, r in never if r.search(en)]
    return missing, retired


def main():
    data = json.loads(DATA.read_text())
    record = '--record' in sys.argv
    if record:
        for t in data['terms']:
            t['exceptions'] = []
    missing, retired = problems(data, blocks())
    if record:
        for t in data['terms']:
            t['exceptions'] = [place for place, _ in missing.get(t['jp'], [])]
        DATA.write_text(json.dumps(data, ensure_ascii=False, indent=1)+'\n')
        missing = {}
    for t in data['terms']:
        for place, en in missing.get(t['jp'], []):
            print(f"{place}  {t['jp']} without /{t['en']}/: {en[:110]}")
    for place, form, en in retired:
        print(f'{place}  retired form /{form}/: {en[:110]}')
    count = sum(map(len, missing.values()))+len(retired)
    print(f"{len(data['terms'])} terms, {sum(len(t['exceptions']) for t in data['terms'])} reviewed exceptions, {count} problems")
    return bool(count)


if __name__ == '__main__':
    sys.exit(main())
