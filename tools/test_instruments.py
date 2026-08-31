#!/usr/bin/env python3
"""tools/test_instruments.py — regression tests for the checking tools.

    python3 tools/test_instruments.py          # exit 0 = pass, 1 = fail

WHY THIS FILE EXISTS
--------------------
Every instrument in this project fails the same way: **silently, reporting clean.** The record
is in `tools/prose_gate.py`'s own comments —

  * a device pattern written with an ASCII apostrophe matched none of the 3,048 curly ones in
    the corpus, so a character scored 0.0 delivery on a chapter where half her lines were
    correct;
  * idiom rows written in dictionary form never matched a conjugated raw, hiding four banned
    renderings in one chapter;
  * a speaker map absent means `register()` returns nothing at all, which on arc07_ch001 is
    12 of 16 hard failures gone while the gate still prints a report and still exits 1.

In each case the tool said everything was fine. Nothing catches that except a test that pins
known-bad input to a known-nonzero result. These tests are written against arc07_ch001, which
was audited line-by-line against its raw on 2026-08-13; the counts below are that audit's
findings, not the tool's current output blessed after the fact.

Add a case here whenever an instrument gains a check. A check with no test is a check that
will be silently disabled by the next refactor.
"""

from __future__ import annotations

import json
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent  # repo root; the instruments live in tools/
sys.path.insert(0, str(HERE))

import contract                                                    # noqa: E402
import prose_gate as pg                                            # noqa: E402

RAW1 = ROOT / "raws_jp" / "arc_7" / "arc07_ch001_jp.md"
FIN1 = ROOT / "final_chapters" / "arc_7" / "arc07_ch001_final.md"
RAW2 = ROOT / "raws_jp" / "arc_7" / "arc07_ch002_jp.md"
FIN2 = ROOT / "final_chapters" / "arc_7" / "arc07_ch002_final.md"

FAILURES: list[str] = []


def check(name: str, cond: bool, detail: str = "") -> None:
    if cond:
        print(f"  ok   {name}")
    else:
        print(f"  FAIL {name}" + (f" — {detail}" if detail else ""))
        FAILURES.append(name)


# ─────────────────────────────────────────────────── prose_gate: the silent-zero family


def test_patterns_use_typographic_apostrophes() -> None:
    """TR-23 makes every apostrophe in a final U+2019. A pattern with an ASCII ' matches
    nothing, forever, and reports a clean zero. This is the exact bug that scored Anastasia
    0.0 on a chapter where 10 of her 20 lines carried the pinned device."""
    for name, spec in pg.REGISTER_SPECS.items():
        for key in ("en_devices", "banned", "banned_own"):
            pat = spec.get(key)
            if pat is None:
                continue
            src = pat.pattern
            bad = [i for i, ch in enumerate(src)
                   if ch == "'" and not (src[max(0, i - 2):i + 2].count("[") and "’" in
                                         src[max(0, i - 3):i + 3])]
            check(f"{name}.{key} has no bare ASCII apostrophe", not bad,
                  f"found at offsets {bad[:3]} in {src[:60]!r}")


def test_idiom_patterns_match_conjugated_forms() -> None:
    """Rows are written in dictionary form; novels conjugate. A literal substring test scores
    the idiom ABSENT and the chapter clean no matter how the English rendered it."""
    # Forms are the register's own, verbatim. `胡坐をかく／掻く` carries its orthographic
    # alternative in the row, and the slash branch is what makes 掻かない reachable — writing
    # the bare 胡坐をかく here tested a row that does not exist and failed correctly.
    cases = [("手を尽くす", "手を尽くして"), ("尻尾を掴む", "尻尾を掴んだ"),
             ("胡坐をかく／掻く", "胡坐を掻かない"), ("カチンとくる", "カチンときて"),
             ("耳を貸さない", "耳は貸せない")]
    for dict_form, inflected in cases:
        pat = pg.jp_idiom_pattern(dict_form)
        check(f"idiom {dict_form} matches {inflected}", bool(pat.search(inflected)))


