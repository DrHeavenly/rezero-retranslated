"""Chart each writer's mean score difference from GPT-6.2 Sol high, by judge, over both rounds."""
import json
from pathlib import Path
from statistics import mean

HERE = Path(__file__).resolve().parent
rounds = [json.loads((HERE / p).read_text())["pairs"] for p in ("results.json", "five-way/results.json")]
WRITERS = [("astra-6-3-low", "GPT-6.3 Astra low"), ("opus-5-6-low", "Opus 5.6 low"),
           ("sonnet-5-6-medium", "Sonnet 5.6 medium"), ("helium-high", "Gemini Helium high")]
JUDGES = [("astra-6-3-medium", "Astra medium", "--chart-1", "circle"), ("opus-5-6-medium", "Opus medium", "--chart-2", "square"),
          ("sol-6-2-high", "Sol high", "--chart-3", "diamond")]
LO, HI = -0.8, 0.6
pos = lambda v: 100 * (v - LO) / (HI - LO)
rows = ""
for key, label in WRITERS:
    found = [r[f"{key} vs sol-6-2-high"] for r in rounds if f"{key} vs sol-6-2-high" in r]
    overall = mean(f["all"]["mean_difference"] for f in found)
    marks = f'<b class="mean" style="left:{pos(overall):.2f}%"></b>'
    for judge, name, color, shape in JUDGES:
        v = mean(f["per_judge"][judge] for f in found)
        marks += (f'<i class="{shape}" tabindex="0" style="left:{pos(v):.2f}%;background:var({color})" '
                  f'data-tip="{name}: {v:+.2f}" aria-label="{label}, judge {name}: {v:+.2f}"></i>')
    rows += (f'<div class="name">{label}{"" if len(found) == 2 else " <small>one round</small>"}</div>'
             f'<div class="track"><span class="zero"></span>{marks}</div><div class="val">{overall:+.2f}</div>')
ticks = "".join(f'<span style="left:{pos(t):.2f}%">{t:+.1f}</span>' if t else f'<span style="left:{pos(0):.2f}%">Sol</span>'
                for t in (-0.6, -0.3, 0, 0.3, 0.6))
legend = "".join(f'<span><i class="{s}" style="background:var({c})"></i>{n}</span>' for _, n, c, s in JUDGES)
html = f"""<!doctype html><html lang="en"><meta charset="utf-8"><title>Score difference from GPT-6.2 Sol high</title><style>
body{{margin:0;font-family:var(--font-sans,system-ui);color:var(--foreground,#17232a);font-size:13px}}
h2{{font-size:15px;margin:0 0 2px}}p,.legend,.axis,small{{color:var(--muted-foreground,#66727c)}}p{{margin:0 0 10px}}
.legend{{display:flex;flex-wrap:wrap;gap:6px 16px;margin-bottom:8px;align-items:center}}.legend span{{display:inline-flex;gap:6px;align-items:center}}
.legend i{{position:static;transform:none}}.legend .diamond{{transform:rotate(45deg)}}.legend .mean{{position:static;transform:none;height:14px}}
.grid{{display:grid;grid-template-columns:minmax(92px,140px) 1fr 44px;column-gap:12px;align-items:center}}
.name small{{display:block;font-size:11px}}.track{{position:relative;height:44px;border-bottom:1px solid var(--border,#e2e7eb)}}
.zero{{position:absolute;left:{pos(0):.2f}%;top:0;bottom:0;width:1px;background:var(--muted-foreground,#66727c)}}
i{{position:absolute;top:50%;width:10px;height:10px;transform:translate(-50%,-50%);box-shadow:0 0 0 2px var(--background,#fff)}}
i.circle{{border-radius:50%}}i.diamond{{width:9px;height:9px;transform:translate(-50%,-50%) rotate(45deg)}}
.mean{{position:absolute;top:50%;width:3px;height:26px;border-radius:2px;background:var(--foreground,#17232a);transform:translate(-50%,-50%)}}
.val{{text-align:right;font-weight:600;font-variant-numeric:tabular-nums}}.axis{{position:relative;height:20px;font-size:11px}}
.axis span{{position:absolute;top:4px;transform:translateX(-50%)}}
#tip{{position:fixed;display:none;pointer-events:none;padding:4px 8px;border-radius:6px;background:var(--popover,#fff);color:var(--popover-foreground,#17232a);border:1px solid var(--border,#ccc);font-size:12px}}
</style><h2>Score difference from GPT-6.2 Sol high</h2><p>Points out of 10, averaged over three chapters. Right of the line beats Sol.</p>
<div class="legend"><span>Judge:</span>{legend}<span><b class="mean"></b>Average</span></div>
<div class="grid">{rows}<div></div><div class="axis">{ticks}</div><div></div></div><div id="tip"></div>
<script>const t=document.getElementById('tip');document.querySelectorAll('[data-tip]').forEach(e=>{{const s=()=>{{const r=e.getBoundingClientRect();t.textContent=e.dataset.tip;t.style.display='block';t.style.left=Math.min(r.left,innerWidth-130)+'px';t.style.top=(r.top-32)+'px'}};
e.onmouseenter=e.onfocus=s;e.onmouseleave=e.onblur=()=>t.style.display='none'}})</script></html>"""
(HERE / "comparison.html").write_text(html)
