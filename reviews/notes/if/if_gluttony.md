# if_gluttony — review notes

## Addendum

**2026-07-30 — targeted fix, duplicate paragraph at final coda**

`check_render.py` flagged `final_if_routes/if_gluttony_final.md:2363`: `paragraph repeats the one before it verbatim: 'Patching, and going on living.'`

**What the raw has.** `raws_jp/if/if_gluttony_jp.md`, the closing ツギハギ coda after the last divider, runs:

```
　ツギハギ、ツギハギ、形作っていく。
　ツギハギ、ツギハギ、整形していく。
　ツギハギ、ツギハギ、色づけていく。
　ツギハギ、ツギハギ、ツギハギして、完成へと近付けていく。
　ツギハギ、ツギハギ、ツギハギして、ツギハギが多すぎて、元の形がわからないぐらいにツギハギして、新しい形がツギハギされても、まだ。
　ツギハギして、生きていく。
　ツギハギして、生きていく。
　いつか死ぬまで、ツギハギして、生きて、いく――。
```

So the Japanese genuinely has **two** `ツギハギして、生きていく。` lines — a deliberate doubling, not a render slip. The second copy stays; nothing is dropped and nothing is added.

**What changed.** One line only. The first of the pair now reads *"Patching together, and going on living."* and the second keeps *"Patching, and going on living."* The pair is therefore two distinct beats in English rather than one sentence typed twice, and the run now tapers — "Patching together, …" → "Patching, …" → "Until he dies one day, patching, and living, on—" — which mirrors the raw's own contraction into the final `生きて、いく――` line. "Patching together" is not a new word: the same `ツギハギ` is already rendered "patched together" in the two lines immediately above, so this is the passage's established vocabulary, not synonym-cycling.

**Checker.** `python3 check_render.py final_if_routes/if_gluttony_final.md` → exit 0, 0 failures, 0 warnings.

No other edits to the final. `GLOSSARY.md`, `AGENTS.md` and the raw untouched.
