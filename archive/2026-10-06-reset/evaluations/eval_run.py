#!/usr/bin/env python3
"""Eval harness for the translation self-improvement loop (see `evals/README.md`).

The loop's one job: make a change to `TRANSLATING.md` / `REVISING.md` / `EDITING.md`
*measurable* instead of a matter of taste. This script owns everything a machine can
settle, so no agent — and no orchestrating session — ever derives an eval number by eye.

Subcommands
  sample                     draw the frozen eval set deterministically -> evals/set.tsv
  new <run-id> <config>...   scaffold evals/runs/<run-id>/ with one dir per config
  prompts <run-id> <config>  print the dispatch prompts for that config's candidates
  structure <run-id>         mechanical structure scoring of every candidate present
  report <run-id>            aggregate structure + agent scorecards into a run report

The orchestrating session never reads a raw or a candidate (AGENTS.md). This script
reads both and emits only counts, so running it costs no fidelity of that rule.
"""

import argparse
import hashlib
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # repo root
sys.path.insert(0, os.path.join(ROOT, "tools"))  # the instruments live in tools/
EVALS = os.path.join(ROOT, "evals")
RUNS = os.path.join(EVALS, "runs")
SET = os.path.join(EVALS, "set.tsv")

from chapter_packet import QUOTE_LINE, WORDLESS, DASH_OPEN, is_divider, jp_count  # noqa: E402
from check_render import raws_for, nonspace  # noqa: E402

# Frozen sampling seed. Changing it re-draws the held-out set and invalidates every
# comparison made against the old draw — so it does not change. Recorded in set.tsv.
SEED = "rezero-eval-2026-08-05"

PASSAGE_LINES = 22          # non-blank raw lines per sampled passage
KATAKANA_NAME = re.compile(r"[ァ-ヶー]{3,}")


# --------------------------------------------------------------------------- raw access

def raw_lines(path):
    """[(lineno, text)] for a raw's body — line 1 is the subtitle and is excluded."""
    with open(path, encoding="utf-8") as fh:
        lines = fh.read().split("\n")
    return [(i, ln) for i, ln in enumerate(lines[1:], 2)]


def body_lines(pairs):
    """Non-blank, non-divider raw lines: one per source paragraph (TR-13's unit)."""
    return [(i, ln) for i, ln in pairs if ln.strip() and not is_divider(ln)]


def slice_range(path, start, end):
    return [(i, ln) for i, ln in raw_lines(path) if start <= i <= end]


# --------------------------------------------------------------------------- sampling

def _rank(key):
    return hashlib.sha256(f"{SEED}:{key}".encode()).hexdigest()


