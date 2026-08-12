# arc07_ch083 (passage, raw L337–379) — revision (2026-08-12)

Overlay `evals/configs/RV1-cold-read.md` in force: Pass 0 cold read completed **before** the raw was
opened, coordinates logged with no wording proposed; then the raw was read whole and compared
sentence by sentence to the end; then Pass 3 resolved each Pass 0 coordinate against the Japanese.

Packet audited first (`python3 chapter_packet.py raws_jp/arc_7/arc07_ch083_jp.md`): 7,390 JP chars,
**0 dividers**, 8 wordless beats (raw L85/157/183/209/273/287/413/421 — **none inside this passage's
scope**), 9 voiced dash-opening lines (one in scope: raw L367 「――嘘だな」), one repeated run
(鳴らせ×3, raw L297, out of scope). Raw L337–379 is 22 paragraph blocks; the English is 22 paragraph
blocks; aligned 1:1 mechanically.

## Corrections applied
- [RV-1/DL-0041] L9 (raw L345) 必死に走らせろ: "make him run for it" reads in English as *flee*, and
  drops 必死に. The order is to fetch the envoy *here* at top speed. → "make him run for all he's
  worth." (Also Pass 0 flag `cannot-parse` — source-restoring.)
- [RV-1/DL-0041] L29 (raw L365) 共感し = share/sympathize with the sentiment; "We felt for that
  aspiration" asserts pity instead of shared conviction. → "We sympathized with that aspiration".
- [RV-12 bounded clarity, overlay Pass 3] L21 (raw L357) ボロボロの格好: "a young man in tattered
  dress" collided with "the armor he wore" in the same sentence (Pass 0 `cannot-parse`).
  → "a young man in tattered clothes". Semantic inventory, register, tense, paragraphing and every
  counted device unchanged; the raw's three-part contrast (ragged getup / gallant 具足 / sunken face)
  is intact.

## Declined / observed
- [RV-7] Style sheet verified live in scope: お前さんたち → **"you pals"** (L27, raw L363) per
  `glossary/arc_7.md` § ch 006–010; 上等兵 → **superior private** (L17, raw L353), capitalized here
  only because it is a vocative title+name ("Superior Private Fang"), matching the ch. 8 final's
  lowercase common-noun use in narration. 一将 does not occur in this scope (raw L383 is past the
  boundary), so no First General form is at risk.
- [RV-7/DL-0018] 『皇太子』 (raw L351/363/365) is rendered roman Title Case "the Crown Prince", with
  the 『』 not carried. That is one of DL-0018's two sanctioned outputs for a proper-noun-like
  designation, and the choice is set outside this passage's scope (first occurrence is raw L325).
  Observed, not touched — changing it would ripple past the excerpt (RV-11).
- [RV-2] L1 (raw L337) 深々と息を吐いた → "let out a long, deep breath": "long" adds a duration the
  raw does not assert, but 深々と is an emphatic reduplication and the English collocation carries
  that emphasis. Marginal; observed, not corrected.
- [RV-2] L5 (raw L341) 使者 → "their envoy": the possessive is supplied where the raw has a bare
  context-definite noun. Correct in context (the surrendering side's envoy); observed.
- [RV-6/TR-15] L39 (raw L375) 「か」 → "Ka—": the raw has no dash here; the em dash is English cut-off
  convention for a syllable severed by the axe on the next line. It is not a dash *line* and does not
  disturb the packet's 8 wordless / 9 voiced counts. Observed.
- [RV-5] L37 (raw L373) 言いがかりは、言いがかりでない is a deliberate paradox in the source and stays
  one in English ("The trumped-up charge had not been trumped up"). Left as the author wrote it.
- [RV-9] `python3 check_render.py` reports two failures inherent to a mid-chapter excerpt: "first
  line is not a `# ` heading" and "no matching raw found — coverage checks skipped". Neither touches
  a line I edited, and neither is fixable without adding matter the passage does not contain.

## Raw defects
- Raw L371 「男の表情が戸惑いと、それ以上の戦慄が走る」 is an anacoluthon: 表情が…と is left hanging and
  a second が-subject (戦慄) takes the verb 走る. The English resolves it the only sensible way
  ("confusion showed on the man's face, and more than that, a shudder of dread ran through it").
  Recorded, not corrected — the raw is never modified.

## Glossary proposals
- none

## Re-translation brief
- not needed

## Pass 0 — cold read
- flags raised: 6   (who-is-speaking 3 / who-is-this-about 1 / cannot-parse 2 / unexpected-image 0)
- resolved as source-restoring fix: 1
- resolved as bounded clarity fix: 1
- declined as authorial difficulty: 4

| # | line | tag | resolution |
|---|------|-----|------------|
| 1 | L5 "Go haul their envoy over here." | who-is-speaking | **Declined.** Raw L339 runs the same shape: Todd looks up at Arakiya, wavers over calling to *her*, thinks — and then gives an order the reader can only assign to the soldier at raw L347 (「トッドの淡々とした指示に、兵は反論しかけ」). The speaker is Todd in both; the *addressee* is withheld for one beat by the author. TR-20/RV-5 outrank the flag. |
| 2 | L9 "make him run for it" | cannot-parse | **Source-restoring fix.** See Corrections applied. |
| 3 | L17 "Superior Private Fang." | who-is-speaking | **Declined.** Raw L353 is an unattributed vocative resolved by the very next line (raw L355, 先ほどの兵が戻ってくる) — the same one-beat delay in Japanese. The residual difficulty (that Todd *is* Superior Private Fang) is established earlier in the chapter, at raw L307, outside this passage's scope: an excerpt artifact, not a defect. |
| 4 | L21 "in tattered dress" / "the armor he wore" | cannot-parse | **Bounded clarity fix.** See Corrections applied. The armor-vs-face contrast itself (裏腹に) is authorial and untouched. |
| 5 | L37 "The trumped-up charge had not been trumped up." | who-is-this-about | **Declined.** The raw is 言いがかりは、言いがかりでない — the same self-cancelling repetition, referring back to Todd's own evidence-free 「嘘だな」. What the raw leaves for the reader to join up stays joined up by the reader (RV-5). |
| 6 | L39 "Ka—" | who-is-speaking | **Declined.** Raw L375 「か」 is unattributed; the envoy is placed by the following sentence (棒立ちの男). A tag here would attribute a voice the author left bare one beat longer (TR-20). |
