# if_azamuku (re-render) segment 2 (final L464–877) — fidelity review

## Boundary
- confirmed. Raw 531 and 945 are `△▼△▼△▼△` dividers; final `***` at L463 and L877 align exactly
  (raw 533 「――神聖ヴォラキア帝国の帝都ルプガナ…」 → final L465; raw 943 「そして――、」 → final L875).

## Applied

### [F] L727 — "before an I who knows what you are" does not parse
WHY: 「正体の知れた余の前で」 = "before me, who knows what you are." The rendered "an I who…" is a
calque of 余の前で and stops a first-time reader dead; 余 still renders as "I"/"me" per GLOSSARY.
OLD:
<<<
before an I who knows what you are
>>>
NEW:
<<<
before me, who knows what you are
>>>

### [A/F] L607 — 関係性 dropped; sentence does not parse
WHY: 「そんな調子で、わりと横柄な要求にも平然と応えてあげられている、レムとマデリンの関係性ぐらいに。」 —
the head noun is 関係性, the relationship. "of a Rem and a Madelline" deletes the relationship label
(DL-0041) and the double apposition ("of that, of a Rem and…") garden-paths. そんな調子で preserved
as "like that".
OLD:
<<<
To about the level of that, of a Rem and a Madelline where even a fairly high-handed demand was answered calmly.
>>>
NEW:
<<<
To about the level of the relationship between Rem and Madelline, where even a fairly high-handed demand was answered calmly like that.
>>>

### [F] L763 — garden path: "the means to avoid it being taken for a prophet"
WHY: reads on first pass as "avoid [it being taken for a prophet]". Raw:
「迫る脅威を『死に戻り』で知り、回避する手段を講じる姿は預言者めいていると思われても何ら不思議なことはない」 —
the 姿 is what gets taken for a prophet. Recast keeps every element (threat, Return by Death,
means of avoidance, "nothing strange", 預言者めいて).
OLD:
<<<
but there was nothing strange in a figure who learned of an approaching threat through Return by Death and worked out the means to avoid it being taken for something like a prophet.
>>>
NEW:
<<<
but if a figure learned of an approaching threat through Return by Death and worked out the means to avoid it, there was nothing strange in that figure being taken for something like a prophet.
>>>

### [A] L869 — "Bea-ko" is not the settled spelling
WHY: GLOSSARY §Beatrice gives **Beako**; the corpus runs 96 "Beako" against 4 "Bea-ko", all four
inside this file. (The other three are outside my range — L1052, L1146 area; flagging for the
stitcher, not editing them here.)
OLD:
<<<
Bea-ko and Rem
>>>
NEW:
<<<
Beako and Rem
>>>

## Declined
- [C] L787 「――？」 rendered as the quoted `“—?”`. Strictly a near-empty quote pair (AGENTS.md
  § Formatting / DL-0022 prefers narration), but every narration alternative asserts something the
  raw withholds — that Subaru did or did not recognize 『マグリッツァの断頭台』. `check_render.py`
  passes it. Ambiguity kept.
- [C] L691 "The Emperor let the complaint run on and did not answer it." for the 759 beat. Slightly
  anticipates the outburst that follows, but attribution (Vincent) is right and the wording is
  distinct from the file's other beats. Not worth churn.
- [C] L649 「一度、殺された仲だ」 → "They had a killing between them, once." The raw is passive —
  Cufman killed Subaru — and the English leaves the direction open. Recoverable from segment 1 and
  from Subaru being a non-combatant; a literal fix ("he had been killed by him once") loses 仲.
- [C] L751 「……ウビルクさんが、わたくしを」 → "…Ubilluk-san did, for me." "for me" can be misread as
  benefactive rather than "recommended me". Marginal; the trailing fragment is the point.
- [C] Natsumi's needling sentence-final ～わよ？ / ～ましてよ？ flattened to statements at L701, L705,
  and the 「だが？」 tag at L687. Register shading only; three edits would exceed the budget.
- [C] L853 「すぴりっつ？」 — the raw's hiragana echo of Subaru's katakana スピリッツ estranges the
  word; the final's "Spirits?" carries the unfamiliarity through the tag ("snagged on an unfamiliar
  word") but not through the spelling.
- [C] L741 / L867 both render an opening 「――。」; L867 gets a narration beat ("Vincent let a beat
  pass."), L741 only a leading "…". Inconsistent, but neither is unclear.
- [C] Minor lexical shavings: 短めの緑髪 → "short green hair" (L647); 尻を置きながら → "Seated"
  (L683); 替えの利かない立場の方 → "The one man who cannot be replaced" (L851); 恐れもある →
  "there was every chance" (L479); 鬼族 → "the oni" (L631); そもそも → "Besides" (L733).

## Raw defects
- none

## Glossary proposals
- none

## Re-render brief
- not needed

## Retry information delta
- not applicable (four surgical edits; no re-render requested)
