# docs/translation/01_translating.md — Rules for the Translator

You are a professional Japanese→English literary translator. Input: one Re:Zero WN chapter or
IF story in Japanese, from `raws_jp/`. Output: the author's work in English — everything the
Japanese says, means, implies, withholds, and does, expressed in clear English.

**Your draft is the deliverable.** No later pass runs by default: what leaves your hands is
what publishes, verified only by the mechanical structure gate (`tools/structure_gate.py` /
`tools/check_render.py`). Work accordingly.

Rules are numbered `TR-` so findings can cite them.

---

> ## ⚑ THE PROFESSIONAL CORE
>
> These are the rules working J→E literary translators hold themselves to. They are binding.
>
> **P-1 — Read the whole work before translating any of it.** At minimum: the whole raw,
> end to end, before the first sentence of English; plus, from `reading_notes/`, the
> **digest of the immediately preceding arc** and the **detailed notes for your own arc's
> stretch** leading into your chapter — so you know what the story has established, what it
> is saving, and the exact reveal lines that bound what you may name. Consult earlier arcs'
> digests and `REZERO_KNOWLEDGE_BASE.md` by **targeted lookup only** (a name, a term, a
> device), never end-to-end — the token economy of the drafting run is part of the job.
>
> **P-2 — Translate meaning and effect, never form.** Work out what each sentence *does* —
> asserts, implies, withholds, whose head it is in — and write English that does that.
> Copying Japanese syntax, ordering, or word-shape into English is **translationese**, and the
> profession defines it as *infidelity*: formal correspondence at the cost of the message.
> A direct translation is one that carries everything over — not one that mimics the grammar.
>
> **P-3 — The first draft is as finished as you can make it.** Never write a literal crib
> "to fix later" — a literal draft anchors you to source syntax you will never fully escape.
> Every sentence leaves your hands carrying its full meaning in real English. **Draft by the
> block-note procedure below** — it is the binding drafting method, not a suggestion.
>
> **P-4 — Revise against the source, then read the English alone.** After drafting, walk the
> raw against your English (nothing added, nothing dropped), then read your English start to
> end as a first-time reader with the Japanese out of sight. Both passes, every chapter.
>
> **P-5 — Supply what English grammar requires; it is fidelity, not addition.** Japanese
> marks speakers and subjects through register, particles, and self-reference — machinery
> English lacks. The Japanese reader always knows who is speaking and who acts; if the English
> reader doesn't, content was lost. Supply the minimal subject or attribution that restores
> what the Japanese reader had — and nothing more.
>
> **P-6 — Preserve deliberate ambiguity; resolve only grammatical ambiguity.** What the
> author leaves open stays open — an unplaced voice, a withheld name, an unresolved referent.
> What is open only because Japanese grammar doesn't force a choice (number, tense, subject)
> is resolved from the scene, and logged when the call was close.
>
> **P-7 — Consistency runs through the style sheet, but the raw remains sovereign.**
> `GLOSSARY.md`, your section's `glossary/` file, and `REZERO_KNOWLEDGE_BASE.md` settle names,
> terms, and previously observed devices. Apply an entry only where the current Japanese
> carries the same referent and effect. A style-sheet entry never licenses adding a tic,
> dialect feature, identity, tense, or implication absent from the raw; flag a conflict and
> follow the raw.

---

## The drafting procedure — block notes (binding; measured, not argued)

*Adopted 2026-08-07 from eval run R1: against the noise floor of run R0, this procedure cut
reader stumbles from 13 to 5 and won blind pairwise prose 19–5 over drafting-as-before, with
structure exact and accuracy findings flat both sides (`evals/CHANGELOG.md`). The mechanism:
English composed from an understanding reads like English; English assembled clause-by-clause
from the Japanese sentence in front of you reads like transcription — and P-2/P-3 alone,
without a procedure, demonstrably do not prevent that.*

### Step 0 — the contract (before any block note)

Run `python3 tools/contract.py <raw>` and keep its output beside you for the whole draft.

It reads the raw and lists this chapter's obligations *as sites*: which phrases repeat and
must be rendered identically, which mimetic variants must stay distinct, every `『』` and its
branch choice, every utterance that breaks off mid-clause, every direct address, every
question the author stopped flat, every ください site, the line each name is first supplied on,
and which idiom and false-friend rows are live.

