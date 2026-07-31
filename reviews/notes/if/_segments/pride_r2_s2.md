# if_pride (re-render) segment 2 (final L428–747) — fidelity review

## Boundary
- confirmed. Raw 595 and 1019 are both `※ ※ ※` dividers; final L427 and L747 are the matching `***`. Segment opens on "Satella's identity came out in detail nearly two months after that." (raw 597) and closes on the last line of the Blue/Felix cell scene (raw 1017).

## Applied

### [B] L523 — quantifier (DL-0041)
WHY: 数百年ぶりに = "for the first time in several hundred years"; "in centuries" drops the 数百 quantifier. Free substitution, same clause shape, Petelgeuse's register unaffected.
OLD:
<<<
for the first time in centuries, have filled every seat!
>>>
NEW:
<<<
for the first time in several hundred years, have filled every seat!
>>>

### [A] L727 — invented content + lost repetition
WHY: raw 989 「殿下、殿下は？」 — the second 殿下は？ is the same bare elliptical the render already gives as plain "Her Highness?" at L717 (raw 973). "where is" supplies a question the raw does not ask and breaks Blue's identical-phrase looping, which the glossary voice card says *is* the damage. 殿下 ×3 preserved either way.
OLD:
<<<
Her Highness, where is Her Highness? Her Highness, who was she with
>>>
NEW:
<<<
Her Highness, Her Highness? Her Highness, who was she with
>>>

### [F] L725 — dialogue-final punctuation on an abandoned sentence
WHY: raw 987 ends 「……この調子を見るとな」, a thought Subaru lets trail. The English quote is a fragment ("But looking at the state of this,") and the comma reads as a normal completed-quote-plus-tag, so the reader waits for a completion that never comes. `…` per AGENTS.md § Formatting (trailing off). No change to what the sentence says.
OLD:
<<<
But looking at the state of this,” Subaru said.
>>>
NEW:
<<<
But looking at the state of this…” Subaru said.
>>>

`python3 check_render.py final_if_routes/if_pride_final.md` — 0 failures; one 128-word paragraph warning at L805, outside this segment and untouched.

## Declined
- [C] L519 「サテラ＝エミリアのことがわからなかった間」 → "while Satella, while Emilia, had been nothing he could know anything about" — the `＝` equation survives only as apposition-by-repetition and the clause is slightly stiff; recasting would be a rendering decision, not a repair.
- [C] L481/L491 「そうデス！」 → "Indeed!" set roman; GLOSSARY.md's Petelgeuse card lists the tic as "*Indeed!*". Italicizing would add emphasis the raw does not mark, and both occurrences are internally consistent. Flagging rather than editing.
- [C] L459 *sloth* italicized where raw 639's 怠惰 carries no 『』 (unlike 『勤勉』 at raw 789, correctly italic at L575). The sin-name pun justifies it; left.
- [C] L603 微精霊 → "lesser spirits"; the corpus mostly uses "minor spirits" (arc06 ch005/006/007) but "lesser spirits" also has precedent (arc06 ch013). Not settled in GLOSSARY.md; left.
- [C] Meili's お兄さん appears twice inside raw 855 and twice inside raw 861; the final carries one Onii-san in each (never "mister", per GLOSSARY.md). Doubling it in English would be clunky.
- [C] L529 「そうか、消えるのか」 → "She's snuffed out." — 消える is intransitive "vanishes"; "snuffed out" reads slightly more agentive. The beat's coldness depends on the shorter phrase.
- [C] L613 raw 835's mid-line 「――後悔は長くしろよ」 dash-pause rendered as a period; the pause is lost, the sense is not.
- [C] L575 "Petelgeuse, who wielded all of these and … his own pet word." is a verbless fragment mirroring the raw's left-dislocation; the following sentence recovers it. Borderline F, not worth a recast.
- [C] L687 「四百もの死」 — the intensifier もの ("as many as") not carried; the number is.
- [C] L679 「力の及ばぬ強敵」 — 強敵 merged into "an enemy beyond their strength"; the "powerful" head-noun force is folded in.

## Raw defects
- none in this range.

## Glossary proposals
- none. (Possible future entries, not needed to ship: 微精霊 lesser vs. minor spirit; whether Petelgeuse's "Indeed!" is italic.)

## Re-render brief
- not needed. Three surgical edits; the segment is otherwise sound.

## Retry information delta
- Checked only after finishing the independent review. Every item the prior brief raised inside this range is fixed in the new render: raw 681's 「穴が開くほどに見つめた愛しい少女の顔」 restored (L485); Wrath left ungendered and 今は kept (L499); 勝手がわからないんですが restored (L505); the さあ ladder now 1/2/3 (L523) and the なんと ladder 5/5/4 (L507); 絶望的に restored (L551); 作戦/切り札 correctly Subaru's (L559); the 何を run now eight with no supplied verb (L579); 仲間 → "comrades" ahead of the 友達 joke (L627); the cheek-wipe and shrug restored (L631); 奴 kept as "guy" (L691); 「私は、何のために」 identical both times (L717); all four wordless 「――――」 beats present and individually worded (L453, L483, L645, L711); 立て看板's theft modifier, 物知らずなスバルにご教授, 止血するどころか, 容赦なく, しばしの沈黙, head-tilt beat, 不埒な望み／不相応な考え, and the 適用されたのか speculation all restored. No compression pattern remains in this range, and no padding: the render adds no imagery or motive the raw lacks. New information the pipeline did not previously have, all local and already applied: the 数百年 quantifier at raw 727, the invented "where is" in Blue's second 殿下は？ at raw 989, and the comma-vs-trailing-mark on the abandoned line at raw 987. Nothing here authorizes another retry.
