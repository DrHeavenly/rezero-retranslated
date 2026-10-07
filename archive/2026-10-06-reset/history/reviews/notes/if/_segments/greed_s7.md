# if_greed segment 7 (final L1520–1996) — fidelity review

## Boundary
- confirmed. Final L1521 (“When he declined to join the camp for breakfast together in the dining room…”)
  matches raw L1527 (「食堂で、陣営揃っての朝食の参加を辞退すると…」). Final ends at L1995 with the closing
  line; no author's note, part marker, banner, or credit line in the tail.

## Applied

### [A] L1599 — dropped clause (「そんな打算的な理由で」)
WHY: raw 「違う。そんな打算的な理由で止めなかったわけじゃねぇ。」 — Subaru specifically rejects the
*calculating* motive Echidna just imputed to him. The final drops the modifier, so the rebuttal no longer
answers her accusation.
OLD:
<<<
“No. That’s not why I didn’t stop him. I just respected what he wanted. He had no reason to stay here in the first place.”
>>>
NEW:
<<<
“No. That’s not why I didn’t stop him—not for a calculating reason like that. I just respected what he wanted. He had no reason to stay here in the first place.”
>>>

### [A] L1967 — meaning shift (「ボクにとって好ましい人だ」)
WHY: 好ましい人 = a person she finds pleasing/agreeable; ボクにとって = “to me.” English “a man after my own
heart” means *someone who shares my tastes*, a different assertion, and it lands on the story's emotional
turn (she is confessing attraction, not kinship of taste).
OLD:
<<<
“You truly are a man after my own heart.”
>>>
NEW:
<<<
“You truly are, to me, a most pleasing person.”
>>>

### [A] L1583 — wordless cry rendered as a scoff (「――ッ！」)
WHY: the raw is a wordless choked sound at the instant Otto's last words land, immediately followed by
Subaru punching the wall. English “Hah!” reads as a laugh or a snort (and “hah” is Ram's signature snort
per GLOSSARY), inverting the beat from anguish to derision.
OLD:
<<<
“Hah!”
>>>
NEW:
<<<
“Ngh—!”
>>>

### [A] L1853 — dropped head noun and hedge (「何か問題が発生するらしい」)
WHY: 問題 (“some trouble/problem”) and the らしい hedge both shed; “something is going to happen” is
flatter and more certain than the raw.
OLD:
<<<
“Yes. It means that something is going to happen again, and soon.”
>>>
NEW:
<<<
“Yes. In that case… it seems some trouble is going to arise again, and soon.”
>>>

### [F] L1555 — restatement of the preceding beat line
WHY: L1553 already says “Subaru’s feet stopped.”; this sentence then ends “and Subaru stopped walking,”
so the same action is asserted twice in consecutive paragraphs. Raw 「スバルの足が止まった」 occurs once.
OLD:
<<<
Suddenly a voice shook not his eardrums but his memory, and Subaru stopped walking.
>>>
NEW:
<<<
Suddenly a voice shook not his eardrums but his memory.
>>>

### [F] L1779 — verbatim restatement of the preceding beat line
WHY: L1777 is “He opened his eyes.”; this sentence opens “When he opened his eyes,” repeating it word for
word one paragraph later. Raw 「目を開ければ、スバルはまたしても…」 states it once.
OLD:
<<<
When he opened his eyes Subaru was standing, once again, in the middle of that immense grassland.
>>>
NEW:
<<<
Subaru was standing, once again, in the middle of that immense grassland.
>>>

### [F] L1789 — restatement of the preceding beat line
WHY: L1787 is “She did not answer.”; this sentence then says “But she answered nothing at all,” asserting
the same non-answer twice. Raw 「彼女はそれには何も答えず、ただ静かに正面の席を指差してみせる」 states it once.
OLD:
<<<
But she answered nothing at all and only pointed, quietly, at the seat opposite.
>>>
NEW:
<<<
But she only pointed, quietly, at the seat opposite.
>>>

