#!/usr/bin/env python3
"""Draft Dialogue Attribution labels for finished chapters: two Haiku passes, then Opus low settles.

  python3 tools/label_speakers.py arc7            # or chapter ids: arc07_ch023 arc07_ch054b
  python3 tools/label_speakers.py if              # every IF route, or one: if_wrath
  python3 tools/label_speakers.py arc7 --recheck  # after drafting: Opus rereads the suspect lines
  python3 tools/label_speakers.py arc7 --report   # counts and lines to read, no model calls

Opus sees excerpts only: every line where the passes differ, and every "entrance" line, where the
labelled speaker has not spoken recently, so that a voice heard before the narration identifies it
stays "???". Results go to translations/work/speaker-labels/run/ (git-ignored) and are never
published here; `dialogue_speaker_map.py write` does that after they are checked. Finished steps
are kept, so a stopped run resumes. Stops at STOP (default 0.50) of the five-hour Claude window.
An IF route is several chapters long, so it goes scene group by scene group, in order.
Evidence: evals/studies/2026-12-26-speaker-labels/REPORT.md.
"""
import collections, glob, json, os, re, subprocess, sys, tempfile, threading, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import dialogue_speaker_map as D
import label_voices

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(os.environ.get("LABEL_OUT", ROOT / "translations/work/speaker-labels/run"))
PROMPTS = (ROOT / "tools/label_speakers_prompts.md").read_text(encoding="utf-8")
RULES, READ, SETTLE, RECHECK, NOTES = (part.strip() for part in re.split(r"^# .*$", PROMPTS, flags=re.M)[1:])
NOTES = dict(line.split(": ", 1) for line in NOTES.splitlines() if line.startswith("if_"))
STOP, RECENT, PIECE = float(os.environ.get("STOP", "0.50")), 12, 90
lock, state = threading.Lock(), dict(use=0.0, cost=0.0, stop=None, bad=0)


def final(c): return ROOT / f"final_if_routes/{c}_final.md" if c.startswith("if_") else ROOT / f"final_chapters/arc_{int(c[3:5])}/{c}_final.md"
def paras(path): return D.paragraphs(D.body_text(path.read_text(encoding="utf-8")))


def load(c):
    raw = (ROOT / (f"raws_jp/if/{c}_jp.md" if c.startswith("if_") else f"raws_jp/arc_{int(c[3:5])}/{c}_jp.md")).read_text(encoding="utf-8")
    en, jp = paras(final(c)), [x.strip() for x in raw.splitlines() if x.strip()][1:]
    if len(en) != len(jp): raise SystemExit(f"{c}: {len(en)} English and {len(jp)} Japanese paragraphs")
    return en, jp, [k for k, e in enumerate(en) if D.is_dialogue(e)]


def before(c):
    """The previous chapter on the same A/B path, or the route's earlier part."""
    if c.startswith("if_"): return final(c[:-2]) if c.endswith("_2") else None
    n, b = int(c[8:11]) - 1, c[11:]
    return next((p for s in (b, "") if (p := final(f"{c[:8]}{n:03d}{s}")).exists()), None)


def pieces(c, en):
    """Paragraph ranges for one call each: a whole chapter, or an IF route cut at scene breaks after PIECE lines."""
    cuts, count = [0], 0
    for k, e in enumerate(en):
        if c.startswith("if_") and count >= PIECE and re.fullmatch(r"[*\s]{3,}", e): cuts.append(k); count = 0
        count += D.is_dialogue(e)
    if len(cuts) > 1 and count < PIECE // 3: cuts.pop()
    return list(zip(cuts, cuts[1:] + [len(en)]))


def note(c): return f"\n\nAbout this story: {NOTES[c]}" if c in NOTES else ""


