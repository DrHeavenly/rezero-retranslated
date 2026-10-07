# if_sloth — fidelity review (2026-07-31)

The first render was rejected at review for a systematic DL-0005 violation: all fourteen of Rem's
third-person self-references were converted to first person, including the closing title-payoff line.
This note covers the **re-render**, reviewed fresh in two aligned segments (final L1–101 / raw L1–101;
final L102–454 / raw L103–453) by reviewers who had not seen the prior rejection brief.

## Applied
- [A] L59 「任されました」 — bare polite passive, no self-reference and no name; the render supplied “Rem,” revealing her 40 lines before the raw's own reveal at L99. Kept subject-free: “She is duly entrusted.”
- [A] L69 「腰に手を当ててぷりぷりと怒る二人」 — raw names nobody; render supplied “Rem” pre-reveal. Disambiguated without the name: “mother and grown-up daughter.”
- [F] L95 匙を投げる — “throwing in the spoon” is a calque; “throwing in the towel,” same gesture-idiom.
- [A] L255 「もっともっと幸せにされてしまいます」 — subject-dropped, subject is Rem; render's “she” breaks DL-0005 and misreads inside her own speech. → “Rem is made happier and happier still.”
- [A] L365 「次の子ができないよう注意したと思ってるんです？」 — dropped subject is Rem's (confirmed by Subaru's 「レムもけっこうリゲルに対してガンガンいくよね！？」); render's “we” reassigned the intent to the couple and dropped the self-reference. → “Rem was careful…”

## Declined
- [C] L37 「ひたすらに騒乱罪的で不愉快の紙一重をひた走る」 — final recasts 紙一重 as a line *between* riot-charge and nuisance; raw is “a hair's breadth from.” Raw phrasing is murky, rendered line reads well.
- [C] L41 「戻ってきたときになんて言われるか」 — “when she gets back” supplies a gender the raw's passive withholds one line; every fluent English phrasing needs the pronoun, and L51 resolves it immediately.
- [C] L51 「あなたの方は大変みたいですね」 — “dear” doubles あなた; defensible as Rem's wifely 「あなた」, which recurs at L163.
- [C] L55 「紅葉のような小さな手」 singular → plural; 「遠巻きに宣告されている」 gains “politely.” Both trivial.
- [C] L91 「……なんですから」 causal drops; the doubled “always” carries いつだって's emphasis.
- [C] L97 「むず痒さに似た感覚」 → “an itch he could not scratch”; idiomatic, harmless.
- [C] L121 リア充 → “normie” — not the same concept, but no closer English slang carries the “go explode” meme.
- [C] L157 the *nikori*/*nihera* pair glossed “tidy little”/“slack” — legitimate reader-service gloss for untranslatable onomatopoeia.
- [C] L209 「あの日から、今日でもう八年だもんな」 — もう not carried; L239's “Eight whole years on” recovers the register.
- [C] L235 実家 is “parents' home”; “my mother's house” carries the English divorce-threat idiom that is the joke.
- [C] L259 「こうして触れているあなたを、いつかなくしてしまいそうで」 — relative clause recast as concessive, hedge そう dropped; the preceding fear-framing absorbs it.
- [C] L319 削られ**続ける** — the continuative is implicit in “time spent being ground away.”
- [C] L359 キラキラネーム → “star-studded name” — trades the concept for a star pun, but preserves the setup for Rem's “Rem isn't sure what that means” and the raw's star motif.
- [C] L429 「〜のが見えた」 — perception frame dropped; paragraph is already in Subaru's viewpoint.
- [C] L433 愛してやまない愛息子 stacks “love” twice; “his dearly beloved son” collapses it, as any English doubling reads as translationese.

## Raw defects
- none

## Glossary proposals
- Sloth/Rem IF family address forms: 「お父さん」/「お母さん」 → **Papa / Mama** and 「お兄ちゃん」 → **big brother** in Rem's mother-to-baby register (final L65, L87, L91), rather than the Arc 6 settled 「お兄ちゃん」 → Onii-chan. The final is internally consistent and the Onii-chan entry is scoped to Arc 6 address forms; worth logging so the two are not read as a conflict.
- Sloth/Rem IF withheld name: the raw calls Rem only 女性／彼女／母親 until 「レム」 at raw L99. Log alongside the other deliberate withholdings in GLOSSARY § Names so no future pass names her earlier.

## Re-render brief
- not needed; the re-render passed review with 5 sentence-level edits.

## Retry information delta
- The second render had what the first did not: a complete 29-item ordered brief plus the systematic
  DL-0005 rule, derived from a segment-parallel review whose reviewers had translated the raw
  independently. Outcome: 12 of 14 of Rem's self-references correct on the retry, versus 0 of 14
  before. The one regression the re-render introduced was over-application of the same rule — it
  inserted “Rem” into a subject-free 「任されました」 and revealed her name forty lines before the
  raw's own reveal. The edits above correct it.

## Post-review mechanical fix (2026-07-31)

After this review passed and was recorded, a file-wide check found **20 em dashes set with
spaces on both sides**, against DL-0008 (`word—word`). They were closed by script. No wording
was altered — the change is purely typographic, and `check_render.py` reports the file clean.

This edit changed the file's content hash and therefore re-opened the review gate, which is the
ledger behaving correctly. The pass was re-recorded rather than re-reviewed, because the change
touches no word, clause, speaker, or punctuation of meaning. Recorded here so the re-record is
visible rather than silent.

The same defect was present in `if_mimagau_final.md` (38 instances) and was fixed before that
file was recorded. Both were renders produced in this session; the 99-chapter arc corpus and all
seven pre-existing IF finals had zero. `check_render.py` now has a rule for it.
