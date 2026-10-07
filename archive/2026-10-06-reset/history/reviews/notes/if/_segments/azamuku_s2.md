# if_azamuku segment 2 (final L258–527) — fidelity review

## Boundary
- confirmed. Raw L261 is the `△▼△▼△▼△` divider, so the segment opens on raw L263 「――連れてきた」 and
  closes on raw L529 (Louis waking) before the divider at raw L531. In the final that is the `***`
  at L257 → content L259–L525, with the closing `***` at L527. Aligned.

## Applied

### [A] L361 — glossary: 『試験』 is Examination, never "Trial"
WHY: raw L365 「失いたくなかった相手を『試験』の名目で失って」. `GLOSSARY.md` (Arc 6, 試験/試練) is
explicit: 試験 → Examination, and "Never render 試験 as 'Trial.'" Sole occurrence of "Trial" in the file.
OLD:
<<<
under the name of a Trial
>>>
NEW:
<<<
under the name of the Examination
>>>

### [A] L369 — KB term drift: 魔獣 is Witchbeast
WHY: raw L373 「三大魔獣」. `REZERO_KNOWLEDGE_BASE.md` / `GLOSSARY.md`: 三大魔獣 → **Three Great
Witchbeasts**; "mabeast" is never used. Sole occurrence in the file.
OLD:
<<<
Three Great Mabeasts
>>>
NEW:
<<<
Three Great Witchbeasts
>>>

### [A] L315 — wordless beat rendered with the file's boilerplate sentence
WHY: raw L319 「――――」. The final uses the invariant "Subaru said nothing." here *and* again at L479
for raw L483, so two different silences are rendered by one identical sentence (the Gluttony-IF
failure mode). This one is Subaru's blank non-reaction to the name, which is why Vincent restates it
in full in the next line; the L483 one is speechless rage. Differentiated the first; L479 left as is.
OLD:
<<<
“Vincent Vollachia.”

Subaru said nothing.
>>>
NEW:
<<<
“Vincent Vollachia.”

Subaru had no answer.
>>>

### [A] L489 — dropped head noun (DL-0041)
WHY: raw L493 「カララギ都市国家や、グステコ聖王国に」. The final keeps "the Holy Kingdom of Gusteko"
in full but reduces the parallel 都市国家 to bare "Kararagi", losing the head noun and the parallelism.
OLD:
<<<
or into Kararagi, or into
>>>
NEW:
<<<
or into the Kararagi City States, or into
>>>

### [A] L517 — wrong speech act
WHY: raw L521 「やかましくて敵わぬ」 is a complaint — "the noise is more than I can stand" — and the
narration attached to it is 静かにそう嘆息した ("sighed the words out quietly", kept in the final at
L519). "I will not have it be noisy" converts the sigh into a standing prohibition.
OLD:
<<<
I will not have it be noisy.
>>>
NEW:
<<<
I cannot abide the noise.
>>>

### [A] L373 — dialogue-final punctuation + lost hedge
WHY: raw L377 ends 「……と、そう言い張ってやることもできるが……」 — trailing off on an unspoken *but*,
which is what Subaru answers. The final's em dash reads as an interruption and drops the が.
OLD:
<<<
constitutes the Kingdom’s breach of it—
>>>
NEW:
<<<
constitutes the Kingdom’s breach of it, but…
>>>

### [A] L437 — dialogue-final punctuation
WHY: raw L441 ends 「無価値な存在だと……」. Ubilluk trails off invitingly, leaving Subaru the sentence to
finish; the em dash makes it read as Subaru cutting him off.
OLD:
<<<
Natsuki Subaru-san—
>>>
NEW:
<<<
Natsuki Subaru-san…
>>>

### [A] L353 — dialogue-final punctuation
WHY: raw L357 ends 「この城の敷地に飛ばされてて……」; the final closes it on a full stop.
OLD:
<<<
dropped inside this castle’s grounds.
>>>
NEW:
<<<
dropped inside this castle’s grounds…
>>>

## Declined
- [C] L329 「アラキア、余計な口を叩かぬことだ。――貴様が真に欲するものを…」 — the raw's mid-line 「――」 marks a
  shift of addressee from Arakiya to Subaru (貴様 / "the thing you want to take back" = Rem). The final
  runs both sentences together so the second can read as still addressed to Arakiya. Any fix that names
  Subaru supplies an address the raw only implies, and restoring the dash alone would not resolve it.
  Left as is; flagging for the record.
- [C] L333 「確認の意を込めたスバルに応じたアラキア」 — Subaru's confirming *question* ("Arakiya-chan?"), not a
  look; the final has "answering the look Subaru had shot her." Rewording costs more than it buys.
- [C] L267 「いきなりはダメ」 → "Don't do it all at once." "All at once" is a valid English idiom for
  "suddenly", so this is a wording preference, not a meaning error.
- [C] L381 「少しばかり脅しすぎ」 → "laying it on a bit thick" softens 脅し ("threatening him"); the idiom's
  voice fits Ubilluk and the threat is unmistakable from context.
- [C] L405 「王国の『星詠み』さん」 drops the -san from Ubilluk's address form. His liberal honorifics are a
  voice trait, but "Stargazer of the Kingdom-san" does not scan; declined.
- [C] L441 「相手の術中に嵌まった」 → "completely inside the man's technique" is a near-calque; borderline F,
  but "he walked straight into it" opens the same paragraph, so a "trap" repair would double the image.
- [C] L319 vs L333 render 美丈夫 as "the black-haired beauty" and "the beautiful man" respectively.
  Consistency call that reaches outside this segment; left to a file-wide pass.
- [C] L443 "Not as a lie, not for anything" — the second clause has no source in 「嘘でも言えない」, but it is
  emphasis only, and cutting it would leave a stub sentence.
- [C] L501 「すぐに……」 → "we'll get it—": mildly supplied completion, but Rem does interrupt him here, so
  the em dash is defensible.

## Raw defects
- none

## Glossary proposals
- none

## Re-render brief
- not needed. Eight edits is above the nominal segment threshold, but the count is inflated by
  mechanical fixes: two settled-term substitutions, three dialogue-final punctuation marks, one dropped
  head noun. There is no paragraph-scale divergence, no compression of scenes, no sustained misreading
  of who is doing what, and speaker clarity holds throughout. A re-render would discard a good render.

## Systematic defect (file-wide, beyond this segment)
- **Rule, not a list:** the raw carries **27** wordless 「――――」 beat lines. The final renders them with
  one invariant boilerplate frame — `<Name> said nothing.` — at **15** places (L175, 315, 479, 755, 795,
  881, 1095, 1257, 1413, 1805, 1843, 1901, 2141, 2185, and inside 1913). This is the Gluttony-IF failure
  mode: every silence is flattened to the same sentence, and a misattributed beat cannot be seen. Each
  beat must be a *minimal* narration fragment saying only what **that** silence says, attributed to the
  right character. I differentiated the one pair inside my own range (L315 vs L479); the remaining
  thirteen sit outside it and need a single file-wide pass, not sentence-level patching by segment.
