#!/usr/bin/env python3
"""Mechanical pre-ship checks for rendered finals (AGENTS.md "Before shipping" 2-3).

Every check here is one a machine can settle, so the session never has to spend context
re-reading a chapter to confirm it. Craft and speaker clarity are NOT checkable and stay
the renderer's job.

Run:  python3 check_render.py                       # every final that has a raw
      python3 check_render.py final_chapters/arc_1  # a directory or specific files
Exit 0 = clean. Failures print as "path:LINE  message"; warnings do not fail the run.
"""

import os
import re
import sys
import glob

ROOT = os.path.dirname(os.path.abspath(__file__))
RAWS = os.path.join(ROOT, "raws_jp")

# Ratio of rendered English characters to source Japanese characters (DL-0022). The target
# band warns; only the wider band fails, because a whole-file average sits a little below a
# per-scene one (the shipped Wrath and Sasageru IFs are legitimately ~2.10) while a genuinely
# dropped scene moves the number far further than that.
RATIO_LO, RATIO_HI = 2.2, 3.0
RATIO_HARD_LO, RATIO_HARD_HI = 2.0, 3.2
MAX_WORDS = 120          # per paragraph; a warning, since a deliberate repetition run can
                         # legitimately blow past it (DL-0030's 172 "fear")
DASH_WORDS = 90          # one em dash per this many words, at most
DUP_MAX_WORDS = 12       # a repeated paragraph this short is a duplication defect; longer
                         # stacked repeats are the DL-0030 device and are left alone

BANNED = {
    "……": "double ellipsis (use a single …)",
    "...": "ASCII ellipsis (use …)",
    "――": "double em dash (use one — set closed)",
    "--": "ASCII double hyphen (use —)",
    "※": "divider residue",
    '"': "straight double quote",
    "'": "straight apostrophe",
    "**": "bold (italics only)",
}
CJK = re.compile(r"[぀-ヿ一-鿿、。「」『』]")
EMPTY_QUOTES = re.compile(r"[“][\s…]*[”]")

# Canonical spelling drift. `REZERO_KNOWLEDGE_BASE.md` and `GLOSSARY.md` settle these, but a
# render that uses a plausible variant everywhere reads fluently and no other check sees it --
# the Wrath IF shipped 25 "Pack" for Puck through two renders and a full review before a
# segment reviewer caught it by eye. Only unambiguous, high-confidence pairs belong here:
# a variant that could be an ordinary English word in some other sense must be matched in a
# way that cannot fire on that sense.
SPELLING_DRIFT = {
    r"\bPack\b": "Puck",                 # パック
    r"\bBea-ko\b": "Beako",
    r"\bmabeasts?\b": "Witchbeast",      # 魔獣 -- KB records "Mabeast" only as a variant
    r"\bScarfdona\b": "Scarfdna",
}
# Deliberately NOT here: `Ferris`. GLOSSARY bans it only where *narration* resolves the epithet
# 『青』, while a character speaking the name is correct -- a line-level grep cannot tell those
# apart, and it fired on two legitimate uses (a Royal Guard roll-call and a list of names).
# A rule that needs context belongs in review, not in the mechanical checks.
# Raws use whatever divider glyph the author felt like: ※ rows, △▼△▼△▼△, × × ×. So a divider
# is defined by what it lacks -- no letters, kana, kanji, digits, quote brackets, and no
# dashes or Japanese sentence punctuation. That keeps out both 「――――」 (a wordless beat line)
# and bare dash runs like ――――。 (prose), neither of which is a scene break.
DIVIDER_EXCLUDE = re.compile(r"[ぁ-んァ-ヶ一-鿿A-Za-z0-9「」『』―—、。]")


def raws_for(final_path: str):
    """final_chapters/arc_6/arc06_ch055_final.md -> [its raw], or [] if unpaired.

    Returns a list because a serialized story can be published in parts that we render as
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

    for i, line in enumerate(lines, 1):
        for token, why in BANNED.items():
            if token == "**" and line.strip() == "***":
                continue          # a scene break, not bold
            if token in line:
                fail(i, f"{why}: {token!r}")
        if CJK.search(line):
            fail(i, "untranslated CJK residue")
        if EMPTY_QUOTES.search(line):
            fail(i, "empty quote pair - render the beat as narration")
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
        words = len(p.split())
        if words > MAX_WORDS:
            warn(text[:text.index(p[:40])].count("\n") + 1,
                 f"paragraph is {words} words (max {MAX_WORDS}) - deliberate run, or split it?")

    # Two identical short paragraphs in a row read as an editing duplication, even where the
    # raw really does stack two wordless beats -- those are one turn per speaker and have to
    # be told apart in English. Long stacked paragraphs are the DL-0030 repetition device and
    # are left alone.
    prev = None
    for p in paras:
        s = p.strip()
        if s and s != "***" and s == prev and len(s.split()) <= DUP_MAX_WORDS:
            fail(text[:text.index(p[:40])].count("\n") + 1,
                 f"paragraph repeats the one before it verbatim: {s[:60]!r}")
        prev = s

    words = len(body.split())
    dashes = body.count("—")
    if dashes and words / dashes < DASH_WORDS:
        warn(0, f"em dash density 1 per {words // dashes} words (target 1 per {DASH_WORDS}+)")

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
        if not RATIO_HARD_LO <= ratio <= RATIO_HARD_HI:
            fail(0, f"English:Japanese char ratio {ratio:.2f} far outside {RATIO_LO}-{RATIO_HI} "
                    f"- likely dropped or invented material")
        elif not RATIO_LO <= ratio <= RATIO_HI:
            warn(0, f"English:Japanese char ratio {ratio:.2f} just outside {RATIO_LO}-{RATIO_HI}")

    raw_breaks = sum(1 for ln in raw_body.split("\n")
                     if (s := re.sub(r"[\s　]", "", ln)) and len(s) >= 3
                     and not DIVIDER_EXCLUDE.search(s))
    final_breaks = sum(1 for ln in lines if ln.strip() == "***")
    if raw_breaks != final_breaks:
        fail(0, f"{final_breaks} `***` breaks vs {raw_breaks} dividers in the raw")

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
