"""Create the compact score chart for a completed study."""
from html import escape
import json
from pathlib import Path

STUDY = Path(__file__).resolve().parent
LABELS = {
    "opus-5-5-medium": "Opus 5.5 medium",
    "sol-6-1-high": "GPT-6.1 Sol high",
    "sol-6-2-high": "GPT-6.2 Sol high",
    "gemini-hydrogen-high": "Gemini 4 Hydrogen High",
    "gemini-neon-high": "Gemini 4 Neon High",
}


def row(model, entry):
    label = escape(LABELS[model])
    score = entry["full_sample_mean"]["overall"] if entry["full_sample_mean"] else None
    if score is None:
        return f'<div class="row"><span>{label}</span><span class="missing">Partial sample</span></div>'
    return f"""
    <div class="row">
      <span>{label}</span>
      <div class="bar" role="meter" aria-label="{label} mean score" aria-valuemin="0"
        aria-valuemax="10" aria-valuenow="{score:.3f}"><i style="width:{10*score:.2f}%"></i></div>
      <strong>{score:.3f}</strong>
    </div>"""


def render(results):
    items = sorted(
        results["results"].items(),
        key=lambda pair: (pair[1]["full_sample_mean"] or {}).get("overall", -1),
        reverse=True,
    )
    rows = "".join(row(model, entry) for model, entry in items)
    return """<!doctype html><html lang="en"><meta charset="utf-8">
<title>Arc 9 translation scores</title>
<style>
body { margin: 0; font-family: var(--font-sans, system-ui); color: var(--foreground, #17232a); }
section { padding-block: 12px; }
h2 { margin: 0 0 4px; font-size: 1.04rem; }
p { margin: 0 0 12px; color: var(--muted-foreground, #66727c); font-size: 0.82rem; }
.row { display: grid; grid-template-columns: minmax(125px, 1.5fr) minmax(56px, 2fr) 3.7em;
       align-items: center; gap: 8px; min-height: 35px; font-size: .82rem; }
.bar { height: 8px; border-radius: 5px; background: var(--secondary, #e2e7eb); }
i { height: 100%; display: block; border-radius: inherit; background: var(--chart-1, #347fa1); }
strong { text-align: right; font-variant-numeric: tabular-nums; }
.missing { grid-column: span 2; color: var(--muted-foreground, #66727c); }
</style>
<section aria-labelledby="score-title">
<h2 id="score-title">Arc 9 translation scores</h2>
<p>Mean out of 10 across three chapters and two judges</p>
""" + rows + "\n</section></html>\n"


if __name__ == "__main__":
    results = json.loads((STUDY / "results.json").read_text())
    (STUDY / "comparison.html").write_text(render(results))