def cmd_sample(args):
    """Draw the held-out set deterministically and write evals/set.tsv.

    Three tiers, and the distinction between them is the whole overfit guard:
      contested  — the passages alt_plan_examples.md already argued over. Diagnostic only:
                   a rule change may be *debugged* against these, never *accepted* on them.
      heldout    — randomly drawn from chapters nobody has argued about. Accept decisions
                   are made here and nowhere else.
      confirm    — whole chapters, for confirming a passage-level win at chapter scale.
    """
    rows = []

    # Tier 1 — contested. Fixed by hand from alt_plan_examples.md; these are the known
    # defects, and a set built from the bugs you already found can only confirm you fixed
    # those bugs. Hence tier 2.
    for item, raw, lo, hi, note in [
        ("C-a6c61-repeat", "raws_jp/arc_6/arc06_ch061_jp.md", 61, 67,
         "repeated adjective + one-word paragraph + self-interruption (Set B1)"),
        ("C-a6c61-nine", "raws_jp/arc_6/arc06_ch061_jp.md", 75, 75,
         "nine-fold denial, nine sentence-final particles (Set B2)"),
        ("C-a6c61-four", "raws_jp/arc_6/arc06_ch061_jp.md", 95, 103,
         "four one-sentence paragraphs + bracketed terms (Set B3)"),
        ("C-a7c01-open", "raws_jp/arc_7/arc07_ch001_jp.md", 3, 11,
         "wordless beat, anonymous nouns, causative-passive, trailing cut-off (Set C)"),
        ("C-a7c70-mid", "raws_jp/arc_7/arc07_ch070_jp.md", 545, 573,
         "register/feigning, doubled adjective, tense alternation, double-reading line (Set D)"),
    ]:
        rows.append(("contested", item, raw, lo, hi, note))

    # Tier 2 — held out. Chapters with no shipped final under the current stack and no
    # argument attached: arc 7 entire, arc 6 ch 58-90 (queued for re-translation).
    pool = []
    for arc, lo, hi in [(6, 58, 90), (7, 1, 116)]:
        for n in range(lo, hi + 1):
            p = os.path.join(ROOT, "raws_jp", f"arc_{arc}", f"arc{arc:02d}_ch{n:03d}_jp.md")
            if os.path.exists(p):
                pool.append(p)
    # Exclude chapters the contested tier already draws from, or the held-out set is
    # not held out.
    used = {r[2] for r in rows}
    pool = [p for p in pool if os.path.relpath(p, ROOT) not in used]
    pool.sort(key=lambda p: _rank(os.path.basename(p)))

    for p in pool[:args.n]:
        rel = os.path.relpath(p, ROOT)
        body = body_lines(raw_lines(p))
        if len(body) < PASSAGE_LINES + 4:
            continue
        # Deterministic window start, biased away from the chapter opening (openings are
        # unrepresentatively easy — they establish rather than sustain).
        span = len(body) - PASSAGE_LINES
        off = int(_rank(rel + ":off")[:8], 16) % max(1, span - 2) + 2
        lo, hi = body[off][0], body[off + PASSAGE_LINES - 1][0]
        jp = sum(jp_count(ln) for _, ln in slice_range(p, lo, hi))
        rows.append(("heldout", f"H-{os.path.basename(p)[:11]}", rel, lo, hi,
                     f"{PASSAGE_LINES} paragraphs, {jp:,} JP chars"))

    # Tier 3 — confirm chapters, drawn from the same pool, disjoint from tier 2.
    chosen = {r[2] for r in rows}
    for p in pool:
        rel = os.path.relpath(p, ROOT)
        if rel in chosen:
            continue
        total = sum(jp_count(ln) for _, ln in raw_lines(p))
        if total > 15000:
            continue          # segmented chapters are their own unresolved problem
        rows.append(("confirm", f"F-{os.path.basename(p)[:11]}", rel, 0, 0,
                     f"whole chapter, {total:,} JP chars"))
        if sum(1 for r in rows if r[0] == "confirm") >= args.confirm:
            break

    os.makedirs(EVALS, exist_ok=True)
    with open(SET, "w", encoding="utf-8") as fh:
        fh.write(f"# frozen eval set — seed {SEED}\n")
        fh.write("# tier\titem\traw\tstart\tend\tnote\n")
        for r in rows:
            fh.write("\t".join(str(x) for x in r) + "\n")
    for tier in ("contested", "heldout", "confirm"):
        print(f"{tier}: {sum(1 for r in rows if r[0] == tier)}")
    print(f"wrote {os.path.relpath(SET, ROOT)}")
    return 0


def load_set():
    if not os.path.exists(SET):
        sys.exit("no evals/set.tsv — run `python3 eval_run.py sample` first")
    out = []
    for line in open(SET, encoding="utf-8"):
        if line.startswith("#") or not line.strip():
            continue
        tier, item, raw, lo, hi, note = line.rstrip("\n").split("\t")
        out.append(dict(tier=tier, item=item, raw=raw, start=int(lo), end=int(hi), note=note))
    return out


# --------------------------------------------------------------------------- runs