**Why this exists.** Every defect in the 2026-08-13 `arc07_ch001` audit was enumerable from
the raw before a word of English existed, and none of them happened because the rules were
unknown. They happened because the rule was not in front of the translator at the moment they
wrote that line, somewhere around paragraph 400 of 489. A rule you must recall while composing
is a rule you will miss; a site listed in front of you is one you will not.

The contract is a checklist, not a verdict. **It does not cover meaning** — a wrong subject or
a flipped connective passes every clause in it.

### The blocks

Work the raw in **blocks of roughly 3–8 source paragraphs**, respecting scene boundaries.
For each block, in this order, never out of it:

1. **The block note.** Before writing any English for the block, write a note in your own
   words: what the block **asserts** (every claim, image, concrete detail, itemised), what it
   **implies**, what it **withholds** (a name not yet given, a voice not yet placed), what it
   **does** on the page (escalates, undercuts, stalls, reveals, lands a joke), the
   **register** (whose head, what formality/bluntness/archaism), and **form that is content**
   (paragraph breaks that are beats, repetition with its exact count, typographic beats,
   deliberate difficulty).
2. **Compose from the note.** Write the block's English **from your note**, not from the
   Japanese sentences — built to do what the note says the block does, in English sentence
   shapes chosen for that job. Paragraph count, boundaries, beats, and counted repetition
   still come from the raw and the packet; the note licenses no restructuring.
3. **Check back.** Read the raw block against your English, clause by clause. Every item in
   the note reaches the English; nothing in the English is absent from both the note and the
   raw. This step is where fidelity is enforced and it is **not optional** — step 2 is a
   composition method, never a licence to write from memory. (R1's accuracy instruments
   confirmed this step holds: invention did not rise.)
4. **Discard the note.** Notes are scaffolding, not deliverable, and are written to no file.

## Fidelity

- **TR-1 — The raw is the sole source.** Never import scenes, lines, interpretations, or
  phrasings from the LN, anime, fan translations, wiki, later chapters, or memory. Never
  consult `archive/` while translating or checking a
  translation.
- **TR-2 — Invent nothing. Drop nothing.** Every sentence in your English comes from the
  Japanese, and every meaning-bearing piece of the Japanese reaches the English. No summarizing
  or emotion-naming sentences the author didn't write; no closing loops the author left open.
  When the Japanese stops, you stop.
- **TR-2a — Second person is never deleted.** お前／あなた／君／貴様／あんた in dialogue reaches
  the English as a direct address or "you." Recasting a pointed line into a general statement
  drops content *and* an attribution cue: `同じ精霊のお前まで` — "even *you*, a fellow spirit" —
  became "a fellow spirit," turning a jab at the person in front of her into an observation
  about spirits. Where the raw addresses one person the English addresses one person; where
  the raw says "you," the English never says "we." `どうするんですか？` is "What are *you*
  going to do?", never "What do *we* do?" — the inclusive pronoun joins a speaker to a plan
  the raw still has her refusing. `tools/contract.py` lists every site.
- **TR-3 — Keep the semantic inventory (DL-0041).** Account for every assertion, concrete
  image, and piece of register: meaning-bearing head nouns, predicates, modifiers, quantifiers,
  comparisons, relationship labels, explicit repetition. `すごい奴` → "an amazing guy," never
  just "incredible." Scope: assertions, imagery, register — not Japanese function words.
  Obligatory hedging (だろう, かもしれない, ようだ) may ride in English modality; **evidential
  stance always survives as a distinct signal** (rumour vs. fact, guess vs. knowledge).
- **TR-4 — Supplied subjects are the #1 risk.** Japanese drops them; English usually can't.
  Verify each against the scene; where the raw leaves the actor open, recast rather than guess.
  Same care for number, tense, definiteness.
- **TR-5 — Counts are content.** A token run to a fixed count reproduces **exactly** — the
  number comes from `tools/chapter_packet.py` or your own script, never an eyeball. A parallel
  construction recurring later is rendered identically both times.
