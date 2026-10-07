# Proposal D1 — TRANSLATING.md deltas for a Sonnet-5-medium translator

**Status:** proposal only. Per `evals/README.md` the loop never edits a live rule file; only
the user moves a diff into `TRANSLATING.md`.

**Origin:** the 2026-08-13 bilingual audit of `arc07_ch001`, which found 13 defects that had
survived a full bilingual revision *and* the RV-15 directed pass, on a chapter where
`structure_gate` reported `EXACT` and `check_render` reported zero.

**Framing.** Every addition below is per-line and decidable. That is deliberate. A rule phrased
as a principle costs the translator judgment at the moment of writing, and judgment is the
resource a medium-effort model has least of. A rule phrased as "raw token X ⇒ English form Y"
costs nothing and is checkable by machine.

---

## Add three rules

> **TR-2a — Second person is never deleted.** お前／あなた／君／貴様 in dialogue reaches the
> English as a direct address or "you." Recasting a pointed line into a general statement
> drops content *and* an attribution cue: `同じ精霊のお前まで` ("even *you*, a fellow spirit")
> became "a fellow spirit," turning a jab at the person in front of her into an observation
> about spirits. Where the raw addresses one person the English addresses one person; where
> the raw says "you," the English never says "we." `どうするんですか？` is "What are *you*
> going to do?", never "What do *we* do?" — the inclusive pronoun joins a speaker to a plan
> the raw has her still refusing.

> **TR-12b — Do not add a live image the raw does not carry.** The mirror of TR-12a. Where
> TR-12a forbids reviving a dead idiom's picture, this forbids inventing one outright:
> `気が抜けて` is "the tension went out of him," never "cut his strings"; `善意の裏` is "behind
> good intentions," not "behind the *lines* of good intentions." If the picture in your English
> is not in the Japanese, it is an addition under TR-2. This is the same accuracy error as
> TR-12a arriving from the other direction, and it is not the reviser's to wave through.

> **TR-14a — An elision inside an utterance is preserved, not completed.** TR-16 governs the
> punctuation at a line's end; this governs a break in the middle. Where the raw stops
> mid-clause — trailing `……` after an object marker, a verb withheld — the English stops at
> the same syntactic point and supplies no verb. `足が、言うことを` is "My legs, they won't—",
> never "My legs won't… listen." `それがいっぺんにお兄さんたちに……` withholds its verb; supplying
> one ("went at them in one go") finishes a sentence the author suspended and softens the
> reason the speaker is cut off in the next line. Where English word order makes the raw's
> exact break impossible, break at the nearest earlier point and log it.

## Edit two

**TR-10** — append: *"These two branches are exhaustive. No `『』` takes a third treatment —
not single quotes, not bold, not ALL-CAPS."* `arc07_ch001` L547 renders 『レム』／『私』 in single
quotes, a conceptual use that the italic branch already covers.

**TR-16** — broaden the heading from *dialogue-final punctuation* to *terminal punctuation*.
The raw varies `？` against `。` on questions from the same speaker in the same scene (ch001:
nine `？`, three `。`); rendering all of them `?` normalizes a flat, cold stop the author chose.
Same rule, wider scope: track it to the raw, never impose a rate.

## Remove one

**Delete TR-18** ("preserve the source's show/tell balance, psychic distance, and
sentence-length pulse"). No instrument scores it, no finding in `reviews/notes/` has ever
cited it, and the enforceable part is already TR-13 (paragraphing 1:1) and P-2. It reads as
exhortation, and exhortation is the first thing a medium-effort model skips. TR-18a, TR-18b
and TR-18c are unaffected and keep their numbers.

## Relocate ~35 lines

Move every provenance paragraph to `evals/RULE_PROVENANCE.md`, leaving a one-line pointer at
each site: the R1 block-note adoption note, *Measured (R5)* under TR-18c, *Measured (R2)* under
TR-19, TR-11a's "why this is binding," TR-18b's failure count. These exist to persuade a
skeptical reader that a rule was earned. A medium-effort model cannot act on them and pays
attention for them.

## Split one

**TR-24** currently carries five unrelated rules in one bullet — ruby handling, scraper
residue, authorial end cards, digits-vs-words, unit conversion. Long bullets lose their tail
items. Split into TR-24 (ruby), TR-24a (residue vs. authorial closures), TR-24b (numbers and
units).

## Fold one

**P-4** duplicates block-note step 3 and self-check items 2–3. Three statements of one
obligation read as three obligations. Keep the self-check; cut P-4 to a pointer.

---

**Net:** 304 lines → ~265, with three binding rules gained and one unenforceable one lost.

**Testing.** All of the above are rule changes and go through the loop before adoption: frozen
held-out set, config overlay, noise floor. The audit's *defect* fixes — the `Rem` and `Garfiel`
specs in `prose_gate.py`, `glossary/false_friends.md`, the narration-fragment sweep, the
hard-fail classing, the Meili/Emilia closed lists — are not in this proposal and did not go
through the loop, because an instrument reporting zero on eleven real breaches is broken, not
contested.