def cmd_new(args):
    items = load_set()
    tiers = set(args.tiers.split(","))
    run = os.path.join(RUNS, args.run_id)
    for cfg in args.configs:
        os.makedirs(os.path.join(run, cfg), exist_ok=True)
    os.makedirs(os.path.join(run, "_scores"), exist_ok=True)
    manifest = dict(run_id=args.run_id, configs=args.configs, tiers=sorted(tiers), seed=SEED,
                    items=[i["item"] for i in items if i["tier"] in tiers])
    with open(os.path.join(run, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, indent=2)
    print(f"{os.path.relpath(run, ROOT)}: {len(manifest['items'])} item(s) "
          f"× {len(args.configs)} config(s) = {len(manifest['items']) * len(args.configs)} translator dispatches")
    for cfg in args.configs:
        p = os.path.join(EVALS, "configs", f"{cfg}.md")
        if not os.path.exists(p):
            print(f"  ⚠ missing config overlay: {os.path.relpath(p, ROOT)}")
    return 0


def run_items(run_id):
    run = os.path.join(RUNS, run_id)
    man = json.load(open(os.path.join(run, "manifest.json"), encoding="utf-8"))
    by_item = {i["item"]: i for i in load_set()}
    return run, man, [by_item[k] for k in man["items"] if k in by_item]


def cmd_prompts(args):
    run, man, items = run_items(args.run_id)
    cfg = args.config
    overlay = os.path.relpath(os.path.join(EVALS, "configs", f"{cfg}.md"), ROOT)
    for it in items:
        out = os.path.relpath(os.path.join(run, cfg, f"{it['item']}.md"), ROOT)
        scope = ("the whole chapter" if it["tier"] == "confirm"
                 else f"raw lines {it['start']}–{it['end']} ONLY")
        print(f"\n----- {it['item']} ({it['tier']}) -----")
        print(f"""Translate one Re:Zero passage, Japanese → English, to professional standard.

Raw: `{it['raw']}`
Scope: {scope}
Write to: `{out}` (body only — no `# ` heading, no commentary, no notes)

Read first, in this order: `TRANSLATING.md` (your rules — follow all of them; THE
PROFESSIONAL CORE is the headline), then `{overlay}` — a rules overlay for this run
which OVERRIDES `TRANSLATING.md` wherever the two differ. Then `GLOSSARY.md`, the
section glossary for this chapter, and `REZERO_KNOWLEDGE_BASE.md`.

Run `python3 chapter_packet.py {it['raw']}` before writing anything; its counts are
binding. Read the whole raw for context, then translate only the scope above.

This is an eval candidate, not a final. Do not create, touch, or record anything in
`final_chapters/`, `reviews/`, or any glossary. Write exactly one file.

Reply with at most 4 lines:
1. done | blocked (+ why)
2. paragraphs in/out, wordless beats in/out, counted runs (`<JP token> ×N → "<English>"`)
3. any ambiguity you resolved and how (or "none")
4. anything you would have logged as a glossary proposal (or "none")""")
    return 0


# --------------------------------------------------------------------------- structure

def para_blocks(text):
    """English paragraph blocks: blank-line separated, `***` dividers excluded."""
    blocks = [b.strip() for b in re.split(r"\n\s*\n", text.strip()) if b.strip()]
    return [b for b in blocks if b.strip() != "***"]


def en_beats(text):
    """English wordless beats: a paragraph that is a quoted run of em dashes only."""
    out = []
    for b in para_blocks(text):
        m = re.fullmatch(r"[“\"](—+)[”\"]", b.strip())
        if m:
            out.append(len(m.group(1)))
    return out


def jp_beats(pairs):
    """Raw wordless beats, as dash counts, normalised to em dashes (each ―― = two)."""
    out = []
    for _, ln in pairs:
        m = QUOTE_LINE.match(ln.strip())
        if m and DASH_OPEN.match(m.group(1)) and WORDLESS.match(m.group(1)):
            out.append(len(re.findall(r"[―ー—–─]", m.group(1))))
    return out


def score_structure(item, cand_path):
    """Every quantity here is exact. Nothing on this axis is a judgment call."""
    raw = os.path.join(ROOT, item["raw"])
    pairs = raw_lines(raw)
    if item["tier"] != "confirm":
        pairs = [(i, ln) for i, ln in pairs if item["start"] <= i <= item["end"]]
    text = open(cand_path, encoding="utf-8").read()

    jp_paras = body_lines(pairs)
    en_paras = para_blocks(text)
    jp_div = sum(1 for _, ln in pairs if is_divider(ln))
    en_div = text.count("\n***")
    jb, eb = jp_beats(pairs), en_beats(text)
    jp_chars = sum(jp_count(ln) for _, ln in pairs)

    checks = {
        "paragraphs": (len(jp_paras), len(en_paras)),
        "dividers": (jp_div, en_div),
        "wordless_beats": (len(jb), len(eb)),
        "beat_dashes": (jb, eb),
    }
    fails = [k for k, (a, b) in checks.items() if a != b]

    # Withheld names: for each katakana name live in the passage, the raw line that first
    # supplies it, mapped to the English paragraph index it should not precede (TR-6).
    names = {}
    for idx, (_, ln) in enumerate(jp_paras):
        for m in KATAKANA_NAME.finditer(ln):
            names.setdefault(m.group(0), idx)

    ratio = round(nonspace(text) / jp_chars, 2) if jp_chars else 0.0
    return dict(item=item["item"], tier=item["tier"], checks=checks, fails=fails,
                ratio=ratio, jp_chars=jp_chars, name_first_supply=names)


def cmd_structure(args):
    run, man, items = run_items(args.run_id)
    results = {}
    for cfg in man["configs"]:
        rows = []
        for it in items:
            p = os.path.join(run, cfg, f"{it['item']}.md")
            if not os.path.exists(p):
                continue
            rows.append(score_structure(it, p))
        results[cfg] = rows
        clean = sum(1 for r in rows if not r["fails"])
        print(f"{cfg}: {clean}/{len(rows)} structurally exact")
        for r in rows:
            if r["fails"]:
                detail = "; ".join(f"{k} {r['checks'][k][0]}→{r['checks'][k][1]}" for k in r["fails"])
                print(f"  ✗ {r['item']}: {detail}")
    out = os.path.join(run, "_scores", "structure.json")
    with open(out, "w", encoding="utf-8") as fh:
        json.dump(results, fh, indent=2, ensure_ascii=False)
    print(f"wrote {os.path.relpath(out, ROOT)}")
    return 0


# --------------------------------------------------------------------------- report

def load_scorecard(run, name):
    p = os.path.join(run, "_scores", name)
    return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else None


def cmd_report(args):
    run, man, items = run_items(args.run_id)
    structure = load_scorecard(run, "structure.json") or {}
    accuracy = load_scorecard(run, "accuracy.json") or {}
    reader = load_scorecard(run, "reader.json") or {}
    prose = load_scorecard(run, "prose.json") or {}

    tiers = {i["item"]: i["tier"] for i in items}
    print(f"# eval run — {man['run_id']}\n")
    print("Accept decisions are made on the **heldout** tier only (evals/README.md).\n")
    hdr = f"| {'config':<20} | tier | S exact | A unlicensed | A dropped | R stumbles | P wins |"
    print(hdr)
    print("|" + "-" * (len(hdr) - 2) + "|")
    for cfg in man["configs"]:
        for tier in ("heldout", "contested", "confirm"):
            keys = [k for k, t in tiers.items() if t == tier]
            if not keys:
                continue
            srows = [r for r in structure.get(cfg, []) if r["item"] in keys]
            if not srows and tier != "heldout":
                continue
            s = f"{sum(1 for r in srows if not r['fails'])}/{len(srows)}"
            a = accuracy.get(cfg, {})
            unl = sum(v.get("unlicensed", 0) for k, v in a.items() if k in keys) or "—"
            drp = sum(v.get("dropped", 0) for k, v in a.items() if k in keys) or "—"
            rd = reader.get(cfg, {})
            stm = sum(v.get("stumbles", 0) for k, v in rd.items() if k in keys) or "—"
            pw = sum(prose.get(cfg, {}).get(k, 0) for k in keys) or "—"
            print(f"| {cfg:<20} | {tier[:9]:<4} | {s:>7} | {str(unl):>12} | {str(drp):>9} "
                  f"| {str(stm):>10} | {str(pw):>6} |")
    missing = [n for n in ("accuracy.json", "reader.json", "prose.json")
               if not load_scorecard(run, n)]
    if missing:
        print(f"\n⚠ agent scorecards not yet collected: {', '.join(missing)}")
        print("  A verdict on prose or readability without them is taste, not measurement.")
    return 0


# --------------------------------------------------------------- v2: blind + instruments
# Wave-1 defects fixed here (see evals/CHANGELOG.md R0):
#   - instrument dispatch prompts are generated, never hand-written, so the output schema
#     (item/verdict/reason/confidence) cannot drift per dispatch;
#   - blinding (labels, judge order-shuffles) is owned by this script, deterministic on the
#     frozen seed, and the key is written OUTSIDE the repo so no instrument can find it;
#   - the C axis runs check_render on a temp copy with a synthetic heading, so body-only
#     candidates stop hard-failing;
#   - gate checks: declared repetition contracts and withheld-name first-use.

import itertools
import shutil
import subprocess
import tempfile


def _prand(*keys):
    return hashlib.sha256(":".join(str(k) for k in keys).encode()).hexdigest()


def candidates(run, man):
    out = {}
    for cfg in man["configs"]:
        d = os.path.join(run, cfg)
        if not os.path.isdir(d):
            continue
        for f in os.listdir(d):
            if f.endswith(".md"):
                out[(cfg, f[:-3])] = os.path.join(d, f)
    return out


def cmd_blind(args):
    run, man, items = run_items(args.run_id)
    cands = candidates(run, man)
    blind_dir = os.path.join(run, "_blind")
    os.makedirs(blind_dir, exist_ok=True)
    key = {"single": {}, "pairs": {}}
    if os.path.exists(args.key_out):          # merge: never re-label an already-blinded file
        key = json.load(open(args.key_out, encoding="utf-8"))
    have = {(m["config"], m["item"]) for m in key["single"].values()}
    used = set(key["single"])
    for (cfg, item), path in sorted(cands.items()):
        if (cfg, item) in have:
            continue
        h = int(_prand(SEED, args.run_id, cfg, item)[:8], 16)
        label = f"X{h % 1000:03d}"
        while label in used:
            h += 1
            label = f"X{h % 1000:03d}"
        used.add(label)
        key["single"][label] = {"config": cfg, "item": item}
        shutil.copyfile(path, os.path.join(blind_dir, label + ".md"))
    by_item = {}
    for label, meta in key["single"].items():
        by_item.setdefault(meta["item"], {})[meta["config"]] = label
    for item, cfgs in sorted(by_item.items()):
        for c1, c2 in itertools.combinations(sorted(cfgs), 2):
            pid = item if len(cfgs) == 2 else f"{item}~{c1}~{c2}"
            for j in range(1, args.judges + 1):
                slot = f"{pid}-J{j}"
                if slot in key["pairs"]:
                    continue
                flip = int(_prand(SEED, args.run_id, item, c1, c2, j)[:8], 16) % 2
                a, b = (c1, c2) if flip == 0 else (c2, c1)
                key["pairs"][slot] = {"A": a, "B": b}
    with open(args.key_out, "w", encoding="utf-8") as fh:
        json.dump(key, fh, indent=2)
    dig_dir = os.path.join(run, "_digest")
    os.makedirs(dig_dir, exist_ok=True)
    for it in items:
        outp = os.path.join(dig_dir, it["item"] + ".md")
        if not os.path.exists(outp):
            r = subprocess.run([sys.executable, os.path.join(ROOT, "style_digest.py"),
                                os.path.join(ROOT, it["raw"])], capture_output=True, text=True)
            open(outp, "w", encoding="utf-8").write(r.stdout)
    print(f"{len(key['single'])} blinded candidate(s), {len(key['pairs'])} judge slot(s); "
          f"key -> {args.key_out} (outside the repo; do not read it back into a session that "
          f"dispatches instruments)")
    return 0


def _label_index(key):
    by_item = {}
    for label, meta in key["single"].items():
        by_item.setdefault(meta["item"], {})[meta["config"]] = label
    return by_item


def cmd_instruments(args):
    run, man, items = run_items(args.run_id)
    rel = lambda p: os.path.relpath(p, ROOT)
    gloss_run = args.gloss_from or args.run_id
    gloss_dir = os.path.join(RUNS, gloss_run, "_gloss")

    if args.kind == "gloss":
        os.makedirs(gloss_dir, exist_ok=True)
        n = 0
        for it in items:
            outp = os.path.join(gloss_dir, it["item"] + ".md")
            if os.path.exists(outp):
                continue
            scope = ("the whole chapter" if it["tier"] == "confirm"
                     else f"raw lines {it['start']}–{it['end']} ONLY")
            n += 1
            print(f"\n----- gloss:{it['item']} -----")
            print(f"""Read `evals/instruments/gloss.md` and follow it exactly.
Raw: `{it['raw']}` — scope: {scope}.
Write the gloss to: `{rel(outp)}`. Create no other file, read no other file
(no glossary, no knowledge base, no English anything).""")
        if not n:
            print("(all glosses present)")
        return 0

    key = json.load(open(args.key, encoding="utf-8"))
    by_item = _label_index(key)
    run_labels = {l for l, m in key["single"].items()
                  if m["item"] in {i["item"] for i in items}
                  and m["config"] in man["configs"]}

    if args.kind == "inventory":
        for label in sorted(run_labels):
            meta = key["single"][label]
            outp = rel(os.path.join(run, "_scores", "inventory", label + ".json"))
            if os.path.exists(os.path.join(ROOT, outp)):
                continue
            print(f"\n----- inventory:{label} -----")
            print(f"""Read `evals/instruments/inventory.md` and follow it exactly.
Gloss: `{rel(os.path.join(gloss_dir, meta['item'] + '.md'))}`
Candidate (label `{label}`): `{rel(os.path.join(run, '_blind', label + '.md'))}`
Item id: `{meta['item']}`.
Write your JSON to: `{outp}` with exactly these keys:
{{"item", "candidate", "unlicensed", "dropped", "inverted", "notes", "confidence"}}
where confidence is "clear" | "slight" for the finding set overall. Read no other file.""")
    elif args.kind == "reader":
        for label in sorted(run_labels):
            meta = key["single"][label]
            outp = rel(os.path.join(run, "_scores", "reader", label + ".json"))
            if os.path.exists(os.path.join(ROOT, outp)):
                continue
            print(f"\n----- reader:{label} -----")
            print(f"""Read `evals/instruments/reader.md` and follow it exactly.
Passage (label `{label}`): `{rel(os.path.join(run, '_blind', label + '.md'))}`
Style digest: `{rel(os.path.join(run, '_digest', meta['item'] + '.md'))}`
Item id: `{meta['item']}`.
Write your JSON to: `{outp}` with exactly these keys:
{{"item", "candidate", "stumbles", "unplaced_speakers", "two_way_parses", "findings"}}.
Read no other file.""")
    elif args.kind == "judge":
        for slot, mapping in sorted(key["pairs"].items()):
            pid, jt = slot.rsplit("-J", 1)
            item = pid.split("~")[0]
            if item not in by_item:
                continue
            if not {mapping["A"], mapping["B"]} <= set(by_item[item]):
                continue
            if item not in {i["item"] for i in items}:
                continue
            outp = rel(os.path.join(run, "_scores", "judge", slot + ".json"))
            if os.path.exists(os.path.join(ROOT, outp)):
                continue
            fa = rel(os.path.join(run, "_blind", by_item[item][mapping["A"]] + ".md"))
            fb = rel(os.path.join(run, "_blind", by_item[item][mapping["B"]] + ".md"))
            print(f"\n----- judge:{slot} -----")
            print(f"""Read `evals/instruments/judge.md` and follow it exactly.
Passage A: `{fa}`
Passage B: `{fb}`
Read A first, then B, in that order. Item id: `{slot}`.
Write your JSON to: `{outp}` with exactly these keys:
{{"item", "verdict", "reason", "confidence"}} — verdict is "A" | "B" | "tie",
confidence is "clear" | "slight". Read no other file.""")
    return 0


def cmd_aggregate(args):
    run, man, items = run_items(args.run_id)
    key = json.load(open(args.key, encoding="utf-8"))
    item_set = {i["item"] for i in items}
    acc, rd = {}, {}
    for label, meta in key["single"].items():
        cfg, item = meta["config"], meta["item"]
        if item not in item_set or cfg not in man["configs"]:
            continue
        p = os.path.join(run, "_scores", "inventory", label + ".json")
        if os.path.exists(p):
            j = json.load(open(p, encoding="utf-8"))
            acc.setdefault(cfg, {})[item] = {
                "unlicensed": j.get("unlicensed", 0), "dropped": j.get("dropped", 0),
                "inverted": j.get("inverted", 0), "notes": j.get("notes", [])}
        p = os.path.join(run, "_scores", "reader", label + ".json")
        if os.path.exists(p):
            j = json.load(open(p, encoding="utf-8"))
            rd.setdefault(cfg, {})[item] = {
                "stumbles": j.get("stumbles", 0),
                "unplaced_speakers": j.get("unplaced_speakers", 0),
                "two_way_parses": j.get("two_way_parses", 0),
                "findings": j.get("findings", [])}
    prose, detail = {}, []
    for slot, mapping in sorted(key["pairs"].items()):
        pid = slot.rsplit("-J", 1)[0]
        item = pid.split("~")[0]
        if item not in item_set:
            continue
        p = os.path.join(run, "_scores", "judge", slot + ".json")
        if not os.path.exists(p):
            continue
        j = json.load(open(p, encoding="utf-8"))
        v = j.get("verdict", j.get("choice", "tie"))
        win = mapping.get(v) if v in ("A", "B") else None
        if win:
            prose.setdefault(win, {})[item] = prose.setdefault(win, {}).get(item, 0) + 1
        detail.append(dict(slot=slot, winner=win or "tie",
                           confidence=j.get("confidence", "?")))
    for name, obj in (("accuracy.json", acc), ("reader.json", rd), ("prose.json", prose),
                      ("prose_detail.json", detail)):
        with open(os.path.join(run, "_scores", name), "w", encoding="utf-8") as fh:
            json.dump(obj, fh, indent=2, ensure_ascii=False)
    print(f"aggregated: accuracy {sum(len(v) for v in acc.values())} cards, "
          f"reader {sum(len(v) for v in rd.values())} cards, "
          f"judge {len(detail)} verdicts ({sum(1 for d in detail if d['winner'] == 'tie')} ties)")
    per_item = {}
    for d in detail:
        it = d["slot"].rsplit("-J", 1)[0]
        per_item.setdefault(it, []).append(d["winner"])
    for it, ws in sorted(per_item.items()):
        print(f"  {it}: " + ", ".join(ws))
    return 0


def cmd_render(args):
    """C axis: check_render over candidates via a temp copy with a synthetic heading."""
    from check_render import check
    run, man, items = run_items(args.run_id)
    by_item = {i["item"]: i for i in items}
    results = {}
    for cfg in man["configs"]:
        results[cfg] = {}
        for it in items:
            p = os.path.join(run, cfg, f"{it['item']}.md")
            if not os.path.exists(p):
                continue
            body = open(p, encoding="utf-8").read()
            with tempfile.TemporaryDirectory() as td:
                tmp = os.path.join(td, "arc99_ch999_final.md")
                open(tmp, "w", encoding="utf-8").write("# Chapter 999 — Eval Candidate\n\n" + body)
                fails, warns = check(tmp)
            warns = [w for w in warns if "no matching raw" not in w]
            results[cfg][it["item"]] = {"fails": fails, "warns": warns}
        nf = sum(len(v["fails"]) for v in results[cfg].values())
        nw = sum(len(v["warns"]) for v in results[cfg].values())
        print(f"{cfg}: {nf} render fail(s), {nw} warn(s) across {len(results[cfg])} candidate(s)")
    out = os.path.join(run, "_scores", "render.json")
    with open(out, "w", encoding="utf-8") as fh:
        json.dump(results, fh, indent=2, ensure_ascii=False)
    print(f"wrote {os.path.relpath(out, ROOT)}")
    return 0


def glossary_en_map():
    """Best-effort JP name -> settled English from `カタカナ → **English**` binding lines."""
    pat = re.compile(r"([ァ-ヶー・]{2,})[^\n→]{0,8}→\s*\*{0,2}([A-Za-z][A-Za-z' .-]{1,30}?)\*{0,2}(?=[,，。;（(\n]|$)",
                     re.M)
    out = {}
    paths = [os.path.join(ROOT, "GLOSSARY.md"), os.path.join(ROOT, "REZERO_KNOWLEDGE_BASE.md")]
    gdir = os.path.join(ROOT, "glossary")
    if os.path.isdir(gdir):
        paths += [os.path.join(gdir, f) for f in sorted(os.listdir(gdir)) if f.endswith(".md")]
    for p in paths:
        if not os.path.exists(p):
            continue
        for m in pat.finditer(open(p, encoding="utf-8").read()):
            out.setdefault(m.group(1), m.group(2).strip())
    return out


def cmd_gates(args):
    """Withheld-name first-use + declared repetition contracts, per candidate."""
    run, man, items = run_items(args.run_id)
    en_map = glossary_en_map()
    by_item = {i["item"]: i for i in items}
    decls = json.load(open(args.decl, encoding="utf-8")) if args.decl else []
    results = {}
    for (cfg, item), path in sorted(candidates(run, man).items()):
        it = by_item.get(item)
        if not it:
            continue
        text = open(path, encoding="utf-8").read()
        en_paras = para_blocks(text)
        s = score_structure(it, path)
        findings, unmapped = [], []
        for jp_name, first_idx in s["name_first_supply"].items():
            if first_idx == 0:
                continue                      # supplied from the passage's first paragraph
            en = en_map.get(jp_name)
            if not en:
                unmapped.append(jp_name)
                continue
            hit = next((k for k, b in enumerate(en_paras)
                        if re.search(rf"\b{re.escape(en)}\b", b, re.I)), None)
            if hit is not None and hit < first_idx:
                findings.append(f"withheld-name: '{en}' first used in EN paragraph {hit}, "
                                f"raw first supplies it at paragraph {first_idx}")
        runs_report = []
        for d in decls:
            if d.get("item") != item or d.get("config") != cfg:
                continue
            pairs = slice_range(os.path.join(ROOT, it["raw"]), d["line_lo"], d["line_hi"])
            jp_n = sum(ln.count(d["token"]) for _, ln in pairs)
            en_n = len(re.findall(re.escape(d["english"]), text, re.I))
            ok = jp_n == d["n"] == en_n
            runs_report.append(dict(token=d["token"], declared=d["n"], jp=jp_n, en=en_n,
                                    english=d["english"], ok=ok))
            if not ok:
                findings.append(f"repetition-contract: {d['token']} declared ×{d['n']}, "
                                f"raw has {jp_n}, English '{d['english']}' has {en_n}")
        results.setdefault(cfg, {})[item] = dict(findings=findings, unmapped_names=unmapped,
                                                 runs=runs_report)
    out = os.path.join(run, "_scores", "gates.json")
    with open(out, "w", encoding="utf-8") as fh:
        json.dump(results, fh, indent=2, ensure_ascii=False)
    total = sum(len(v["findings"]) for cfg in results.values() for v in cfg.values())
    print(f"{total} gate finding(s); wrote {os.path.relpath(out, ROOT)}")
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)

    p = sub.add_parser("blind", help="blind-label candidates, shuffle judge orders")
    p.add_argument("run_id")
    p.add_argument("--key-out", required=True, help="key JSON path OUTSIDE the repo")
    p.add_argument("--judges", type=int, default=3)
    p.set_defaults(fn=cmd_blind)

    p = sub.add_parser("instruments", help="emit generated instrument dispatch prompts")
    p.add_argument("run_id")
    p.add_argument("kind", choices=["gloss", "inventory", "reader", "judge"])
    p.add_argument("--key", help="blind key path (not needed for gloss)")
    p.add_argument("--gloss-from", help="reuse another run's _gloss dir")
    p.set_defaults(fn=cmd_instruments)

    p = sub.add_parser("aggregate", help="decode blind key, build scorecards")
    p.add_argument("run_id")
    p.add_argument("--key", required=True)
    p.set_defaults(fn=cmd_aggregate)

    p = sub.add_parser("render", help="C axis: check_render on candidates (synthetic heading)")
    p.add_argument("run_id")
    p.set_defaults(fn=cmd_render)

    p = sub.add_parser("gates", help="withheld-name + repetition-contract gate checks")
    p.add_argument("run_id")
    p.add_argument("--decl", help="declarations JSON from translator reports")
    p.set_defaults(fn=cmd_gates)

    p = sub.add_parser("sample", help="draw the frozen eval set")
    p.add_argument("-n", type=int, default=8, help="held-out passages (default 8)")
    p.add_argument("--confirm", type=int, default=2, help="confirm chapters (default 2)")
    p.set_defaults(fn=cmd_sample)

    p = sub.add_parser("new", help="scaffold a run")
    p.add_argument("run_id")
    p.add_argument("configs", nargs="+")
    p.add_argument("--tiers", default="heldout,contested")
    p.set_defaults(fn=cmd_new)

    p = sub.add_parser("prompts", help="emit dispatch prompts for one config")
    p.add_argument("run_id")
    p.add_argument("config")
    p.set_defaults(fn=cmd_prompts)

    p = sub.add_parser("structure", help="mechanical structure scoring")
    p.add_argument("run_id")
    p.set_defaults(fn=cmd_structure)

    p = sub.add_parser("report", help="aggregate the run")
    p.add_argument("run_id")
    p.set_defaults(fn=cmd_report)

    args = ap.parse_args()
    return args.fn(args)


if __name__ == "__main__":
    sys.exit(main())
