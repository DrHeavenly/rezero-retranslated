#!/usr/bin/env python3
"""Mechanical checks for translated finals, run at the end of every stack stage
(TRANSLATING.md / REVISING.md / EDITING.md).

Every check here is one a machine can settle, so the session never has to spend context
re-reading a chapter to confirm it. Meaning, speaker accuracy, and clarity are NOT
checkable here — they belong to the translator, reviser, and editor respectively.

Run:  python3 tools/check_render.py                       # every final that has a raw
      python3 tools/check_render.py final_chapters/arc_1  # a directory or specific files
Exit 0 = clean. Failures print as "path:LINE  message"; warnings do not fail the run.
"""

import os
import re
import sys
import glob

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)  # repo root; the instruments live in tools/
RAWS = os.path.join(ROOT, "raws_jp")

# Ratio of translated English characters to source Japanese characters (DL-0022). This is a
# diagnostic only: an outlier triggers a completeness audit, never padding or compression to
# hit a target. Meaning and source structure—not a corpus average—govern the translation.
RATIO_LO, RATIO_HI = 2.2, 3.0
MAX_WORDS = 120          # per paragraph; a warning, since a deliberate repetition run can
                         # legitimately blow past it (DL-0030's 172 "fear")
DUP_MAX_WORDS = 12       # short repeated paragraphs get an audit warning; longer stacked
                         # repeats are the DL-0030 device and are left alone

BANNED = {
    "……": "double ellipsis (use a single …)",
    "...": "ASCII ellipsis (use …)",
    "--": "ASCII double hyphen (use —)",
    "※": "divider residue",
    '"': "straight double quote",
    "'": "straight apostrophe",
    "**": "bold (italics only)",
}
CJK = re.compile(r"[぀-ヿ一-鿿、。「」『』]")
# A truly empty quote pair is a defect. Quotes holding only … or em-dash runs are LEGAL:
# they are the raw's own wordless/pause typography, preserved 1:1 (TRANSLATING.md TR-14).
EMPTY_QUOTES = re.compile(r"[“]\s*[”]")

# Canonical spelling drift. `REZERO_KNOWLEDGE_BASE.md` and `GLOSSARY.md` settle these, but a
# translation that uses a plausible variant everywhere reads fluently and no other check sees it --
# the Wrath IF shipped 25 "Pack" for Puck through two passes and a full review before a
# segment reviewer caught it by eye. Only unambiguous, high-confidence pairs belong here:
# a variant that could be an ordinary English word in some other sense must be matched in a
# way that cannot fire on that sense.
SPELLING_DRIFT = {
    r"\bPack\b": "Puck",                 # パック
    r"\bBea-ko\b": "Beako",
    r"\bmabeasts?\b": "Witchbeast",      # 魔獣 -- KB records "Mabeast" only as a variant
    r"\bScarfdona\b": "Scarfdna",
    # Vollachia / Gladiator Island, settled in the shipped IF finals and binding on Arc 7 via
    # `glossary/arc_7.md`. Each of these has already reached a draft as the variant: a ch. 70
    # test translation shipped "Cessy" and "Sparka", and an earlier one "Arakia".
    r"\bCessy\b": "Sesshy",              # セッシー
    r"\bSparka\b": "Sparca",             # スパルカ
    r"\bArakia\b": "Arakiya",            # アラキア
}
# Deliberately NOT here: `Ferris`. GLOSSARY bans it only where *narration* resolves the epithet
# 『青』, while a character speaking the name is correct -- a line-level grep cannot tell those
# apart, and it fired on two legitimate uses (a Royal Guard roll-call and a list of names).
# A rule that needs context belongs in review, not in the mechanical checks.
#
# The KB's own "(var.: ...)" annotations are auto-added: each variant maps to the bolded
# canonical head name. Variants that need context to judge stay out via VARIANT_CONTEXT_OK:
# `Betelgeuse` is the KB variant of Petelgeuse, but the raws also use ベテルギウス for the
# actual star (Arc 6 ch. 22's Taygeta star-name scene, where the raw itself plays on the
# near-collision) -- a line-level grep cannot tell the star from the Archbishop.
VARIANT_CONTEXT_OK = {"Ferris", "Ferris Argyle", "Betelgeuse"}


