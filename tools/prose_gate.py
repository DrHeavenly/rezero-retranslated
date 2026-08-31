#!/usr/bin/env python3
"""tools/prose_gate.py — deterministic counters for the prose axes structure_gate cannot see.

Production tool, run at the translator's self-check (TRANSLATING.md P-4 step 4a) and available
to revision. It reads files and prints; it never edits anything.

    python3 tools/prose_gate.py <english> --raw <raw> [--speakers <map.json>] [--json] [--sites]
    python3 tools/prose_gate.py --corpus            # every gated arc-7 final, TSV table

**Every number here is a COORDINATE, NOT A VERDICT.** It says "look at this line." Only
someone holding the raw decides whether the raw licensed what is there. Do not restructure a
line to satisfy a counter — that is how a readability rule starts costing fidelity.

Two calibrated cautions, both measured rather than assumed:

* **REG is advisory and over-fires by design.** A character is often correctly flat: the raw
  carries no marker there, or the scene is deliberately atypical, or the line belongs to a
  different speaker with a flat register. In the arc-7 audit 15 such sites were confirmed
  correct and a naive out-of-list counter would have flagged every one. Treat REG output as
  "check these", never as "fix these".
* **Voice failure is mostly an authorship problem, not an enforcement one.** The same audit
  attributed ~96% of register failures to a style sheet that named no English device, and only
  ~3% to a pinned device the pipeline failed to enforce. This gate addresses the 3%. The other
  97% is fixed by writing a closed `Devices:` list in GLOSSARY.md (TR-11 / TR-11a).

Why deterministic. The agent instruments in evals/instruments/ carry a measured noise floor
(R0, 2026-08-07): R stumbles ±3, A unlicensed ±1, P wins ±1. A counter has a floor of zero.
Any axis we can move from an agent's judgment to a regex becomes a high-power measurement,
and — more to the point for this project — becomes a *bounded* rule: a trigger fires on an
enumerable condition instead of on someone's taste.

The four axes:

  ATTR   attribution recoverability. A dialogue paragraph is "anchored" when a known character
         name appears in it or in the narration paragraph immediately before/after. Reported
         against the raw's own anchoring rate, because Japanese needs less: register and
         particles do work English has no machinery for.

  CALQ   marked-construction rate. Counts English constructions in the calque family and the
         raw's own passive/causative marker rate. Reported as a RATIO, never an absolute —
         a passive-heavy chapter stays passive-heavy if the author wrote it that way.

  REG    register delivery. Per dialect character: JP lines carrying the marked feature vs
         English lines carrying a declared device, plus any out-of-list device (a fixed
         English regional dialect or eye-dialect respelling the glossary forbids).

  IDIOM  dead-idiom liveness. Scans the raw for lexicalized set phrases in the register and
         checks the English at those sites for a literal rendering that revives an image the
         Japanese reader does not perceive.

Every count is a coordinate, never a verdict. The script says "look here"; only someone
holding the raw decides whether the raw licensed it.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent  # repo root; the instruments live in tools/

# ─────────────────────────────────────────────────────────────── text handling


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def paragraphs(text: str) -> list[str]:
    """Blank-line-separated blocks, with a leading '# ' heading dropped if present.

    Handles both full finals (heading + body) and body-only eval candidates.
    """
    lines = text.splitlines()
    first = next((i for i, ln in enumerate(lines) if ln.strip()), None)
    if first is not None and lines[first].startswith("# "):
        lines = lines[first + 1:]
    body = "\n".join(lines)
    return [p.strip() for p in re.split(r"\n\s*\n", body) if p.strip()]


def jp_paragraphs(text: str) -> list[str]:
    lines = text.splitlines()
    if lines and lines[0].startswith("第"):
        lines = lines[1:]
    body = "\n".join(lines)
    out = []
    for p in re.split(r"\n\s*\n", body):
        p = p.strip()
        if p and not re.fullmatch(r"[△▼\s]+", p):
            out.append(p)
    return out


DIVIDER = re.compile(r"^\*\*\*$")
EN_DIALOGUE = re.compile(r'^[>\-*+\s]*["“]')
JP_DIALOGUE = re.compile(r"^[\s　]*[「『]")

# A wordless beat carries no speaker information in either language.
WORDLESS = re.compile(r'^["“][—\-―ー\s]*["”]$')

# A pure vocalisation — a gasp, groan, cough or scream with no lexical content. Readers do not
# place these the way they place a sentence, so they carry no attribution burden.
# Implemented as a function, not a regex: the obvious regex nests quantifiers over an
# alternation and backtracks catastrophically on long lines.
COMMON_WORDS = set("""
a i o oh ah no so go he we be me to of on in is it as at an am up us or by do if my ok yes
you the and but not what who why how when where this that these those here there now then
please stop wait what's don't can't won't i'm it's he's she's they're well hey hah huh eh
sorry thanks right okay fine good bad yeah yep nope hmm hm sir maam lady lord thank
""".split())


NICKNAMES = {"ana", "betty", "beako", "barusu", "lia", "garf", "ferri", "nee", "onii", "onee"}

_LEXICON: set[str] | None = None


def lexicon() -> set[str]:
    """Real English words, so a gasp is distinguishable from a short sentence.

    A hand-maintained stoplist never converges — 'Hope your legs start moving again soon'
    slipped through one on the first pass. A dictionary settles it in one lookup.
    """
    global _LEXICON
    if _LEXICON is None:
        words = set(COMMON_WORDS) | NICKNAMES | {n.lower() for n in character_names()}
        sysdict = Path("/usr/share/dict/words")
        if sysdict.exists():
            words |= {w.strip().lower() for w in read(sysdict).splitlines() if w.strip()}
        _LEXICON = words
    return _LEXICON


def is_nonlexical(paragraph: str) -> bool:
    inner = paragraph.strip().strip("“”\"").strip()
    tokens = re.findall(r"[A-Za-z]+", inner)
    if not tokens:
        return False                      # wordless beat — handled separately
    known = lexicon()
    return not any(t.lower() in known for t in tokens)


def is_en_dialogue(p: str) -> bool:
    return bool(EN_DIALOGUE.match(p)) and not WORDLESS.match(p.strip())


def is_jp_dialogue(p: str) -> bool:
    if not JP_DIALOGUE.match(p):
        return False
    inner = re.sub(r"^[\s　]*[「『]|[」』][\s　]*$", "", p)
    return bool(re.sub(r"[―ー\-—\s　]", "", inner))


# ─────────────────────────────────────────────────────────────── character names


def voice_note_names() -> list[str]:
    """Character names from every § Voice notes section in the style sheet.

    AGENTS.md defines the style sheet as GLOSSARY.md **plus the section glossary**, and
    glossary/arc_7.md explicitly forwards the Vollachian court registers to
    glossary/if_routes.md. Reading only GLOSSARY.md therefore reported TR-11a voice-note gaps
    for characters who have had notes all along — Todd (180 lines), Abel/Vincent (170), Flop,
    Mizelda, Clind, Rowan — 452 of the 552 lines it flagged across the 16 gated arc-7
    chapters. A false blocking condition costs more than a missed one: it sends a translator
    to write a second, divergent note for a character who already has one.
    """
    names: list[str] = []

    def harvest(header: str) -> None:
        """Pull the character's own name out of a bullet's bold header.

        Headers are not uniform and never will be: "Todd", "Flop O'Connell / Medium
        O'Connell", "Mizelda (ミゼルダ)", "The masked man (Abel), pre-reveal", "Subaru — Greed
        IF variant".

        Only the SUBJECT is a name. Everything after an em dash is a qualifier, and harvesting
        it too put "Greed", "Pride" and "Wrath" into the name list — which then flows into
        `character_names()`, where a Sin's ordinary appearance in the prose would read as a
        competing-name attribution cue and fire TR-19.3 on a clean line.
        """
        subject = header.split("—")[0].split(" - ")[0]
        for part in re.split(r"[/,]", subject):
            part = part.strip().rstrip(":").strip()
            # A parenthesised alias is the real name where the header is descriptive
            # ("The masked man (Abel)"); take it and drop the description.
            alias = re.findall(r"\(([A-Z][A-Za-z’'\- ]*)\)", part)
            part = re.sub(r"\([^)]*\)", " ", part)
            for token in re.findall(r"\b[A-Z][A-Za-z’'\-]+(?: [A-Z][A-Za-z’'\-]+)*",
                                    part) + [a.strip() for a in alias]:
                if not token or token.lower() in ("the", "if"):
                    continue
                names.append(token)
                head = token.split(" ")[0]
                if head != token and head.lower() != "the":
                    names.append(head)

    sources = [ROOT / "GLOSSARY.md", *sorted((ROOT / "glossary").glob("*.md"))]
    for path in sources:
        if not path.exists():
            continue
        in_section = False
        for line in read(path).splitlines():
            if line.startswith("## "):
                in_section = line.strip().lower().startswith("## voice notes")
                continue
            m = re.match(r"^-\s+\*\*([^*]+)\*\*(.*)$", line)
            if not m:
                continue
            # A note counts wherever it lives. Half this project's voice notes sit under
            # "## Names" with an inline "Voice:" rather than under "## Voice notes" — the
            # section heading is a filing convention, not the definition of a note.
            if in_section or re.search(r"\bvoice\b\s*:", m.group(2), re.I):
                harvest(m.group(1))
    return names


# Cast members who appear as speakers but carry no marked-register voice note.
EXTRA_NAMES = [
    "Otto", "Patrasche", "Louis", "Priscilla", "Al", "Crusch", "Wilhelm", "Ferris",
    "Volcanica", "Abel", "Flop", "Medium", "Todd", "Rem", "Ram", "Subaru", "Emilia",
    "Beatrice", "Roswaal", "Julius", "Anastasia", "Echidna", "Meili", "Shaula",
]


def character_names() -> list[str]:
    seen, out = set(), []
    for n in voice_note_names() + EXTRA_NAMES:
        if n not in seen:
            seen.add(n)
            out.append(n)
    # Longest first so "Beatrice" is tried before any shorter substring name.
    return sorted(out, key=len, reverse=True)


def name_in(paragraph: str, names: list[str]) -> str | None:
    for n in names:
        if re.search(rf"\b{re.escape(n)}\b", paragraph):
            return n
    return None


# ─────────────────────────────────────────────────────────────── ATTR


def speaker_map(en_path: Path) -> list[str] | None:
    """Ground-truth speaker labels, if a validated map exists for this final.

    Index alignment must match tools/dialogue_speaker_map.py exactly: it counts EVERY paragraph
    opening with a quote, wordless beats included, and does not drop dividers.

    TWO SOURCES, IN THIS ORDER.

    1. `reviews/speaker_maps/arc_N/<stem>.json` — the **translator's** map, written at
       TRANSLATING.md self-check step 6 and re-derived by the reviser under RV-3. This is the
       gating artifact: it exists from the moment the chapter is drafted, which is when the
       gate needs it.
    2. `dialogue_speakers/arc_N/<stem>.json` — the Dialogue Assist presentation map. Kept as a
       fallback for the 16 chapters that predate (1). It is deliberately NOT a gating artifact:
       AGENTS.md builds it only after the user has finished editing, on explicit request, so a
       freshly drafted chapter never has one.

    Reading only (2) was a silent hole. A chapter with no map scores REG as *nothing* — on
    arc07_ch001 that is 12 of 16 hard failures gone, Rem's entire closed list included — while
    the gate still prints a report and still exits non-zero, so it looks like it ran.
    `hard_failures` now fails on the absence itself; this function supplies the artifact that
    actually exists at drafting time.
    """
    m = re.search(r"(arc\d\d)_ch(\d\d\d)", en_path.name)
    if not m:
        return None
    arc = int(m.group(1)[3:])
    p = ROOT / "reviews" / "speaker_maps" / f"arc_{arc}" / f"{en_path.stem}.json"
    if not p.exists():
        p = ROOT / "dialogue_speakers" / f"arc_{arc}" / f"{en_path.stem}.json"
    if not p.exists():
        return None
    try:
        data = json.loads(read(p))
    except json.JSONDecodeError:
        return None
    # The map is pinned to the final's SHA-256 and is stale BY DESIGN after any prose edit
    # (AGENTS.md). A repair dispatch edits prose, so scoring a blocking gate against a stale
    # map means scoring against labels that have shifted — silently, and in the direction of
    # confident wrong findings. Refuse rather than guess.
    sha = data.get("sha256")
    if sha:
        import hashlib
        if hashlib.sha256(en_path.read_bytes()).hexdigest() != sha:
            return None
    return data.get("speakers")


def map_aligned_dialogue(en_text: str) -> tuple[list[str], list[int]]:
    """(all paragraphs, indices of quote-opening paragraphs) — mirrors dialogue_speaker_map."""
    paras = paragraphs(en_text)
    idx = []
    for i, p in enumerate(paras):
        visible = re.sub(r"^(?:>\s*)?(?:[-*+]\s+)?", "", p.lstrip(), count=1).lstrip().lstrip("*_")
        if visible.startswith(("“", '"')):
            idx.append(i)
    return paras, idx


def attribution(en_text: str, raw_text: str | None, speakers: list[str] | None = None) -> dict:
    names = character_names()

    if speakers is not None:
        return attribution_mapped(en_text, raw_text, speakers, names)

    paras = paragraphs(en_text)
    paras = [p for p in paras if not DIVIDER.match(p)]

    idx = [i for i, p in enumerate(paras) if is_en_dialogue(p)]
    anchored, unanchored_sites = [], []
    for i in idx:
        near = [paras[i]]
        if i > 0 and not is_en_dialogue(paras[i - 1]):
            near.append(paras[i - 1])
        if i + 1 < len(paras) and not is_en_dialogue(paras[i + 1]):
            near.append(paras[i + 1])
        hit = any(name_in(p, names) for p in near)
        anchored.append(hit)
        if not hit:
            unanchored_sites.append(i + 1)

    longest, run, runs = 0, 0, []
    start = None
    for i, ok in zip(idx, anchored):
        if not ok:
            run += 1
            if start is None:
                start = i + 1
            longest = max(longest, run)
        else:
            if run > 4:
                runs.append({"start": start, "length": run})
            run, start = 0, None
    if run > 4:
        runs.append({"start": start, "length": run})

    out = {
        "dialogue_paragraphs": len(idx),
        "anchored": sum(anchored),
        "anchor_rate": round(sum(anchored) / len(idx), 3) if idx else None,
        "longest_unanchored_run": longest,
        "runs_over_4": len(runs),
        "run_sites": runs,
        "unanchored_sites": unanchored_sites,
    }

    if raw_text:
        jp = [p for p in jp_paragraphs(raw_text)]
        jdx = [i for i, p in enumerate(jp) if is_jp_dialogue(p)]
        janch = 0
        # The raw carries no Latin names; anchoring there is katakana-name adjacency.
        kata = re.compile(r"[ァ-ヴー]{2,}")
        for i in jdx:
            near = [jp[i]]
            if i > 0 and not is_jp_dialogue(jp[i - 1]):
                near.append(jp[i - 1])
            if i + 1 < len(jp) and not is_jp_dialogue(jp[i + 1]):
                near.append(jp[i + 1])
            if any(kata.search(p) for p in near):
                janch += 1
        out["raw_dialogue_paragraphs"] = len(jdx)
        out["raw_anchor_rate"] = round(janch / len(jdx), 3) if jdx else None

    return out


def speaker_in(paragraph: str, sp: str) -> bool:
    """Is this speaker's map label present in the paragraph, as a reader would see it?

    Two label shapes broke a plain case-sensitive search and produced false unanchored sites:

    * **Collective and descriptive labels.** "Imperial soldiers" never matches the prose's
      "the imperial soldiers", so ch009 scored two lines unanchored that the narration
      anchors outright. Multi-word labels are descriptions, not proper nouns, so they are
      matched case-insensitively; single names stay case-sensitive, where the capital is
      real evidence.
    * **Joint labels.** "Emilia & Ram" is anchored when either name is in the window — the
      reader placing the line needs one of the two, not the literal conjunction.
    """
    for part in re.split(r"\s*(?:&|\band\b)\s*", sp):
        part = part.strip()
        if not part:
            continue
        flags = re.I if " " in part else 0
        if re.search(rf"\b{re.escape(part)}\b", paragraph, flags):
            return True
    return False


def attribution_mapped(en_text: str, raw_text: str | None,
                       speakers: list[str], names: list[str]) -> dict:
    """The strong check: ground-truth speakers make three rules decidable by machine.

    1. anchored      — the speaker's own name is in the line or its adjacent narration
    2. first_in_scene — a speaker's first line after a divider must be anchored, always
    3. misread_risk  — unanchored, the speaker just changed, and SOME OTHER character's name
                       sits nearer in the text than this speaker's. The reader does not merely
                       fail to place the line; they actively place it on the wrong person.
                       This is the signature of the real failures found by hand in ch001.
    """
    paras, idx = map_aligned_dialogue(en_text)
    if len(speakers) != len(idx):
        return {"error": f"map/dialogue mismatch: {len(speakers)} labels vs {len(idx)} lines"}

    # Scene boundaries, so "first line in a scene" is decidable.
    scene_of = {}
    scene = 0
    for i, p in enumerate(paras):
        if DIVIDER.match(p):
            scene += 1
        scene_of[i] = scene

    def near_paras(i):
        out = []
        if i > 0 and i - 1 not in idx:
            out.append(paras[i - 1])
        if i + 1 < len(paras) and i + 1 not in idx:
            out.append(paras[i + 1])
        return out

    # Speakers active per scene: with only two, alternation makes every line recoverable and
    # the attribution rules must not fire. TR-19's own wording scopes to multi-party exchanges.
    active: dict[int, set[str]] = {}
    for i, sp in zip(idx, speakers):
        if sp not in ("???", ""):
            active.setdefault(scene_of[i], set()).add(sp)

    seen_in_scene: set[tuple[int, str]] = set()
    anchored_flags, unanchored, first_line_misses, misread = [], [], [], []
    dlg_scene: list[int | None] = []   # scene index per dialogue paragraph, for run gating
    prev_speaker = None
    prev_scene = None

    for n, (i, sp) in enumerate(zip(idx, speakers)):
        dlg_scene.append(scene_of[i])
        if WORDLESS.match(paras[i].strip()) or sp in ("???", "") or is_nonlexical(paras[i]):
            # Wordless beats, withheld speakers, and pure vocalisations (gasps, groans,
            # screams) carry no attribution burden: a reader does not need to place a groan
            # the way they need to place a sentence.
            anchored_flags.append(None)
            prev_speaker = None
            continue
        window = [paras[i]] + [p for p in near_paras(i) if True]
        hit = any(speaker_in(p, sp) for p in window)
        anchored_flags.append(hit)

        sc = scene_of[i]
        if sc != prev_scene:
            seen_in_scene = set()
            prev_scene, prev_speaker = sc, None
        key = (sc, sp)
        first_here = key not in seen_in_scene
        seen_in_scene.add(key)

        multiparty = len(active.get(sc, ())) >= 3
        if not hit:
            unanchored.append({"dialogue_n": n + 1, "para": i + 1, "speaker": sp})
            # TR-19 condition 1 has NO multi-party gate: "The first time a character speaks
            # after a scene divider, that line is anchored. No exceptions." The exemption
            # clause exempts two-speaker exchanges from conditions 2 and 3 only — alternation
            # cannot place a scene's opening line, because there is nothing yet to alternate
            # with.
            if first_here:
                first_line_misses.append({"dialogue_n": n + 1, "para": i + 1, "speaker": sp})
            # Does another character's name sit in the window instead?
            # Narration only: a name spoken INSIDE the quote is what the speaker is talking
            # about, not an attribution cue, and counting it over-fires badly.
            others = set()
            for p in near_paras(i):
                for nm in names:
                    if nm != sp and re.search(rf"\b{re.escape(nm)}\b", p):
                        others.add(nm)
            if others and prev_speaker is not None and prev_speaker != sp and multiparty:
                misread.append({
                    "dialogue_n": n + 1, "para": i + 1, "speaker": sp,
                    "competing_names": sorted(others),
                    "line": re.sub(r"\s+", " ", paras[i])[:110],
                })
        prev_speaker = sp

    real = [f for f in anchored_flags if f is not None]
    # TR-19 condition 2 scopes explicitly to multi-party exchanges: "Two-speaker exchanges are
    # exempt from 2 and 3; alternation places them." The run counter ignored that, so a long
    # two-hander — the most ordinary shape a Re:Zero scene takes — was reported as a defect in
    # every chapter. A run is also reset at a scene boundary: a divider re-orients the reader,
    # so an unanchored streak does not carry across one.
    longest, run, runs, start = 0, 0, [], None
    run_scene = None

    def close(run: int, start: int | None, sc: int | None) -> None:
        if run > 4 and sc is not None and len(active.get(sc, ())) >= 3:
            runs.append({"start": start, "length": run})

    for n, f in enumerate(anchored_flags):
        sc = dlg_scene[n] if n < len(dlg_scene) else None
        if sc != run_scene:
            close(run, start, run_scene)
            run, start, run_scene = 0, None, sc
        if f is False:
            run += 1
            start = start if start is not None else n + 1
            longest = max(longest, run)
        elif f is True:
            close(run, start, sc)
            run, start = 0, None
    close(run, start, run_scene)

    out = {
        "mode": "mapped",
        "dialogue_paragraphs": len(real),
        "anchored": sum(1 for f in real if f),
        "anchor_rate": round(sum(1 for f in real if f) / len(real), 3) if real else None,
        "longest_unanchored_run": longest,
        "runs_over_4": len(runs),
        "run_sites": runs,
        # These lists ARE the RV-15 worklist, so they are not truncated. The former [:12] cap
        # silently dropped two TR-19.3 sites off ch016's section A — and TR-19.3 is the
        # highest-cost attribution failure there is, the one the reader resolves onto the
        # wrong character. A cap that trims the worst findings while the count above still
        # reads 14 is worse than no check: it reports "covered" over a gap.
        "unanchored_first_lines": len(first_line_misses),
        "first_line_sites": first_line_misses,
        "misread_risk": len(misread),
        "misread_sites": misread,
        "distinct_speakers": len({s for s in speakers if s not in ("???", "")}),
    }
    if raw_text:
        jp = jp_paragraphs(raw_text)
        jdx = [i for i, p in enumerate(jp) if is_jp_dialogue(p)]
        kata = re.compile(r"[ァ-ヴー]{2,}")
        janch = 0
        for i in jdx:
            near = [jp[i]]
            if i > 0 and not is_jp_dialogue(jp[i - 1]):
                near.append(jp[i - 1])
            if i + 1 < len(jp) and not is_jp_dialogue(jp[i + 1]):
                near.append(jp[i + 1])
            if any(kata.search(p) for p in near):
                janch += 1
        out["raw_anchor_rate"] = round(janch / len(jdx), 3) if jdx else None
    return out


# ─────────────────────────────────────────────────────────────── CALQ

PARTICIPLES = (
    r"\w+ed|born|made|given|taken|seen|known|found|left|held|told|shown|drawn|thrown|"
    r"caught|brought|kept|sent|put|set|felt|heard|met|struck|torn|worn|driven|written|"
    r"spoken|broken|chosen|frozen|hidden|sworn|stricken|swept|bent|lost|won|built|hit"
)

# Words that end -ing/-ed but are not participles, so a sentence opening with one is not a
# fronted participial phrase.
NOT_PARTICIPLE = (
    r"Nothing|Something|Everything|Anything|Morning|Evening|Spring|King|Ring|Thing|Wing|"
    r"During|Ceiling|Feeling|Being|Sing|Bring|Along|Among|Red|Dead|Indeed|Instead|Ahead|"
    r"Bed|Bad|Good|Hundred|Sacred|Naked|Wicked|Aged|Blessed"
)

EN_PATTERNS = {
    "causative_passive": re.compile(
        r"\b(?:was|were|is|are|been|being|be)\s+(?:made|forced|caused|compelled|left)\s+to\b", re.I),
    "agentless_passive": re.compile(
        rf"\b(?:was|were|is|are|been|being)\s+(?:{PARTICIPLES})\b(?!\s+by\b)", re.I),
    "expletive_there": re.compile(r"\bthere\s+(?:was|were|is|are)\b", re.I),
    "modal_passive": re.compile(
        r"\b(?:could|can|would|will|might)\s+(?:not\s+)?be\s+(?:seen|heard|found|felt|"
        r"made out|discerned|glimpsed|told)\b", re.I),
    "banned_filler": re.compile(
        r"\b(?:found\s+(?:him|her|them|my|our|it)sel(?:f|ves)|couldn[’']t\s+help\s+but|"
        r"could\s+not\s+help\s+but|in\s+that\s+moment|truly\s+\w+ing)\b", re.I),
    # A fronted participial phrase — the -ing/-ed word opens the sentence and the phrase runs
    # to a comma before the main clause. Japanese chains 連用形 clauses as its default rhythm;
    # carried across 1:1 it gives English a monotonous "V-ing, S V" pulse the raw never had.
    "participial_opener": re.compile(
        rf"(?:^|(?<=[.!?”\"]\s))(?!(?:{NOT_PARTICIPLE})\b)"
        rf"(?:\w+ing|{PARTICIPLES})\b[^.!?\n]{{0,90}}?,\s", re.M),
    "cleft": re.compile(r"\b(?:it|that)\s+(?:was|is)\s+[^.!?]{0,40}?\bthat\b", re.I),
}

JP_PATTERNS = {
    # Deliberately broad and consistent: this is a rate baseline, not a parse.
    "jp_passive": re.compile(r"(?:[かがさたなばまらわ]れ|られ)(?:る|た|て|ず|な|ま|、|。)"),
    "jp_causative": re.compile(r"(?:せら?れ|させら?れ|わせ|かせ|たせ|なせ|ばせ|ませ)(?:る|た|て|、|。)"),
    "jp_existential": re.compile(r"(?:が|も)(?:あった|ある|いた|いる|あり|おり)"),
    "jp_renyou_chain": re.compile(r"(?:[きぎしじちにひびみりえけせてねへめれ]|っ)て、"),
}


def calque(en_text: str, raw_text: str | None, want_sites: bool = False) -> dict:
    paras = [p for p in paragraphs(en_text) if not DIVIDER.match(p)]
    n_para = len(paras) or 1
    body = "\n\n".join(paras)

    counts, sites = {}, {}
    for key, rx in EN_PATTERNS.items():
        found = list(rx.finditer(body))
        counts[key] = len(found)
        if want_sites:
            sites[key] = [
                {"para": body[:m.start()].count("\n\n") + 1,
                 "text": re.sub(r"\s+", " ", body[max(0, m.start() - 30):m.end() + 30])}
                for m in found[:8]
            ]

    total = sum(counts.values())
    out = {
        "paragraphs": n_para,
        "counts": counts,
        "total_marked": total,
        "en_rate_per_100_para": round(100 * total / n_para, 1),
    }
    if want_sites:
        out["sites"] = sites

    if raw_text:
        jp = jp_paragraphs(raw_text)
        jn = len(jp) or 1
        jbody = "\n\n".join(jp)
        jc = {k: len(rx.findall(jbody)) for k, rx in JP_PATTERNS.items()}
        jtotal = jc["jp_passive"] + jc["jp_causative"]
        out["raw_counts"] = jc
        out["raw_paragraphs"] = jn
        out["raw_marked_rate_per_100_para"] = round(100 * jtotal / jn, 1)
        # The headline number: English marked-construction load against the raw's own.
        out["calque_ratio"] = (
            round((total / n_para) / (jtotal / jn), 2) if jtotal else None
        )
        # Per-construction ratios. The blanket number hides everything: an English that is
        # globally no more passive than its raw can still be carrying one specific Japanese
        # sentence shape across wholesale. Each English construction is compared against the
        # Japanese construction it is actually calquing.
        def ratio(en_key, jp_key):
            e, j = counts[en_key] / n_para, jc[jp_key] / jn
            return round(e / j, 2) if j else None
        out["per_construction"] = {
            "participial_vs_renyou": ratio("participial_opener", "jp_renyou_chain"),
            "expletive_vs_existential": ratio("expletive_there", "jp_existential"),
            "passive_vs_jp_passive": ratio("agentless_passive", "jp_passive"),
            "causative_vs_jp_causative": ratio("causative_passive", "jp_causative"),
        }

    return out


# ─────────────────────────────────────────────────────────────── REG

# Declared device sets. The glossary voice note says what a character sounds like; this says
# which ENGLISH devices are allowed to carry it. Closed lists on purpose: "carry her warmth"
# is unenforceable, "these six devices and nothing else" is checkable.
# TR-23 mandates American curly quotes, so every apostrophe in a final is U+2019 and never
# ASCII "'" (measured: 3048 curly, 0 straight across the 16 gated arc-7 finals). A device or
# banned-word pattern written with a straight apostrophe therefore matches nothing, ever —
# it reports a silent zero rather than failing. Anastasia scored delivery=0.0 in ch001 on a
# chapter where 10 of her 20 lines carry the pinned `-in'` device. Any pattern added here that
# contains an apostrophe must spell it ['’].
REGISTER_SPECS = {
    "Anastasia": {
        # Transcribed from the GLOSSARY.md note's own "Markers (any one triggers the rule)"
        # list. The previous pattern held about half of it, so lines carrying やった／やし／やと／
        # やね／なん？／へんよ scored as UNMARKED and every correct device on them was reported
        # as spurious. Two documented markers are deliberately omitted as unscoreable by regex:
        # the bare ん-negative and the confirmatory sentence-final て both collide with ordinary
        # Japanese. Under-reporting a marker is the safe direction — a missed marker is a site
        # the reviser reads anyway; a false one sends them to rewrite a correct line.
        "jp_markers": re.compile(
            r"や(?:けど|のに|ん|ろ|し|と|ね|わ|った|ないの|ないで|なしに|ない)"
            r"|や[。、」…！？]|せや|へん(?![ぁ-ゖ])|へん[よねわ]|ねん[。、」…]|ウチ"
            r"|でけ|しよか|とる[。、」…]|ええ[かやわけど]|おる[。、」…]|なんや|なん[。、」…？]"
            r"|んか[。、」…？]"),
        # Devices (1) -in', (2) the pinned openers, (3) the confirmation tag. (4)–(7) are
        # judgment calls a regex cannot score; the reviser checks those by hand.
        "en_devices": re.compile(
            r"\b\w+in[’']\B|\bd[’']ya\b|\bain[’']?t\b"
            r"|,\s*(?:no|yeah|right|are you|aren[’']t you|wasn[’']t it|isn[’']t it)[.?]"
            r"|\bWell now\b|\bWhoa there\b|\bRight, then\b|\bI know, I know\b"
            r"|\bIt[’']s fine, it[’']s fine\b", re.I),
        # The exclusion splits in two, because only half of it is universal.
        #
        # `banned` is the regionalism/eye-dialect half: no speaker in this project may use a
        # fixed English regional accent, so this half is safe to sweep over unlabelled quoted
        # fragments in narration (see excluded_in_narration).
        #
        # `banned_own` is device (5) — "no uncontracted 'cannot / do not / we are / that is'
        # survives in HER lines". That is a rule about Anastasia, not about English, and
        # sweeping it over unlabelled fragments flagged another character's perfectly correct
        # "That is as false an accusation…" in ch015. It applies only where the speaker map
        # says the line is hers.
        "banned": re.compile(
            r"\b(?:y[’']are|[’']tis|aye|lass|laddie|reckon|nowt|owt|innit|guv)\b", re.I),
        "banned_own": re.compile(
            r"\b(?:cannot|do not|does not|did not|is not|are not|was not|were not|has not"
            r"|have not|had not|will not|would not|could not|it is|that is|we are|they are"
            r"|you are|I am|there is|there are)\b", re.I),
    },
    "Rem": {
        # Amnesiac Rem (arc 7 on) holds one of the two strictest closed lists in the project
        # and was absent from this table entirely until 2026-08-13. arc07_ch001 shipped with
        # ALL FOUR of her ください imperatives rendered bare ("Answer me!", "Stop it!") and
        # seven contractions, against a note that states device (2) applies "at every
        # occurrence, including shouted and emergency lines" and puts contractions on
        # `Excluded:` absolutely. The chapter scored clean because this key did not exist.
        #
        # Her marker is invariant ですます — the load-bearing attribution cue against Subaru's
        # plain form — so the marker pattern is deliberately broad: nearly every line she
        # speaks is marked, which is the point. `banned` carries the real weight here.
        "jp_markers": re.compile(r"ください|です[かがねよ。、」！？…]|ます[。、」！？…]"
                                 r"|ますか|ません|でしょう|ですけ|でした"),
        "en_devices": re.compile(
            r"\b(?:please|kindly)\b|\bCould (?:you|I)\b"
            r"|\b(?:I am|do not|does not|did not|cannot|will not|would not|is not|are not"
            r"|was not|were not|have not|has not|it is|there is|that is|you are|I will)\b",
            re.I),
        # THERE ARE TWO REMS AND ONLY ONE OF THEM HOLDS THIS LIST. The closed list belongs to
        # **amnesiac Rem (arc 7 on)**; pre-amnesia Rem — flashbacks, dreams, arc 7 ch003 —
        # is the older descriptive note and contracts freely. Scoring both against the closed
        # list produced 8 findings on ch003, every one of them wrong, which is precisely the
        # noise that gets a gate switched off. The raw's own discriminators are documented in
        # GLOSSARY.md: pre-amnesia Rem uses name-self-reference レム and calls him スバルくん;
        # amnesiac Rem uses 私 and never スバルくん. A line carrying either is not scored here.
        # スバルくん only. Name-self-reference (レムは／レムが) is a valid discriminator inside
        # her DIALOGUE but useless as a chapter-level probe, because the narration of any
        # chapter she appears in says レムは constantly — testing it against the whole raw
        # marked ch001 ambiguous and silently dropped 12 of its 16 real findings to advisory.
        # スバルくん appears only in her mouth and only before the amnesia: 5 in ch003, 0 in
        # ch001 and ch008.
        "voice_split": re.compile(r"スバルくん"),
        # Excluded: contractions, absolutely, plus the bare imperative for a ください line
        # (scored by the line_rules entry below, which needs the raw to see the ください).
        "banned": re.compile(
            r"\b\w+n[’']t\b"
            r"|\b(?:I[’']m|I[’']ll|I[’']ve|I[’']d|you[’']re|you[’']ll|you[’']ve|you[’']d"
            r"|it[’']s|that[’']s|there[’']s|we[’']re|we[’']ll|they[’']re|he[’']s|she[’']s"
            r"|let[’']s|who[’']s|what[’']s)\b", re.I),
    },
    "Garfiel": {
        # Written 2026-08-13 against the ⚠ on his GLOSSARY.md note, which recorded that a
        # prohibition-without-substitute note is "the exact shape that produced Anastasia's
        # out-of-list regionalisms" and predicted the same failure here. He speaks in arc 7;
        # the list exists before he next does, not after.
        "jp_markers": re.compile(
            r"ぁ[くきけこ]|ってん|じゃねぇ|ねぇ|ねーか|だろが|やがっ|しやが"
            r"|オレ様|んだよ|かよ[。、」！？]|っつ|とくれぇ|ぐれぇ|てめぇ"),
        "en_devices": re.compile(
            r"\b\w+in[’']\B|\bain[’']?t\b|\bgonna\b|\bwanna\b|\bgotta\b|\boughta\b"
            r"|\b(?:c[’']mon|lemme|gimme|dunno|outta|kinda|sorta)\b"
            r"|\bthe hell\b|\bdamn\b|\bhell of a\b|\bya\b", re.I),
        # Same exclusion as Anastasia: no fixed English regional accent, no eye dialect.
        "banned": re.compile(
            r"\b(?:y[’']are|[’']tis|aye|lass|laddie|lad|reckon|nowt|owt|innit|guv|blimey"
            r"|wee\b|bonnie)\b", re.I),
    },
    "Meili": {
        "jp_markers": re.compile(r"[ぁ-んァ-ヴー]あ[」。、]|かしらあ|けどお|のお[」。、]|わあ[」。、]|ねえ[」。、]"),
        "en_devices": re.compile(r"~|\bo~|elongat", re.I),
        "banned": re.compile(r"(?!x)x"),
    },
    "Beatrice": {
        "jp_markers": re.compile(r"かしら|のよ[」。、]"),
        "en_devices": re.compile(r"\bI suppose\b|\bin fact\b", re.I),
        "banned": re.compile(r"(?!x)x"),
    },
    "Emilia": {
        "jp_markers": re.compile(r"すごーく|えっと|ホント"),
        "en_devices": re.compile(r"\breaaa?lly\b|\bum\b|\bA-okay\b", re.I),
        "banned": re.compile(r"(?!x)x"),
    },
}


def body_lines(text: str, drop_first_if: str) -> list[str]:
    """Non-blank lines after the title/heading. TR-22 puts one paragraph per line, and
    structure_gate enforces final↔raw 1:1, so these two lists index the same utterances."""
    lines = [ln for ln in text.splitlines() if ln.strip()]
    if lines and lines[0].startswith(drop_first_if):
        lines = lines[1:]
    return lines


def speaker_lines(en_text: str, raw_text: str | None,
                  speakers: list[str] | None) -> dict[str, list[tuple[str, str | None]]]:
    """Group utterances by speaker as (english, japanese) pairs.

    Without this the Japanese side has no attribution at all, and a per-character delivery
    rate silently counts every OTHER character's lines as that character's. That produced a
    completely false reading on the first pass (a character scored 0.23 delivery in chapters
    where she does not speak a single line).
    """
    if not speakers:
        return {}
    en_body = body_lines(en_text, "# ")
    jp_body = body_lines(raw_text, "第") if raw_text else []
    aligned = bool(jp_body) and len(en_body) == len(jp_body)

    out: dict[str, list[tuple[str, str | None]]] = {}
    di = 0
    for i, ln in enumerate(en_body):
        visible = re.sub(r"^(?:>\s*)?(?:[-*+]\s+)?", "", ln.lstrip(), count=1).lstrip().lstrip("*_")
        if not visible.startswith(("“", '"')):
            continue
        if di >= len(speakers):
            break
        sp = speakers[di]
        di += 1
        if sp in ("???", ""):
            continue
        jp = jp_body[i] if aligned and is_jp_dialogue(jp_body[i]) else None
        out.setdefault(sp, []).append((ln, jp))
    return out


def register(en_text: str, raw_text: str | None, speakers: list[str] | None = None) -> dict:
    by_speaker = speaker_lines(en_text, raw_text, speakers)
    result = {}

    for name, spec in REGISTER_SPECS.items():
        pairs = by_speaker.get(name)
        if pairs is None:
            # No map, or this character does not speak here. Without attribution a delivery
            # rate is not computable and must not be guessed.
            continue
        # A spec may hold more than one voice under one name (the two Rems). Two steps:
        # drop the lines the raw identifiably marks as the OTHER voice, then — if that voice
        # appears anywhere in this chapter at all — flag the remainder as undecidable.
        #
        # The second step matters because a line carrying neither discriminator cannot be
        # assigned by regex, and a gate that guesses on a strict list produces exactly the
        # wrong kind of finding: confident, plausible, and wrong. In a mixed chapter these
        # still print, but as advisory coordinates rather than hard failures. arc07_ch003
        # (5 スバルくん) is the standing example; arc07_ch001 and ch008 have none, so the
        # list scores there at full strength.
        split = spec.get("voice_split")
        ambiguous = False
        if split is not None:
            pairs = [(en, jp) for en, jp in pairs if not (jp and split.search(jp))]
            ambiguous = bool(raw_text and split.search(raw_text))
            if not pairs:
                continue

        en_hits = sum(1 for en, _ in pairs if spec["en_devices"].search(en))
        # `banned` is universal; `banned_own` applies only to this speaker's own labelled
        # lines. Both are out-of-list here, where the map has already told us who is speaking.
        own = spec.get("banned_own")
        banned = [{"text": m.group(0), "line": re.sub(r"\s+", " ", en)[:90]}
                  for en, _ in pairs
                  for pat in ([spec["banned"]] + ([own] if own else []))
                  for m in pat.finditer(en)]
        entry = {"lines": len(pairs), "en_device_lines": en_hits, "out_of_list": banned,
                 "voice_ambiguous": ambiguous}

        jp_pairs = [jp for _, jp in pairs if jp]
        if jp_pairs:
            jp_hits = sum(1 for jp in jp_pairs if spec["jp_markers"].search(jp))
            entry["raw_lines_aligned"] = len(jp_pairs)
            entry["raw_marked_lines"] = jp_hits
            entry["delivery_rate"] = round(en_hits / jp_hits, 2) if jp_hits else None

            # RV-8 is a PER-LINE rule: "every raw line bearing a listed marker carries at
            # least one listed device *in that same line*, and a raw line with no marker gets
            # no device." The aggregate rate above cannot see that — a chapter can score 1.43
            # while its marked lines are the flat ones and the devices all sit elsewhere.
            # Front-loading is the observed failure mode: a voice established in a
            # character's first scene and dropped by her second. These two lists are the
            # coordinates RV-15 works from.
            missing, spurious = [], []
            for en, jp in pairs:
                if not jp:
                    continue
                marked = bool(spec["jp_markers"].search(jp))
                delivered = bool(spec["en_devices"].search(en))
                if marked and not delivered:
                    missing.append({"jp": re.sub(r"\s+", " ", jp)[:90],
                                    "en": re.sub(r"\s+", " ", en)[:110]})
                elif delivered and not marked:
                    spurious.append({"jp": re.sub(r"\s+", " ", jp)[:90],
                                     "en": re.sub(r"\s+", " ", en)[:110]})
            entry["marked_lines_missing_device"] = missing
            entry["device_on_unmarked_line"] = spurious

            # Pinned per-line rules: "raw token X in this line REQUIRES English form Y in the
            # same line." Unlike the aggregate device rate these are not advisory — the note
            # states them absolutely ("at every occurrence"), so a miss is decidable without
            # reading the raw for meaning and belongs in the hard-fail class.
            broken = []
            for rule in spec.get("line_rules", []):
                for en, jp in pairs:
                    if not jp or not rule["jp"].search(jp):
                        continue
                    if not rule["en_required"].search(en):
                        broken.append({"rule": rule["name"], "why": rule["message"],
                                       "jp": re.sub(r"\s+", " ", jp)[:90],
                                       "en": re.sub(r"\s+", " ", en)[:110]})
            entry["pinned_line_rule_breaks"] = broken
        result[name] = entry

    return result


# The English forms that satisfy Rem's device (2): "～てください → 'please' or 'kindly' on the
# imperative, at every occurrence, including shouted and emergency lines — never a bare
# imperative." Kept beside the spec rather than inside it so the shape is reusable: any note
# that pins "raw token ⇒ English form" gets a row here rather than a paragraph of prose no
# instrument can read.
REGISTER_SPECS["Rem"]["line_rules"] = [
    {
        "name": "TR-11/Rem(2) ください ⇒ please|kindly",
        "jp": re.compile(r"ください"),
        "en_required": re.compile(r"\b(?:please|kindly)\b", re.I),
        "message": "raw carries ください; the note forbids a bare imperative at every "
                   "occurrence, shouted and emergency lines included",
    },
]


def narration_fragments(en_text: str, raw_text: str | None) -> list[tuple[str, str | None]]:
    """Quoted fragments embedded inside NARRATION paragraphs, with their aligned raw line.

    `speaker_lines` only sees paragraphs that OPEN with a quotation mark, because that is what
    the speaker map keys on. A dialect fragment quoted mid-narration is therefore invisible to
    the device checker — which is how `“Right y’are”` survived in arc07_ch001 L237 despite
    `y’are` sitting on Anastasia's `Excluded:` list verbatim and this file's `banned` pattern
    matching it exactly. The map cannot label these lines, so they are scored for out-of-list
    devices only (a whole-file sweep, no per-speaker delivery rate).
    """
    en_body = body_lines(en_text, "# ")
    jp_body = body_lines(raw_text, "第") if raw_text else []
    aligned = bool(jp_body) and len(en_body) == len(jp_body)
    out = []
    for i, ln in enumerate(en_body):
        visible = ln.lstrip().lstrip("*_")
        if visible.startswith(("“", '"')):
            continue                                    # a dialogue paragraph; already scored
        for m in re.finditer(r"“([^”]{1,200})”", ln):
            out.append((m.group(1), jp_body[i] if aligned else None))
    return out


def excluded_in_narration(en_text: str, raw_text: str | None) -> list[dict]:
    """Sweep embedded fragments for any character's `Excluded:` list. Whole-file, unlabelled."""
    hits, seen = [], set()
    for frag, jp in narration_fragments(en_text, raw_text):
        for name, spec in REGISTER_SPECS.items():
            for m in spec["banned"].finditer(frag):
                # Every speaker's exclusion list bans the same regionalisms, so one fragment
                # would otherwise report once per list. The finding is the fragment, not the
                # list it happened to match first.
                key = (m.group(0).lower(), frag)
                if key in seen:
                    continue
                seen.add(key)
                # A contraction inside a narration fragment cannot be attributed to Rem
                # without a label, and contractions are normal for every other speaker, so
                # her list would fire on everyone's quoted fragments. Sweep only the
                # regionalism/eye-dialect exclusions, which no speaker in this project may use.
                if name in ("Rem",):
                    continue
                hits.append({"speaker_list": name, "text": m.group(0), "fragment": frag[:90],
                             "raw": re.sub(r"\s+", " ", jp)[:90] if jp else None})
    return hits