def test_tables_load() -> None:
    check("idiom_register.md loads rows", len(pg.load_idioms()) > 20)
    ff = pg.load_idioms("false_friends.md", fallback=[])
    check("false_friends.md loads rows", len(ff) > 5)
    check("false_friends rows all carry a banned column", all(e["banned"] for e in ff))


def test_ch001_hard_failures() -> None:
    """The audited chapter. 16 hard failures, from the 2026-08-13 line-by-line audit:
    8 of Rem's contractions, her 4 bare ください imperatives, Anastasia's excluded `y’are`
    quoted inside narration, and 3 false-friend renderings."""
    r = pg.analyse(FIN1, RAW1)
    fails = pg.hard_failures(r)
    check("ch001 REG scored (speaker map found)", r["speakers_present"])
    check("ch001 hard failures >= 16", len(fails) >= 16, f"got {len(fails)}")
    joined = "\n".join(fails)
    check("ch001 flags Rem's bare ください", "ください" in joined)
    check("ch001 flags y’are in narration", "y’are" in joined)
    check("ch001 flags 激情 → passion", "激情" in joined)


def test_ch002_is_clean() -> None:
    """A chapter with no known defects must produce none. A gate that fires everywhere is a
    gate that gets switched off."""
    fails = pg.hard_failures(pg.analyse(FIN2, RAW2))
    check("ch002 has zero hard failures", not fails, f"got {fails[:2]}")


def test_missing_speaker_map_is_itself_a_failure() -> None:
    """The hole found on 2026-08-13: with no map, REG emits nothing and 12 of ch001's 16
    findings vanish — while the gate still reports and still exits 1, so it looks like it ran.
    Not scoring must itself be the failure, or every fresh chapter passes unchecked."""
    with tempfile.TemporaryDirectory() as td:
        # A name that resolves no speaker map in either location.
        p = Path(td) / "arc07_ch099_final.md"
        p.write_text(FIN1.read_text(encoding="utf-8"), encoding="utf-8")
        r = pg.analyse(p, RAW1)
        check("no map ⇒ speakers_present False", not r["speakers_present"])
        fails = pg.hard_failures(r)
        check("no map ⇒ hard failure raised", any("not scored" in f for f in fails))


def test_stale_speaker_map_is_refused() -> None:
    """Maps are SHA-pinned and stale by design after any prose edit — and repair dispatches
    edit prose. Scoring a blocking gate against shifted labels is worse than not scoring."""
    with tempfile.TemporaryDirectory() as td:
        arc = ROOT / "dialogue_speakers" / "arc_7" / "arc07_ch001_final.json"
        data = json.loads(arc.read_text(encoding="utf-8"))
        check("shipped map is SHA-pinned", bool(data.get("sha256")))
        d = Path(td) / "dialogue_speakers" / "arc_7"
        d.mkdir(parents=True)
        (d / "arc07_ch001_final.json").write_text(
            json.dumps({**data, "sha256": "0" * 64}), encoding="utf-8")
        orig = pg.ROOT
        try:
            pg.ROOT = Path(td)
            check("stale SHA ⇒ map refused", pg.speaker_map(FIN1) is None)
        finally:
            pg.ROOT = orig


def test_two_rems_are_not_scored_as_one() -> None:
    """ch003 carries pre-amnesia Rem, who contracts freely and holds no closed list. Scoring
    her against the amnesiac list produced 8 findings, every one wrong."""
    raw3 = ROOT / "raws_jp" / "arc_7" / "arc07_ch003_jp.md"
    fin3 = ROOT / "final_chapters" / "arc_7" / "arc07_ch003_final.md"
    if not raw3.exists():
        return
    r = pg.analyse(fin3, raw3)
    rem = r["register"].get("Rem", {})
    check("ch003 Rem marked voice-ambiguous", rem.get("voice_ambiguous") is True)
    check("ch003 Rem contractions do not hard-fail",
          not any("Rem" in f for f in pg.hard_failures(r)))


