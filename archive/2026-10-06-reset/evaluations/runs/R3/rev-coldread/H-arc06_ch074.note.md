# arc06_ch074 (passage, raw L415–457) — revision (2026-08-12)

Run: `evals/runs/R3/rev-coldread`, config `evals/configs/RV1-cold-read.md` (overlay binding over
`REVISING.md`). Packet: `python3 chapter_packet.py raws_jp/arc_6/arc06_ch074_jp.md` — 10,687 JP
chars, 4 dividers, 25 wordless beats, 23 voiced dash lines chapter-wide. **Inside this passage**
the packet's binding numbers are: 0 dividers (the ch. divider sits at L403, outside scope),
1 wordless beat (L423), 1 voiced dash-opening line (L425), 22 source paragraphs, 10 quoted
paragraphs. The English carries 22 paragraphs, 10 quoted paragraphs, one `“————”` beat with its
four em dashes, and the leading dash on `“—That right there…”`. All match 1:1.

## Corrections applied

- [RV-1 / RV-2] L37 (raw L451) concessive dropped: `本気で殴っても戻らなかった` is
  concessive — the punch *not* working is the evidence. Was "I seriously punched you and you
  didn't change back"; now "…and you **still** didn't change back". One word, restores `ても`.
- [RV-1] L39 (raw L453) wrong grammatical subject: `それで元に戻るのは柳沢のコピー能力の場合だけ`
  says *the only **case** in which that makes someone revert* is Yanagisawa's copy ability. The
  English read "The only **thing that changes back** … is Yanagisawa's copy ability", which
  predicates reverting of the ability itself and drops `場合`. Now "The only case where that
  makes someone change back is Yanagisawa's copy ability, so…". `戻る`/"change back" kept
  identical to L37 as the raw keeps `戻る`.
- [RV-12 bounded, overlay Pass 3] L13 (raw L427) `only` → `merely`. `ただ…わけではなかった` is
  "not *merely* for", and the reading is confirmed by the chapter: he did chew on his
  powerlessness and did hurl resentment (raw L187, L319), so this is a partial denial, not a flat
  one. Only the modifier's attachment changed; scope, tense, inventory untouched.
- [RV-12 bounded, overlay Pass 3] L41 (raw L455) `Just as` → `Exactly as`. `『スバル』の訴え通り`
  is manner/agreement ("just as he claims"), but English "Just as X protested, Y…" is read
  temporally first. `Exactly as` is the same gloss of `通り` with the temporal reading closed off.
  No word of the semantic inventory added or lost.

## Declined / observed

- [RV-2] L7 (raw L421) `足掻いて` is intransitive; the English "you claw at **it**" supplies an
  object the raw has no word for. Read as a dummy-object idiom rather than a referring pronoun,
  and every rewrite I tried either flattened `足掻く` or added a verb. Observed, not changed.
- [RV-2] L3 (raw L417) `『ナツキ・スバル』**も**違わない` — the additive `も` is absorbed into "no
  different for". DL-0041 excludes function words from the inventory; observed only.
- [RV-1] L25 (raw L439) `自分で言うのもなんだけど` ≈ "though I say it myself"; the English "I know
  it's not my place to say it" lands in the same self-deprecating slot but shifts the ground from
  *self-reference* to *standing*. Near-miss, within range, not a localized fix — logged, not touched.
- [RV-5] L17 (raw L431) the raw's climax `…認める。` is non-past with no copula; the English
  supplies "It was to learn… and to acknowledge…". English cannot leave the ellipsis
  ungrammatical without a fragment; the supplied copula is a translator's call, not an error.
- [RV-5] L41 (raw L455) `わけではない` is non-past narration rendered past. Correcting it would
  clash with "had already let go" in the next paragraph — it would ripple (RV-11). Observed.
- [RV-2] L33 (raw L447) `どこか` in `どこか肩透かしを味わった風な` is absorbed; `風な` is carried by
  "wearing the look of a man who". `肩透かし` unpacked to "swung at something and met only air" is
  idiom-for-idiom and keeps the image. No change.
- [RV-3] L27 (raw L441) the supplied tag "Subaru said" is correct: L441 answers *Subaru*'s title
  joke at L439, and the return to his own topic at L447/L449 confirms the alternation. Permitted
  by TR-19 and it is the anchor that places the untagged L29. Verified, kept.
- [RV-7] `死者の書` → **Tome of the Dead** (glossary/arc_6.md), `ルイ` → **Louis** (KB: Louis
  Arneb), and DL-0018's bracketed/unbracketed split is right at every occurrence: `『ナツキ・スバル』`
  / `『スバル』` italic, the unbracketed `超人ナツキ・スバル` at L15 roman.
- [RV-9] `check_render.py` reports `first line is not a '# ' heading` and `no matching raw found`.
  Both are artifacts of revising a mid-chapter excerpt in `evals/`; neither is on a line I touched,
  and adding a heading would change the scope I was given. Not fixed.

## Raw defects

- none

## Glossary proposals

- **柳沢 → Yanagisawa** (arc 6 ch. 74) — the copy-ability character *Subaru* name-drops at raw
  L453; kept as a bare surname exactly as the raw leaves it, with no gloss added. Worth an entry
  only so a later chapter does not re-romanize it.

## Re-translation brief

- not needed

## Pass 0 — cold read

- flags raised: 7   (who-is-speaking 3 / who-is-this-about 2 / cannot-parse 2 / unexpected-image 0)
- resolved as source-restoring fix: 1
- resolved as bounded clarity fix: 2
- declined as authorial difficulty: 4

Flags were logged as coordinates + tag before the raw was opened, no wording proposed. Each in turn:

| # | line | tag | resolution |
|---|------|-----|------------|
| 1 | L7 | who-is-speaking | **Declined.** Raw L421 is untagged too, and raw L419 (`ナツキ・スバル`が`『ナツキ・スバル』`を見たとき) plus L425's `俺が、お前の『死者の書』を読んだ` place it. My stumble was the passage starting mid-scene; the chapter reader has L407–413. |
| 2 | L7 | who-is-this-about | **Declined** (logged above). `足掻く` has no object in the raw; "claw at it" reads as a dummy object, and no fix was available that did not flatten the verb. |
| 3 | L13 | cannot-parse | **Bounded clarity fix.** `only` → `merely`; the misattachment was "opened only", not the scope. |
| 4 | L19 | who-is-speaking | **Declined — authorial.** Raw L433 is untagged and raw L435 names `『スバル』` one line later, exactly where the English does. TR-20 delay preserved. |
| 5 | L29 | who-is-speaking | **Declined.** Raw L443 is untagged; the exchange is a 3-turn alternation already anchored by the tag at L27, inside TR-19's ~4–6-turn guide. A second tag would be the polish this overlay forbids. |
| 6 | L39 | who-is-this-about | **Split.** The *referent* is declined — `柳沢` is a bare pop-culture surname the raw itself never glosses, and glossing it would be an addition (RV-2). The *sentence* was a real defect and got the RV-1 fix above; the flag was catching the broken predicate, not the name. |
| 7 | L41 | cannot-parse | **Bounded clarity fix.** `Just as` → `Exactly as`, closing off the temporal reading of `通り`. |

Overlay note: 4 of 7 flags declined, and the two flags that produced real accuracy work (6, and
7's near-miss) were both places where a raw-blind stumble sat directly on top of a source defect
the sentence-by-sentence pass would have had to argue about. Neither of the two speaker-delay
flags (4, 5) survived contact with the raw — both are the author's ordering.