# ────────────────────────────────────────────────────── COVERAGE (voice notes)


def coverage(en_path: Path, speakers: list[str] | None, threshold: int = 8) -> dict:
    """Which speakers carry enough dialogue to need a voice note, and lack one.

    TR-11 already says "a recurring character with no note: stay conservative and propose
    one." Measured over the shipped arc-7 corpus that rule fired ZERO times in 16 chapters,
    while eight characters accumulated 709 dialogue lines — 29% of all dialogue — with no
    note to translate them against. A rule that asks for a proposal, with no obligation for
    the proposal to land and no check that it happened, produces nothing.

    This is the cheapest check in the file and the one with no judgment in it at all:
    count lines per speaker, look the speaker up in the style sheet, report the gap.
    """
    if not speakers:
        return {"checked": False}
    noted = set(voice_note_names())
    counts: dict[str, int] = {}
    for s in speakers:
        if s not in ("???", ""):
            counts[s] = counts.get(s, 0) + 1
    gaps = sorted(((n, c) for n, c in counts.items() if c >= threshold and n not in noted),
                  key=lambda kv: -kv[1])
    total = sum(counts.values())
    covered = sum(c for n, c in counts.items() if n in noted)
    return {
        "checked": True,
        "threshold": threshold,
        "speakers": len(counts),
        "lines": total,
        "covered_lines": covered,
        "coverage_rate": round(covered / total, 3) if total else None,
        "uncovered_over_threshold": [{"speaker": n, "lines": c} for n, c in gaps],
    }


