# if_gluttony segment 6 (final L1497–1937) — fidelity review

## Boundary
- confirmed. Final L1496 `***` = raw L1503 `※※` divider; final L1498 “He said nothing.” = raw L1505 「――――」; final L1937 `***` = raw L1945 `※※`. Alignment is exact across the whole segment.
- Note: the 32-repetition ツギハギ run recorded in `GLOSSARY.md` is at raw L11, outside this segment. The two patchwork refrains inside my range (raw L1775–1781, L1937–1943) are 2/2/2/3 tokens per block and the final reproduces 2/2/2/3 with “Patchwork” throughout — verified by script.

## Applied
### [A] L1606 — counted run
WHY: 「積み上げ、積み上げ、積み上げ続ける」 is three; the final stacks four.
OLD:
<<<
methods stacked and stacked and stacked and stacked, dedicated to killing him
>>>
NEW:
<<<
methods stacked and stacked and stacked, dedicated to killing him
>>>

### [A] L1710 — lost lexical payload (DL-0041, the glossary's own example)
WHY: 「お前らは、すごい奴らだ」 — “incredible” keeps the praise and drops 奴ら. DL-0041 names this exact compression as Class A.
OLD:
<<<
You lot are incredible. So I’ll kill you without cutting a single corner.
>>>
NEW:
<<<
You lot are amazing guys. So I’ll kill you without cutting a single corner.
>>>

### [F] L1614 — local incoherence (word already spoken)
WHY: Raw cuts Otto at 「……爆発的に……」 and the narration supplies the unsaid verb 増えた. The final's dialogue already ends on “exploded,” so the narration then reports him as about to say a word he has just said.
OLD:
<<<
Otto was going to say *exploded*, and Subaru held out a palm.
>>>
NEW:
<<<
Otto was going to go on, and Subaru held out a palm.
>>>

### [A] L1819 — dropped hedge
WHY: 「魔女教とやらの大暴れ」 — とやら marks the Witch Cult as something this Subaru only knows by hearsay; the final states it flat.
OLD:
<<<
The scar cut by the rampage of the Witch Cult was less deep than warped.
>>>
NEW:
<<<
The scar cut by the rampage of the so-called Witch Cult was less deep than warped.
>>>

### [F] L1620 — idiom collision
WHY: 「目的は一つ」 = the purpose was a single one. “was one thing” reads as the English idiom “X is one thing, Y is another,” and the next line (“The greatest purpose was—”) then contradicts the reading the reader just built.
OLD:
<<<
Subaru’s purpose in staging a flood on the ground of the Water Gate City was one thing.
>>>
NEW:
<<<
Subaru’s purpose in staging a flood on the ground of the Water Gate City was a single one.
>>>

### [F] L1764–1765 — missing blank line before the scene break
WHY: `AGENTS.md` § Formatting requires a blank line around `***`; this one is glued to the preceding paragraph. No `***` added or removed. (`check_render.py` currently reports 0 failures / 0 warnings on the file, so this is not tool-caught.)
OLD:
<<<
the conversation was cut off by force.
***
>>>
NEW:
<<<
the conversation was cut off by force.

***
>>>

## Declined
- [F] L1498 “He said nothing.” opens the scene with a pronoun that has no antecedent (raw 「――――」 is likewise unplaced). Naming Subaru would close an ambiguity the raw keeps; it resolves on the next line. Left.
- [C] The eight 「――――」 beats in this segment are all rendered “He said nothing.” None are stacked adjacent, and the raw repeats the identical token, so the uniformity is faithful rather than lazy. Left.
- [C] L1604 「あらゆる人間からの忠告」 → “warnings from every human being he had met”; “he had met” is unsourced but harmless and load-bearing for the English. Left.
- [C] L1620 「洪水による被害を生み出した」 → “staging a flood” sheds 被害 (the damage). Restoring it would need the sentence rebuilt. Left.
- [C] L1696 「きっと同じことを言っただろうよ」 — きっと dropped from “he’d have said the same thing.” Left.
- [C] L1572 「不意打てる機会」 → “an opportunity to strike”; loses the surprise-attack element of 不意打ち. Left (the sentence's rhythm carries the point).
- [C] L1787 「……あるべきだと思ったが」 — the と思った frames it as Subaru's own judgement; the final asserts it. Modality survives in “ought reasonably to.” Left.
- [C] L1899 Rom's 「じゃろうよ」 old-man register is flattened to neutral English. He is deliberately unnamed here (raw 「禿頭の巨人族」, correctly withheld in the final), so the dialect is the only marker — but adding one would be re-rendering a voice, not a surgical fix. Left; worth a voice note if he recurs.
- [C] L1793 『偽物』 is quoted in the raw but plain in “The self nobody needed, the fake,” while *Natsuki Subaru* around it is italicized. Cosmetic. Left.

## Raw defects
- Raw L1667 asks 「俺**を**知ってる人間の中で」 (people who know me) while the five repetitions at L1673–1697 ask 「俺**が**知ってる人間の中で」 (people I know). Almost certainly an author slip in the first instance. The final reproduces the discrepancy exactly (L1660 “the people who know me” vs L1666+ “the people I know”) — correct handling, logged only.

## Glossary proposals
- none

## Re-render brief
- not needed. The six findings are isolated point defects of four different kinds; no rule is broken repeatedly and nothing here needs work above the sentence. The segment's hardest material — the staged name-withholding of the bald giant, the six-voice call-and-response with each speaker's tic intact, the 俺を/俺が slip, Shaula's ッス register, the patchwork refrains — is all rendered correctly.
