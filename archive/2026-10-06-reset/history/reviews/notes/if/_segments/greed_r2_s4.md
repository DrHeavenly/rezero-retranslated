# if_greed (re-render) segment 4 (final L1756–2002) — fidelity review

## Boundary
- confirmed — final L1757 “—When he woke from the hollow dream, Subaru always tasted…” aligns to raw
  L1757 「――虚ろな夢から目覚めるとき、スバルはいつも息苦しい感覚を味わう。」; the `***` at L1755 matches
  the raw's divider at 1755. 1:1 alignment holds to the last line (raw and final both end at L2001,
  the closing question, no Fin line, no serialization artifact).

## Applied
### [B] L1757 — padding (DL-0041 reverse)
WHY: 息苦しい感覚 is one adjective; the render doubles it into a two-adjective phrase the raw does not have.
OLD:
<<<
a smothered, suffocating feeling
>>>
NEW:
<<<
a suffocating feeling
>>>

### [A] L1783 — wordless beat carries invented business
WHY: 「――――」 must stay minimal; “for the space of a breath” supplies a duration the raw does not state.
OLD:
<<<
Nothing, for the space of a breath.
>>>
NEW:
<<<
Nothing.
>>>

### [B] L1815 — 「はぁ」 read as a scoff
WHY: Echidna's はぁ is a sigh of resignation; English “Hah.” reads as a derisive laugh — the same misread
the review flagged at raw 1589. “Haah.” is a sigh and nothing else changes.
OLD:
<<<
“Hah. It is fine this time.
>>>
NEW:
<<<
“Haah. It is fine this time.
>>>

### [A] L1967 — lost aspect
WHY: 見出せなくなったから asserts a transition (came to be unable to find value); “can find no value”
states a flat condition and drops the change-of-state that her whole causal chain rests on.
OLD:
<<<
Because you can find no value in your own life
>>>
NEW:
<<<
Because you can no longer find value in your own life
>>>

## Declined
- [C] L1777 「――――」 → “There was no answer to that.” Echoes the preceding rhetorical question rather than
  the following sentence, and reads as silence rather than commentary. Minimal enough; left alone.
- [C] L1957 どこまでも白い少女 → “a girl white through and through”, while the load-bearing pickup at
  1967→1969 (「それは、どこまでも」/「どこまでも、どこまでも」) is “endlessly” all three times. The file
  renders the other four どこまでも contextually as well (L121 “on and on without end”, L197 “however far
  it goes”, L967 “on and on”), so unifying only the one instance inside my range would produce a partial
  run, not a run. If a single lexeme is wanted this is a whole-file render call across all four segments,
  not a segment-4 edit.
- [C] L1807 「……げほっ、がほっ、ぶほっ！」 rendered with an em dash (“steps—gehk”) rather than “…”. Mid-line,
  and the dash does read as the cough cutting him off; converting it would flatten the beat.
- [C] L1911 現実時間と実時間の違い → “the difference between time in reality and time as it was actually
  spent”. The raw pairing is itself loose; the gloss picks one plausible reading without asserting more
  than the raw. Left as is.
- [C] L1941 「その言葉尻に歳相応の顔が覗くのを聞いて」 → “hearing a face her own age peek out at the tail of
  it”. Odd in English, but the raw genuinely has 聞いて governing 顔が覗く; recasting would be re-rendering.
- [C] L1961 自身の命を…差し出す is impersonal in the raw; the final uses “your own life”, pulling the second
  person forward from 1967. Defensible — she is addressing him throughout the monologue.
- [C] L1869 口出しする → “putting in a word for you” is a touch warmer than “butting in”. The 精いっぱい /
  “the very best I can do” → “That very best of yours” echo at 1871 is intact, which is the load-bearing part.
- [C] L1937 “Petra’s cute again today too” — “again” + “too” is redundant English for 今日も, but no reader
  stumble.
- [C] L1953 「戻ったぐらいだからだよ」 — the ぐらい (“I even went back”) shading is softened. Not worth the edit.

## Raw defects
- none

## Glossary proposals
- none

## Re-render brief
- not needed

## Retry information delta
- not applicable (no re-render requested)

## Verification log (segment 4)
- Wordless beats in range: six 「――――」 (raw 1763, 1777, 1783, 1793, 1831, 1909). File-wide the raw has
  41 「――――」 + 2 「――っ」 + 1 「――ッ！」 = 44, matching the brief. All six in range are short narration
  fragments, none is an empty quote pair, none paraphrases the following sentence, and none repeats
  another beat's wording (“A blank.” / “There was no answer to that.” / “Nothing.” after edit /
  “Silence.” / “She said nothing.” / “Not a sound.”). Attribution: 1793 and 1831 are Echidna's
  non-answers and are worded as hers; 1763, 1777, 1783, 1909 are Subaru alone.
- Raw 1589 「――ッ！」 is outside this range (segment 3); not checked here.
- Counted runs: the six 声は続ける。 are at raw 1565/1569/1573/1577/1581/1585 — segment 3, **not** in my
  range; likewise no superlative run falls here (only isolated 最低限 1797, 最悪 1847, 最悪 1965). The
  brief's counted-run assignment for segment 4 appears to be off by one segment. The どこまでも run is
  real: 4 in range (1957, 1967, 1969×2), 8 file-wide; the 1967→1969 pickup is one lexeme (“endlessly”)
  three times — see Declined for 1957.
- DL-0031: 1991 焼けつくようなアイ → “the searing *love*” (italic) and 2001 愛は何故、減るのだろうか →
  “Why is it that love diminishes?” (roman). Pair intact and in the right order. 1965 ニンゲン →
  “*human being*” italic, consistent with the same principle.
- Glossary/KB: 結晶石 → “crystal stone” at 1779, 1781, 1977 (3/3). 魔刻結晶 → “Magic Hour Crystal”
  consistently. No 魔獣 in range. 『死』 → *death* italic at 1841; 『いつ』 → *when* italic at 1775;
  『以外』 → *other than* italic at 1967.
- Dialogue-final punctuation: every raw line-final ……(1791, 1879, 1947) is `…`; every line-final ――
  (1901, 1983, 1993) is a genuine cut-off and takes an em dash; leading ―― (1823, 1837, 1869, 1917,
  1953, 1973, 2001) is an em dash opening. No trailing-off converted into an interruption.
- Compression check (DL-0041): raw 1859 「また直近で、何か問題が発生するらしい」 retains 問題 (“trouble”),
  らしい (“it seems”) and 直近 (“before long”) — the old render's defect is repaired. Raw 1973 好ましい人
  → “a very likable person” keeps the person-label; the “man after my own heart” idiom is gone. Raw 1881
  「そんな打算的な理由で」 is not in this range.
- Otto: his name does not occur in raw 1756–2001 and does not appear in the final's range.
- Tail: final ends at L2001 on the closing question; no Fin line, no part marker, no credit line.