def ask(model, effort, system, text, count, partial=False):
    """One tool-free call. Returns {number: label}, or None. With partial, some numbers may be missing."""
    for _ in range(2):
        if state["stop"]: return None
        with tempfile.TemporaryDirectory() as cwd:
            try:
                out = subprocess.run(["claude", "-p", "--model", model, "--effort", effort, "--tools", "", "--strict-mcp-config", "--setting-sources", "",
                    "--disable-slash-commands", "--no-session-persistence", "--output-format", "stream-json", "--verbose", "--system-prompt", system],
                    input=text, capture_output=True, text=True, cwd=cwd, timeout=400).stdout
            except subprocess.TimeoutExpired: continue
        result = {}
        for line in out.splitlines():
            try: d = json.loads(line)
            except ValueError: continue
            if d.get("type") == "result": result = d
            if d.get("type") == "rate_limit_event":
                info = d["rate_limit_info"]; use = info.get("unifiedWindows", {}).get("five_hour", {}).get("utilization", 0)
                with lock:
                    state["use"] = max(state["use"], use)
                    if state["use"] >= STOP or info.get("status") not in ("allowed", "allowed_warning"): state["stop"] = f"session at {use:.0%}, {info.get('status')}"
        with lock: state["cost"] += result.get("total_cost_usd", 0)
        try:
            t = result["result"]; labels = {int(k): v for k, v in json.loads(t[t.index("{"): t.rindex("}") + 1]).items()}
            if (set(labels) <= set(count) if partial else set(labels) == set(count)) and not any(D.label_problem(v) for v in labels.values()): return labels
        except (KeyError, ValueError, AttributeError): pass
    with lock:
        state["bad"] += 1
        if state["bad"] >= 5: state["stop"] = state["stop"] or "5 failed calls"
    return None


def one_pass(c, name):
    dst = OUT / f"{c}.{name}.json"
    if dst.exists(): return json.loads(dst.read_text())
    en, jp, ix = load(c); prev = before(c); number = {k: n for n, k in enumerate(ix, 1)}
    labels = []
    for lo, hi in pieces(c, en):
        tail = en[max(0, lo - 12):lo] if lo else paras(prev)[-12:] if prev else []
        text = ["END OF THE PREVIOUS CHAPTER (context only)", *tail]
        if labels: text.append("Labels used so far: " + ", ".join(x for x, _ in collections.Counter(labels).most_common()))
        text += ["CHAPTER"] + [f"[D{number[k]}] {en[k]}\nJP: {jp[k]}" if k in number else en[k] for k in range(lo, hi)]
        ask_for = [number[k] for k in ix if lo <= k < hi]
        if not ask_for: continue
        got = ask("haiku", "medium", READ + "\n\n" + RULES + note(c), "\n\n".join(text), ask_for)
        if got is None: return None
        labels += [got[n] for n in ask_for]
    dst.write_text(json.dumps(labels, ensure_ascii=False)); return labels


def entrances(c, labels, ix, en):
    """Lines whose labelled speaker has not spoken in this scene's last RECENT dialogue lines."""
    found = []
    for n, k in enumerate(ix):
        scene = max((j for j in range(k) if re.fullmatch(r"[*\s]{3,}", en[j])), default=-1)
        recent = [labels[m] for m in range(max(0, n - RECENT), n) if ix[m] > scene]
        if labels[n] != "???" and labels[n] not in recent: found.append(n)
    return found


def settle(c, a, b):
    dst = OUT / f"{c}.settled.json"
    en, jp, ix = load(c); differ = {n for n in range(len(ix)) if a[n] != b[n]}
    if dst.exists(): return json.loads(dst.read_text())
    asked = sorted(differ | set(entrances(c, a, ix, en))); final_labels = list(a); number = {k: n for n, k in enumerate(ix)}
    for lo, hi in pieces(c, en):
        ask_for = [n for n in asked if lo <= ix[n] < hi]
        if not ask_for: continue
        want = sorted({k for n in ask_for for k in range(max(0, ix[n] - 8), min(len(en), ix[n] + 6))})
        used = collections.Counter(x for n, k in enumerate(ix) if k < hi for x in ([final_labels[n]] if k < lo else [a[n], b[n]]))
        text, last = ["Labels used in the chapter: " + ", ".join(x for x, _ in used.most_common())], None
        for k in want:
            if last is not None and k != last + 1: text.append("[…]")
            last = k; n = number.get(k)
            if n is None: text.append(en[k])
            elif n in ask_for: text.append(f"[D{n + 1} ? {' / '.join(dict.fromkeys((a[n], b[n])))}] {en[k]}\nJP: {jp[k]}")
            else: text.append(f"[{final_labels[n]}] {en[k]}")
        got = ask("opus", "low", SETTLE + "\n\n" + RULES + note(c), "\n\n".join(text), [n + 1 for n in ask_for])
        if got is None: return None
        for n in ask_for: final_labels[n] = got[n + 1]
    data = dict(sha=D.hashlib.sha256(final(c).read_bytes()).hexdigest(), labels=final_labels, asked=[n + 1 for n in asked], differ=[n + 1 for n in sorted(differ)])
    dst.write_text(json.dumps(data, ensure_ascii=False)); return data


