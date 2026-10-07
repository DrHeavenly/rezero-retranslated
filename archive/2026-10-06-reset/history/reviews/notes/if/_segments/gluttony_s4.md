# if_gluttony segment 4 (final L737–1099) — fidelity review

## Boundary
- confirmed. Final L738 “Hh, haah.” = raw L739 「――っ、はぁ」 (first line after the `***` at final L736 / raw L737 ※※); final L1097 “That was the last report left by the only member…” = raw L1099, with the `***` at final L1099 = raw L1101. Alignment is exact, offset −2 throughout.

## Applied

### [A] L933 — glossary: settled phrase 『殺人は、癖になる』
WHY: GLOSSARY.md (Arc 6 ch. 48) settles the recurring phrase as “Murder becomes a habit.” The final has “Murder is a habit,” which also flattens 癖に**なる** — the whole meditation turns on whether it *became* a habit, and the surrounding prose already says “murder becoming a habit.” Context lines included only because the quote line is not unique on its own.
OLD:
<<<
“Murder is a habit.”

That is one of the sayings the famous detective Hercule Poirot left to the world.
>>>
NEW:
<<<
“Murder becomes a habit.”

That is one of the sayings the famous detective Hercule Poirot left to the world.
>>>

### [A] L941 — same phrase, second occurrence
WHY: as above; the raw repeats 『殺人は、癖になる』 verbatim, so the English must repeat verbatim too.
OLD:
<<<
“Murder is a habit.”

But if committing murder genuinely does lead to the solution of the problem,
>>>
NEW:
<<<
“Murder becomes a habit.”

But if committing murder genuinely does lead to the solution of the problem,
>>>

### [A] L949 — same phrase, truncated rung of the ladder
WHY: raw 『殺人は、癖に』 is the same phrase cut short; with the settled wording the rung is “Murder becomes a—”. Keeps the four-rung ladder (habit / becomes a— / Murder— / Only murder becomes an answer) on one lexeme.
OLD:
<<<
“Murder is a—”
>>>
NEW:
<<<
“Murder becomes a—”
>>>

### [A] L947 — negation scope
WHY: 癖になったから、殺人を選択肢に入れているのではなく、殺人をする以外に選択肢がない場合は… — the negation attaches to the *reason* (“not **because** it became a habit”); murder is on the list of options either way. The final negates the wrong element and states murder is *not* an option, which contradicts the paragraph.
OLD:
<<<
If murder is not on the list of options because it has become a habit, but there is no option other than murder, then surely it cannot be called a habit at all.
>>>
NEW:
<<<
If murder is on the list of options not because it has become a habit, but because there is no option other than murder, then surely it cannot be called a habit at all.
>>>

### [A/F] L953 — dropped predicate (たまるものか), leaving a non-sentence
WHY: 何もかも見透かした風に言われてたまるものか is a defiant refusal — “as if I’d stand for being talked to as though you saw through everything.” The final drops たまるものか entirely and leaves a verbless fragment that reads as an unfinished thought.
OLD:
<<<
Being told things as though you had seen through everything.
>>>
NEW:
<<<
As if I would put up with being told things as though you had seen through everything.
>>>

### [A] L975 — DL-0005, Ram’s self-reference
WHY: 『それだけは、ラムも認めてあげる』. DL-0005: Ram’s own self-reference converts third → first person. Also restores the も (“even Ram”). Only Ram self-reference in her own dialogue in the file, so this is the lone violation.
OLD:
<<<
“Barusu is, well… a man with good timing. Ram will grant him that much.”
>>>
NEW:
<<<
“Barusu is, well… a man with good timing. Even I will grant him that much.”
>>>

### [A/F] L1029 — 半生 rendered as “half-life”
WHY: 死んだ人間の記憶と半生 — 半生 is the span of a life lived up to now, not a decay constant. “Half-life” is a false-friend calque and actively misleads on the first read, in the one line that defines what a Tome of the Dead does.
OLD:
<<<
Books that make it possible to read out a dead person’s memories and half-life.
>>>
NEW:
<<<
Books that make it possible to read out a dead person’s memories and the course of their life.
>>>