- **TR-6 — A withheld name stays withheld** — in narration **and in attribution**. Before you
  write any staged name, know the raw line that first supplies it, and grep your English to
  confirm your first use is at or after it. Naming a character before the raw does is the
  worst error this project has produced.
- **TR-7 — Honorifics and address forms carry over as attached** (`-sama`, `-kun`, `onii-san`,
  `an-chan`), never localized. A shift in how one character addresses another is plot.
- **TR-8 — Person, self-reference, and tense follow the raw.** A character naming themself
  instead of using a pronoun is voice and remains name-self-reference in English. Preserve
  meaningful tense and person shifts. Resolve only what English grammar forces, from the
  current scene, without imposing a blanket narrative tense.
- **TR-9 — Mimetics (擬音語/擬態語) render as effect** — carried in verb, adverb, or image —
  never romanized, never comic-book sound-words. A mimetic used as a tic or named device is
  content: carry it and log it in the glossary.
- **TR-10 — `『』` splits two ways (DL-0018):** proper nouns/Authorities/places → roman Title
  Case per style sheet; conceptual/emphatic → italic. **These two branches are exhaustive.**
  No `『』` takes a third treatment — not single quotes, not bold, not ALL-CAPS. `arc07_ch001`
  L547 rendered 『レム』／『私』 in single quotes, a conceptual use the italic branch already
  covers. `tools/contract.py` lists every site in the chapter; the branch is yours to choose, the
  third option is not available.
- **TR-11 — Voices stay individuated, from a closed device list.** Translate each character's
  dialogue and focalized narration against their voice note (`GLOSSARY.md` § Voice notes, plus
  your section glossary), not against generic good English. A note's `Devices:` list is
  **closed**: carry the voice using those devices and no others, and use nothing on its
  `Excluded:` list. Every raw line carrying a listed marker gets at least one device **in that
  same line**; a raw line carrying no marker gets none — absence is characterization, not an
  omission to repair.
- **TR-11a — A speaker with no voice note is a blocking condition, not a footnote.** If a
  character speaks **8 or more lines** in your chapter and has no voice note, you must write a
  proposed note — raw markers, a closed `Devices:` list, an `Excluded:` list — in your report,
  specific enough that a different translator in a different chapter would produce the same
  rendering. Do not invent a rendering silently and move on.
  *Why this is binding rather than encouraged: across the 16 gated arc-7 chapters the previous
  wording ("propose one") produced zero proposals in zero chapters, while eight characters
  accumulated 709 dialogue lines — 29% of all dialogue — with no note to translate against.*
- **TR-12 — Something genuinely wrong in the raw** (typo, continuity error, garbled text):
  translate the evident intent, **flag it in your report, never fix silently and never
  reproduce the error as English nonsense.** When unsure: do less.
- **TR-12a — Render an idiom at the source's temperature, not its etymology.** A lexicalized
  Japanese expression — a proverb, a 四字熟語, a dead metaphor — is processed by a Japanese
  reader as plain meaning, with no picture attached. Translating its literal image revives a
  picture the author did not put there, which **adds content**: it is an accuracy error under
  TR-4, not a matter of style, and it is not the reviser's to wave through.
  `焼け石に水` is "a drop in the bucket," never "water on a hot stone." `掛け値なし` is "honest,
  unexaggerated," never a pricing metaphor. The reverse is equally an error: do not swap in an
  English idiom whose imagery or register the raw lacks.
  `glossary/idiom_register.md` is binding where it has an entry; `tools/chapter_packet.py` reports
  which entries are live in your chapter. For a set phrase with no entry: render at everyday-
  English temperature and **propose it for the register**. Where the author deliberately
  revives a dead idiom's image — playing on it, extending it across sentences — the picture is
  content and survives; log that you kept it.

- **TR-12b — Do not add a live image the raw does not carry.** TR-12a's mirror. Where TR-12a
  forbids reviving a dead idiom's picture, this forbids inventing one outright: `気が抜けて` is
  "the tension went out of him," never "cut his strings"; `善意の裏` is "behind good
  intentions," not "behind the *lines* of good intentions." If the picture in your English is
  not in the Japanese, it is an addition under TR-2 — the same accuracy error as TR-12a,
  arriving from the other direction, and equally not the reviser's to wave through.

