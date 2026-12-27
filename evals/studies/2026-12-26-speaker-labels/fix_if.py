"""Corrections to the IF route labels after the audit: names used before the text gives them, and two wrong speakers.
Run after `--recheck`. Asserts each old label first; safe to rerun."""
import json, pathlib
RUN = pathlib.Path(__file__).resolve().parents[3] / "translations/work/speaker-labels/run"
U = "???"
FIX = {
 "azamuku": [(45, "Arakiya", "Girl in patch"), (79, "Ubilluk", U), (161, "Kafma", "Young man"), (234, "Abel", "Man in oni mask"),
             *((i, "Subaru-Schwarz", "Subaru") for i in (166, 168, 170, 172, 173, 175, 177, 179, 181, 183))],
 "gluttony": [(63, "Shaula", U), (111, "Regin", "Young man")],
 "greed": [*((i, "Echidna", U) for i in (15, 17, 19, 20, 22, 24)), (99, "Reinhard", "Young man with hair like flame")],
 "mimagau": [*((i, "Subaru", U) for i in (1, 2, 3, 4)), (155, "Granny Rom", "Old woman")],
 "mimagau_2": [(23, "Reu", U), (24, "Rau", U), (29, "Rau", "Pink-haired butler"), (37, "Roswaal", U), (65, "Rau", "Pink-haired butler")],
 # Wrong speakers in a run of untagged quotes: Blue speaks of "Her Highness"; the unnamed merchant is the "rotten son".
 "pride": [(224, "Dark blue-haired girl", "Blue"), (225, "Pallid man", "Gray-haired man")],
 "sasageru": [*((i, "Subaru", U) for i in (1, 3, 5, 6, 8, 10, 13, 16, 18, 21, 23, 28, 30)),
              *((i, "Beatrice", "Partner") for i in (4, 15, 17, 29)), (80, "Nicola", "Young man"), (140, "Lumela", U)],
 "wrath": [(71, "Beatrice", U)],
}
n = 0
for r, fixes in FIX.items():
    p = RUN / f"if_{r}.settled.json"; d = json.loads(p.read_text()); v = d["labels"]
    for i, old, new in fixes:
        assert v[i - 1] in (old, new), (r, i, v[i - 1], old)
        n += v[i - 1] != new; v[i - 1] = new
    p.write_text(json.dumps(d, ensure_ascii=False))
print("changed", n)