### [A] L1051 — 兄貴分 asserted as a literal sibling
WHY: 兄貴分 is a big-brother *figure*; Otto is not Garfiel’s brother. “his big brother’s” states a family relationship the raw does not, and a first-time reader has no way to discount it. Relationship label restored without lengthening the sentence.
OLD:
<<<
At the profile of his big brother’s frustration, Garfiel, standing beside him, said, “Otto-nii…” with concern.
>>>
NEW:
<<<
At the frustrated profile of the man he called his big brother, Garfiel, standing beside him, said, “Otto-nii…” with concern.
>>>

### [mech] L921 — `check_render.py` failure inside this segment
WHY: `python3 check_render.py final_if_routes/if_gluttony_final.md` reports “`***` has no blank line before it” at L921. Adds the missing blank line only; the `***` itself is untouched. (The same failure at L436, L1228 and L1765 is outside this range — segments 2, 5 and 6.)
OLD:
<<<
Please, *Natsuki Subaru*. If you’re a hero, help me.
***
>>>
NEW:
<<<
Please, *Natsuki Subaru*. If you’re a hero, help me.

***
>>>

## Declined
- [C] L929 “Patchwork, patchwork, patched together…” — checked by script: the raw’s ツギハギ ladder is ツギハギ/ツギハギ/ツギハギして, and the final uses “patchwork” for the noun and “patched together” for the する-verb *consistently at every one of the ladder’s ten appearances in the file* (L9, L13, L444, L929, …). Token count matches (3 for 3). Not a partway lexeme switch; changing this one instance would break file-wide consistency.
- [C] L935 かの有名な名探偵 → “the famous detective”: 名 (master/great) collapsed into 有名な. “famous master detective” would restore it, but the sentence is already carrying the settled Poirot fix and the loss is one degree of praise. DL-0041 loss, logged.
- [C] L977 きっと dropped from Meili’s 『きっとお仕事失敗しなかったのよねえ』 (“surely wouldn’t have failed”). One-word restoration, but the segment is already at eight edits.
- [C] L989 『お前たちを**救えた**『ナツキ・スバル』がしたこと』 → “everything *Natsuki Subaru* was able to do for you”: the predicate 救えた (“who was able to save you”) is absorbed into “do,” breaking the raw’s 救った(L987)/救えた(L989) escalation. Real DL-0041 loss; declined only on budget.
- [F, declined] L1041 “At the coolly delivered question, Reinhard turned with his eyes wide.” — raw 冷然と響く問いかけを放った**オットーに**…振り返る. “To Otto” is dropped, so for one clause the coolly delivered question can be misread as Reinhard’s own preceding line. Resolves in the next clause (“Otto nodded with a ‘Yes’”); adding “to Otto” would fix it if the applier has room.
- [C] L1017 プリステラで発生した大罪司教たちによる魔女教の大被害 → “The Witch Cult and the Sin Archbishops had done enormous damage” makes them two parties rather than the Archbishops of the Cult.
- [C] L1021 東へ向かった顔ぶれの中にはあった — “among the party that went east” dropped from “There were grounds enough.”
- [C] Small DL-0041 attrition elsewhere, all left alone: L744 そう感じる (framing verb), L774 本の (search *for books*), L804 丸っと (“wholly” back to normal), L814 二十三**人** (person counter), L818 あれから, L822 禁書庫**も**, L834 それこそ, L906 はもちろん, L910 はず/お前なら, L979 the two も in Julius’s line.

## Raw defects
- none

## Glossary proposals
- none. (Note for the maintainer: the Gluttony IF entry’s 32-run is raw L11 / final L11, segment 1, not this range. This segment’s four ツギハギ lines are the standard 2/2/2/3 ladder and match.)

## Re-render brief
- not needed. Eight edits, but every one is an isolated sentence; there is no loose paraphrase, no compressed scene, no attribution confusion, and the 「――――」 beats (final L778, L870) are both minimal, distinct, and correctly unvoiced. Re-rendering this segment would cost more than it buys.

## Systematic observation (not a re-render trigger)
- **Rule broken repeatedly:** `AGENTS.md` § Formatting requires dialogue-final 「……」 to render as `…` (trailing off) and reserves the closing em dash for interruption. In this segment about half the trailing 「……」 lines are converted to em dashes: L830 (辿り着かなきゃ……), L850, L858 (それから……, where Emilia then echoes “…And then?” with an ellipsis), L1007, L1027, L1091; the other half correctly keep `…` (L758, L860, L896, L1055). Some are defensible as interruptions (L850, L1007), but L830/L858 are plainly trailing off. Cosmetic, mechanically fixable file-wide; not worth eight more surgical edits here.
