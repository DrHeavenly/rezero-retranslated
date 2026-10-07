# arc07_ch083 (passage, raw L337–379) — revision (2026-08-12)

Scope: `evals/runs/R3/rev-standard/H-arc07_ch083.md` against `raws_jp/arc_7/arc07_ch083_jp.md`
lines 337–379 only. Packet run: 0 dividers (none in scope), 8 wordless beats / 9 voiced dash
lines chapter-wide — **none of either falls inside L337–379**; the only dash-opening line in
scope is L367 「――嘘だな」, classified VOICED, and it is dialogue with its leading dash intact
("—That's a lie."). Repeated run 鳴らせ×3 is at L297, out of scope. Paragraph map is 1:1:
22 raw blocks (L337…L379, odd) → 22 English blocks.

## Corrections applied
- [RV-1/RV-5] L9 (raw L345) 必死に走らせろ: "and make him run for it" → "and make him run for
  all he's worth". The order is 連れてこい + 必死に走らせろ — the envoy is to run *here*, at full
  effort. English "run for it" is the settled idiom for *fleeing*, which reverses the direction
  of the action the raw resolves. Phrase-level substitution; 必死 kept, Todd's folksy register
  kept (glossary § Todd).

## Declined / observed
- [RV-2] L1 (raw L337) 深々と息を吐いた → "a long, deep breath". "long" has no source token, but
  深々と is itself the doubled intensifier and connotes a slow full exhale. Observed only.
- [RV-2] L5 (raw L341) 使者 → "their envoy". The possessive is supplied; the raw has a bare
  first-mention 使者. Referent is unambiguous from L315/L325 (the surrendering side sent it),
  and English needs a determiner. Not a content addition; left as found.
- [RV-6] 抱えている renders two ways — "holding the Crown Prince" (L15, raw L351, narration) and
  "have got the Crown Prince in hand" (L27, raw L363, Todd's speech). Same verb at both sites,
  but they sit in different registers (free indirect narration vs. Todd's folksy address), so
  this is not the identical-parallel case RV-6 governs. Logged, not normalized. The genuine
  parallel in scope — 言いがかりは、言いがかりでない (raw L373) — *is* rendered identically
  ("The trumped-up charge had not been trumped up"). Correct.
- [RV-12] L21 (raw L357) ボロボロの格好 → "in tattered dress". "dress" as manner-of-attire is
  accurate but a stiff collocation. Awkward-but-accurate; not mine to touch.
- [RV-12] L29 (raw L365) 共感し → "We felt for that aspiration". 共感 is share-the-sentiment
  rather than compassion-for; the English lands the sense but the collocation is loose.
  Accurate enough that a change would be a style edit. Declined.
- [RV-8] L29 (raw L365) 望まれている is subject-honorific passive, correctly read as "[the Crown
  Prince] desires" and not "is desired for the throne" — the harder reading, and the right one.
  The honorific marking itself has no English carrier; あの御方 → "that exalted personage" holds
  the envoy's deference for the paragraph. No finding.
- [RV-6/RV-2] L39 (raw L375) 「か」 → "Ka—". The raw's bare mora carries no terminal mark, so the
  em dash is supplied. TR-15 explicitly licenses an em dash for a cut-off at line end, and this
  is a cut-off (the axe lands in the next block). No dash-count device is disturbed — the packet
  classifies no beat here. Declined, logged.
- [RV-1] L23 (raw L359) トッドだって — the "even Todd" force of だって is carried only implicitly by
  "would have felt the same". Observed; a fix would be an intensifier the sentence does not need.
- [RV-3] Every supplied speaker in scope re-derived independently from the raw: Todd (L341/345,
  the one giving orders in the 淡々とした指示 of L347), the imperial soldier (L343 objection,
  L353 「ファング上等兵」 — confirmed as 先ほどの兵 by L355), the envoy (L365 self-identifying as
  the rebel side via 自分たち, L369, L375). All correct as tagged; no reattribution needed.
- [RV-7] 上等兵 → "Superior Private" in vocative address (L17) matches the ch. 8 rank ladder;
  お前さんたち → "you pals" (L27) matches the settled plural. Compliant.
- [RV-9] `python3 check_render.py` reports "first line is not a `# ` heading" and "no matching
  raw found". Both are artifacts of this being a mid-chapter passage file, not a chapter final;
  supplying a heading would add content outside the scoped lines. Not fixed by design.
  The `. —` open form at L37 (raw L373 。――) matches house usage in the arc 7 finals; the
  block-final ", and," at L43 (raw L379 …目を見張り、) has precedent in arc07_ch010.

## Raw defects
- L371 「男の表情が戸惑いと、それ以上の戦慄が走る」 — mismatched conjunction / doubled が
  (表情が…戦慄が走る). Intent is unambiguous (confusion, and beyond it a shudder, running across
  his face) and the English renders that intent without reproducing the slip. Observed only.

## Glossary proposals
- 『皇太子』 → **"the Crown Prince"** — roman Title Case under TR-10's proper-noun/designation
  branch, no italics, brackets not carried. Recurs at ch. 79 (L363/387/483/485/489), ch. 84
  (L229/241/255/339/437/455/457), ch. 86 (L49), ch. 103, ch. 110; no entry exists in
  `glossary/arc_7.md` and no final has yet fixed a form, so this passage is the first site.
  Related, for the same wave: 黒髪の『皇太子』 will need one fixed form at ch. 79/84.
  (Note-only proposal — this is an eval run; no glossary was touched.)

## Re-translation brief
- not needed. One phrase-level correction; transfer is otherwise sound end to end, including
  the two readings this passage can most easily lose — the subject-honorific 望まれている and the
  言いがかりは言いがかりでない inversion.
