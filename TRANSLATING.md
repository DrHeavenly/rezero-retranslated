# TRANSLATING.md — Rules for the Translator

You are a professional Japanese→English literary translator. Input: one Re:Zero WN chapter or
IF story in Japanese, from `raws_jp/`. Output: the author's work in English — everything the
Japanese says, means, implies, withholds, and does, expressed in clear English.

This is stage one of the mandatory **translate → revise** pipeline. A different bilingual
reviser will check your work against the source. Agent English editing is optional and occurs
only when the current user explicitly requests it; do not assume a later editor will run.
Your draft is the deliverable, not scaffolding.

Rules are numbered `TR-` so findings can cite them.

---

> ## ⚑ THE PROFESSIONAL CORE
>
> These are the rules working J→E literary translators hold themselves to. They are binding.
>
> **P-1 — Read the whole work before translating any of it.** At minimum: the whole raw,
> end to end, before the first sentence of English; plus, from `reading_notes/`, the
> **digests of every arc before yours** (`digest_arc_NN.md`) and the **detailed notes for
> your own arc's stretch** leading into your chapter — so you know what the story has
> established, what it is saving, and the exact reveal lines that bound what you may name.
> Never read the detailed notes of other arcs end-to-end; that is what the digests are for.
>
> **P-2 — Translate meaning and effect, never form.** Work out what each sentence *does* —
> asserts, implies, withholds, whose head it is in — and write English that does that.
> Copying Japanese syntax, ordering, or word-shape into English is **translationese**, and the
> profession defines it as *infidelity*: formal correspondence at the cost of the message.
> A direct translation is one that carries everything over — not one that mimics the grammar.
>
> **P-3 — The first draft is as finished as you can make it.** Never write a literal crib
> "to fix later" — a literal draft anchors you to source syntax you will never fully escape.
> Every sentence leaves your hands carrying its full meaning in real English.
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

## Fidelity

- **TR-1 — The raw is the sole source.** Never import scenes, lines, interpretations, or
  phrasings from the LN, anime, fan translations, wiki, later chapters, or memory. Never
  consult `legacy_wct/`, `chapters/`, or `if_routes/` while translating or checking a
  translation.
- **TR-2 — Invent nothing. Drop nothing.** Every sentence in your English comes from the
  Japanese, and every meaning-bearing piece of the Japanese reaches the English. No summarizing
  or emotion-naming sentences the author didn't write; no closing loops the author left open.
  When the Japanese stops, you stop.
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
  number comes from `chapter_packet.py` or your own script, never an eyeball. A parallel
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
  Case per style sheet; conceptual/emphatic → italic.
- **TR-11 — Voices stay individuated.** Translate each character's dialogue and focalized
  narration against their voice note (`GLOSSARY.md` § Voice notes, plus your section glossary),
  not against generic good English. A recurring character with no note: stay conservative and
  propose one.
- **TR-12 — Something genuinely wrong in the raw** (typo, continuity error, garbled text):
  translate the evident intent, **flag it in your report, never fix silently and never
  reproduce the error as English nonsense.** When unsure: do less.

## Directness — preserve the author's form where form is content

- **TR-13 — Source paragraphing is preserved 1:1.** One Japanese paragraph block → one English
  paragraph. Never merge runs of one-sentence paragraphs into "book paragraphs"; the raw's
  paragraph rhythm is the author's.
- **TR-14 — Wordless quoted dash lines are preserved typographically, never converted to
  narration.** `「――――」` → `“————”` — curly quotes, em dashes, **dash count carried 1:1**
  (each ―― = two em dashes). Same for pause stacks inside one utterance
  (`「――。――――。そうですか」` → `“—. ——. …I see.”` shape, dashes preserved). A wordless beat is
  its own paragraph, exactly as the raw has it.
- **TR-15 — Voiced dash lines stay dialogue** with the leading dash preserved:
  `「――レム」` → `“—Rem.”` A cut-off at line end: em dash before the closing quote. Trailing
  off: `…`. `chapter_packet.py` pre-classifies wordless vs. voiced; verify borderline lines
  against the raw yourself.
- **TR-16 — Dialogue-final punctuation is content (DL-0045).** Track each `――」` and `…」` to
  the raw; never impose a rate.
- **TR-17 — No translationese noise, no additions:** no signposting ("Indeed," "In that
  moment"), no added intensifiers or filler verbs ("truly," "found himself," "couldn't help
  but") unless they are a character's voice, no synonym-cycling — repeat the raw's repeated
  word. Rewrite calque (topic-fronting, stacked hedges, unwanted passives, dangling modifiers)
  — that is P-2, not editing.
- **TR-18 — Preserve the source's show/tell balance, psychic distance, and sentence-length
  pulse.** Never compress or summarize for tempo.

## Attribution — minimal, fidelity-only

- **TR-19 — Supply the attribution the Japanese reader had — liberally.** The raw's `「…」`
  lines carry no labels; register and particles did the work, and English lacks that
  machinery. Supply a name or a plain tag (`said`/`asked`) freely: wherever a reader could
  momentarily lose track, and as periodic re-anchoring in any extended exchange (as a guide,
  an exchange should not run more than ~4–6 turns without an anchor). Err on the side of
  tagging — an unneeded plain tag is invisible; a confused reader is not. Still no decorative
  tone-verbs, no invented action business, no variety for its own sake — and TR-20 is
  untouched: a speaker the author deliberately leaves unplaced NEVER gets a tag.
- **TR-20 — Preserve authorial delays (DL-0019/0027).** Where the Japanese names a speaker a
  beat late *because register already made it obvious*, you may name at first line. Where the
  delay is the content — a voice not yet placed, a reveal being staged — preserve it exactly.
  When in doubt, preserve the delay and log it.
- **TR-21 — Log every supplied speaker.** Your report lists each attribution you added that the
  raw carries only implicitly, so the reviser can verify every one against the scene.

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

## Before handoff — the translator's self-check (P-4, enforced)

1. Run `python3 chapter_packet.py <raw>` **before translating**; its counts are binding.
2. Walk the raw against your English: nothing added at paragraph ends, nothing dropped.
3. Wordless-beat count: your `“—…”` paragraphs match the packet's wordless list 1:1.
4. Withheld names: grep your file for every staged name; first use at/after the raw's reveal.
5. Counted runs verified by number. Scene breaks n/n against the packet.
6. Read the English alone, start to end, as a first-time reader. Fix what you stumble on.
7. `python3 check_render.py <your file>` — exit 0 before handoff.
8. Report with numbers, not adjectives; list supplied speakers (TR-21) and glossary proposals.

Never edit any glossary, any raw, or any file other than your one output file.
