"""Corrections to the Arc 7 labels after the early-name audit. Asserts each old label first; safe to rerun."""
import json, pathlib
RUN = pathlib.Path(__file__).resolve().parents[3] / "translations/work/speaker-labels/run"
U = "???"
FIX = {
 "010": [(d, "Abel", "Masked man") for d in (6,9,11,14,16,18,23,25,32,33,35,37,39,45,49)] + [(51, "Mizelda", "Woman")],
 "037": [(44, "Kafma", "Bodyguard")], "039": [(64, "Tanza", U)],
 "049": [(81, "Ubilluk", "Young man")], "056b": [(19, "Madelline", "Girl")],
 "061": [(15, "Cecilus", U)], "073": [(1, "Weitz", "Narration")], "076": [(19, "Katya", "Woman")], "103": [(61, "Ubilluk", U)],
 "005": [(10, "Ryuzu", U)], "007": [(161, "Man with eyepatch", U)], "019": [(33, "Abel", U)],
 "042": [(5, "Abel", U)], "048": [(3, "Louis", U)], "051": [(11, "Yorna", U)],
 "055": [(12, "Abel", U)], "059": [(17, "Louis", U)], "060": [(139, "Louis", U)],
 "096": [(48, "Louis", U)], "097": [(34, "Subaru", U)],
 "105": [(2, "Roswaal", U), (4, "Roswaal", U)], "110": [(4, "Serina", U), (6, "Serina", U)],
 "017": [(191, "Masked man", "Man"), (195, "Masked man", "Man")],
}
n = 0
for ch, fixes in FIX.items():
    p = RUN / f"arc07_ch{ch}.settled.json"
    d = json.loads(p.read_text())
    for i, old, new in fixes:
        cur = d["labels"][i - 1]
        assert cur in (old, new), (ch, i, cur, old)
        n += cur != new
        d["labels"][i - 1] = new
    p.write_text(json.dumps(d, ensure_ascii=False, indent=1))
print("changed", n)
