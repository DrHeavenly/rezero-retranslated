# if_sasageru (re-render) segment 1 (final L1–557) — fidelity review

## Boundary
- confirmed. Raw L1–695 maps to final L1–557 exactly: raw's ten △▼ divider rows (L5, 167, 171,
  209, 323, 327, 449, 453, 691, 695) → the final's ten `***` (L5, 119, 123, 153, 247, 251, 337,
  341, 553, 557). Segment ends on the `***` closing prayer 5; final L559 (Lumela bursting in)
  belongs to segment 2. Read on to raw L729 / final L579 for continuity.

## Applied
### [A] L545 — 息の長い mistranslated as "long-winded"
WHY: raw L681 「どれだけ息の長い問題であるのか」 — 息の長い is *long-running / long-lasting*
(the Witch problem has outlived four hundred years). English "long-winded" means verbose, which
is a different assertion and is what a first-time reader will take. One-word fix, no other change.
OLD:
<<<
how long-winded a problem was this going to be?
>>>
NEW:
<<<
how long-lived a problem was this going to be?
>>>

### [F] L541 — wordless beat restates the narration sentence directly under it
WHY: raw L677 「――――」 is followed immediately by L679 「思いがけない単語に、スバルとベアトリスが息
を呑んだ」. The beat is rendered "Neither Subaru nor Beatrice spoke." and the next paragraph is "At
the unexpected word, Subaru and Beatrice caught their breath." — the same two names and the same
fact in consecutive one-line paragraphs, which reads as an editing stutter (REVIEW.md § Class F,
"a passage that repeats itself"). The beat still says only what the silence says; it just stops
duplicating the sentence that follows it. Content unchanged.
OLD:
<<<
Neither Subaru nor Beatrice spoke.
>>>
NEW:
<<<
Neither of them answered.
>>>

## Declined
- [C] L487 "He gave Nicola nothing back." shares its formula with L105 "She gave nothing back."
  Only two of sixteen beats collide, they sit 380 lines apart, and each fits its own moment;
  flattening one to "Subaru said nothing." would reintroduce the rejected formula. Reported, not
  edited.
- [C] L83 raw L113 「彼女は――」 hands off to the Mad Prince naming her; the final closes it as
  "After all, there was the presence that had appeared at her leisure in the sky above this frozen
  glacier." The reveal still lands one line later; restoring the hand-off is a paragraph rebuild.
- [C] L99 「――きたのよ」 is subjectless; "She has come, in fact." picks the Witch. The scene
  supports it (Beatrice's call pulls Subaru's eyes back to the woman overhead), but it does close
  a small ambiguity. Recasting costs a beat of Beatrice's clipped register.
- [C] L141 "the drifting continues" against L125 "the drifting continued" — the raw's own
  揺蕩い続けた / 揺蕩い続けている shift, preserved against DL-0007's blanket past tense. Left as the
  raw has it; flagged so no later pass "corrects" it into agreement.
- [C] 『逆賊』アルデバラン takes three apposition shapes: "Aldebaran the Traitor" (L319), "the
  Traitor, Aldebaran" (L489), "the Traitor Aldebaran" (L519). The epithet word is stable; only the
  comma/order varies. Not worth three edits.
- [C] L65 絶氷 → "unmelting ice" (the prism) vs L489 "absolute ice"; both read well in place.
- [C] L163 お魚さん → "a poor fish" drops the -san diminutive of Lumela's baby-talk. The carp on
  the chopping board (raw L415) is correct at L313.
- [C] L101 "being spared like that" for 思いやられる — "spared" can momentarily read as "exempted."
  Mild; the preceding sentence disambiguates.
- [C] L393 「『死者の書』の書架」 → "shelves of the Tome of the Dead"; GLOSSARY gives pl. "Tomes"
  and shelves imply plural, but the singular reads as the name of the class of book.
- [C] L321–325 the raw's three lengthening dash rows are reproduced as bare em-dash paragraphs
  (2 / 4 / 6, matching the raw's 4 / 8 / 12 half-width units). The prior review argued a bare
  em-dash line cannot stand alone in English; here it reads as intended and check_render passes.
- [C] British spellings (rumour, colours, clamouring, honoured) — present across six other shipped
  finals, so house-tolerated, not a segment finding.
- [C] お母様 → "Mother" matches Arc 6 ch. 2 / ch. 90 precedent for Beatrice; "Mother-sama" is used
  elsewhere only for Shaula's かか様 and Greed IF. No change.

## Raw defects
- none

## Glossary proposals
- none

## Re-render brief
- not needed

## Retry information delta
- The re-render is a large, verifiable improvement, not a reshuffle. Checked against the prior
  brief's specific charges within this range: the beat formula is gone (**16 wordless beats for the
  raw's 16 dash-only lines — L9/103/125/147/211/215/277/509/529/539/559/587/597/621/631/677 — all
  present, all individually worded**, including the four the last render dropped: raw L103 → final
  L81, L125 → L95, L147 → L105 (■■■'s reply-silence, correctly hers, "She gave nothing back."),
  L215 → L159); the dropped narration block at raw L603–605 is rendered **in place** at final
  L469–471 (vice-squeezed wait → letdown → forced growl → Nicola's flustered hand-waving), so
  "D-don't be angry" now answers something; 残念 runs **4** at L51 and 暗い runs **4 / 4** at L125
  and L141; glossary drift is repaired (yin magic L283, Return by Death L411, Master-sama L179,
  carp on the chopping board L313); the prayer opening is byte-identical across all fourteen
  prayers and prayers 1–5 end correctly (name / carry a life / yesterday / mourn a death /
  embrace); hedges are back (らしい L97, L273, L277, L293; だろう L11, L29; かもしれない L411, L427);
  and eight of the prior note's own declined items in this range were fixed anyway (地獄耳,
  皆無だろう, 貴君ら plural, 好悪や憎悪 as three terms, the 受ける doubling, 奥底に沈んだ, はず at
  L357, 他ならぬ at L403).
- **New information for the pipeline, small but real:** fixing the beat formula introduced a new
  failure mode at final L541 — where the raw's narration *immediately after* a 「――――」 already
  names the reaction (息を呑んだ), a beat that also names it produces two consecutive sentences
  saying the same thing about the same people. The rule to carry forward: the converted beat must
  say what the silence says *and not what the next sentence already says*.
- One genuine Class A survived the re-render and was not in the prior brief: 息の長い問題 → "long-
  winded" (raw L681 / final L545), a semantic slip, not a formula defect.
- Two edits, both sentence-level or smaller; nowhere near the volume or structural triggers. No
  re-render.