def test_narration_fragments_are_swept() -> None:
    """`y’are` sat in a quoted fragment inside a narration paragraph — invisible to a checker
    that only reads paragraphs opening with a quote mark."""
    hits = pg.excluded_in_narration(FIN1.read_text(encoding="utf-8"),
                                    RAW1.read_text(encoding="utf-8"))
    check("narration sweep finds y’are", any("y’are" in h["text"] for h in hits))
    check("narration sweep reports each fragment once", len(hits) == len({
        (h["text"], h["fragment"]) for h in hits}))


def test_anastasia_uncontracted_rule_is_not_universal() -> None:
    """Device (5) is a rule about Anastasia, not about English. Sweeping it over unlabelled
    fragments flagged another character's correct 'That is as false an accusation…'."""
    frag = "That is as false an accusation as they come, you know?!"
    check("universal ban does not fire on 'That is'",
          not pg.REGISTER_SPECS["Anastasia"]["banned"].search(frag))
    check("Anastasia's own ban still fires on 'That is'",
          bool(pg.REGISTER_SPECS["Anastasia"]["banned_own"].search(frag)))


# ────────────────────────────────────────────────────────────── contract


def test_contract_finds_the_audited_obligations() -> None:
    c = contract.build(RAW1.read_text(encoding="utf-8"))
    check("contract finds 邪悪な臭い as a repeated phrase",
          any("邪悪" in r["token"] for r in c["counted_runs"]))
    check("contract pairs ごぼごぼ/ごぶごぶ",
          any(set(m["tokens"]) == {"ごぼごぼ", "ごぶごぶ"} for m in c["mimetic_variants"]))
    check("contract finds all 4 ください sites", len(c["kudasai"]) == 4,
          f"got {len(c['kudasai'])}")
    check("contract finds the お前を elision",
          any("お前を" in e["break_after"] for e in c["elisions"]))
    check("contract finds flat-stopped questions", len(c["flat_questions"]) >= 3)


def test_contract_run_list_stays_readable() -> None:
    """A first cut reported 825 'runs', nearly all inflectional kana. A list that long is a
    list nobody reads, which is worse than no list."""
    c = contract.build(RAW1.read_text(encoding="utf-8"))
    check("counted-run candidates under 100", len(c["counted_runs"]) < 100,
          f"got {len(c['counted_runs'])}")


def test_contract_check_is_narrow() -> None:
    """Extraction is generous, checking is narrow. Undeclared runs and 『』 branch choices are
    reported but never failed — a false failure on a blocking gate teaches everyone to bypass
    it."""
    c = contract.build(RAW1.read_text(encoding="utf-8"))
    en = FIN1.read_text(encoding="utf-8")
    breaches = contract.check(c, en)
    check("ch001 contract breaches between 1 and 10", 1 <= len(breaches) <= 10,
          f"got {len(breaches)}")
    joined = "\n".join(breaches)
    check("no undeclared run is failed", "declared run" not in joined)
    check("possessive apostrophes are not read as single quotes",
          "single quotes" not in joined)
    check("contract flags the completed elision", "L44" in joined)
    check("contract flags the deleted お前", "L82" in joined)


def test_contract_declared_runs_are_failed() -> None:
    c = contract.build(RAW1.read_text(encoding="utf-8"))
    en = FIN1.read_text(encoding="utf-8")
    breaches = contract.check(c, en, declared=["邪悪な臭い"])
    check("a declared run with two renderings fails",
          any("邪悪な臭い" in b for b in breaches))


def main() -> int:
    tests = [v for k, v in sorted(globals().items()) if k.startswith("test_")]
    for t in tests:
        print(f"\n{t.__name__}")
        try:
            t()
        except Exception as e:                                     # noqa: BLE001
            print(f"  FAIL {t.__name__} raised {type(e).__name__}: {e}")
            FAILURES.append(t.__name__)
    print(f"\n{'=' * 60}")
    if FAILURES:
        print(f"FAILED: {len(FAILURES)}")
        for f in FAILURES:
            print(f"  - {f}")
        return 1
    print(f"PASSED: {len(tests)} test groups")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