# ─────────────────────────────────────────────────────────── IDIOM

# Seed register. Grows from evals/idiom_register.json when that exists (mined per chapter).
SEED_IDIOMS = [
    {"jp": "焼け石に水", "liveness": "dead", "approved": "a drop in the bucket",
     "banned": [r"hot stone", r"burning stone", r"heated stone", r"drop of water on"]},
    {"jp": "掛け値なし", "liveness": "dead", "approved": "honest, unexaggerated",
     "banned": [r"mark-?up", r"asking price", r"no premium"]},
    {"jp": "百害あって一利なし", "liveness": "semi-live", "approved": "nothing but harm",
     "banned": [r"hundred harms", r"a hundred ills"]},
    {"jp": "目が回る", "liveness": "dead", "approved": "rushed off one's feet / dizzyingly busy",
     "banned": [r"eyes (?:were |are )?spinning"]},
    {"jp": "猫の手も借りたい", "liveness": "semi-live", "approved": "desperate for any help",
     "banned": [r"borrow a cat"]},
    {"jp": "火を見るより明らか", "liveness": "dead", "approved": "perfectly obvious",
     "banned": [r"clearer than (?:looking at )?fire"]},
    {"jp": "水を差す", "liveness": "dead", "approved": "throw cold water on / spoil",
     "banned": [r"pour water (?:in|into)"]},
    {"jp": "手を焼く", "liveness": "dead", "approved": "have trouble with",
     "banned": [r"burn(?:ed|t)? (?:his|her|their|my) hands?"]},
    {"jp": "腹を割", "liveness": "dead", "approved": "speak frankly",
     "banned": [r"split (?:his|her|their|my) (?:belly|stomach)"]},
    {"jp": "襟を正", "liveness": "dead", "approved": "straighten up, take it seriously",
     "banned": [r"straighten(?:ed)? (?:his|her|their) collar"]},
]


