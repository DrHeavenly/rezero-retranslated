# if_mimagau part 1 segment 1 (final L2–319) — fidelity review

## Boundary
- confirmed. Final L3 (*This has turned into something seriously bad.*) = raw L3 ――これは本気でマズいことになった。
  Final L317 ("It did not reach anybody's ears.") = raw L451 と呟いたのは、誰の耳にも届かなかった。 and final L319 `***` = the raw's
  fourth divider row at L453. Final L321 already belongs to the next scene (raw L455, the Forte tip).

## Applied
### [A] L7 — 聞いたことがあった rendered as "worth hearing"
WHY: 「お金がないことが人の心を貧しくする、という話は聞いたことがあったが」 = she had *heard* the saying before. The final turns it
into an evaluation ("was a thing worth hearing"), which is not what the raw asserts and breaks the "but I never knew…" contrast.
OLD:
<<<
That having no money makes a person’s heart poor was a thing worth hearing, but nobody had mentioned it applied to other people too.
>>>
NEW:
<<<
That having no money makes a person’s heart poor was a thing heard about before, but nobody had mentioned it applied to other people too.
>>>

### [A] L297 — dropped speech turn (raw L419 「――？」)
WHY: raw L419 is a standalone wordless turn from the youth, answering Subaru's babble at L417; the final swallows it entirely and
goes straight to the narration of raw L421. Restored as a minimal beat at the head of the existing paragraph, no new business.
OLD:
<<<
Perhaps he had no idea of his own beautiful face; the youth flourished that beautiful weapon
>>>
NEW:
<<<
He made a small, questioning sound, and nothing more. Perhaps he had no idea of his own beautiful face; the youth flourished that beautiful weapon
>>>

### [F] L183 — subjectless fragment
WHY: "Once again, and plainly, spoken to set right…" has no subject and no finite verb; a first-time reader has to reassemble it.
Raw L279 はっきり言い切ったのだった has the youth as subject. Same content, now parses.
OLD:
<<<
Once again, and plainly, spoken to set right the wrongdoing in front of him.
>>>
NEW:
<<<
Once again, and plainly, he stated it, to set right the wrongdoing in front of him.
>>>

### [F] L211 — speaker of the next line reads as the youth
WHY: "the youth hesitated." followed by a paragraph break and a quote sends the reader to the youth; the line is Tink's (confirmed
by raw L317 Subaru's 「言い方！」 and L319 the youth's 「――ティンク、そんなに調子のいいこと言わないでよ」), and the misread runs three
lines before it is corrected. The raw's 青年は迷い、 is a comma, not a full stop; the English full stop hardens the wrong attribution.
Speaker naming only, no invented business.
OLD:
<<<
Faced with Subaru’s proposal, the youth hesitated.
>>>
NEW:
<<<
Faced with Subaru’s proposal, the youth hesitated—and it was Tink who spoke up.
>>>

## Declined
- [C] L241 「文字が読めない……」 → "I can't read…" drops the head noun 文字; the following sentence ("the signboards… completely
  unreadable") repairs it immediately, and the bare line is the funnier beat. Left alone.
- [C] L49 「無一文状態で異世界に投げ出され」 → "dumped into another world without a coin that worked" supplies "that worked"; it is
  consistent with L7/L13 and reads well. Left alone.
- [C] L57 「二重の世界剥離を続けていた」 → "and it had been going nicely" adds an evaluation the raw does not make. Too small to be
  worth disturbing the sentence.
- [C] L61 「自分がいなくなったあと」 → "once they were rid of—" adds a note of burden the raw's neutral "after I'm gone" lacks; the
  English needs a transitive verb to cut off on, so the fix would cost more than it buys.
- [C] L221 「本当に、何のお礼もできないんだよ？」 → "You really do understand there's no way I can repay you?" supplies the
  confirmation-seeking frame; だよ？ supports it and the voice is right.
- [C] L289 「そっと握ってくる」 → "took the hand" drops そっと. Free-ish, but the sentence is already long; not worth it.
- [C] L25 the 仮装/実装 pun is unreproducible in English; "costume… implementation" keeps the content and the confusion. No fix exists.
- [C] 三白眼 is rendered "sanpaku eyes" (3× in range, internally consistent) where `final_chapters/arc_1/arc01_ch001_final.md` L11
  glosses the same term descriptively ("sharp eyes, with white showing below the irises"). Cross-file inconsistency, not a
  segment-level defect — flagged for the story-level call rather than edited.

## Raw defects
- none

## Glossary proposals
- **三白眼** — settle one rendering across the project. Arc 1 ch. 1 glosses it descriptively; this final uses the untranslated
  "sanpaku eyes." Either is defensible, but the pipeline should pick one.

## Verification notes
- Gender tokens all survive: 『女』 ×2 → italic *woman* / *women* (L107); メスだよ → "Female." (L271); 乙女のピンチ → "in a maiden's
  moment of crisis" (L113); 十七歳 (L113); 「うだうだと口数の多い女」 → "a woman who natters on and on" (L127). The narration carries no
  gendered pronoun for Subaru before L107/L113, i.e. not before the raw's own marker at L177.
- Hazards clear: "Emilio" appears 0× in the range; "Luna" 3× (L303, L309, L313) with no hint the name is false; the raw L379 pose
  reads exactly "My name is Natsuki Subaru!"; レディース → "the girl gang" at both occurrences (L193, L201).
- Beat lines: raw's three 「――――」 in range (L25, 259, 305) are three *distinct* minimal beats — "No words came." / "Silence." /
  "He did not answer straight away." — none an empty quote pair, none a paraphrase of the following sentence.
- No counted run falls inside this range (P1 703 is downstream).
- No sentence is lifted from `final_chapters/arc_1/arc01_ch001_final.md`; the ridged-ten passage is independently worded and uses
  the settled *ridged ten* / ridged ten-yen coin phrasing.
- `check_render.py` not run: this note only proposes edits and the file is under concurrent segment review.

## Re-render brief
- not needed

## Retry information delta
- not applicable
