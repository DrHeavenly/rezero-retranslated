# if_azamuku — fidelity review (2026-07-31)

## History
The first render was failed at story level: ~70 findings across nine segments (~15 per chapter's
worth of text). The decisive defect was that **every wordless beat was rendered with one invariant
formula, `<Name> said nothing.`** — 14–15 occurrences of it, with the remaining beats simply
dropped — and that flattening **hid two misattributions**, since an identical sentence gives a
reader nothing to check the speaker against. Alongside it: glossary violations (`三大魔獣` →
"Three Great Mabeasts", `一将` → bare "General", `試験` → "Trial", `幼女使い` → "the Little Girl
User", `ナツミ様` → "Lady Natsumi") and trailing-off `……」` converted to em dashes at 15+ points,
erasing the distinction between a line that trails off and a line that is cut off.

This note covers the **re-render**: produced by six parallel scene-aligned segment renderers
working from a shared brief and stitched, then reviewed fresh in five aligned segments by
reviewers who had not seen the prior brief.

## Applied
- [A] L85 `ピンとこない` (raw L97): "nothing came of it" asserted a lack of consequence; the raw
  says the name did not register with her — "nothing in her answered to it". Restores the contrast
  with "Rem" two lines later.
- [B] L231 `怪我して……おぽっさむっ` (raw L269): `……` is a trailing off, not a cut-off; the render
  em-dashed it *and* truncated a complete word. → "Are you hurt anywhere… ohpossum!"
- [F] L403 `それが自分の問いへの答えと一瞬繋がらず` (raw L465): "For a moment that…" garden-paths on
  "that" as a complementizer. → "For a moment it did not connect…". Same referent.
- [A/F] L607 `レムとマデリンの関係性`: head noun 関係性 deleted and the double apposition did not
  parse. → "the level of the relationship between Rem and Madelline… calmly like that".
- [F] L727 `正体の知れた余の前で`: "before an I who knows what you are" is a calque of 余の前で.
  → "before me, who knows what you are". 余 still renders as I/me.
- [F] L763 `…回避する手段を講じる姿は預言者めいて…`: "the means to avoid it being taken for a
  prophet" reads as "avoid [it being taken…]". Recast so the 姿 is what is taken for a prophet.
- [A] L869 `ベア子` → **Beako**, not "Bea-ko" (see sweep a; satisfied before the segment edit ran).
- [F] L903 `仰ぐ` present-tense narration → past ("looked up at the sky of Chaos Flame"). DL-0007.
- [F] L971 `シュバルツ嬢にお救いいただいた命`: supplied "for me" clashes with Cufman's 自分 → "this
  one" elsewhere in the file; the raw has no pronoun. → "saved, this one will never let it
  scatter…".
- [F] L981 `見る` present → past ("watched Vincent lay a hand over his own face"). DL-0007.
- [F] L985 ×2 `剥がれる` present → past ("peeled away" / "came away"). DL-0007.
- [F] L997 `そうとしか言いようのない光景に`: "At a sight there was no other way to put" had lost its
  object and read as a dropped word. → "At a sight that could be put no other way".
- [F] L999 `伸ばす` present → past ("reached for the shoulder in front of him"). DL-0007.
- [F] L1027 `気付く` present → past ("Subaru realized, belatedly"). DL-0007.
- [F] L1099 `いる` present → past ("Chisha's purpose required the existence of Vincent Vollachia").
  DL-0007.
- [F] L1157 `これをいい気味だと思ったなら`: bare "her comeuppance" whose nearest antecedent is a
  masculine "his" two sentences earlier; the raw supplies no pronoun. → "thought that served
  Natsumi right". いい気味 preserved.
- [A] L1159 / L1313 / L1775 `皇后候補` → Empress-Candidate (see sweep b).
- [A/F] L1347 `僕と皇后候補様とご一緒できるか`: "you and Madam Empress-Candidate" split the single
  addressee into two and invented a third party in the room. → "accompany Madam Empress-Candidate".
- [F] L1395 `チシャ・ゴールド一将……本職は`: no terminal punctuation in the raw — Gustav is cut off
  and Chisha answers over him at L1399. Full stop → em dash.
- [F/A] L1449 `そう鼓動に確信させられるスバル＝シュバルツの前で`: the render made the heartbeat the
  thing made certain. → "made certain of that by his own heartbeat".
- [A] L1469 `ゾーリ`: GLOSSARY § Terminology italicizes romanized common nouns on first appearance;
  the word occurs exactly once in the file and was set roman. → *zori*.
- [A/F] L1995 `俺を玉座からどかし`: 玉座 replaced by a bare "it" whose only antecedent sat inside the
  narration line between the two halves of the speech. → "by moving me off the throne".
- [A] L2001 `玉座の奪還のために奔走する日々`: 奔走 is Vincent rushing about himself; "running the
  country ragged" asserts he exhausted the Empire and contradicts 自分を蔑ろにしすぎ. → "running
  himself ragged".
- [F] L2011 `過った中の全部、その全部を欺いた罪悪感を胸に`: the appositive was coordinated with "and"
  and never got a verb. Comma → dash; no content changes.
- [A] L2061 `多くのものがその真意を取り違えるだろう表情`: 真意 dropped (breaking the counted run at
  raw L2245/2247/2269) and 多くのもの upgraded to "most". → "whose true meaning many would surely
  misread".
- [F] L2131 `頬を歪める`: "bent his cheek" is not English and stops the reader on the penultimate
  beat. → "Natsuki Subaru's cheek twisted". 頬 kept.
- [A] sweep (a) `ベア子` → **Beako**, 4 occurrences (L317, L869, L1525, L1563). `GLOSSARY.md`
  § Beatrice; the corpus runs 96 Beako against these 4. Flagged by segments 2 and 4 as a whole-file
  call.
- [A] sweep (b) `皇后候補` → **Empress-Candidate**, one rendering file-wide. 3 "consort-candidate"
  normalized to join the existing 5; the bare form had been split both ways (L1467 vs L1775), so it
  was not a vocative-vs-descriptive distinction. Flagged by segment 4.
- [C] sweep (c) British → American spelling, 5 occurrences: `colour` ×3 (L237, L1257
  "colour-drained", L1375), `clamour` ×1 (L453), `grey` ×1 (L347), against the file's existing
  "color" ×6 / "colored". No proper noun touched. Flagged by segment 3 (and independently by
  segment 5 on the first render's file, where it also appeared).
- [F] sweep (d) historical-present drift, 7 spots — applied as segment 3's OLD/NEW blocks above
  (L903, L981, L985 ×2, L999, L1027, L1099), not as a blind sweep.

## Declined
- [C] L5 `木の葉の如く` → "like a leaf on the water"; "on the water" supplied, but 奔流 makes it apt.
- [C] L9 `決して揺るがぬ強固な望み` — 強固 absorbed into "never once wavered".
- [C] L51 raw `「――？」` → "…?" where every other line-initial `――` in the segment is pruned.
- [C] L103 `無茶無理無謀` → "recklessness unreason foolhardiness", unpunctuated as in the raw.
- [C] L107 `貫手` and `手刀` are two different strikes; the final keeps only the 手刀 image.
- [C] L119 `「私の目を」` → "my eyes", though the speaker behind the statue is one-eyed; the raw
  attributes the line to the 石像 and withholds the identity.
- [C] L177 `床に爪先がつくかどうかというところだった` — literal and slightly clumsy, but parses.
- [C] L187 / L277 `迎え撃つ` → "met and struck down"; overshoots, but rendered identically at both,
  as the raw repeats it.
- [C] L191 `仕立ての良さ` → "quality"; the tailoring is thinned.
- [C] L197 `厳かな声と言葉遣い` → "In solemn voice and solemn wording"; the doubling is supplied.
- [C] L235 "a vicious natural footwork" — countable article on an uncountable noun.
- [C] L319 `潜入の手際に反して、言い訳の程度が低い間者というのが最有力` — the render lets the poor
  excuses argue *for* the spy reading; repair costs a full sentence for a faint logic shift.
- [C] L323 `対岸のもの` → "matters on the far bank"; a calque, but it chimes with "far bank" at L159.
- [C] L355 `一応` hedge dropped from Ubilluk's self-introduction.
- [C] L369 vs L453 — the raw's `「――。」` pause becomes narration in one place, a leading "…" inside
  the quote in the other.
- [C] L377 `「そんなの！」` → "Like hell!"; expansion of an unfinished exclamation.
- [C] L391 the imaginary Otto's `『』` line is set in ordinary dialogue quotes; the reveal follows.
- [C] L419 heavy object shift in "was detonating inside his chest the largest anger…"; every recast
  read worse.
- [C] L439 Rem's `なんであなたがここにいるんですか！` keeps the hostility, not the ですか politeness.
- [C] L447 `そのスバルたちを余所に` → "Leaving Subaru and the rest of it aside".
- [C] L479 `恐れもある` → "there was every chance"; L631 `鬼族` → "the oni"; L647 `短めの緑髪` →
  "short green hair"; L683 `尻を置きながら` → "Seated"; L733 `そもそも` → "Besides"; L851
  `替えの利かない立場の方` → "The one man who cannot be replaced". Lexical shavings.
- [C] L649 `一度、殺された仲だ` → "They had a killing between them, once."; the raw is passive, the
  English leaves the direction open, but a literal fix loses 仲.
- [C] L687 / L701 / L705 Natsumi's needling `～わよ？` / `～ましてよ？` / `だが？` flattened to
  statements. Register shading only.
- [C] L691 the raw-L759 beat slightly anticipates the outburst that follows; attribution is right
  and the wording is distinct from the file's other beats.
- [C] L741 / L867 both render an opening `「――。」`; one gets a narration beat, the other a leading
  "…". Inconsistent, neither unclear.
- [C] L751 `……ウビルクさんが、わたくしを` → "…Ubilluk-san did, for me."; "for me" is readable as
  benefactive, but the trailing fragment is the point.
- [C] L787 `「――？」` kept as `“—?”`; every narration alternative asserts whether Subaru recognized
  『マグリッツァの断頭台』, which the raw withholds. `check_render.py` passes it.
- [C] L853 `すぴりっつ？` — the hiragana echo of katakana スピリッツ estranges the word; the final
  carries the unfamiliarity in the tag, not in the spelling.
- [C] L891 "What a thing to say to a lady" adds "a lady" to carry the ますわ persona register.
- [C] L943 the raw-L1043 beat restates the preceding sentence and re-vagues an actor just named;
  rewording it would be re-rendering the beat.
- [C] L963 `相手にとって不足はねえぜ` → "I'll not want for an opponent": bookish diction on a
  deliberately coarse speaker.
- [C] L987 the raw-L1103 beat smuggles in a small gesture the raw does not have; every alternative
  said less than the silence does.
- [C] L1007 `「――っ」` kept as spoken "—Kh." rather than converted to a narration beat; conversion
  would force a subject, and the raw withholds whether the sound is Subaru's or the cracking false
  Felix's.
- [C] L1069 `天上の観覧者――『星』` — plural "spectators above" apposed to singular "the Star";
  Japanese is unmarked and Subaru's reply keeps both numbers alive.
- [C] L1101 "Natsuki Subaru cannot do it" left in the present: gnomic characterization
  (ナツキ・スバルは無理なのだ), matching the licensed prologue/coda present, not narrated action.
- [C] L1189 `複雑は複雑だ` → "but complicated was complicated"; calque of the XはXだ shape, but
  every idiomatic replacement loses the shrug.
- [C] L1339 `これで案外` → "For all that"; L1465 `綻び` → "the seam"; L1487 `飼い殺す` → "penned and
  starving"; L1635 `なかなか…ない` → "won't … at all". Shading only.
- [C] L1373 `「――っ」` → "Subaru's breath caught."; the raw withholds the owner and Chisha is at
  least as likely, but a wordless beat must be attributed to somebody in English (DL-0022).
- [C] L1409 `具申する次第ですが？` → "…such is the case, but?"; the dangling "but?" is a tic-formula
  artifact, but the alternative disturbs the established 次第 formula.
- [C] L1471 `稲光の線` → "lines of levin"; obscure enough to stop a reader, but a deliberate
  solution to 雷光/稲光 in one sentence.
- [C] L1495 `フラグになりかねない` → "is building himself a flag"; the ～かねない hedge is dropped to
  keep the joke's rhythm.
- [C] L1589 `ああして剣奴孤島へ送りました` rendered passive, losing Chisha's agency by one degree.
- [C] L1707 `「――――」` → "Something began, and stopped."; vague alone, resolved by the next
  paragraph.
- [C] L1939 `単なる仕草の一環` → "one piece of his ordinary play-acting"; leans on the actor motif.
- [C] L1941 "He only turned smartly on his heel" — nearest antecedent is Chisha, disambiguated
  inside the same clause.
- [C] L1949 `「――――」` → "For once, Cecilus had nothing to say."; "For once" is a hair editorial but
  is the minimal way to distinguish the beat and smuggles in no gesture or motive.
- [C] L1971 `特に…理解があった` → "The one he understood best"; 特に is "in particular", not a
  superlative.
- [C] L1973 `追われた玉座` → "the throne I was driven off"; polish, not a defect.
- [C] L1977 `敷き詰められた赤い絨毯` → "the red carpet laid the length of the hall"; a small supplied
  specific.
- [C] L1991 `まだ俺から何かを欲さんとするか` is interrogative; rendered as a scornful declarative.
- [C] L1999 `顔色` → "His color"; 顔 not separately carried.
- [F] L2041 `盤面を俯瞰し、物事を効率的に考え、…定義する` reads for an instant as imperative; the raw
  is exactly this subjectless dictionary-form list and the next paragraph resolves it.
- [F] L2075 `城壁を打ち破り…光に貫かれた` — cataphoric "It" at sentence start; naming it up front
  forces "light" twice in one sentence.

## Raw defects
- raw L931 `可能をを` — doubled particle in the source.
- raw L1131 `息を呑み、、偽フェリスは` — doubled read-comma.
- raw L1861 `心外の粋を出ませんなぁ` — 粋 written for 域 (…の域を出ない). The final renders the
  intended sense; logged, not reproduced.
- raw L2217 narration says the speaker "called his master's name" against the spoken 「閣下」, which
  is a title, not a name.
- raw L1337 and L1515 each double a word the sentence does not need (勢力の拡大／拡大し続ける;
  張り切って twice). The final reproduces the first and varies the second; the raw's own sloppiness,
  left alone.

## Glossary proposals
- **犬人 → dogkin** (raw L49, final L45). No KB or `GLOSSARY.md` form exists for the race; the
  render's coinage is fine but should be settled so later segments and stories match.
- **超越者 → transcendent(s)** (raw L401, final L347, recurring later in the file). Consistently
  applied here, unrecorded in either reference.
- **二将 → Second General.** Applied correctly in range; record it alongside 一将 → First General.
- **The `「X一将」` vocative form.** A prior brief proposed splitting it to "General X"; that was
  never written into `GLOSSARY.md`. The re-render uses the glossary form ("First General Chisha
  Gold", L1395), correct as the glossary now stands — but the proposal should be entered or
  explicitly closed.
- **Kachua** (カチュア, raw L2003) — Rem's friend in the imperial capital, named once. No KB form;
  the final's "Kachua-san" is the only occurrence in the corpus. Add to the Vollachia cast list so
  a later render does not drift to "Katyua".
- **ニードナットゥノウ** — scope the entry: settle whether it is fixed across all stories or local to
  this route, so segment renderers do not each re-decide it.
- **Gladiator Island casing** (剣奴孤島). The final is now consistently capped; the glossary does not
  say whether it is a proper name or a descriptive. Settle the casing explicitly.

## Corrections to the briefs
- The shared brief's "**7 comma-separated deception verbs**" at raw L2165 is wrong. The raw gives
  **six** verbs (騙し／偽り／嘘をつき／謀り／罠にかけ／嵌めて) followed by a **triple** 欺いて — a 6+3
  structure. The renderer's 6+3 was correct; the brief's 7 was not. Final L1957 matches.
- The brief placed a **wordless beat at raw L2061 in the wrong segment**, so it was briefed to a
  renderer whose range did not contain it.
- The brief's cast table gave "**Kafma Iluluks**" where `GLOSSARY.md` settles **Cufman Iluluks**.
  The stitcher had to correct **5** occurrences that slipped through from the segment renders.
- The raw's wordless-beat count is **27** true `「――――」`. An earlier figure of **33** was wrong: it
  swept in voiced short lines (`「――っ」`-type utterances and pre-speech pauses) that are dialogue,
  not silence. Segment counts against 27 are exact: 9 in raw L1–531, 7 in L946–1517, 6 in
  L1518–2101, 6 in L2102–2361 (segment 5 also corrected the brief's "seven" for its own range).

## Device found late
Raw **L1465** and **L1499** stack dashes *inside a single utterance* at increasing length:
`「――。――――。――――――――。そうですか」`. This is one speaker pausing three times, each pause
longer than the last, before finally speaking — the length of the dash run is doing durational work
within one turn.

`AGENTS.md` § Typographic apparatus covers stacked beats across *speakers* (successive silent lines
from different characters), but this **within-turn** case is unrecorded, and it was found only by
enumerating the raw rather than by any rule firing. Segment 3 confirms the re-render handles both
correctly, keeping the pauses inside the speaker's own line at 1/2/4 dash weights so the escalation
survives. Worth a glossary entry so a future renderer does not flatten it to a single "…".

## Re-render brief
- not needed; the re-render passed review with ~26 sentence-level edits plus four file-wide sweeps,
  and no systematic defect.

## Retry information delta
What the second render had that the first did not:
- A **74-item ordered review brief** with six systematic rules, rather than an unordered findings
  list.
- A story brief enumerating **all 27 wordless beats with attributions**, and the 6 near-wordless
  ones (voiced `「――っ」` and pre-speech pauses) listed **separately** so they could not be confused
  with silence — the exact confusion that produced the first render's invariant formula.
- Every counted run **script-verified** against the raw rather than eyeballed.
- All **20 divider rows** enumerated across **two glyph types** (`△▼△▼△▼△` and `×　×　×`), so scene
  dividers and death dividers were not collapsed together.
- The true dialogue-final split: **17% interruption**, measured excluding beat lines. Counting the
  beat lines had inflated it to 43%, which is what pushed the first render to em-dash trailing-off
  `……」` endings.

Outcome, confirmed independently by the five reviewers:
- Every wordless beat is **present**, **distinctly worded** and **correctly attributed**; no two
  beats in the file share a formula.
- The two previously-duplicated **Chisha** beats are now distinct (final L1611 / L1649 / L1707 are
  three separate Chisha `「――――」` beats, all differently worded).
- The climax **unison** at raw L2321 `「「…」」` reads as two voices (final L2113, "one voice out of
  the two of them") and is **word-identical** to its raw-L321 twin at final L275.
- Both repeated cross-segment formulas match across segment boundaries (final L221 vs L1041; final
  L275 vs L2113), and Chisha's registers carry at every occurrence (次第 19/19, なぁ 22/22, 当方 12).
- The trade-off: render 2 introduced one **smaller** new systematic class — narration slipping into
  the historical present wherever the raw runs present (7 spots, all inside one scene cluster,
  DL-0007) — swept above. Any future render brief for this file should name it.