def apostrophe_agnostic(pattern: str) -> str:
    """Make either apostrophe match either apostrophe.

    The style files are typed with ASCII "'"; the finals are typographic per TR-23 and carry
    only U+2019. A pattern lifted from one and matched against the other therefore matches
    nothing and reports a clean zero — the failure is silent, which is what makes it
    expensive. `自分を棚に上げる` sat in ch003 as a verbatim banned rendering ("don't go
    shelving your own faults") and the register scored the chapter clean.
    """
    return re.sub(r"\\?['’]", "['’]", pattern)


def load_idioms(filename: str = "idiom_register.md",
                fallback: list[dict] | None = None) -> list[dict]:
    """Parse a shipped register table.

    Table columns: JP | liveness | approved English | banned renderings.
    Banned renderings are `;`-separated prose, matched case-insensitively as substrings, so
    the register stays human-editable — a translator adds a row without touching this file.

    `glossary/false_friends.md` (cognate traps: 激情 → "passion") uses the same four columns
    and the same siting logic, so it loads through here rather than duplicating the parser.
    Its failure mode is identical to a revived dead idiom — an assertion the raw does not
    make — and identical mechanics deserve identical machinery.
    """
    path = ROOT / "glossary" / filename
    if not path.exists():
        return fallback if fallback is not None else SEED_IDIOMS
    out = []
    for line in read(path).splitlines():
        if not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) < 4 or cells[0] in ("JP", "") or set(cells[0]) <= set("- "):
            continue
        if cells[1].lower() == "live":          # author revives the image; not a defect
            continue
        banned = [apostrophe_agnostic(re.escape(b.strip()))
                  for b in cells[3].split(";") if b.strip()]
        out.append({"jp": cells[0], "liveness": cells[1],
                    "approved": cells[2], "banned": banned})
    return out or (fallback if fallback is not None else SEED_IDIOMS)


