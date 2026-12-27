#!/usr/bin/env python3
"""Find drafted speaker labels that look wrong: label_voices.py arc08 (or if_wrath)

Two signs. (1) One speaker labelled on two quotes in a row with no narration between: the original
almost always changes speaker there. (2) A voice that does not fit: over the arc, each speaker's
usual first-person pronouns, dialect and contractions are counted, and a line using one that is rare
for its label is flagged. A flag is a line to reread, not an error: quoting, mimicry, disguises and
two-paragraph speeches are common. `label_speakers.py <arc> --recheck` has Opus reread them.
"""
import collections, json, re, sys

PRONOUN = {'俺': r'俺(?!様)', '俺様': '俺様', 'オレ': 'オレ(?!様)', 'オレ様': 'オレ様', '僕': '僕', 'ボク': 'ボク', '私': r'(?<!公)私(?![奴的情服物腹兵])',
    'わたし': 'わたし', 'わたくし': 'わたくし', 'あたし': 'あたし', 'アタシ': 'アタシ', '儂': '儂', 'ワシ': 'ワシ', '余': r'余(?=[がのはをにも、])(?<!月余)', '妾': '妾',
    'ウチ': r'ウチ(?=[はがもの])', '某': '某', '当方': '当方', 'ぼかぁ': 'ぼかぁ|ボカァ', 'ベティー': 'ベティー', 'わっち': r'(?<!終)わっち(?=[はがもの])'}
STYLE = {'かしら': r'(?<!何)(?<!誰)(?<!どっ)かしら', 'Kansai': r'やろ(?!う)|(?<!ち)やん[?？。、」]|へん[。、?？」]|せやけど|せやな|ほな|おおきに|やね[。、」]|んやから|(?<!せ)(?<!と)んよ[。、」]',
    'ッ slang': r'[ぁ-ん]ッ[ぁ-ん]', 'drawl': r'ーぁ|[だかわな]ぁ[よねー]', 'ありんす': 'ありんす|なんし|ありんせん', 'じゃろ': r'じゃろ|じゃよ|のじゃ[。、！?？」]', 'っちゃ': r'(?<!なく)(?<!ちめ)(?<!あ)(?<!と)っちゃ[。！？?!」]'}
ENGLISH = {"-in’": r"[a-z]in[’'](?![a-z])", 'contraction': r"\b\w+(?:n’t|’re|’ll|’ve|’m)\b|\b(?:it|that|there|he|she|what|let)’s\b", 'ain’t': r'\b[Aa]in’t\b', 'in fact/I suppose': r', (?:in fact|I suppose)[.!?”]'}
SKIP = {'???', 'Both', 'Everyone', 'Narration'}


def suspects(chapters):
    """chapters: {id: (english, japanese, dialogue indexes, labels)} -> {id: {line index: reason}}"""
    rows, found = [], collections.defaultdict(dict)
    for c, (en, jp, ix, labels) in chapters.items():
        for n, k in enumerate(ix):
            if n and ix[n - 1] == k - 1 and labels[n] == labels[n - 1] and labels[n] not in SKIP: found[c][n] = "same speaker as the line before, with nothing between"
            if labels[n] in SKIP: continue
            marks = [m for t in (PRONOUN, STYLE) for m, r in t.items() if re.search(r, jp[k])] + [m for m, r in ENGLISH.items() if re.search(r, en[k])]
            rows.append((c, n, labels[n], marks))
    use, owner, total = collections.defaultdict(collections.Counter), collections.defaultdict(collections.Counter), collections.Counter()
    for _, _, who, marks in rows:
        total[who] += 1
        for m in marks: use[who][m] += 1; owner[m][who] += 1
    for c, n, who, marks in rows:
        if total[who] < 15: continue
        pronouns = sum(use[who][m] for m in PRONOUN)
        odd = [m for m in marks if use[who][m] <= max(2, .03 * pronouns if m in PRONOUN else .01 * total[who]) and owner[m].most_common(1)[0][0] != who]
        if odd: found[c][n] = "; ".join(filter(None, [found[c].get(n), *(f"{m} is rare for {who}, usual for {' and '.join(x for x, _ in owner[m].most_common(2) if x != who)}" for m in odd)]))
    return found


if __name__ == "__main__":
    import label_speakers as L
    for a in sys.argv[1:]:
        ids = [p.name[:-13] for p in sorted(L.OUT.glob(f"{a}*.settled.json"))]
        chapters = {c: (*L.load(c), json.loads((L.OUT / f"{c}.settled.json").read_text())["labels"]) for c in ids}
        found = suspects(chapters)
        for c in ids:
            en, jp, ix, labels = chapters[c]
            for n, why in sorted(found[c].items()): print(f"{c}:{n + 1} [{labels[n]}] {why} | {en[ix[n]][:110]} | {jp[ix[n]][:70]}")
        print(f"{sum(map(len, found.values()))} flagged in {a}")
