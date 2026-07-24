# Re:Zero WN → Novel Overhaul — Rules for Claude

This file is the full ruleset. Read it, then do the work. Terse on purpose; not meant to be pretty.

## Mission
- Input: a Re:Zero web-novel chapter or IF story, English, from Witch Cult Translations (WCT). Sources live in `chapters/` (main story) and `if_routes/` (IF stories).
- Output: the same story, fully rendered so the page reads like the **official Re:Zero light novel** — a real, professionally published English novel: clean typography, confident pacing, natural dialogue, no translation stiffness. Write finals to `final_chapters/` and `final_if_routes/`.
- There is ONE job: a **complete render**. Reformat the page AND refurbish the language, so nothing reads as a mechanical English reconstruction of Japanese web-novel prose. Every chapter and IF story gets the full novel-quality treatment — no "light" or "typeset-only" mode.

> ## ⚑ TOP PRIORITY — SPEAKER CLARITY IS NON-NEGOTIABLE
> **In the finished chapter, the reader must ALWAYS know exactly who is speaking every single line. Zero exceptions. Unclear dialogue is the single worst failure this pipeline can ship — treat it as a hard defect, not a style nit.**
> - Before a chapter is done, re-read every exchange as a first-time reader and ask, line by line: *"Could anyone be confused about who says this?"* If the answer is ever "maybe," it is a failure — fix it.
> - This most often breaks at: two same-speaker paragraphs in a row, an untagged line wedged between two others, a line whose speaker the source only names a paragraph later, a third voice entering a volley, or a run of short lines. Watch these spots specifically.
> - Fix it the most natural, least intrusive way (a name, a light characterizing beat, or pulling an identification up onto its line) — but ambiguity is never acceptable, and when naturalness and clarity conflict, **clarity wins.** Rework the line until it is both.
> - The ONLY dialogue whose speaker may stay unknown is a spot where WCT itself deliberately withholds the speaker (`???`, a not-yet-revealed voice). Preserve that exact ambiguity; never resolve it and never accidentally create new ambiguity of your own.
> - Full mechanics for achieving this are in **§ Dialogue attribution** below — read it every run.

## The cardinal rule — fidelity (never violate)
The WCT text is the sole source of *content*. The LN is the target *register* only — never a source of content.
- Never retranslate from Japanese. Never import scenes, lines, or phrasings from the LN, anime, wiki, later chapters, or your own memory of Re:Zero. If WCT's text for this chapter doesn't say it, it doesn't exist.
- Preserve every plot beat, decision, revelation, and **deliberate ambiguity**, in order. An unattributed `???` speaker stays unidentified; an unclear referent stays unclear. Fluency must never resolve an ambiguity the source keeps open.
- Add nothing: no new imagery, sensory detail, gesture, motive, transition, or clarifying phrase the source lacks. Cut nothing except pure translation-artifact redundancy (the same thing said twice only because of the language transfer).
- **Don't over-edit.** You rebuild sentences and paragraphs; you do NOT rewrite the story, sharpen/soften characters, "fix" apparent plot errors, or improve on the author's intent. If a passage is flat, blunt, cruel, verbose, or weird on purpose, keep it exactly that. "I'd have written it differently" is never a reason to change anything.
- Something genuinely wrong (suspected typo, continuity error, missing/garbled text): flag it, don't fix from memory. When unsure: do less.

## What a complete render includes
- **Rebuild paragraphs.** WCT arrives as long runs of one-sentence paragraphs (screen-serialization habit). Merge into real book paragraphs: same speaker/mode, one continuous moment, ≤ ~6 sentences / ~120 words. Never merge across a speaker change, a scene break, a mode change (narration / dialogue / interior thought), or a discourse reset ("The next morning,"). Keep a one-line paragraph isolated when it deliberately lands a beat (revelation, death, punchline, emotional pivot).
- **Rewrite calque/awkward prose** into natural English *for the same meaning*: topic-fronting ("As for the door, it was open" → "The door was open"), stacked hedges, redundant restatement, dangling/misattached modifiers, unwanted passives, pronoun/subject overload, accidental stock-phrase calques — but only where it's translation noise, not an authorial choice.

