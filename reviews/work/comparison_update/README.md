# Arc 6 chapters 55–57 — model and WCT comparison

This workspace is isolated from the production translation tree. It compares:

1. GPT-5.6 Sol — medium
2. GPT-5.6 Luna — max
3. Opus 5
4. Fable 5
5. WCT legacy translation

Each model has its own directory. Put each stage at the following exact paths:

```text
<model>/arc06_ch055_translate.md
<model>/arc06_ch055_revise.md
<model>/arc06_ch055_edit.md
<model>/arc06_ch056_translate.md
<model>/arc06_ch056_revise.md
<model>/arc06_ch056_edit.md
<model>/arc06_ch057_translate.md
<model>/arc06_ch057_revise.md
<model>/arc06_ch057_edit.md
```

The model directory names are:

```text
gpt-5.6-sol-medium
gpt-5.6-luna-max
opus-5
fable-5
wct
```

WCT is a fixed reference translation, so the same chapter text remains visible when switching
between translate, revise, and edit views. No Japanese-source column is included.

After adding or changing renders, run:

```sh
python3 build_comparison.py
```

Then open `index.html` directly in Chrome. The builder embeds local Markdown in
`comparison-data.js`, so no local web server is required.
