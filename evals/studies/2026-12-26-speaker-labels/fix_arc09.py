"""Corrections to the Arc 9 labels after the audit: names used before the text gives them, and labels
unified within a chapter. Run after `--recheck`. Asserts each old label first; safe to rerun."""
import json, pathlib
RUN = pathlib.Path(__file__).resolve().parents[3] / "translations/work/speaker-labels/run"
U = "???"
FIX = {
 "003": [(3, "Flop", U)], "007": [(d, "Petra", "Girl") for d in (7,9,13,17)], "010": [(31, "Volcanica", U)],
 "012": [(13, "Garfiel", U), (27, "Ezzo", U), (29, "Ezzo", U)], "013": [(9, "Meili", U)],
 "015": [(d, "*Aldebaran*", "Dragon Aldebaran") for d in (96,97,99,101,103,105)],
 # Someone's memories, told as "you"; the narration names Subaru only in ch020.
 "017": [(d, "Subaru", U) for d in (1,3,6)], "018": [(d, "Subaru", U) for d in (3,5,6,7)] + [(d, x, U) for d, x in ((42, "Gaston"), (43, "Camberley"), (44, "Lachins"))],
 "021": [(6, "Doltero", U)], "025": [(119, "Wilhelm", U)], "035": [(74, "Sylphy", "Blonde maid")], "027": [(d, "Young child", U) for d in (99,100,101)], "028": [(14, "Theresia", U)],
 "046": [(16, "Reid", U), (17, "Mother", U)], "050": [(d, "Wicked elder", U) for d in (50,51,52)], "052": [(1, "Witch", U)],
}
SAME = {"018": ("Rom", "Old Man Rom"), "019": ("Rom", "Old Man Rom"), "023": ("Rom", "Old Man Rom"), "043": ("Rom", "Old Man Rom"), "048": ("Volcanica", "Divine Dragon")}
n = 0
for ch in sorted({*FIX, *SAME}):
    p = RUN / f"arc09_ch{ch}.settled.json"; d = json.loads(p.read_text()); v = d["labels"]
    for i, old, new in FIX.get(ch, []):
        assert v[i - 1] in (old, new), (ch, i, v[i - 1], old)
        n += v[i - 1] != new; v[i - 1] = new
    if ch in SAME: old, new = SAME[ch]; n += v.count(old); d["labels"] = [new if x == old else x for x in v]
    p.write_text(json.dumps(d, ensure_ascii=False))
print("changed", n)