## Declined
- **Systematic (file-wide, not segment-local): the wordless-line beat convention.** The raw's
  「――――」/「――っ」 lines (41 in the file) are rendered as short standalone narration beats. In this segment
  that happens ~11 times, and in five of them the beat paraphrases the very next sentence
  (L1553/1555, L1757/1759, L1771/1773, L1777/1779, L1787/1789); the same bug occurs outside my range
  (L1507 “Subaru’s throat closed.” / L1509 “At the cruel remark his throat closed…”). Stated as a rule:
  *a beat line substituted for a wordless 「――――」 must not restate the sentence that follows it.* I fixed
  the three worst instances above; I did not touch the convention itself, because it is a file-wide
  rendering decision and a segment-7-only rebuild would leave segment 7 inconsistent with the rest.
  Recommend a file-level pass on this rather than a segment re-render.
- [F] L1771 “He put his hand to it.” — “it” has no antecedent; the pendant is only named in L1773. Fixing
  it requires inventing a referent the raw's 「――――」 does not supply. Logged, not edited.
- [C] L1959 「愛すべきニンゲン」 — katakana ニンゲン against the writer's available 人間. DL-0031 says such
  estrangement is content; “a beloved human being” keeps the assertion but not the estrangement. A
  one-word fix would be “a beloved *human*.” Left alone to stay inside the edit budget; flagged for the
  DL-0031 sweep.
- [C] L1965 「そして愚かということは、無知ということは、知れるということは。」 — a three-member ということは
  cascade that trails off unfinished into her next line. The final compresses to two subjects and one
  predicate and closes the sentence. Restoring the cascade and the dangle costs more function than it buys.
- [C] L1989 raw repeats 少年 three times (少年のゲート／少年が守るために／少年に守られた); the final uses
  “the boy’s Gate / he / him.” English triple-naming would read as a stutter.
- [C] L1623 「思考を強姦される」 — the raw's verb is deliberately violent; “his thinking being forced” softens
  it. “violated” is closer, but the paragraph's clipped rhythm survives better as rendered.
- [C] L1537 「でも、そうせざるを得ない」 is Echidna's own adversative assertion, folded in the final into a
  second object of “I know.” Meaning survives; recasting would disturb the surrounding line.
- [C] L1981 「苦難のとき」 → “Hours of hardship”; とき is “times,” not “hours.” Minor, and the phrase reads.
- [C] L1697 raw poses 「窓から入ってきたのだろうか」 as a wondering question with an adversative のだが; the
  final flattens to “so she had presumably come in by the window.”
- [C] L1615 ほんの (「ほんの二週間ほど」) dropped; “about two weeks” plus “not much of a connection” carries it.
- [C] L1883 まさかの (“of all things”) dropped from the Return by Death / pre-emptive-strike line.
- [C] L1917/1931/1937 raw alternates 今朝も and 今日も; the final uses “today” for both.

## Checks that passed
- 声は続ける。 runs exactly six times in the raw (L1565–1585); “The voice went on.” appears exactly six
  times in the final (L1559–1579).
- 最適・最善・最良・最高・最大 — five superlatives in raw L1633; five in final L1627.
- Name reveal order preserved: the voice is unattributed through all six lines and Otto Suwen is first
  named at final L1589, matching raw L1595. No name supplied ahead of the raw.
- DL-0031 closing pair intact: 焼けつくようなアイ → italic *love* (L1985), 愛 → roman love (L1995).
- Glossary terms correct: the month of Kisdom, the fourteenth; the Hour of Fire, past seven by the sun;
  save point; Bowel Hunter / Elsa Granhiert; Divine Protection of Soul Language; the Great Rabbit;
  Sin Archbishop representing Gluttony; “ruler” for 王様/王, consistent with L1025–1227 earlier in the file.
- 「結局、『強欲』が殺せただけか」 title payoff present at L1687.

## Raw defects
- none

## Glossary proposals
- none. (One candidate for the DL-0031 sweep: whether ニンゲン, like アイ, should take the italic
  estrangement treatment. Not proposed as a new decision, only as an application question.)

## Re-render brief
- not needed. Seven edits is above the nominal five, but the sweep is complete and I am not still finding
  more: four are single-clause accuracy restorations and three are two-word trims of a repeated assertion.
  The one systematic issue (the wordless-line beat convention restating its neighbour) is file-wide and
  belongs to a whole-file pass, not a segment rebuild.
