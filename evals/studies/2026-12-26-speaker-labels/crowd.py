"""Print runs of quotes with no narration between them and four or more speakers: python3 crowd.py <prefix>
A voice there is known only by manner, so a wrong name is likeliest. Run from the repo root."""
import json, sys
sys.path.insert(0, "tools")
import label_speakers as L
total = 0
for f in sorted(L.OUT.glob(sys.argv[1] + "*.settled.json")):
    c = f.name[:-13]; v = json.loads(f.read_text())["labels"]; en, jp, ix = L.load(c); i = 0
    while i < len(ix):
        j = i
        while j + 1 < len(ix) and ix[j + 1] == ix[j] + 1: j += 1
        who = set(v[i:j + 1])
        if len(who - {"???"}) >= 4 and j - i + 1 <= 2 * len(who):
            total += 1; print(f"== {c} D{i + 1}-{j + 1}")
            for k in range(i, j + 1): print(f"  [{v[k]}]", en[ix[k]][:170])
        i = j + 1
print("runs", total)