def jp_idiom_pattern(entry: str) -> re.Pattern:
    """Match a register entry's dictionary form against the inflected form in a raw.

    The register is written in dictionary form (手を尽くす) but a novel conjugates
    (手を尽くして), negates colloquially (頭が上がらない → 頭が上がらねぇ) and puts verbs in the
    past (尻尾を掴む → 尻尾を掴んだ). A literal substring test therefore reports the idiom
    ABSENT and the chapter clean, no matter how the English rendered it — this hid four
    banned renderings in ch002 alone, each sitting in the final verbatim from the banned
    column. The idiom's distinctive head (noun + particle + verb stem) carries the identity;
    only the tail inflects, so anchor on the stem and let the tail vary.
    """
    # A row may offer an inline alternative for one token: 眦（目頭）の奥が熱くなる means
    # 眦… or 目頭…. Escaped literally, the parentheses are matched as characters and the row
    # can never fire — ch014's site carried that row's own first banned literal while the
    # machine scored it clean. Expand to one pattern per alternative.
    m = re.search(r"[（(]([^）)]+)[）)]", entry)
    if m:
        with_paren = entry[: m.start()] + entry[m.end():]          # 眦の奥が…
        alt_token = m.group(1)
        # The alternative replaces the token immediately before the bracket.
        head = entry[: m.start()]
        replaced = head[:-len(alt_token)] if len(head) >= len(alt_token) else ""
        variants = {with_paren, replaced + alt_token + entry[m.end():]}
        return re.compile("|".join(jp_idiom_pattern(v).pattern for v in variants if v))

    # A row may offer orthographic alternatives for its tail: 胡坐をかく／掻く. The shorter
    # alternative is a tail only, so restore the shared head before compiling it — splitting
    # naively yields the bare verb 掻く, which matches half the novel. ch006 shipped
    # "lounge forever on being an otherworlder" (a verbatim banned literal) because the raw
    # writes 胡坐を掻かない and the whole slashed string was being matched as one literal.
    if "／" in entry or "/" in entry:
        parts = [p for p in re.split(r"[／/]", entry) if p]
        head = parts[0]
        variants = [head] + [head[:max(0, len(head) - len(p))] + p for p in parts[1:]]
        return re.compile("|".join(jp_idiom_pattern(v).pattern for v in variants))

    def body(s: str) -> str:
        # The case-marking particle swaps under negation and topicalisation:
        # 耳を貸さない is written 耳は貸せない in ch004. Treat を/は/が/も as interchangeable
        # at the idiom's own joint; the surrounding nouns still do the identifying.
        return re.sub(r"[をはがも]", "[をはがも]", re.escape(s))

    if entry.endswith("ない"):
        # Negative predicates: plain, colloquial and potential stems all differ
        # (貸さない / 貸せない / 上がらねぇ), so let the mora before ない vary — but only
        # when it IS a kana stem. In 手も足も出ない the verb is 出ない and that mora is kanji,
        # so the exact-stem branch has to stay available or the entry stops matching at all.
        tail = r"(?:ない|ねぇ|ねえ|ねー|ぬ|ん|なく|なかっ|ず)"
        exact, flexed = body(entry[:-2]), body(entry[:-3]) + r"[ぁ-ん]"
        return re.compile(f"(?:{exact}|{flexed}){tail}")
    # Japanese has exactly two irregular verbs and both change their STEM, not just their
    # tail: くる→きて/きた/こない, する→して/した/しない. The godan rule below assumes a fixed
    # stem, so it compiles カチンとくる to "カチンとく…" and never matches the raw's
    # カチンときて — ch011 shipped that row's banned literal with the machine scoring clean.
    for tail, stems in (("くる", "くきこ"), ("来る", "来"), ("する", "すしせさ")):
        if entry.endswith(tail) and len(entry) > len(tail):
            head = body(entry[: -len(tail)])
            return re.compile(head + f"(?:[{stems}]|来)[ぁ-んァ-ヴ]{{0,3}}")

    if entry and entry[-1] in "るすくぐむぬぶつう":
        # Godan/ichidan tail: stem is fixed, up to three kana of inflection follow
        # (…して, …んだ, …られる). Bounded so the stem still does the identifying.
        return re.compile(body(entry[:-1]) + r"[ぁ-んァ-ヴ]{0,3}")
    return re.compile(body(entry))