def kb_spelling_drift():
    out = {}
    kb = os.path.join(ROOT, "REZERO_KNOWLEDGE_BASE.md")
    if not os.path.exists(kb):
        return out
    pairs = []
    for ln in open(kb, encoding="utf-8").read().split("\n"):
        c = re.search(r"\*\*(.+?)\*\*", ln)
        v = re.search(r"\(var\.:\s*([^)]+)\)", ln)
        if c and v:
            pairs.append((c.group(1), v.group(1)))
    for canon, variants in pairs:
        canon = canon.strip()
        for chunk in re.split(r"[;,]", variants):
            v = chunk.strip().strip(".").strip()
            v = re.sub(r"\s*—.*$", "", v).strip().strip('"“”').strip()
            if not v or v in VARIANT_CONTEXT_OK or v.lower() == canon.lower():
                continue
            if not re.fullmatch(r"[A-Za-z][A-Za-z .'-]*", v):
                continue
            out[rf"\b{re.escape(v)}\b"] = canon
    return out


SPELLING_DRIFT.update(kb_spelling_drift())
# Raws use whatever divider glyph the author felt like: ※ rows, △▼△▼△▼△, × × ×. So a divider
# is defined by what it lacks -- no letters, kana, kanji, digits, quote brackets, and no
# dashes or Japanese sentence punctuation. That keeps out both 「――――」 (a wordless beat line)
# and bare dash runs like ――――。 (prose), neither of which is a scene break.
from jptext import DIVIDER_EXCLUDE  # noqa: E402  (same directory)


def raws_for(final_path: str):
    """final_chapters/arc_6/arc06_ch055_final.md -> [its raw], or [] if unpaired.

    Returns a list because a serialized story can be published in parts that we translate as
    one final: the Mimagau IF is `if_mimagau_jp.md` + `if_mimagau_2_jp.md`. Parts are
    returned in reading order, and the coverage checks treat them as one concatenated raw.
    """
    name = os.path.basename(final_path)
    m = re.fullmatch(r"arc(\d+)_ch(\d+[a-z]?)_final\.md", name)
    if m:
        arc = int(m.group(1))
        return [os.path.join(RAWS, f"arc_{arc}", f"arc{arc:02d}_ch{m.group(2)}_jp.md")]
    m = re.fullmatch(r"arc(\d+)_int(\d+)_final\.md", name)
    if m:
        arc = int(m.group(1))
        hits = glob.glob(os.path.join(RAWS, f"arc_{arc}", "extras",
                                      f"arc{arc:02d}_ext{m.group(2)}_*_jp.md"))
        return hits[:1]
    m = re.fullmatch(r"if_(.+)_final\.md", name)
    if m:
        stem = m.group(1)
        first = os.path.join(RAWS, "if", f"if_{stem}_jp.md")
        parts = [first] if os.path.exists(first) else []
        # Continuation parts are `_2`, `_3`, ... and stop at the first gap.
        n = 2
        while True:
            nxt = os.path.join(RAWS, "if", f"if_{stem}_{n}_jp.md")
            if not os.path.exists(nxt):
                break
            parts.append(nxt)
            n += 1
        return parts
    return []


def nonspace(text: str) -> int:
    return len(re.sub(r"\s", "", text))


