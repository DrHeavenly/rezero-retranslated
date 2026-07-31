# if_gluttony segment 7 (final L1938–2368) — fidelity review

## Boundary
- confirmed. Final L1939 “Let me ask you again. What is your name?” matches raw L1947 「――改めて聞かせてほしい。君の名前は？」. Final L1937 `***` = raw L1945 divider. Tail confirmed clean: raw L2373 `『ゼロカラツギハグイセカイセイカツ』Ｆｉｎ` is correctly absent (DL-0029), no author's note / part marker / banner / credit line.

## Applied
### [A] L2337 — speaker of the wordless beat
WHY: raw L2341 `「――――」` sits between two *Subaru* lines (L2339 「……お前は、ラインハルトを殺して…」 and L2343 「それだけは、約束してやる」). One turn per speaker means the silent turn is Shaula's, not Subaru's — and her stunned silence is what her next line 「あ、あは、あははっ！」 breaks. The final assigns it to Subaru, so he falls silent in the middle of his own speech. This is the story's last exchange and its promise payoff.
OLD:
<<<
He said nothing.

“That much I’ll promise you.”
>>>
NEW:
<<<
Shaula said nothing.

“That much I’ll promise you.”
>>>

### [F] L2155 — closing quote is a left curly quote
WHY: Roswaal's line in the montage closes with U+201C instead of U+201D (`for—“ “I never dreamed`), so the quote run inverts from there. Mechanical, `AGENTS.md` § Formatting.
OLD:
<<<
have waited so many years for—“ “I never dreamed
>>>
NEW:
<<<
have waited so many years for—” “I never dreamed
>>>

### [A] L1957 — glossary: 五大都市
WHY: `GLOSSARY.md` settles 五大都市 → **Five Great Cities**, Title Case (DL-0015). Only occurrence in the file.
OLD:
<<<
far from the royal capital and from the five great cities
>>>
NEW:
<<<
far from the royal capital and from the Five Great Cities
>>>

### [F] L2019 — sentence does not parse on first read
WHY: 『あのアミューって子は、ラインハルトさんに拾われた頃ですかね』 = Otto placing the present moment on the timeline: “this is about when Amyu was taken in.” “will be somewhere around when Reinhard-san picked her up” has a future auxiliary with no subject to attach to and reads as garbled. Repair keeps 拾われた and the ですかね hedge.
OLD:
<<<
“That Amyu girl will be somewhere around when Reinhard-san picked her up, I imagine.”
>>>
NEW:
<<<
“That Amyu girl—this would be about when Reinhard-san picked her up, I imagine.”
>>>

### [A] L2043 — lost lexical payload, 「いやらしい」
WHY: Ram's verdict is specifically *lewd/indecent*, and the joke depends on it: Subaru has just refused to say his 「お恥ずかしい願望」 out loud and she names it anyway. “Disgusting.” keeps only the contempt and drops the content. One-word swap, same clipped Ram shape.
OLD:
<<<
“Disgusting.”
>>>
NEW:
<<<
“Lewd.”
>>>

### [A] L2055 — settled address form
WHY: 姉様 → **Nee-sama** (`GLOSSARY.md`, Arc 6), attached to a name on the Petra pattern “Garfiel nii-sama.” The file's own three other instances (L205, L227, L464) use “Nee-sama”; “Ram-neesama” is the sole outlier.
OLD:
<<<
“Right, right. Ram-neesama being brusque
>>>
NEW:
<<<
“Right, right. Ram nee-sama being brusque
>>>