def idiom(en_text: str, raw_text: str | None, window: int = 6,
          entries: list[dict] | None = None) -> dict:
    """Flag a banned literal rendering only where it sits AT the raw idiom's own site.

    Finals are line-aligned 1:1 with their raw (that is what structure_gate enforces), so a
    hit is real only when the English match falls within `window` lines of the raw occurrence.
    Without this the check fires on any coincidental phrase elsewhere in the chapter — which
    it did, on the first run, and a low-precision counter is a counter people learn to ignore.
    """
    if not raw_text:
        return {"checked": 0, "present": [], "hits": [], "unsited": []}
    en_lines = en_text.splitlines()
    raw_lines = raw_text.splitlines()
    aligned = len(en_lines) == len(raw_lines)
    entries = load_idioms() if entries is None else entries
    present, hits, unsited = [], [], []

    for e in entries:
        jp_pat = jp_idiom_pattern(e["jp"])
        raw_at = [i for i, ln in enumerate(raw_lines) if jp_pat.search(ln)]
        if not raw_at:
            continue
        present.append(e["jp"])
        for pat in e.get("banned", []):
            for i, ln in enumerate(en_lines):
                m = re.search(pat, ln, re.I)
                if not m:
                    continue
                near = min(abs(i - r) for r in raw_at)
                rec = {
                    "jp": e["jp"], "en_line": i + 1, "raw_line": min(raw_at) + 1,
                    "distance": near, "banned_match": m.group(0),
                    "approved": e.get("approved", ""),
                    "context": re.sub(r"\s+", " ", ln)[:130],
                }
                # A row's banned column often lists a phrase and a substring of it
                # ("passion" and "raw passion"), which match the same span twice. Keep the
                # longest match per (row, English line) so one defect reports as one finding.
                bucket = hits if (aligned and near <= window) else unsited
                dup = next((h for h in bucket
                            if h["jp"] == rec["jp"] and h["en_line"] == rec["en_line"]), None)
                if dup is None:
                    bucket.append(rec)
                elif len(rec["banned_match"]) > len(dup["banned_match"]):
                    dup.update(rec)
    return {"checked": len(entries), "aligned": aligned, "present": present,
            "hits": hits, "unsited": unsited[:6]}