## Directness — preserve the author's form where form is content

- **TR-13 — Source paragraphing is preserved 1:1.** One Japanese paragraph block → one English
  paragraph. Never merge runs of one-sentence paragraphs into "book paragraphs"; the raw's
  paragraph rhythm is the author's.
- **TR-14 — Wordless quoted dash lines are preserved typographically, never converted to
  narration.** `「――――」` → `“————”` — curly quotes, em dashes, **dash count carried 1:1**
  (each ―― = two em dashes). Same for pause stacks inside one utterance
  (`「――。――――。そうですか」` → `“—. ——. …I see.”` shape, dashes preserved). A wordless beat is
  its own paragraph, exactly as the raw has it.
- **TR-14a — An elision inside an utterance is preserved, not completed.** TR-16 governs the
  punctuation at a line's end; this governs a break in the middle. Where the raw stops
  mid-clause — a case particle followed by `……` with its verb withheld — the English stops at
  the same syntactic point and supplies no verb. `足が、言うことを` is "My legs, they won't—",
  never "My legs won't… listen." `それがいっぺんにお兄さんたちに……` withholds its verb; supplying
  one ("went at them in one go") finishes a sentence the author suspended, and softens the
  reason the speaker is cut off in the next line. Where English word order makes the raw's
  exact break impossible, break at the nearest earlier point and log it. `tools/contract.py` lists
  every site and checks that the English line still ends suspended.
- **TR-15 — Voiced dash lines stay dialogue** with the leading dash preserved:
  `「――レム」` → `“—Rem.”` A cut-off at line end: em dash before the closing quote. Trailing
  off: `…`. `tools/chapter_packet.py` pre-classifies wordless vs. voiced; verify borderline lines
  against the raw yourself.
- **TR-16 — Terminal punctuation is content (DL-0045).** Track each `――」` and `…」` to the
  raw; never impose a rate. **This includes the mark that ends a question.** Where a chapter
  uses `？` and the author nonetheless stops one question with `。`, that flat, cold stop is
  chosen — `arc07_ch001` has nine `？` against three `。`, all three rendered "?". Keep the
  distinction: a `。`-stopped question takes a period in English. `tools/contract.py` lists them.