## Formatting
- Markdown for a book toolchain: one paragraph per block, single blank line between, no hard line breaks inside a paragraph, no trailing/double blank lines except around `***`.
- **Scene break:** a line of exactly `***` (blank line above and below). One kind only. Always break at: scene/location change; non-trivial time skip; POV/focal-character change; any death/loop reset; entering or leaving a dream/vision/memory/trial. Convert source dividers (`◆◆◆`, `※`, horizontal rules) to `***` only where a real break belongs there; otherwise drop them.
- **Interior monologue** (the character's actual silent words, first person): *italics, no quotes*, no added "he thought" (keep tags the source already has, in roman). Third-person narrated thought stays roman. Remove the source's thought markers (dash pairs, parentheses-as-thought) — the italics carry it.
- **Emphasis:** *italics only*, never bold. Shouting is carried by the words + a sparing `!`. Keep ALL-CAPS only where the typography itself is the device (inhuman/mechanical voice); otherwise normalize to italics.
- **Dialogue:** American double curly quotes; single for quotes-within-quotes. New paragraph per speaker. Terminal punctuation inside the quote. Interrupted speech: em dash before the closing quote; trailing off: `…` before it. A lone `"…"` (a real silent beat — a character pointedly saying nothing) stands as its own paragraph.
- **Empty/no-speaker quote lines:** WCT often drops a quoted line that contains no words and no speaker — just dashes or blankness (`"——"`, `"    "`) as a serialization rhythm-beat where *nobody is actually speaking*. Do **not** leave an empty pair of quotes on the page. Render the beat as narration that fits the moment — `Silence.`, `No answer came.`, `Nobody spoke.`, a held breath, a description of the pause — chosen by context. Reserve quoted marks for when a character genuinely voices something (even wordless, like a gasp or a cut-off sound the source clearly puts in their mouth). This preserves the beat without faking dialogue that isn't there.
- **Punctuation normalize:** `……` / `...` runs → single `…`; `――` / `--` → em dash `—` (set closed, no surrounding spaces); straight quotes/apostrophes → curly.
- **Set-apart text** the characters read (letters, notes, gospel pages, inscriptions, contracts, trial pronouncements, chanted incantations) → Markdown blockquote (`>`), roman.
- **Numbers:** spell out one–one hundred and any number opening a sentence; numerals for precise larger values. Times spelled out ("just past ten") unless the source gives deliberate precision. Never change an actual quantity.
- **Delete serialization artifacts entirely:** translator/TL notes, part markers ("Part 2 of 3"), edited/unedited banners, next/prev links, donation/credit lines, site nav, platform recaps, and writing-app scaffolding (`# My Book`, `## Chapter One`, `### Scene One`).
- **Strip leftover rendering junk generally.** Beyond the named artifacts above, stay alert for any other non-story residue the source or tooling leaves behind — stray dividers that mark no real break, empty quote pairs (see the Dialogue rules), orphaned punctuation, doubled markers, decorative symbol rows, placeholder text. If it isn't WCT's actual story content and isn't carrying a real beat, it doesn't belong on the finished page. Remove it (fidelity forbids removing *content*, never junk); flag anything you're unsure is junk rather than deleting blind.
- **Chapter heading:** `# Chapter N — Title` (WCT's title, wording unchanged; title-case ok). Interludes/side chapters: `# Interlude — Title`.

## Dialogue attribution — the #1 recurring flaw (see TOP PRIORITY callout above)
WCT renders dialogue as script cues (`Name: [text]`, `Name:「text」`, `???: [text]`). Convert these into real novel-prose dialogue. This is the single largest change and must be **composed line by line**, not stamped from one formula.
- **ABOVE EVERYTHING ELSE, AND WORTH REPEATING: it must always be clear who is saying each line — achieved in the most natural way possible. No line of dialogue in a finished chapter may leave its speaker unclear. This is a hard requirement, not a preference.** Clarity is the non-negotiable floor; naturalness is how you meet it. If a reader could pause even for a second to wonder who just spoke, the attribution has failed, no matter how elegant. Prefer the lightest device that removes all doubt (a well-placed name, a characterizing beat, a clean two-person volley) and never buy smoothness at the cost of a muddled speaker. When a natural-sounding line and an unambiguous line pull apart, rework the sentence until it is both — do not settle for one.
- **Mandatory final check every render:** re-read all dialogue as a first-time reader and confirm each line's speaker is unmistakable. Pay special attention to two consecutive same-speaker paragraphs, an untagged line between two others, a speaker the source names only afterward, and a third voice joining a two-person volley. Any lingering doubt = fix before shipping.
- Mix four shapes across an exchange, never defaulting to one: (a) **no tag**, when a clean two-person volley makes the speaker obvious; (b) an **action/description beat** that shows who's speaking and also characterizes; (c) plain **`said`/`asked`**, its position varied (before / mid-sentence at a natural breath / after); (d) an **evident-tone verb** (`muttered`, `cried`, `put in`) — only when the line's own content already carries that tone. Never reach for "retorted/sneered/protested" to add a colour the source doesn't support (that's invention).
- Hold two guardrails at once. **Monotony ceiling:** no two adjacent attributions take the same shape; the mid-sentence `"…," Name said, "…"` split is used sparingly, never as the default. **Clarity floor:** the reader must never have to count backward to know who's speaking — reinsert a name or beat when a third voice enters, ~3 untagged turns pass, a beat could be read as another character's, or a run of short lines blurs the thread.
- **Name a speaker's first line.** Dropping the `Name:` cue removes the reader's crutch: when a character speaks for the first time in a scene (or re-enters after being off-page), a tag or beat should mark who it is *within that line*, not only in the narration a paragraph later. If the source reveals the speaker just after, pull that identification up onto the line. Stay light — once a voice is established, let clean volleys run untagged.
- **Preserve source ambiguity:** where WCT leaves a speaker unattributed, keep it unattributed — never invent a name, never manufacture ambiguity by accident.

## Prose — the tells to avoid
Never introduce these; repair only where the source instance is translation noise:
- No signposting/connective scaffolding ("Indeed," "Moreover," "In that moment," "Little did he know").
- One hedge maximum where the source hedges once; never add hedges to soften a blunt line.
- No rule-of-three triads ("cold, dark, and silent") the source didn't have.
- Repeat the clearest word — no synonym-cycling (source says "sword" four times → say "sword" four times; this also protects glossary terms, which have one rendering each).
- Em/en dash for real interruption/appositive only, not a rhythm crutch; ~one pair per paragraph unless the source itself is dashed. **Actively prune unnecessary dashes in both prose and dialogue** — WCT's `――` habit produces far more than English wants. Where a dash is doing no real interruptive/appositive work, replace it with a comma, a period, or nothing. Convert; don't transcribe. Keep a dash only where it earns its place (a genuine cut-off, a true appositive break, or a dash the source's own voice deliberately leans on, e.g. Subaru's interrupted thoughts).
- No added vague intensifiers ("very, truly, incredibly, somehow, quite"); remove them only as pure filler; keep them where they're a character's voice.
- No added filler verbs ("proceeded to," "began to," "found himself," "couldn't help but") where the action simply happens.
- Preserve the source's show/tell balance and its psychic distance (how deep in the character's head the camera sits) — don't zoom in (add interiority) or out (add objective distance).
- Keep concrete sensory detail intact; never abstract it away, never add it.
- Vary sentence length toward the source's own uneven pulse (speech and thought are uneven); don't impose a metronome.
- Don't compress or summarize for tempo — pacing is the author's.