# ─────────────────────────────────────────────────────────────── driver


def load_speakers(path: Path | None) -> list[str] | None:
    if not path or not path.exists():
        return None
    try:
        data = json.loads(read(path))
    except json.JSONDecodeError:
        return None
    if isinstance(data, dict):
        data = data.get("speakers")
    return data if isinstance(data, list) else None


def analyse(en_path: Path, raw_path: Path | None, want_sites: bool = False,
            speakers_path: Path | None = None) -> dict:
    en_text = read(en_path)
    raw_text = read(raw_path) if raw_path else None
    speakers = load_speakers(speakers_path) or speaker_map(en_path)
    return {
        "english": str(en_path.relative_to(ROOT)) if en_path.is_relative_to(ROOT) else str(en_path),
        "raw": str(raw_path.relative_to(ROOT)) if raw_path and raw_path.is_relative_to(ROOT) else None,
        "attribution": attribution(en_text, raw_text, speakers),
        "calque": calque(en_text, raw_text, want_sites),
        "register": register(en_text, raw_text, speakers),
        "idiom": idiom(en_text, raw_text),
        "false_friends": idiom(en_text, raw_text,
                               entries=load_idioms("false_friends.md", fallback=[])),
        "narration_excluded": excluded_in_narration(en_text, raw_text),
        "coverage": coverage(en_path, speakers),
        "speakers_present": bool(speakers),
    }


