#!/usr/bin/env python3
"""Draft Dialogue Attribution labels for finished chapters: two Haiku passes, then Opus low settles.

  python3 tools/label_speakers.py arc7            # or chapter ids: arc07_ch023 arc07_ch054b
  python3 tools/label_speakers.py arc7 --report   # counts and lines to read, no model calls

Opus sees excerpts only: every line where the passes differ, and every "entrance" line, where the
labelled speaker has not spoken recently, so that a voice heard before the narration identifies it
stays "???". Results go to translations/work/speaker-labels/run/ (git-ignored) and are never
published here; `dialogue_speaker_map.py write` does that after they are checked. Finished steps
are kept, so a stopped run resumes. Stops at STOP (default 0.50) of the five-hour Claude window.
Evidence: evals/studies/2026-12-26-speaker-labels/REPORT.md.
"""
import collections, glob, json, os, re, subprocess, sys, tempfile, threading, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import dialogue_speaker_map as D

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(os.environ.get("LABEL_OUT", ROOT / "translations/work/speaker-labels/run"))
PROMPTS = (ROOT / "tools/label_speakers_prompts.md").read_text(encoding="utf-8")
RULES, READ, SETTLE = (part.strip() for part in re.split(r"^# .*$", PROMPTS, flags=re.M)[1:])
STOP, RECENT = float(os.environ.get("STOP", "0.50")), 12
lock, state = threading.Lock(), dict(use=0.0, cost=0.0, stop=None, bad=0)


def final(c): return ROOT / f"final_chapters/arc_{int(c[3:5])}/{c}_final.md"
def paras(path): return D.paragraphs(D.body_text(path.read_text(encoding="utf-8")))


def load(c):
    raw = (ROOT / f"raws_jp/arc_{int(c[3:5])}/{c}_jp.md").read_text(encoding="utf-8")
    en, jp = paras(final(c)), [x.strip() for x in raw.splitlines() if x.strip()][1:]
    if len(en) != len(jp): raise SystemExit(f"{c}: {len(en)} English and {len(jp)} Japanese paragraphs")
    return en, jp, [k for k, e in enumerate(en) if D.is_dialogue(e)]


def before(c):
    """The previous chapter on the same A/B path."""
    n, b = int(c[8:11]) - 1, c[11:]
    return next((p for s in (b, "") if (p := final(f"{c[:8]}{n:03d}{s}")).exists()), None)


def ask(model, effort, system, text, count):
    """One tool-free call. Returns {number: label}, or None."""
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
            if set(labels) == set(count) and not any(D.label_problem(v) for v in labels.values()): return labels
        except (KeyError, ValueError, AttributeError): pass
    with lock:
        state["bad"] += 1
        if state["bad"] >= 5: state["stop"] = state["stop"] or "5 failed calls"
    return None


def one_pass(c, name):
    dst = OUT / f"{c}.{name}.json"
    if dst.exists(): return json.loads(dst.read_text())
    en, jp, ix = load(c); prev = before(c); number = {k: n for n, k in enumerate(ix, 1)}
    text = ["END OF THE PREVIOUS CHAPTER (context only)", *(paras(prev)[-12:] if prev else []), "CHAPTER"]
    text += [f"[D{number[k]}] {e}\nJP: {jp[k]}" if k in number else e for k, e in enumerate(en)]
    got = ask("haiku", "medium", READ + "\n\n" + RULES, "\n\n".join(text), range(1, len(ix) + 1))
    if got is None: return None
    labels = [got[n] for n in range(1, len(ix) + 1)]; dst.write_text(json.dumps(labels, ensure_ascii=False)); return labels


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
    ask_for = sorted(differ | set(entrances(c, a, ix, en))); final_labels = list(a)
    if ask_for:
        want = sorted({k for n in ask_for for k in range(max(0, ix[n] - 8), min(len(en), ix[n] + 6))}); number = {k: n for n, k in enumerate(ix)}
        text, last = ["Labels used in the chapter: " + ", ".join(x for x, _ in collections.Counter(a + b).most_common())], None
        for k in want:
            if last is not None and k != last + 1: text.append("[…]")
            last = k; n = number.get(k)
            if n is None: text.append(en[k])
            elif n in ask_for: text.append(f"[D{n + 1} ? {' / '.join(dict.fromkeys((a[n], b[n])))}] {en[k]}\nJP: {jp[k]}")
            else: text.append(f"[{a[n]}] {en[k]}")
        got = ask("opus", "low", SETTLE + "\n\n" + RULES, "\n\n".join(text), [n + 1 for n in ask_for])
        if got is None: return None
        for n in ask_for: final_labels[n] = got[n + 1]
    data = dict(sha=D.hashlib.sha256(final(c).read_bytes()).hexdigest(), labels=final_labels, asked=[n + 1 for n in ask_for], differ=[n + 1 for n in sorted(differ)])
    dst.write_text(json.dumps(data, ensure_ascii=False)); return data


def chapter(c):
    with ThreadPoolExecutor(2) as ex: a, b = ex.map(lambda name: one_pass(c, name), "ab")
    done = settle(c, a, b) if a and b else None
    with lock: print(c, "FAILED" if done is None else f"{len(done['labels'])} lines, {len(done['differ'])} differed, {len(done['asked'])} settled, {done['labels'].count('???')} ???", f"| session {state['use']:.0%} list ${state['cost']:.2f}", flush=True)


def main():
    args = [x for x in sys.argv[1:] if not x.startswith("--")]; ids = []
    for x in args:
        ids += [Path(p).name[:-9] for p in sorted(glob.glob(str(ROOT / f"final_chapters/arc_{x[3:]}/arc*_final.md")))] if re.fullmatch(r"arc\d+", x) else [x]
    ids = [c for c in ids if load(c)[2]]; OUT.mkdir(parents=True, exist_ok=True)
    if "--report" not in sys.argv:
        start = time.time()
        with ThreadPoolExecutor(int(os.environ.get("N", "5"))) as ex: list(ex.map(chapter, [c for c in ids if not (OUT / f"{c}.settled.json").exists()]))
        print(f"END {time.time() - start:.0f}s session {state['use']:.0%} list ${state['cost']:.2f} stop={state['stop']}")
    done = {c: json.loads((OUT / f"{c}.settled.json").read_text()) for c in ids if (OUT / f"{c}.settled.json").exists()}
    print(f"{len(done)}/{len(ids)} chapters, {sum(len(d['labels']) for d in done.values())} lines, {sum(len(d['differ']) for d in done.values())} differed, {sum(len(d['asked']) for d in done.values())} settled, {sum(d['labels'].count('???') for d in done.values())} ???")


if __name__ == "__main__":
    main()