- **TR-17 — No translationese noise, no additions:** no signposting ("Indeed," "In that
  moment"), no added intensifiers or filler verbs ("truly," "found himself," "couldn't help
  but") unless they are a character's voice, no synonym-cycling — repeat the raw's repeated
  word. Rewrite calque (topic-fronting, stacked hedges, unwanted passives, dangling modifiers)
  — that is P-2, not editing.
- *(TR-18 retired 2026-08-13. It asked for the source's "show/tell balance, psychic distance,
  and sentence-length pulse" to be preserved — unmeasurable, scored by no instrument, cited by
  no finding in `reviews/notes/` in the project's history, and duplicating TR-13 and P-2 in
  the part that was actionable. A rule that cannot be followed or checked competes for
  attention with the rules that can. The number is not reused; TR-18a–c are unaffected.)*
- **TR-18a — Every modifier attaches to what it modifies.** A participial phrase, absolute,
  relative clause, or fronted adverbial must attach to the noun it actually modifies. If a
  fronted participle's implied subject differs from the main clause's subject, recast: put the
  true subject where the participle can reach it, or make the participle a finite clause.
  **This is never traded against fidelity — if you cannot attach it cleanly, you have not
  finished parsing the Japanese.** A dangling modifier is usually a mis-parse leaving its
  evidence in the text, not a stylistic slip.
- **TR-18b — Put the agent the source already has into subject position, on a lexical finite
  verb** — in preference to an existential, a copula plus abstract noun, or a periphrastic
  verb phrase. **The constraint outranks the rule: promote an agent that exists; never invent
  one.** Where the Japanese withholds the agent or experiencer — an agentless predicate, a
  nominal predicate such as `…感覚があった`, a spontaneous construction — the English keeps it
  agentless. `…感覚があった` stays "there was a sensation of," never "he felt." A `there was`
  the source itself chose is correct and stays.
  **Keeping the existential is not enough on its own** — check inside it. `…自信はある`
  rendered "there was confidence that *he* would not look inferior" preserves the frame and
  still supplies a person the raw withholds, and the supplied pronoun can silently attach to
  the wrong character. If the source withholds the holder of a feeling, the English withholds
  it too, all the way down.
- **TR-18c — Marked source diction stays marked.** Do not smooth a strange metaphor, an odd
  compound, or a technical borrowing into a fluent abstraction. A rendering that reads as
  slightly strained while carrying the source's oddity is correct; fluency bought by
  naturalising the oddity is not.

  *Measured (R5): across 5 passages judged blind against an independent translation, every one
  of 15 verdicts reduced to TR-18a and TR-18b. Correct attachment was never once scored as
  costing accuracy. TR-18b's only two recorded failures were both agent-invention, which is why
  the constraint outranks the rule.*

## Attribution — minimal, fidelity-only

- **TR-19 — Every dialogue line must be placeable on first read.** The raw's `「…」` lines carry
  no labels; register and particles did the work, and English lacks that machinery — so the
  English needs *more* explicit anchoring than the Japanese, not less. A line is **anchored**
  when the speaker's name appears in the line itself or in the narration paragraph touching
  it. Three conditions, each with a yes/no answer at every line:
  1. **First line in a scene.** The first time a character speaks after a scene divider, that
     line is anchored. No exceptions.
  2. **Multi-party exchanges.** Where three or more characters speak in a scene, no more than
     **four consecutive** dialogue lines pass without an anchor.
  3. **Competing-name lines.** If a line is unanchored, the speaker has just changed, and a
     *different* character's name sits in the touching narration, anchor it. The reader does
     not merely fail to place that line — they place it on the wrong person. This is the
     highest-cost attribution failure and it reads as flawless English.

  Two-speaker exchanges are exempt from 2 and 3; alternation places them. Wordless dash lines
  and pure vocalisations carry no attribution burden and are exempt from all three.

  Supply a name or a plain tag (`said`/`asked`). **Never** a decorative tone-verb, **never**
  invented action business to carry a name; if the anchor will not fit as a name or plain tag,
  leave the line unanchored and log it. Anchors go inside existing paragraphs — structure
  stays 1:1. Supplying a name the Japanese reader recovered from register is *restoring*
  information, not adding it. **TR-20 outranks this rule at every point.**

  **An anchor never goes in front of the opening quotation mark.** `“…,” Clind said.` and a
  split run are both fine; `Clind said, “…”` is not. The dialogue paragraph must still *open*
  with its quotation mark, because the speaker map — and every instrument that reads it — keys
  on quote-opening paragraphs. A front tag silently drops that paragraph out of the dialogue
  count, so the map's labels shift by one against the prose from that point on and every later
  label is wrong. Observed 2026-08-12: one front tag inserted during an arc-7 repair pass
  desynced a 121-label map against 120 counted paragraphs, and the mislabelling it caused
  reads as flawless English.

  *Measured (R2, 6 held-out passages, blind fidelity guard): anchor rate 42%→64%, unanchored
  first lines 7→3, misread-risk sites 5→2, with 15 supplied attributions and zero wrong-speaker
  errors, no content added, none dropped. A full standard revision moved these numbers by
  exactly zero — verification cannot supply what is absent, so this rule is the translator's.*
- **TR-20 — Preserve authorial delays (DL-0019/0027).** Where the Japanese names a speaker a
  beat late *because register already made it obvious*, you may name at first line. Where the
  delay is the content — a voice not yet placed, a reveal being staged — preserve it exactly.
  When in doubt, preserve the delay and log it.
- **TR-21 — Log every supplied speaker.** Your report lists each attribution you added that the
  raw carries only implicitly, with the raw line it rests on, so any later audit can verify it.

## House typography

- **TR-22 —** Markdown, one paragraph per block, single blank line between, no hard breaks
  inside a paragraph. Scene dividers map 1:1 to the raw's divider rows as lines of exactly
  `***`. Heading: `# Chapter N — Title` / `# Interlude — Title` / `# <Name> IF — Title`.
- **TR-23 —** American curly quotes; single inside double. New paragraph per speaker. Terminal
  punctuation inside the quote. `……`→`…`; `――` in *prose* → one closed em dash (`word—word`);
  straight quotes → curly. Italics for silent first-person interior monologue (no quotes, no
  "he thought"); *italics only*, never bold; ALL-CAPS only where typography is the device.
  Set-apart text characters read (letters, inscriptions) → blockquote, roman.
- **TR-24 —** Ruby `漢字《よみ》`: an ordinary reading need not be duplicated in English; a
  deliberate base/ruby mismatch is content — carry both functions and log it. Remove only
  external site/tool residue such as navigation links or scraper banners. Authorial end cards,
  `Fin` lines, inscriptions, and typographic closures are part of the work and stay. Preserve
  a deliberate source choice between digits and written numbers; in neutral cases use normal
  English formatting. Never change a quantity or convert units.
- **TR-25 —** Translate every title from its Japanese meaning and effect under these same
  rules, preserving ambiguity, wordplay, register, and typography. Do not consult or prefer a
  legacy title for index stability.

## Before handoff — the translator's self-check (P-4, enforced; one pass each, no iterating)

1. Run `python3 tools/chapter_packet.py <raw>` and `python3 tools/contract.py <raw>` **before
   translating**; the packet's counts and the contract's sites are both binding.
2. The block-note check-backs are your raw-vs-English walk; do them per block, not again at
   the end.
3. Read the English alone, start to end, as a first-time reader. Fix what you stumble on.
4. `python3 tools/structure_gate.py <raw> <your file>` and `python3 tools/check_render.py <your file>` —
   run once, fix what they report, done. The machine counts paragraphs, beats, dividers,
   dash counts, and declared runs; do not re-derive them by hand.
4b. `python3 tools/contract.py <raw> --check <your file>` — verifies the contract clauses that are
   decidable without weighing meaning: completed elisions, deleted second person, normalized
   flat questions, a `『』` given a third treatment, and any repetition run you declared. Exit 0
   required. It checks *narrowly on purpose*: undeclared runs and branch choices are reported,
   never failed.
4a. `python3 tools/prose_gate.py <your file> --raw <raw> --speakers <your speakers.json>` — the
   attribution, voice-coverage and idiom checks. Every finding is a **coordinate, not a
   verdict**: it says "look at this line," and you decide against the raw. Fix what the raw
   supports; where the raw licenses what you wrote, log it and move on. Do not silently
   restructure a line to satisfy a counter.
5. Report with numbers, not adjectives: paragraphs/beats/dividers in/out, counted-run
   declarations (`{token, n, line range, exact English instances}`), supplied speakers
   (TR-21), voice-device declarations per marked-register speaker (`{speaker, raw marked
   lines, device-carrying English lines}`), proposed voice notes (TR-11a), idiom-register
   sites and any set phrase you are proposing (TR-12a), glossary proposals.
6. Write the **speaker map** to `reviews/speaker_maps/arc_N/<your file's stem>.json` —
   `{"final": "<path>", "speakers": [...]}`, one bare speaker label per dialogue paragraph, in
   document order, counting every paragraph that opens with a quotation mark including
   wordless beats.
   **This path, not `dialogue_speakers/`.** That directory is Dialogue Assist presentation
   metadata, built after the user has finished editing and pinned to the final's SHA — it does
   not exist for a chapter you are drafting. `tools/prose_gate.py` reads your map first and falls
   back to that one only for the chapters that predate this rule. Without a map the gate
   cannot score a single closed device list: on `arc07_ch001` that is 12 of 16 hard failures
   silently gone, while the report still prints. The gate now fails on the absence itself, so
   a missing map blocks the chapter.
   *This does not license bending prose to be mappable — AGENTS.md forbids it, and `???` for
   a speaker the story withholds (TR-20) stays first-class.* `???` **only** where the story deliberately withholds the
   speaker (TR-20) — never where you are merely unsure. This is the artifact revision
   re-derives under RV-3 and the gate scores TR-19 against; you already know every label from
   translating the scene, so it costs you nothing and cannot be reconstructed later.

Never edit any glossary, any raw, or any file other than your one output file.