# ─────────────────────────────────────────────── hard-fail classing (2026-08-13)
#
# The header calls every number here a coordinate, not a verdict, and for ATTR and CALQ that
# is exactly right — they need someone holding the raw. But that framing puts the last-mile
# judgment in the drafting model, and the arc-7 audit found four classes that need no judgment
# at all: they are decidable from a closed list plus an aligned raw line, and every one of
# them shipped anyway because nothing failed.
#
# So the axes split. Advisory keeps the original contract. Hard-fail exits non-zero:
#
#   * a device on a speaker's own `Excluded:` list, in dialogue or in a narration fragment
#   * a pinned per-line rule broken (raw token X present, required English form Y absent)
#   * a banned literal at a live idiom-register site
#   * a banned rendering at a live false-friends site
#
# None of these asks anyone to weigh anything. A rule that says "at every occurrence" and an
# instrument that shrugs are not the same pipeline.

def hard_failures(result: dict) -> list[str]:
    out = []
    # A blocking gate that silently declines to score is worse than no gate: it reports, it
    # exits, and it looks like it ran. With no speaker map REG emits NOTHING — on arc07_ch001
    # that is 12 of 16 findings gone, including every one of Rem's. And a fresh chapter has no
    # map by definition: `dialogue_speakers/` is presentation metadata built AFTER the user
    # finishes editing (AGENTS.md), so ch017 onward would score their register against air.
    # Not scoring is itself the failure. Say so.
    if not result.get("speakers_present"):
        out.append("REG  not scored: no valid speaker map for this final. Every closed "
                   "device list (Rem, Anastasia, Garfiel, Beatrice, Meili, Emilia) is "
                   "unchecked. Supply the translator's map via --speakers, or refresh the "
                   "pinned map if the prose has changed since it was built.")
    for name, e in result["register"].items():
        if e.get("voice_ambiguous"):
            # Two voices share this name in this chapter and no regex can split them per
            # line. The findings still print; they just do not fail the build.
            continue
        for b in e.get("out_of_list", []):
            out.append(f"REG  {name}: out-of-list device {b['text']!r} — {b['line']}")
        for r in e.get("pinned_line_rule_breaks", []):
            out.append(f"REG  {name}: {r['rule']} — {r['why']}\n       en: {r['en']}"
                       f"\n       raw: {r['jp']}")
    for h in result.get("narration_excluded", []):
        out.append(f"REG  narration fragment carries {h['speaker_list']}'s excluded "
                   f"{h['text']!r} — “{h['fragment']}”")
    for h in result["idiom"]["hits"]:
        out.append(f"IDIOM {h['jp']} rendered {h['banned_match']!r} at line {h['en_line']} "
                   f"— approved: {h['approved']}")
    for h in result.get("false_friends", {}).get("hits", []):
        out.append(f"FALSE {h['jp']} rendered {h['banned_match']!r} at line {h['en_line']} "
                   f"— approved: {h['approved']}")
    return out


def guess_raw(en_path: Path) -> Path | None:
    m = re.search(r"arc(\d\d)_ch(\d\d\d)", en_path.name)
    if not m:
        return None
    arc, ch = m.groups()
    p = ROOT / "raws_jp" / f"arc_{int(arc)}" / f"arc{arc}_ch{ch}_jp.md"
    return p if p.exists() else None


def corpus() -> None:
    finals = sorted((ROOT / "final_chapters" / "arc_7").glob("arc07_ch*_final.md"))
    cols = ["chapter", "dlg", "anch%", "rawanch%", "1stmiss", "misread", "run>4", "maxrun",
            "partic", "expl", "passv", "en/100p", "jp/100p", "ratio", "idiom"]
    print("\t".join(cols))
    rows = []
    for f in finals:
        r = analyse(f, guess_raw(f))
        a, c = r["attribution"], r["calque"]
        row = [
            f.stem.replace("_final", ""),
            a.get("dialogue_paragraphs"),
            round(100 * (a.get("anchor_rate") or 0)),
            round(100 * (a.get("raw_anchor_rate") or 0)),
            a.get("unanchored_first_lines"),
            a.get("misread_risk"),
            a.get("runs_over_4"),
            a.get("longest_unanchored_run"),
            c["counts"]["participial_opener"],
            c["counts"]["expletive_there"],
            c["counts"]["agentless_passive"],
            c["en_rate_per_100_para"],
            c.get("raw_marked_rate_per_100_para"),
            c.get("calque_ratio"),
            len(r["idiom"]["hits"]),
        ]
        rows.append(row)
        print("\t".join(str(x) for x in row))

    numeric = list(zip(*[r[1:] for r in rows]))
    med = lambda xs: sorted(x for x in xs if x is not None)[len([x for x in xs if x is not None]) // 2]
    print("\t".join(["MEDIAN"] + [str(med(col)) for col in numeric]))


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("english", nargs="?", type=Path)
    ap.add_argument("--raw", type=Path)
    ap.add_argument("--speakers", type=Path,
                    help="translator's speaker map (JSON array, one label per dialogue "
                         "paragraph). Without it only the map-free anchor rate is available; "
                         "the first-line, misread-risk and coverage checks need it.")
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--sites", action="store_true", help="include matched spans")
    ap.add_argument("--corpus", action="store_true", help="table over every gated arc-7 final")
    ap.add_argument("--advisory", action="store_true",
                    help="report only; do not exit non-zero on the hard-fail classes")
    args = ap.parse_args()

    if args.corpus:
        corpus()
        return 0
    if not args.english:
        ap.error("give an english file, or --corpus")

    en = args.english if args.english.is_absolute() else ROOT / args.english
    raw = args.raw if args.raw else guess_raw(en)
    if raw and not raw.is_absolute():
        raw = ROOT / raw

    result = analyse(en, raw, args.sites, args.speakers)
    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 0

    a, c = result["attribution"], result["calque"]
    print(f"# {result['english']}")
    print(f"\n## ATTR  dialogue={a['dialogue_paragraphs']} anchored={a['anchored']} "
          f"({a['anchor_rate']}) raw_rate={a.get('raw_anchor_rate')}")
    print(f"         longest unanchored run={a['longest_unanchored_run']}  runs>4={a['runs_over_4']}")
    for r in a["run_sites"]:
        print(f"         run of {r['length']} from dialogue paragraph {r['start']}")
    print(f"\n## CALQ  total={c['total_marked']} en/100p={c['en_rate_per_100_para']} "
          f"jp/100p={c.get('raw_marked_rate_per_100_para')} ratio={c.get('calque_ratio')}")
    for k, v in c["counts"].items():
        if v:
            print(f"         {k:22} {v}")
    print("\n## REG")
    for name, e in result["register"].items():
        miss = e.get("marked_lines_missing_device", [])
        spur = e.get("device_on_unmarked_line", [])
        print(f"         {name:12} raw_marked={e.get('raw_marked_lines')} "
              f"en_devices={e['en_device_lines']} delivery={e.get('delivery_rate')} "
              f"per-line: {len(miss)} marked-but-flat, {len(spur)} device-on-unmarked")
        for b in e["out_of_list"]:
            print(f"           ! out-of-list device {b['text']!r}: {b['line']}")
        for m in miss:
            print(f"           ~ marked raw line, no device: {m['en']}")
            print(f"             raw: {m['jp']}")
        for s in spur:
            print(f"           + device on unmarked raw line: {s['en']}")
            print(f"             raw: {s['jp']}")
    i = result["idiom"]
    print(f"\n## IDIOM present={len(i['present'])} hits={len(i['hits'])}")
    for h in i["hits"]:
        print(f"         {h['jp']} rendered with {h['banned_match']!r} — approved: {h['approved']}")
    ff = result.get("false_friends", {})
    print(f"\n## FALSE present={len(ff.get('present', []))} hits={len(ff.get('hits', []))}")
    for h in ff.get("hits", []):
        print(f"         {h['jp']} rendered with {h['banned_match']!r} — approved: {h['approved']}")

    fails = hard_failures(result)
    print(f"\n## GATE  hard failures: {len(fails)}")
    for f in fails:
        print(f"     ✗ {f}")
    if fails and not args.advisory:
        print("\nHard-fail classes are decidable without weighing the raw: an excluded device, "
              "a pinned per-line rule, a banned literal at a live site.\nFix them, or pass "
              "--advisory to see the report without the gate.")
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
