"""Corrections to the Arc 10 labels after the audit: names used before the text gives them.
Run after `--recheck`. Asserts each old label first; safe to rerun."""
import json, pathlib
RUN = pathlib.Path(__file__).resolve().parents[3] / "translations/work/speaker-labels/run"
U = "???"
FIX = {
 "001": [(24, "Reinhard", U)], "002": [(10, "Wilhelm", U)], "003": [(9, "Sakura", "Woman"), (11, "Sakura", "Woman"), (13, "Tiga", "Young man")],
 "006": [(68, "Ram", U)], "010": [(1, "Garfiel", U)],
 "017": [(22, "Sakura", "Woman"), (24, "Sakura", "Woman")], "018": [(79, "Wilhelm", "White-haired man")],
 "019": [(70, "Lachins", U)], "020": [(50, "White Sheep", "Girl")], "025": [(11, "Filore", "Girl")],
 "043": [(60, "Luciereca", "Blonde girl")], "045": [(1, "Ferris", U), (3, "Ferris", U)], "048": [(63, "Dandon", "Young man")],
}
SAME = {"004": ("Rom", "Old Man Rom")}
n = 0
for ch in sorted({*FIX, *SAME}):
    p = RUN / f"arc10_ch{ch}.settled.json"; d = json.loads(p.read_text()); v = d["labels"]
    for i, old, new in FIX.get(ch, []):
        assert v[i - 1] in (old, new), (ch, i, v[i - 1], old)
        n += v[i - 1] != new; v[i - 1] = new
    if ch in SAME: old, new = SAME[ch]; n += v.count(old); d["labels"] = [new if x == old else x for x in v]
    p.write_text(json.dumps(d, ensure_ascii=False))
print("changed", n)