## Declined
- [A] L2363/L2365 — raw L2367 and L2369 are the **identical** sentence 「ツギハギして、生きていく。」 twice; the final varies them (“Patching together, and going on living.” / “Patching, and going on living.”). Elegant variation on an explicit repetition (DL-0041), at the story's last beat. **Declined only because `check_render.py`'s `DUP_MAX_WORDS = 12` rule would flag the corrected form as a duplicated paragraph** — the tool exempts long stacked repeats (DL-0030) but not short ones. If the orchestrator wants it, the fix is to make L2365 read `Patching together, and going on living.` (identical to L2363, and it also keeps the title echo), with a DUP exemption.
- [C] L2047 — 「ラムが？」 is Ram's own self-reference and DL-0005 requires third → first person (“Me? Give Barusu credit?”). Not fixed here because the file keeps Ram's self-reference in the third person throughout (L213, L975, and L2047), so a single-instance fix would create an inconsistency. See § Systematic below.
- [C] L1989 — 「対応してくれるはずだ」 hedge はず flattened to “Knights will be here to help you shortly.” Restoring “should” is free but the line is Reinhard reassuring a traumatized child; the hedge weakens the reassurance he is deliberately giving. Function wins.
- [C] L1957 — 数日遅れ is “several days *late*,” not “ended up taking several days.” Fixing it inside the same sentence as the Five Great Cities edit would push the edit past word level; the delay is already carried by “discovery was late.”
- [C] L2109 — 夢男子 is the gender-flipped coinage (夢女子 → 夢男子, Julius being male); “fangirl-brained” inverts the gender. 英雄症候群 “hero syndrome” flattened to “hero worship.” No repair available that is both accurate and as funny.
- [C] L2141 — 「きっと、全部、やり直せるに違いないのだ」 stacks きっと with に違いない; the final keeps only “Surely.” Any restoration lumbers the refrain's closing line.
- [C] L2233 — 「結局、お前は最後までどうしたいんだよ？」 has both 結局 and 最後まで; the final keeps only “In the end.” The lost 最後まで matters thematically (the scene is about who dies last), but every repair reads as “in the end… to the end.”
- [C] L2253 — 殺さなくてはならない is Subaru's obligation; the final's “she had to be killed” goes passive and loses the actor. The em-dash construction the sentence is built on does not survive the active recast cleanly.
- [C] L2175 — 可哀想じゃない is “isn't that pitiful” (of Shaula); “It's mean.” redirects it at Subaru. Contextually the same implication.
- [C] L2095 — “a ‘Understood, in fact,’” wants “an”; too small to spend an edit on, and the quoted fragment makes the article odd either way.
- [C] L2105 — 片目をつむり closes one eye, then “those yellow eyes” goes plural. Momentary, and the raw's その黄色い瞳 is number-neutral.
- [C] trailing 「……」 at the end of a dialogue line is rendered as an em dash (L1975, L1989, L2035, L2087, L2119, L2179, L2245) rather than `…`. Not a defect: the final reserves `…` for trailing into silence and the em dash for trailing into another speaker's pickup, and applies that distinction consistently. Left alone.

## Observations (no edit)
- Every `「――――」` in the file (33 of them, 7 in this segment: L1953, L1981, L2181, L2225, L2267, L2285, L2337) is rendered with the identical formula “He said nothing.” / “She said nothing.” Each is minimal and says only what the silence says, which is what `AGENTS.md` asks, so none is individually wrong — but the invariance is why the misattribution at L2337 was invisible. Flagging in case the story-level call wants variation; it is not repairable segment-locally.
- Counted runs verified by script. The patchwork refrain in this segment: raw L2137–2149 = 12 tokens, final L2129–2141 = 12; raw L2357–2371 = 16, final L2353–2367 = 16, including the six-token line at raw L2365 / final L2361. Lexeme held to patchwork/patched/patching throughout. The **32**-run recorded in `GLOSSARY.md` is at raw L11, outside this segment.
- The eighteen-name roster (raw L2157) and the eighteen matching montage lines (raw L2163) are all present, complete, and in the raw's order; the raw's single montage paragraph is split into three (final L2155/2157/2159), which is a rendering call, not a fidelity one.
- `python3 check_render.py final_if_routes/if_gluttony_final.md` reports 4 pre-existing failures (`***` has no blank line before it) at L436, L921, L1228, L1765 — all outside this segment, none touched by these edits.

## Raw defects
- none

## Glossary proposals
- none

## Re-render brief
- not needed. The segment is faithful at paragraph scale: no invented sentences at paragraph ends, no dropped interiority, no reordered beats, no names supplied ahead of the raw's reveals (Reinhard is withheld until 騎士――ラインハルト at final L1951, exactly as the raw does), and the title payoff and the closing patchwork block are intact.

## Systematic
- **Ram's self-reference is not converted to first person anywhere in this file, in violation of DL-0005.** Instances: L213 (“speaking for Ram… lowers Ram's target age bracket”), L975 (“Ram will grant him that much”), L2047 (“Ram? Give Barusu credit?”). This is one rule broken the same way across the whole final, not a local slip, and it is a story-level call: either all three convert or the file logs an exception. Only L2047 falls in this segment, and fixing it alone would make the file inconsistent with itself, so it is declined here and raised as a rule.
