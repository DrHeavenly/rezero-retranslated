# arc07_ch031 (raw L395–437) — revision (2026-08-12) — RV1 cold-read overlay

Scope: raws_jp/arc_7/arc07_ch031_jp.md lines 395–437 only. Packet run: 8,042 JP chars,
1 divider (after L517 — **outside** this scope, so 0 `***` expected here), 9 wordless beats
chapter-wide of which exactly **one** (L397) falls in scope. Structure verified after edits:
22 raw paragraphs : 22 English paragraphs, 8 dialogue-opening paragraphs : 8, 0 dividers,
1 wordless beat rendered `“————”` with its 4 dashes carried 1:1 (TR-14 / DL-0044).

## Corrections applied
- [RV-1 / DL-0041] L9 `生き抜く` → was "getting through this other world"; the predicate is
  "live through / survive", and the surviving is the point of the sentence. Also `不真面目な
  態度で` was hung on the preposition "on" ("on a manner"), which left the instrumental
  unattached. Now "a man **surviving** this other world **with** a manner that was forever
  breezy, easygoing, and never serious." Head noun, the three register adjectives, and the
  appositive structure unchanged. (Resolves Pass 0 flag 2.)
- [RV-1 / RV-5] L35 referent order. The raw names Rem *before* the pronoun —
  `実物のレムを見るまで完全に彼女の存在を失念し` — so 彼女 is anaphoric there. The English
  inverted it ("forgotten that **she** existed until they saw the real Rem"), and the relative
  clause ahead of it supplied a second pronoun ("known **her** for years") where the raw has a
  bare modifier, `付き合いの長い`, with no pronoun at all. Filling that empty slot with the
  name — "who had known **Rem** for years" — restores name-before-pronoun without adding or
  removing anything the raw has. (Resolves Pass 0 flag 6.)

## Declined / observed
- [RV-2] L23 "like a little fish bone snagged **in my throat**" — the raw is
  `引っかかった魚の小骨` with no `喉`. Idiom completion rather than invention (the image only
  exists as a throat idiom in Japanese), and the deliberate `引っかかる` echo across the line
  survives as "snagging"/"snagged". Observed, not touched.
- [RV-1] L23 `自己主張してた` → "kept making itself heard" leans auditory where the raw is
  "kept asserting itself". Within idiomatic range; not a mistranslated predicate. Observed.
- [RV-5] L23 `知らねぇ子のはずが` → "A girl I've got no way of knowing". `はず` is thwarted
  expectation; the English idiom edges toward "unable to ascertain". The contradiction with
  "looked like a girl I do know" carries the stance, so the evidential load survives. Observed.
- [RV-2] L21 `その口から漏れた言葉` → "the word that had slipped out" drops `口から`; and the
  te-form `相槌を打って、` is rendered "before going on," which supplies a continuation verb.
  Both are inside the normal range of the connective; a fix would ripple (RV-11). Observed.
- [RV-5] L37 tense. `似ている` / `思わされる` are rendered in the present ("really do look",
  "has been made to think") while the same narrative present at L399/L401 (`感じる`,
  `困惑する`) was rendered past. The raw does not mark L431 as a shift — but both English
  choices are independently defensible (a standing fact; "lately"), so this is not a
  correction. Observed.
- [RV-1] L37 "really do **look** very much alike" supplies the visual channel for bare
  `似ている`; licensed by `その性格や性質を除けば`, which excludes everything but appearance.
  Observed.
- [RV-7] L9 `同胞` → "countryman". `glossary/arc_7.md` fixes `同胞` → "kin", but that entry is
  explicitly scoped to Mizelda's and Abel's rite-passed sense; here the referent is Al as
  Subaru's only fellow from the same world, matching the chapter title `『同郷の語らい』`.
  Different referent and sense, so RV-7's raw-wins clause applies and "countryman" stands.
  Logged as a proposal below, not changed.
- [tooling] `python3 check_render.py` reports `first line is not a '# ' heading` and
  `no matching raw found`. Both are artifacts of this file being a bare 43-line excerpt with an
  eval filename; supplying a heading would add content outside the passage. No line I touched
  is implicated.

## Raw defects
- none

## Glossary proposals
- `同胞` — add a second sense: **"countryman"** where the referent is Subaru's fellow
  otherworlder/Japanese (Al), keeping **"kin"** for the Shudraq rite sense. The two senses are
  never in the same scene; the existing "never rotated" instruction should be read as scoped to
  the Shudraq entry, which is how this passage was revised. (arc07_ch031 L403.)

## Re-translation brief
- not needed. 2 corrections, both localized and seamless; nothing structural, no sustained
  misreading, no compression. Well inside RV-13's threshold.

## Pass 0 — cold read
- flags raised: 7   (who-is-speaking 0 / who-is-this-about 2 / cannot-parse 4 / unexpected-image 1)
- resolved as source-restoring fix: 1
- resolved as bounded clarity fix: 1
- declined as authorial difficulty: 5

Flag list, with resolutions:

1. **L1 · who-is-this-about** — "that was behind it": could not resolve "it".
   → **Declined.** The raw is `それはたぶん、…原因だ` — an equally bare `それ` whose antecedent
   (`微妙に引っかかった`) sits in raw L393, the paragraph immediately before this passage's
   boundary. RV-5: what the raw leaves to the previous paragraph stays there.
2. **L9 · cannot-parse** — "getting through this other world **on** a manner that was forever
   breezy…": the instrumental phrase had nothing to attach to.
   → **Source-restoring fix.** See Corrections. `生き抜く` was also softened; both repaired in
   the one clause.
3. **L23 · unexpected-image** — "That kept making itself heard, like a little fish bone snagged
   in my throat": a bone that is *heard*.
   → **Declined.** The personification is the author's: `自己主張してたんだ` literally has the
   bone asserting itself. Exactly the kind of difficulty the overlay says to leave alone.
4. **L29 · cannot-parse** — "Al's voice bounced **at** a wide-eyed Subaru".
   → **Declined.** Accurate: `瞠目するスバルにアルが声を弾ませる` — `声を弾ませる` with a
   directional `に`. An unusual collocation, not a broken parse; RV-12 forbids polishing it.
5. **L33 · cannot-parse** — "how people react when the memory of one of the two has dropped out
   of them **was** something that had been driven home to him…": subject and verb lost each
   other.
   → **Declined.** The raw is one long left-branching sentence with the same distance
   (`…場合の反応は、他ならぬエミリア陣営のみんなのおかげで十分痛感させられた`). The English
   mirrors it clause for clause; shortening it would be a re-translation (RV-11).
6. **L35 · who-is-this-about** — "who had known **her** for years, had completely forgotten
   that **she** existed": Ram or Rem?
   → **Bounded clarity fix.** See Corrections. Semantic inventory, register, tense, paragraph
   structure, and the counted beat are all unchanged; the fix is a name in a slot the raw
   leaves nominal, never a tone-verb or invented business.
7. **L37 · cannot-parse** — "…may be more alike than you would expect, **in the way of
   sisters**": the trailing modifier read as detached.
   → **Declined.** `姉妹らしく似通っている` — the modifier is the raw's and belongs to "alike".
   Accurate; the tail position is a rendering choice I am not authorized to revisit.
