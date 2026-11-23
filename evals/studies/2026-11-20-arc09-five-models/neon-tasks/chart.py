"""Render the six-way score comparison using the original chart layout."""
import json
from pathlib import Path
import sys

ROUND = Path(__file__).resolve().parent
sys.path.insert(0, str(ROUND.parent))
from render_scores import LABELS, render

LABELS["gemini-neon-high"] = "Gemini 4 Neon High (Chat)"
LABELS["neon-tasks"] = "Neon Tasks"
results = json.loads((ROUND / "results.json").read_text())
chart = render(results).replace("Arc 9 translation scores", "Arc 9 translation scores, six entries")
(ROUND / "comparison.html").write_text(chart)
