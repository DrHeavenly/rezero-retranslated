"""Corrections to the Arc 8 labels after the audit: names used before the text gives them, and labels
the recheck did not reach. Run after `--recheck`. Asserts each old label first; safe to rerun."""
import json, pathlib
RUN = pathlib.Path(__file__).resolve().parents[3] / "translations/work/speaker-labels/run"
U = "???"
FIX = {
 "015": [(80, "Rowan", U), (83, "Heinkel", "Man")], "016": [(137, "Cecilus", "Blue-haired boy")],
 "021": [(d, "Rowan", "Blue-haired man") for d in (9,11,13,15,17,20,22,23,25,29,31,33,35,39,42)],
 "026": [(75, "Jamal", "Eyepatch soldier"), (105, "Serina", "Anastasia"), (107, "Serina", "Anastasia")],
 "028": [(36, "Priscilla", U), (37, "Priscilla", U)], "034": [(73, "Spica", "Girl")],
 "038": [(55, "Iris", "Woman")], "054": [(131, "Heinkel", U)], "058": [(25, "Abel", U)],
 "063": [(1, "Halibel", U)], "067": [(16, "Eugard", "Emperor of Thorns")],
 "069": [(1, "Garfiel", U), (2, "Garfiel", U)], "071": [(14, "Aldebaran", U), (44, U, "Spica"), (46, U, "Tanza")],
 "073": [(3, "Arakiya", U), (4, "Priscilla", U)],
 "074": [(9, "Emilia", U)] + [(d, "Priscilla", "Sun Princess") for d in (14,16,17,18,24)],
}
n = 0
for ch, fixes in FIX.items():
    p = RUN / f"arc08_ch{ch}.settled.json"; d = json.loads(p.read_text())
    for i, old, new in fixes:
        cur = d["labels"][i - 1]
        assert cur in (old, new), (ch, i, cur, old)
        n += cur != new; d["labels"][i - 1] = new
    p.write_text(json.dumps(d, ensure_ascii=False))
print("changed", n)