def check(final_path: str):
    """-> (failures, warnings), each a list of strings."""
    fails, warns = [], []
    def fail(line, msg): fails.append(f"{os.path.relpath(final_path, ROOT)}:{line}  {msg}")
    def warn(line, msg): warns.append(f"{os.path.relpath(final_path, ROOT)}:{line}  {msg}")

    text = open(final_path, encoding="utf-8").read()
    lines = text.split("\n")

    if not lines[0].startswith("# "):
        fail(1, "first line is not a `# ` heading")
    else:
        # Heading identity: the chapter number in the heading must match the filename's.
        name = os.path.basename(final_path)
        m = re.fullmatch(r"arc\d+_ch(\d+)[a-z]?_final\.md", name)
        if m:
            h = re.match(r"# Chapter (\d+)\b", lines[0])
            if not h:
                fail(1, "chapter final's heading is not `# Chapter N — Title`")
            elif int(h.group(1)) != int(m.group(1)):
                fail(1, f"heading says Chapter {h.group(1)} but the filename says {int(m.group(1))}")
        elif re.fullmatch(r"arc\d+_int\d+_final\.md", name):
            if not lines[0].startswith("# Interlude — "):
                fail(1, "interlude final's heading is not `# Interlude — Title`")
        elif name.startswith("if_"):
            if " IF — " not in lines[0]:
                fail(1, "IF final's heading is not `# <Name> IF — Title` (DL-0022)")

    for i, line in enumerate(lines, 1):
        for token, why in BANNED.items():
            if token == "**" and line.strip() == "***":
                continue          # a scene break, not bold
            if token in line:
                fail(i, f"{why}: {token!r}")
        if CJK.search(line):
            fail(i, "untranslated CJK residue")
        if EMPTY_QUOTES.search(line):
            fail(i, "empty quote pair - a wordless beat keeps the raw's dashes (TR-14)")
        # DL-0008: em dashes are set closed. Line 1 is exempt -- the heading form is
        # `# Label — Title` and `lib/ifStories.ts` splits on that spaced dash.
        if i > 1 and " — " in line:
            fail(i, "spaced em dash - DL-0008 sets them closed (word—word)")
        for pat, canon in SPELLING_DRIFT.items():
            if re.search(pat, line):
                fail(i, f"canonical-spelling drift: use {canon!r} "
                        f"(GLOSSARY.md / REZERO_KNOWLEDGE_BASE.md)")
    if "\n\n\n" in text:
        fail(text[:text.index("\n\n\n")].count("\n") + 1, "double blank line")

    # A scene break is its own block: blank line on each side, or it reads as part of
    # the neighbouring paragraph in the rendered page.
    for i, line in enumerate(lines, 1):
        if line.strip() != "***":
            continue
        if i > 1 and lines[i - 2].strip():
            fail(i, "`***` has no blank line before it")
        if i < len(lines) and lines[i].strip():
            fail(i, "`***` has no blank line after it")

    body = "\n".join(lines[1:])
    paras = [p for p in body.split("\n\n") if p.strip()]
    for p in paras:
        if p.strip() == "***" or p.lstrip().startswith(">"):
            continue
        line_no = text[:text.index(p[:40])].count("\n") + 1
        words = len(p.split())
        if words > MAX_WORDS:
            warn(line_no,
                 f"paragraph is {words} words (diagnostic {MAX_WORDS}) - verify completeness "
                 f"against its source paragraph; never split it merely to shorten it")
        # Italics are the only sanctioned use of `*` (bold is banned, `***` is skipped above),
        # so an odd asterisk count means an unclosed or stray italic marker.
        if p.count("*") % 2:
            fail(line_no, "unbalanced italics: odd number of `*` in paragraph")
        # Curly-quote parity. A warning, not a failure: the continued-quotation convention
        # (a speech spanning paragraphs re-opens without closing) legitimately unbalances.
        if p.count("“") != p.count("”"):
            warn(line_no, f"curly-quote imbalance in paragraph "
                          f"({p.count(chr(0x201c))} open vs {p.count(chr(0x201d))} close)")

    # Two identical short paragraphs in a row usually indicate editing duplication. Long stacked
    # paragraphs are the DL-0030 repetition device and are left alone. The raw can also stack an
    # identical line twice deliberately (including identical quoted dash beats and the Gluttony
    # IF's refrain). A faithful translation preserves those. Every duplicate is therefore an
    # audit warning, never a command to synonym-cycle or alter source repetition.
    dup_pairs = []
    prev = None
    for p in paras:
        s = p.strip()
        if s and s != "***" and s == prev and len(s.split()) <= DUP_MAX_WORDS:
            dup_pairs.append((text[:text.index(p[:40])].count("\n") + 1, s))
        prev = s
    raw_dup_budget = 0
    for rp in [p for p in raws_for(final_path) if os.path.exists(p)]:
        rlines = [l for l in open(rp, encoding="utf-8").read().split("\n") if l.strip()]
        raw_dup_budget += sum(1 for a, b in zip(rlines, rlines[1:]) if a == b)
    for k, (line_no, s) in enumerate(dup_pairs):
        if k < raw_dup_budget:
            warn(line_no, f"paragraph repeats the one before it verbatim: {s[:60]!r} "
                          f"- the raw stacks an identical pair too; verify it is that device")
        else:
            warn(line_no, f"paragraph repeats the one before it verbatim: {s[:60]!r} - verify "
                          f"against the raw; never synonym-cycle merely to avoid duplication")

    raw_paths = [p for p in raws_for(final_path) if os.path.exists(p)]
    if not raw_paths:
        warn(0, "no matching raw found - coverage checks skipped")
        return fails, warns

    # Each part's line 1 is its Japanese subtitle, not prose, so it is dropped per part
    # before the parts are joined into one body.
    raw_body = "\n".join("\n".join(open(p, encoding="utf-8").read().split("\n")[1:])
                         for p in raw_paths)

    # English is counted WITH its spaces against Japanese WITHOUT (Japanese barely uses them);
    # that is the measurement the 2.2-3.0 band was calibrated on -- every shipped final lands
    # 2.42-2.63 this way, and 1.97-2.15 if English spaces are stripped too.
    jp = nonspace(raw_body)
    en = len(body)
    if jp:
        ratio = en / jp
        if not RATIO_LO <= ratio <= RATIO_HI:
            warn(0, f"English:Japanese char ratio {ratio:.2f} outside diagnostic band "
                    f"{RATIO_LO}-{RATIO_HI} - audit completeness; never pad or cut to hit it")

    # A multi-part raw (Mimagau IF) is stitched into one final with a `***` at each part
    # seam -- a real published-part boundary -- so each extra part contributes one divider.
    raw_breaks = sum(1 for ln in raw_body.split("\n")
                     if (s := re.sub(r"[\s　]", "", ln)) and len(s) >= 3
                     and not DIVIDER_EXCLUDE.search(s)) + (len(raw_paths) - 1)
    final_breaks = sum(1 for ln in lines if ln.strip() == "***")
    if raw_breaks != final_breaks:
        fail(0, f"{final_breaks} `***` breaks vs {raw_breaks} dividers in the raw "
                f"(part seams counted as dividers)")

    return fails, warns


def main():
    args = sys.argv[1:]
    targets = []
    for a in args or ["final_chapters", "final_if_routes"]:
        if os.path.isdir(a):
            targets += glob.glob(os.path.join(a, "**", "*_final.md"), recursive=True)
        elif os.path.exists(a):
            targets.append(a)
    if not targets:
        print("no finals found")
        return 0

    all_fails, all_warns = [], []
    for path in sorted(targets):
        fails, warns = check(path)
        all_fails += fails
        all_warns += warns

    for line in all_warns:
        print(f"warn  {line}")
    for line in all_fails:
        print(f"FAIL  {line}")
    print(f"\n{len(targets)} file(s): {len(all_fails)} failure(s), {len(all_warns)} warning(s)")
    return 1 if all_fails else 0


if __name__ == "__main__":
    sys.exit(main())