def chapter(c):
    with ThreadPoolExecutor(2) as ex: a, b = ex.map(lambda name: one_pass(c, name), "ab")
    done = settle(c, a, b) if a and b else None
    with lock: print(c, "FAILED" if done is None else f"{len(done['labels'])} lines, {len(done['differ'])} differed, {len(done['asked'])} settled, {done['labels'].count('???')} ???", f"| session {state['use']:.0%} list ${state['cost']:.2f}", flush=True)


def recheck(c, chapter_data, flags):
    """Opus rereads the exchange around each suspect line; its changes are applied and listed in the settled file."""
    en, jp, ix, labels = chapter_data; new = list(labels); changed = []
    for lo, hi in pieces(c, en):
        here = {n: why for n, why in flags.items() if lo <= ix[n] < hi}
        if not here: continue
        lines = {m for n in here for m in range(max(0, n - 7), min(len(ix), n + 7))}; number = {k: n for n, k in enumerate(ix)}
        want = sorted({k for n in lines for k in range(max(0, ix[n] - 2), min(len(en), ix[n] + 3)) if min(abs(ix[n] - ix[f]) for f in here) < 25})
        text, last = [], None
        for k in want:
            if last is not None and k != last + 1: text.append("[…]")
            last = k; n = number.get(k)
            text.append(en[k] if n is None else f"[D{n + 1} {labels[n]}{' ! ' + here[n] if n in here else ''}] {en[k]}\nJP: {jp[k]}")
        got = ask("opus", "low", RECHECK + "\n\n" + RULES + note(c), "\n\n".join(text), [number[k] + 1 for k in want if k in number], partial=True)
        if got is None: return
        for n, label in got.items():
            if label != labels[n - 1]: new[n - 1] = label; changed.append([n, labels[n - 1], label])
    dst = OUT / f"{c}.settled.json"; data = json.loads(dst.read_text())
    data.update(labels=new, rechecked=data.get("rechecked", []) + sorted(changed), seen=sorted({*data.get("seen", []), *(n + 1 for n in flags)})); dst.write_text(json.dumps(data, ensure_ascii=False))
    with lock: print(c, f"{len(flags)} suspect, {len(changed)} changed", sorted(changed), f"| session {state['use']:.0%} list ${state['cost']:.2f}", flush=True)


def main():
    args = [x for x in sys.argv[1:] if not x.startswith("--")]; ids = []
    for x in args:
        if x == "if": ids += [p.name[:-9] for p in sorted((ROOT / "final_if_routes").glob("if_*_final.md"))]; continue
        ids += [Path(p).name[:-9] for p in sorted(glob.glob(str(ROOT / f"final_chapters/arc_{x[3:]}/arc*_final.md")))] if re.fullmatch(r"arc\d+", x) else [x]
    ids = [c for c in ids if load(c)[2]]; OUT.mkdir(parents=True, exist_ok=True)
    if "--recheck" in sys.argv:
        groups = collections.defaultdict(dict)
        for c in ids: groups[c if c.startswith("if_") else c[:5]][c] = json.loads((OUT / f"{c}.settled.json").read_text())
        jobs = []
        for group in groups.values():
            chapters = {c: (*load(c), d["labels"]) for c, d in group.items()}; flags = label_voices.suspects(chapters)
            for c, d in group.items():  # a second run reads only lines not read before
                if fresh := {n: why for n, why in flags[c].items() if n + 1 not in d.get("seen", [])}: jobs.append((c, chapters[c], fresh))
        with ThreadPoolExecutor(int(os.environ.get("N", "5"))) as ex: list(ex.map(lambda job: recheck(*job), jobs))
        print(f"END session {state['use']:.0%} list ${state['cost']:.2f} stop={state['stop']}")
    elif "--report" not in sys.argv:
        start = time.time()
        with ThreadPoolExecutor(int(os.environ.get("N", "5"))) as ex: list(ex.map(chapter, [c for c in ids if not (OUT / f"{c}.settled.json").exists()]))
        print(f"END {time.time() - start:.0f}s session {state['use']:.0%} list ${state['cost']:.2f} stop={state['stop']}")
    done = {c: json.loads((OUT / f"{c}.settled.json").read_text()) for c in ids if (OUT / f"{c}.settled.json").exists()}
    print(f"{len(done)}/{len(ids)} chapters, {sum(len(d['labels']) for d in done.values())} lines, {sum(len(d['differ']) for d in done.values())} differed, {sum(len(d['asked']) for d in done.values())} settled, {sum(d['labels'].count('???') for d in done.values())} ???")


if __name__ == "__main__":
    main()
