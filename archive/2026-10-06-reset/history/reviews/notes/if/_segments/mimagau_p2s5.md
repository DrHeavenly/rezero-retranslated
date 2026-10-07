# if_mimagau part 2 segment 5 (final L2384–2780) — fidelity review

## Boundary
- confirmed. L2384 is the `***` for the divider at raw 1441; L2385 ("The Ulgarms in the forest have been swept out…") is raw 1443, Roswaal's `とーぉも` line. The final ends at L2779 (raw 1839) with no `《了？》` tail and no other serialization artifact.

## Applied
### [A] L2649 — dropped "Emilio-kyun" (the counted tic) and the cleft
WHY: raw 1709 「エミリオきゅんのところに残っててほしいって頼んだのはアタシだから」. The render converted エミリオきゅん to "you" and dropped the のはアタシだ cleft. The raw has 21 occurrences of エミリオきゅん; the final has 20 — this is the one missing.
OLD:
<<<
“Sorry, sorry, don’t be angry at Tink. Staying with you was what I asked her to do.”
>>>
NEW:
<<<
“Sorry, sorry, don’t be angry at Tink. I’m the one who asked her to stay with Emilio-kyun.”
>>>

### [A] L2531 — repeated 万全 rendered two different ways in adjacent lines
WHY: raw 1591 「兄様が、万全なら」 and raw 1593 「レウが思い描いてる万全なラウ」 are the same word, and Subaru's reply picks it up deliberately. L2533 already has "at full strength"; L2531 has "whole".
OLD:
<<<
“…If Nii-sama were whole, you would not say it that way.”
>>>
NEW:
<<<
“…If Nii-sama were at full strength, you would not say it that way.”
>>>

### [A] L2571 — characterizing clause turned into a present action
WHY: raw 1631 「目つきが悪いと自嘲する彼女のその笑み」 — 自嘲する is a relative clause describing what she habitually does about her eyes, not something she does in this beat. As rendered it reads as an act performed just now, which is business the raw does not have (she only grins).
OLD:
<<<
She mocked her own eyes for the bad look of them, and in that moment her smile
>>>
NEW:
<<<
She was always mocking her own eyes for the bad look of them, and in that moment her smile
>>>

### [F] L2717 — tag makes Emilio sound like he is talking about an absent third party
WHY: raw 1777 「また、スバルには助けられちゃったね」 is passive with Subaru as agent, addressed to her. "Subaru saved me again, didn’t she." attaches a third-person tag to a line spoken to her face; a first-time reader briefly looks for someone else in the courtyard. The passive restores the raw's shape and points the tag at the speaker; nothing added.
OLD:
<<<
“Subaru saved me again, didn’t she. I’m the one who ought to be thanking you.”
>>>
NEW:
<<<
“I’ve been saved by Subaru again, haven’t I. I’m the one who ought to be thanking you.”
>>>

## Declined
- [B] L2529 「胸を張っていい」 → "it’s fine to stand up straight" is a shade literal; "hold your head high" is the idiom. Understandable as-is, and the line's rhythm carries. Left.
- [C] L2427 raw 1487 「身長が、手足が伸びても」 — the concessive ても flattened to "and". The juxtaposition still carries the contrast; adding "and yet" is a style edit.
- [C] L2387 raw 1447 「自分の主でありながら」 — same flattened ながら, inside a merged sentence I will not touch.
- [C] L2557 raw 1617 「……というから」 — the hearsay hedge on Rew's knowledge of the Royal Capital is dropped; "in point of fact" plus the causal "so" covers the reasoning, and inserting "by all accounts" would crowd an already long sentence.
- [C] L2441 raw 1501 「気軽に見にこないでよ」 — the negative imperative became a complaint fragment. Same grumble, same content.
- [C] L2509 生憎 → "Sorry" rather than "unfortunately"; fits her voice.
- [C] L2695 "saying thank you first is the good one" — mildly off-idiom but parses; Emilio's register is plain.
- [C] L2633 「そんな目をしてもダメだよ」 → "Making eyes at me won’t help!" imports a flirt reading the raw does not specify, but Subaru is in fact flirting; not worth reopening.
- [C] L2757 何度も何度も (twice) → "over and over and over" (three); idiomatic English, count not load-bearing here.
- [C] L2385 the drawl とーぉも lands on "loooonger" rather than on the "indeed" that renders とも; the brief only requires the drawl be spelled into the line, which it is.

## Raw defects
- Raw 1819 「「ん」とエミリアは笑い」 — エミリア where the character is エミリオ, the only occurrence of Emilia's name in either file. The render (L2759, "when Emilio said, ‘Mm,’ and smiled") is correct: the whole surrounding scene is Emilio, he answers in the next line, and Emilia does not exist in this route. Confirmed; not re-fixed.
- Raw 1617 「彼女の代わりに」 — feminine pronoun whose referent is Emilio, male here. The render (L2557, "in his stead") is correct: 王都でエミリオを助けたスバル makes Emilio the only possible referent, and Subaru is the sentence's subject so 彼女 cannot be her. Confirmed; not re-fixed.
- No other raw errors in 1443–1841. The `《了？》` at raw 1841 is correctly absent from the final.

## Glossary proposals
- none

## Re-render brief
- not needed

## Retry information delta
- not applicable

## Notes for the orchestrator
- `python3 check_render.py` was not run: per the dispatch I edited no file but this note. The four edits above are all in-sentence and introduce no CJK, bold, straight quotes, or empty quote pairs.
- Motif check across segments (reported for information only, no edits outside my range): 寝起きがいい reads as one sentence-idea at all three points — L1959 "Subaru woke easily. Her brain switched on fast", L2227 "Subaru’s brain, which woke up unnaturally fast" (raw 1197 has 異様に, so the variance is the raw's), L2415 "She had claimed of herself that she woke easily. She woke far too easily." The hand-held-while-unconscious pay-off (L1959 → L2419) is consistent.
- The oni pun pairs correctly across the segment seam: L2375 "more demonically inspired than an oni" (raw 1431) and L2595 "That’s demonically inspired, isn’t it." (raw 1655). 鬼 is never rendered "demon" where it means the race.
- The proverb pair is correct and literal at both points: L2567 "‘Talk about next year and the oni laughs.’" and L2593 "Laughing with an oni while I talk about next year—that’s been a dream of mine."
- Counts verified: raw 1453's 3/1/6 split survives at L2393; raw 1681's four Return by Deaths survives at L2621.