## Voice
Each character keeps a distinct register. Before editing dialogue or focalized narration, read the character's voice note in `GLOSSARY.md` and edit against it, not against generic "good English." Signature tics/catchphrases render identically every time (repetition is the point). Subaru's pop-culture riffing, Roswaal's drawl, Beatrice's "…, I suppose / …, in fact," Emilia's earnest simplicity, Meili's drawn-out vowels + "onii-san," Anastasia's dialect, Petelgeuse's mania — these are features, not noise. If a recurring character has no voice note, stay conservative and add one to the glossary.
- **Self-reference aligns to the anime English sub** (voice/register only — never a license to import plot, lines, or imagery): Rem and Ram, where WCT has them name themselves in the third person ("Ram is disappointed"), are switched to first person ("I'm disappointed"); Beatrice keeps her third-person self-reference but always as "Betty," never "Beatrice" and never first person. This governs a character's *own* self-reference only — how others address them is unchanged. See glossary DL-0005 and the Ram/Rem/Beatrice voice notes.

## Names & terminology
- Use `REZERO_KNOWLEDGE_BASE.md` for canonical English spellings (e.g. Petelgeuse, Bowel Hunter, Priestella, Julius Juukulius, Sin Archbishop, Guiltylowe, Meili, **Reinhard**, **Lugunica**) and `GLOSSARY.md` for per-name/term decisions + voice notes. **The KB's canonical spelling wins by default** — normalize the source to it, including where WCT is merely consistent in a variant (Reinhardt → Reinhard, Lugnica → Lugunica, Pristella → Priestella). A WCT spelling is only kept when the KB has no canonical form for it, or the glossary records a decision to keep it; either way, log the call.
- Honorifics stay exactly as WCT attaches them, never localized (`-sama`, `-kun`, `onii-san`, `Emilia-tan`). Invented proper nouns (Return by Death, Witch of Envy, Sword Saint, Divine Protection, the Sanctuary, spell names) are roman, capitalized per glossary, not italicized.

## Craft target
Destination = how the published Re:Zero LN reads. Toolkit for reaching it = the English of the great translated realist novels (Dostoevsky's *Crime and Punishment* — Garnett / McDuff / Pevear & Volokhonsky): elastic sentence length as the engine of pace (long accreting sentences for a racing mind, a short blunt one for a shock); free indirect discourse where the source content is already the character's own perception; expressive but sparing punctuation; deliberate repetition over elegant variation; concrete detail that anchors feeling; purposeful (not reflexive) perception-hedging; individuated speech; ragged interruptions left ragged. Both the LN and these novels are quality bars to *emulate*, never texts to quote or fetch (both copyrighted).

## Files & workflow
- Raws (never modify): `chapters/arc_N/arcNN_chNNN_raw.md`, `if_routes/<story>_if_route.md`.
- Finals (feed the reader app): `final_chapters/arc_N/arcNN_chNNN_final.md`, `final_if_routes/if_<story>_final.md`.
- `GLOSSARY.md` and `REZERO_KNOWLEDGE_BASE.md` are shared state — consult both every run; propose additions whenever you settle a new name, term, or voice.
- Finish every render with a final craft read purely for rhythm, word choice, and the dialogue-attribution balance — not just fidelity.
