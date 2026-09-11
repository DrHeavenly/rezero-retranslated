#!/usr/bin/env python3
"""tools/contract.py — the chapter's fidelity obligations, extracted from the raw before drafting.

Two modes:

    python3 tools/contract.py <raw>                     # emit the contract (markdown, to stdout)
    python3 tools/contract.py <raw> --json              # same, as JSON
    python3 tools/contract.py <raw> --check <final>     # verify a draft against it; exit 1 on breach

WHY THIS EXISTS
---------------
Every defect in the 2026-08-13 arc07_ch001 audit was enumerable from the raw *before a word of
English existed*: a phrase that repeats twice, a line that breaks off mid-clause, a name not
revealed until later, a word whose English lookalike means something else. None of them
happened because the rules were unknown. They happened because the rule was not in front of
the translator at the moment they wrote that line, somewhere around paragraph 400 of 489.

So the obligations stop living in a rule file that has to be remembered and start living in a
list that can be handed over and checked. Reading Japanese and filling in a template is a
different, easier job than reading Japanese while composing English against 300 lines of
remembered rules — and this tool does the first job deterministically, so nobody has to.

WHAT IT WILL NOT DO
-------------------
It cannot enumerate meaning. A recast grammatical subject, a flipped connective, a register
drift — none of those are predictable from the raw, and no clause here will ever catch one.
That class belongs to the bilingual reviser and to `tools/backtrans_diff.py`. A clean contract is
necessary and nowhere near sufficient; do not read a pass here as "the chapter is faithful."
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent  # repo root; the instruments live in tools/
sys.path.insert(0, str(HERE))

from jptext import JP_CHAR, jp_count, is_divider  # noqa: E402  (same directory)
QUOTE_LINE = re.compile(r"^[「『](.*)[」』]$")


def body(text: str) -> list[str]:
    """Non-blank lines after the title. Mirrors prose_gate.body_lines so indices align 1:1."""
    lines = [ln for ln in text.splitlines() if ln.strip()]
    if lines and lines[0].startswith(("第", "# ")):
        lines = lines[1:]
    return lines


def is_dialogue(line: str) -> bool:
    return bool(re.match(r"^[\s　]*[「『]", line))


# ───────────────────────────────────────────────────────────── clause extractors


def counted_runs(lines: list[str]) -> list[dict]:
    """Content phrases that recur verbatim across paragraphs.

    TR-5 makes a repeated phrase reproduce identically at every site, but the declaration was
    elective, so a translator who never noticed the repetition never declared it. ch001's
    邪悪な臭い appears at raw 793 and 797 — the accusation and the echo that triggers recall —
    and shipped as two different English phrases, which breaks the mechanism the repetition IS.

    Precision is everything here. A first cut scanned every 4-12 character substring and
    reported 825 "runs" on ch001 — almost all of them inflectional kana (ていない, かもしれ,
    うとした). A list that long is a list nobody reads, which is worse than no list. The
    filters below cut it to the shape of an actual device: a phrase carrying real lexical
    content, recurring a device-like number of times, that is not simply a character's name.
    """
    KANJI = re.compile(r"[㐀-䶿一-鿿]")
    names = {jp for jp, _ in NAME_PAIRS}

    # Pass 1 — every repeated substring, unfiltered. Maximality has to be computed over the
    # WHOLE candidate set, not the filtered one: 'ニカが息吹' is a fragment of 'ボルカニカが息吹',
    # and filtering names out first would leave the fragment looking maximal.
    seen: dict[str, frozenset] = {}
    for i, ln in enumerate(lines, 1):
        s = re.sub(r"[\s　]", "", ln)
        for size in range(4, 16):
            for j in range(len(s) - size + 1):
                frag = s[j:j + size]
                seen.setdefault(frag, set()).add(i)          # type: ignore[union-attr]
    repeats = {f: frozenset(ls) for f, ls in seen.items() if 2 <= len(ls) <= 4}

    # Pass 2 — keep only maximal repeats. A fragment that can be extended by one character on
    # either side and still hit exactly the same paragraphs is a piece of a longer phrase, not
    # a phrase. This is what collapses nine overlapping near-duplicates into the one real
    # repetition, and it does most of the work: 825 → 182 → the list below.
    maximal = {}
    for frag, ls in repeats.items():
        if any(repeats.get(bigger) == ls
               for bigger in (frag + c for c in {s[j + len(frag)]
                                                 for s in [re.sub(r"[\s　]", "", lines[i - 1])
                                                           for i in ls]
                                                 for j in [s.find(frag)]
                                                 if 0 <= j and j + len(frag) < len(s)})):
            continue
        if any(repeats.get(bigger) == ls
               for bigger in (c + frag for c in {s[j - 1]
                                                 for s in [re.sub(r"[\s　]", "", lines[i - 1])
                                                           for i in ls]
                                                 for j in [s.find(frag)]
                                                 if j > 0})):
            continue
        maximal[frag] = ls

    # Pass 3 — content filter. A device carries lexical weight; grammar does not.
    out: list[dict] = []
    for frag, ls in maximal.items():
        k = len(KANJI.findall(frag))
        if k < 2:                                  # pure kana is inflection, not a device
            continue
        if k / len(frag) < 0.35:                   # one word trailing a tail of grammar
            continue
        if any(n in frag for n in names):          # a name repeats because it is a name
            continue
        if re.search(r"[。！？「」『』、…―\s　]", frag):
            continue
        # A device is a phrase; a phrase does not begin or end in the middle of grammar.
        # This is the filter that makes the section readable: 'の様子を', 'を取り戻',
        # 'が理由で' are collocation debris, and they were three quarters of the list.
        if frag[0] in "のをがはにでともてたな":
            continue
        if frag[-1] in "のをがはにでと":
            continue
        out.append({"token": frag, "n": len(ls), "lines": sorted(ls),
                    "rule": "identical English at every site (TR-5)"})
    return sorted(out, key=lambda d: d["lines"][0])


def mimetic_variants(lines: list[str]) -> list[dict]:
    """Near-variant mimetic pairs — ごぼごぼ beside ごぶごぶ.

    The raw distinguishes them; ch001 collapsed all three occurrences to one English word.
    A doubled kana mimetic differing from another by exactly one mora is a deliberate
    variation, not a typo, and each distinct token needs a distinct English.
    """
    toks: dict[str, list[int]] = {}
    base: dict[str, str] = {}
    pat = re.compile(r"([ぁ-んァ-ヴー]{2})\1")
    for i, ln in enumerate(lines, 1):
        for m in pat.finditer(ln):
            toks.setdefault(m.group(0), []).append(i)
            base[m.group(0)] = m.group(1)
    out = []
    keys = sorted(toks)
    for a in keys:
        for b in keys:
            if a >= b:
                continue
            # Compare the repeated MORA GROUP, not the doubled token. ごぼごぼ vs ごぶごぶ
            # differ at two positions once doubled but at one in the group — comparing the
            # full tokens made this function silently return nothing on its own example.
            ba, bb = base[a], base[b]
            if len(ba) == len(bb) and sum(1 for x, y in zip(ba, bb) if x != y) == 1:
                out.append({"tokens": [a, b], "lines": sorted(toks[a] + toks[b]),
                            "rule": "distinct English per distinct token (TR-9)"})
    return out


def corner_quotes(lines: list[str]) -> list[dict]:
    """『』 sites with their DL-0018 branch. TR-10 has exactly two branches and no third."""
    out = []
    for i, ln in enumerate(lines, 1):
        for m in re.finditer(r"『([^』]{1,30})』", ln):
            tok = m.group(1)
            # Proper nouns/Authorities/places take roman Title Case; conceptual or emphatic
            # ones take italic. Katakana or a person/place-shaped token leans proper.
            proper = bool(re.fullmatch(r"[ァ-ヴー・]+", tok)) or tok.endswith(("塔", "国", "都"))
            out.append({"line": i, "token": tok,
                        "branch": "roman Title Case" if proper else "italic",
                        "rule": "TR-10: these two branches are exhaustive — never single "
                                "quotes, bold or ALL-CAPS"})
    return out


def elisions(lines: list[str]) -> list[dict]:
    """Utterances that break off mid-clause, with the particle they break after.

    TR-14a: the English stops where the Japanese stops and supplies no verb. ch001 completed
    three of these — 足が、言うことを became "My legs won't… listen", finishing a sentence the
    author suspended.
    """
    out = []
    for i, ln in enumerate(lines, 1):
        if not is_dialogue(ln):
            continue
        m = re.search(r"([^。！？「」『』…―\s　]{1,14}?)([をにがへと])\s*"
                      r"(?:……|…|――|―)\s*[」』]?\s*$", ln)
        # The particle must genuinely be a case marker with its verb withheld. は/も/の were
        # in the first cut and caught conjunctions instead — 「…遅かったのよ。でも……」 ends in
        # も and is a complete sentence followed by a trailing "but", not an elision. Barring
        # sentence punctuation from the captured span drops those.
        if m:
            out.append({"line": i, "break_after": m.group(1) + m.group(2),
                        "verb_withheld": True,
                        "rule": "TR-14a: break at the same point; supply no verb"})
    return out


def second_person(lines: list[str]) -> list[dict]:
    """Direct address in dialogue. TR-2a: never deleted, never widened to 'we'."""
    out = []
    for i, ln in enumerate(lines, 1):
        if not is_dialogue(ln):
            continue
        for tok in ("お前", "あなた", "貴様", "君", "あんた", "テメェ", "てめぇ"):
            n = ln.count(tok)
            if n:
                out.append({"line": i, "token": tok, "n": n,
                            "rule": "TR-2a: reaches the English as direct address or 'you'"})
    return out


def flat_questions(lines: list[str]) -> list[dict]:
    """Questions the author stopped with 。 rather than ？ — TR-16, terminal punctuation.

    Only reported when the same chapter also uses ？, which is what makes the 。 marked.
    """
    if not any("？" in ln for ln in lines):
        return []
    out = []
    for i, ln in enumerate(lines, 1):
        if not is_dialogue(ln):
            continue
        for m in re.finditer(r"([^。！？…」]{2,20}(?:ですか|ますか|んですか|のか|かい))。", ln):
            out.append({"line": i, "fragment": m.group(1)[-18:],
                        "rule": "TR-16: the raw stops this question with 。 not ？ — a flat, "
                                "cold stop. Do not normalize to '?'"})
    return out


def withheld_names(lines: list[str], names: list[str]) -> list[dict]:
    """First raw line supplying each character name. TR-6: no English use before it."""
    out = []
    for jp, en in names:
        for i, ln in enumerate(lines, 1):
            if jp in ln:
                out.append({"jp": jp, "en": en, "first_supplied_line": i,
                            "rule": "TR-6: the English must not use this name before this "
                                    "line, in narration or in an attribution tag"})
                break
    return out


NAME_PAIRS = [
    ("エミリア", "Emilia"), ("スバル", "Subaru"), ("レム", "Rem"), ("ラム", "Ram"),
    ("ベアトリス", "Beatrice"), ("ユリウス", "Julius"), ("アナスタシア", "Anastasia"),
    ("エキドナ", "Echidna"), ("メィリィ", "Meili"), ("ルイ", "Louis"), ("アベル", "Abel"),
    ("フロップ", "Flop"), ("ミディアム", "Medium"), ("トッド", "Todd"), ("ガーフィール", "Garfiel"),
    ("オットー", "Otto"), ("ペトラ", "Petra"), ("ロズワール", "Roswaal"), ("プリシラ", "Priscilla"),
]


def live_table_rows(raw_text: str, filename: str) -> list[dict]:
    """Which idiom-register / false-friends rows fire in this chapter."""
    try:
        import prose_gate as pg
    except Exception:
        return []
    rows = pg.load_idioms(filename, fallback=[])
    out = []
    lines = raw_text.splitlines()
    for e in rows:
        pat = pg.jp_idiom_pattern(e["jp"])
        at = [i + 1 for i, ln in enumerate(lines) if pat.search(ln)]
        if at:
            out.append({"jp": e["jp"], "lines": at[:8], "approved": e["approved"],
                        "never": [b for b in e.get("banned", [])]})
    return out


def kudasai_sites(lines: list[str]) -> list[dict]:
    """ください imperatives — a pinned per-line device for any speaker whose note carries one.

    Rem's note (GLOSSARY.md) requires "please"/"kindly" at every occurrence, shouted and
    emergency lines included. ch001 rendered all four bare.
    """
    return [{"line": i, "rule": "if this speaker's note pins ください (Rem: arc 7 amnesiac), "
                                "the English carries 'please' or 'kindly' — never a bare "
                                "imperative"}
            for i, ln in enumerate(lines, 1) if is_dialogue(ln) and "ください" in ln]


def build(raw_text: str) -> dict:
    lines = body(raw_text)
    return {
        "paragraphs": len(lines),
        "counted_runs": counted_runs(lines),
        "mimetic_variants": mimetic_variants(lines),
        "corner_quotes": corner_quotes(lines),
        "elisions": elisions(lines),
        "second_person": second_person(lines),
        "flat_questions": flat_questions(lines),
        "kudasai": kudasai_sites(lines),
        "withheld_names": withheld_names(lines, NAME_PAIRS),
        "idiom_rows": live_table_rows(raw_text, "idiom_register.md"),
        "false_friend_rows": live_table_rows(raw_text, "false_friends.md"),
    }


# ───────────────────────────────────────────────────────────────────── checking


def check(contract: dict, en_text: str, declared: list[str] | None = None) -> list[str]:
    """Verify the mechanically decidable clauses. Returns breach descriptions.

    WHAT IS AND IS NOT CHECKED. Extraction is generous — it produces candidates a person
    should look at. Checking is narrow, because a false failure on a blocking gate is more
    expensive than a missed one: it teaches everyone to pass `--advisory`.

    Two clause types are therefore reported but NOT failed:

    * **Counted runs.** A Japanese phrase recurring does not oblige a recurring English
      phrase. 大人しく, 目覚めた and 息を吐く are ordinary verbs that legitimately vary; TR-5
      governs *deliberate* repetition, which only the translator can identify. Checking every
      candidate produced 25 failures on ch001, of which one (邪悪な臭い) was real. So runs are
      checked only when explicitly declared via `--decl`, matching how `tools/structure_gate.py`
      already treats them.
    * **The 『』 branch.** Deciding roman-vs-italic needs to know whether the token names a
      thing or describes one, which a regex cannot do — it called 『緑部屋』 italic when
      "Green Room" is correctly roman. The site is reported; the branch is the translator's.
      Only the *third* treatment, which TR-10 forbids outright, is failed.
    """
    en = body(en_text)
    breaches = []

    if len(en) != contract["paragraphs"]:
        breaches.append(f"paragraph count {len(en)} != raw {contract['paragraphs']} "
                        f"(structure_gate governs; contract cannot align)")
        return breaches

    for r in contract["counted_runs"]:
        if declared is None or r["token"] not in declared:
            continue
        texts = [en[i - 1] for i in r["lines"] if i <= len(en)]
        if not common_phrase(texts):
            breaches.append(f"declared run {r['token']} (x{r['n']}, lines {r['lines']}): the "
                            f"English at these lines shares no phrase — TR-5 requires one "
                            f"rendering at every site")

    # TR-10's two branches are exhaustive. A 『』 token wrapped in single quotes is a third
    # treatment and is decidable without knowing which branch was right.
    for c in contract["corner_quotes"]:
        ln = en[c["line"] - 1]
        # The OPENING mark must be U+2018. Matching either curly mark as an opener made every
        # possessive a hit — "Emilia-sama’s instructions" scored as a single-quoted term.
        if re.search(r"‘[^’]{1,30}’", ln) and "*" not in ln:
            breaches.append(f"L{c['line']} 『{c['token']}』: the English line renders a term in "
                            f"single quotes. TR-10's two branches (roman Title Case / italic) "
                            f"are exhaustive — there is no third treatment")

    # Elisions: the English must not close the sentence the raw suspended.
    for e in contract["elisions"]:
        ln = en[e["line"] - 1].rstrip()
        if not re.search(r"(?:…|—)\s*[”\"']?\s*$", ln):
            breaches.append(f"L{e['line']} raw breaks off after {e['break_after']} with no "
                            f"verb (TR-14a); the English does not end suspended: "
                            f"{ln[-60:]!r}")

    # Second person: a raw line addressing someone must not lose the address.
    for s in contract["second_person"]:
        ln = en[s["line"] - 1]
        if not re.search(r"\b(you|your|yours|yourself)\b", ln, re.I):
            breaches.append(f"L{s['line']} raw carries {s['token']} (direct address) and the "
                            f"English has no second person (TR-2a): {ln[:70]!r}")

    # Flat questions: the raw stopped it with 。
    for q in contract["flat_questions"]:
        if "?" in en[q["line"] - 1]:
            breaches.append(f"L{q['line']} raw stops this question with 。 not ？ (TR-16); "
                            f"the English normalizes it to '?'")

    return breaches


def common_phrase(texts: list[str], minlen: int = 6) -> str | None:
    """Longest word-boundary phrase common to every string, case-insensitively."""
    if len(texts) < 2:
        return None
    words = [re.findall(r"[a-z']+", t.lower()) for t in texts]
    first = words[0]
    best = None
    for size in range(len(first), 0, -1):
        for j in range(len(first) - size + 1):
            cand = first[j:j + size]
            if len(" ".join(cand)) < minlen:
                continue
            if all(any(w[k:k + size] == cand for k in range(len(w) - size + 1))
                   for w in words[1:]):
                return " ".join(cand)
    return best


# ───────────────────────────────────────────────────────────────────── driver


def render(c: dict) -> str:
    o = [f"# Fidelity contract — {c['paragraphs']} paragraphs", ""]
    o.append("Every clause below is an obligation this chapter carries, read off the raw "
             "before any English exists.")
    o.append("Draft against it. `tools/contract.py <raw> --check <final>` verifies the decidable "
             "ones.")
    o.append("")
    o.append("**It does not cover meaning.** A wrong subject, a flipped connective or a "
             "register drift will pass every clause here.")
    o.append("")

    def section(title, rows, fmt):
        o.append(f"## {title} — {len(rows)}")
        if not rows:
            o.append("_none_")
        for r in rows[:60]:
            o.append(f"- {fmt(r)}")
        if len(rows) > 60:
            o.append(f"- …and {len(rows) - 60} more")
        o.append("")

    section("Counted runs", c["counted_runs"],
            lambda r: f"`{r['token']}` ×{r['n']} at lines {r['lines']} — one English rendering "
                      f"at every site")
    section("Mimetic variants", c["mimetic_variants"],
            lambda r: f"`{r['tokens'][0]}` vs `{r['tokens'][1]}` at {r['lines']} — distinct "
                      f"English per token")
    section("『』 sites", c["corner_quotes"],
            lambda r: f"L{r['line']} `{r['token']}` → **{r['branch']}**")
    section("Elisions (do not complete)", c["elisions"],
            lambda r: f"L{r['line']} breaks after `{r['break_after']}`, verb withheld")
    section("Direct address (do not delete)", c["second_person"],
            lambda r: f"L{r['line']} `{r['token']}`×{r['n']}")
    section("Flat questions (keep the flat stop)", c["flat_questions"],
            lambda r: f"L{r['line']} …{r['fragment']}。")
    section("ください sites", c["kudasai"], lambda r: f"L{r['line']}")
    section("Name first-supply (TR-6)", c["withheld_names"],
            lambda r: f"{r['en']} first supplied at L{r['first_supplied_line']}")
    section("Live idiom rows", c["idiom_rows"],
            lambda r: f"`{r['jp']}` at {r['lines']} → {r['approved']}")
    section("Live false-friend rows", c["false_friend_rows"],
            lambda r: f"`{r['jp']}` at {r['lines']} → {r['approved']}")
    return "\n".join(o)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("raw", type=Path)
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--check", type=Path, metavar="FINAL")
    ap.add_argument("--decl", type=Path, metavar="RUNS.JSON",
                    help="the translator's declared repetition devices (JSON array of raw "
                         "tokens, or the structure_gate --decl file). Only declared runs are "
                         "failed; the rest are reported as candidates.")
    args = ap.parse_args()

    raw = args.raw if args.raw.is_absolute() else ROOT / args.raw
    c = build(raw.read_text(encoding="utf-8"))

    if args.check:
        en_path = args.check if args.check.is_absolute() else ROOT / args.check
        declared = None
        if args.decl:
            d = json.loads((args.decl if args.decl.is_absolute()
                            else ROOT / args.decl).read_text(encoding="utf-8"))
            declared = list(d) if isinstance(d, list) else list(d.get("runs", d))
        breaches = check(c, en_path.read_text(encoding="utf-8"), declared)
        print(f"# contract check — {en_path.name}")
        print(f"clauses: runs {len(c['counted_runs'])} "
              f"({0 if declared is None else len(declared)} declared/checked), "
              f"『』 {len(c['corner_quotes'])}, elisions {len(c['elisions'])}, "
              f"address {len(c['second_person'])}, flat-Q {len(c['flat_questions'])}")
        print(f"\nbreaches: {len(breaches)}")
        for b in breaches:
            print(f"  ✗ {b}")
        if breaches:
            print("\nEach is decidable from the raw without weighing meaning. "
                  "A clean run is not a fidelity verdict — see the module docstring.")
        return 1 if breaches else 0

    print(json.dumps(c, ensure_ascii=False, indent=2) if args.json else render(c))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
