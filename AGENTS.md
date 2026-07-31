# Re:Zero WN → Novel — Rules for Agents

## Mission
Input: a Re:Zero WN chapter or IF story **in Japanese**, from `raws_jp/`. Output: the same story in English, at the quality of the official light novel. Finals go to `final_chapters/` and `final_if_routes/`.

The goal, stated plainly: **a near-flawless translation.** Preserve exactly what the Japanese says, and say it in the clearest, best English available. Those are the whole job. Everything below serves them.

Three stages: **translate** from the Japanese, **render** to novel quality, then **review** the finished file back against the raw (§ Reviewing, `REVIEW.md`). Nothing ships until it has passed review.

---

> ## ⚑ THE FIVE RULES
>
> **1. Invent nothing. Drop nothing.**
> Every sentence in your English must come from the Japanese, and every meaning-bearing piece of the Japanese must reach the English. Do not add a summarizing or emotion-naming sentence at the end of a paragraph. Do not close a loop the author left open, explain a beat the author left implicit, or restate what a paragraph just showed. **When the Japanese stops, you stop.** This is the single most common way a render fails.
>
> **2. Every voice stays its own.**
> Characters must not converge on one neutral register. Subaru's narration is his — informal, pop-culture-inflected, contraction-heavy — and flattening it is the same defect as flattening dialogue. Beatrice's line-final tic, Ram's clipped contempt, Meili's drawn-out vowels, Reid's abrasive slang, Julius's formality (he is the one who *doesn't* use contractions): render each every time it appears. Read a character's `GLOSSARY.md` voice note **before** you translate their lines.
>
> **3. The reader always knows who is speaking.**
> Unclear dialogue is a hard defect, not a style nit. Re-read every exchange as a first-time reader: if anyone could be confused who says a line, fix it. The only speaker that may stay unknown is one the Japanese itself withholds — preserve that exactly, and never create new ambiguity. Mechanics: § Dialogue attribution.
>
> **4. A withheld name stays withheld.**
> Where the raw refuses a name — for a paragraph, a scene, or a thousand lines — the English refuses it too, in narration **and in dialogue attribution tags**. The tag is where this breaks, because English wants a subject and `said` wants a name. Use an action beat, an epithet the raw itself uses, or an untagged line in a clean volley. Before you write a name, know the line the raw first supplies it on. This is a Class A error, not a nicety: one render named Natsuki Subaru roughly 1,200 lines before the narration does, inside an attribution tag, and destroyed the reveal the whole story is built on.
>
> **5. Repeated devices are individuated, never formulaic.**
> When the raw uses the same typographic device many times — a wordless beat, a refrain, a pause — each occurrence renders as *what that occurrence does*, not as a house sentence stamped out N times. One reusable formula is a defect twice over: it flattens the layer, and it **hides errors inside itself**, because when every silence reads alike a misattributed one is invisible. See DL-0044.

---

## Cardinal rule — fidelity
The Japanese raw is the sole source of *content*. The LN is the target *register* only.
- Never import scenes, lines, or phrasings from the LN, anime, wiki, later chapters, or memory. **Never lift phrasing from WCT** (`legacy_wct/`, `chapters/`, `if_routes/`).
- Preserve every plot beat, revelation, and **deliberate ambiguity**, in order. Fluency must never resolve what the source keeps open.
- **Don't over-edit.** Rebuild sentences and paragraphs; do not rewrite the story, adjust characters, or "fix" apparent plot errors. Flat, blunt, cruel, verbose, or weird on purpose stays. Something genuinely wrong (typo, continuity error, garbled text): flag it, don't fix from memory. When unsure: do less.

## Translating
Raw format: line 1 is the Japanese subtitle (`第六章５６　『これからの話』`) — the title, not prose. Then the story, one source paragraph per block. Scene dividers are rows of `※　※　※…`. Ruby is `漢字《よみ》`: the `《…》` is a reading gloss, never carried into the final — but where ruby deliberately differs from its base, that mismatch is content; decide how to carry it and log it.

Read the whole raw first — scene structure, who is in the room, who knows what — then translate. Never translate-and-polish sentence by sentence: a fluent wrong sentence is far harder to catch than a clumsy one.
- **Translate meaning, not words.** Work out what the sentence *does* (asserts, whose head you're in, what it withholds) and write English that does that. Never gloss literally then repair — that is how calque survives.
- **Keep the semantic inventory when you recast** (DL-0041). After composing natural English, account for every meaning-bearing head noun, predicate, modifier, quantifier, hedge, comparison and relationship label. Natural English is not permission to keep only the gist: `すごい奴` → "an amazing guy," not merely "incredible."
- **Supplied subjects are the #1 fidelity risk.** Japanese drops them; English usually can't. Verify each against the scene; where the raw leaves the actor open, recast rather than guess. Same for number, tense, definiteness.
- **Counts are content.** Where the raw runs a token to a fixed count, reproduce it **exactly** — count it in the raw, by script if it is long (DL-0030). Seven stacked adjectives stay seven; a parallel construction recurring later is rendered *identically* both times.
- **Self-reference** follows DL-0005, and the three differ: **Ram** converts to first person; **Rem** stays third person as "Rem"; **Beatrice** stays third person as "Betty." How others address them is untouched.
- **Honorifics and address forms** carry over exactly as attached (`-sama`, `-kun`, `onii-san`, `お師様` → "Master-sama"), never localized. A shift in how one character addresses another (`エミリアたん` → `エミリアちゃん`) is plot; preserve it.
- **Typographic apparatus is not prose — convert it:** divider rows (`※　※　※`, `◆◆◆`) → `***` where a real break belongs, else drop. `『』` → proper nouns/Authorities/place names roman Title Case per glossary; conceptual/emphatic ones italic (*Self*, *death*, and *Natsuki Subaru* when it means the pre-amnesia man). `「――――」`/`「――っ」` → narration beats, never empty quotes — and where two stack, they are **one turn per speaker**, so render them as two distinct beats, never the same sentence twice. Turning such a beat into a short narration fragment is **conversion, not invention** (rule 1 does not forbid it): the typography carries a wordless moment and English has to carry it with words. Keep the fragment minimal and let it say only what the silence says — do not use it to smuggle in gesture, motive or business the raw does not have. **Then obey DL-0044: each beat is worded for the silence it actually is, and no sentence is reused for two of them.** A story can carry 30–70 of these; before shipping, list every one with its owner and read the list, because a repeated frame both flattens the layer and conceals a wrong speaker inside it. A beat must also never paraphrase the sentence that follows it — if the next line already says "he did not answer," this beat says something else or the pair reads as an editing stutter. Some `「――…」` lines are **voiced** (`「――か」`, `「――レム」`, a cut-off cry) and stay dialogue; only genuinely wordless ones convert. `――` → prune hard. Full-width indents and tool scaffolding → delete.
- **Titles:** translate the Japanese title yourself. If a `legacy_wct/` title is a fair reading of the same Japanese, prefer keeping it so the app's index stays stable; log the call.
- **Forced ambiguity:** where Japanese is open and English demands a choice, take the reading the scene supports and log it in `GLOSSARY.md`.
- **WCT's one permitted use:** *after* your translation is finished, consult `legacy_wct/` or `chapters/` as a comprehension cross-check only. Never before, never for phrasing. WCT differing is not evidence you are wrong — re-derive from the Japanese.

## Rendering
- **Rebuild paragraphs.** The raw arrives as runs of one-sentence paragraphs. Merge into book paragraphs: same speaker/mode, one continuous moment, ≤ ~6 sentences / ~120 words. Never merge across a speaker change, scene break, mode change, or discourse reset ("The next morning,"). Keep a one-line paragraph isolated where it lands a beat.
- **Rewrite calque** for the same meaning: topic-fronting ("As for the door, it was open" → "The door was open"), stacked hedges, redundant restatement, dangling modifiers, unwanted passives, pronoun overload — only where it is translation noise, not an authorial choice.
- **Prose tells to avoid.** No signposting ("Indeed," "In that moment," "Little did he know"). Repeat the clearest word rather than synonym-cycling — this also protects glossary terms, which have one rendering each. Dashes: real interruption/appositive only, ~one pair per paragraph. No added intensifiers ("very, truly, somehow") or filler verbs ("proceeded to," "found himself," "couldn't help but") unless they are a character's voice. Preserve the source's show/tell balance and psychic distance. Vary sentence length toward the source's own uneven pulse; never compress or summarize for tempo.

## Formatting
- Markdown for a book toolchain: one paragraph per block, single blank line between, no hard line breaks inside a paragraph, no double blank lines except around `***`.
- **Scene break:** a line of exactly `***`, at scene/location change, non-trivial time skip, POV change, any death/loop reset, entering or leaving a dream/vision/memory/trial.
- **Interior monologue** (silent first-person words): *italics, no quotes*, no added "he thought." Third-person narrated thought stays roman.
- **Emphasis:** *italics only*, never bold. Shouting = the words plus a sparing `!`. ALL-CAPS only where the typography is the device.
- **Dialogue:** American double curly quotes; single for quotes-within-quotes. New paragraph per speaker. Terminal punctuation inside the quote. Interruption: em dash before the closing quote; trailing off: `…`. A lone `"…"` stands as its own paragraph. **Never leave an empty pair of quotes** — render the beat as narration.
- **Punctuation:** `……`/`...` → single `…`; `――`/`--` → em dash `—` closed, no spaces; straight quotes → curly.
- **Set-apart text** characters read (letters, gospel pages, inscriptions, incantations) → blockquote (`>`), roman.
- **Numbers:** spell out one–one hundred and any number opening a sentence; numerals for precise larger values. Never change a quantity, and never convert the raw's units.
- **Delete serialization artifacts:** TL notes, part markers, banners, nav links, credit lines. Removing junk is not removing content; flag anything you're unsure of rather than deleting blind.
- **Heading:** `# Chapter N — Title`. Interludes/side chapters: `# Interlude — Title`.

## Dialogue attribution
The raw gives `「…」` lines with **no speaker labels**; attribution rides on particles, register and context, none of which survive into English. You are *supplying* the entire attribution layer. Work out who speaks every line before writing any of them.
- Mix four shapes across an exchange, never defaulting to one: (a) **no tag**, in a clean two-person volley; (b) an **action/description beat** that also characterizes; (c) plain **`said`/`asked`**, position varied; (d) an **evident-tone verb** (`muttered`, `cried`) only when the line's own content carries that tone. Never reach for "retorted/sneered" to add colour the source lacks.
- **Monotony ceiling:** no two adjacent attributions take the same shape. **Clarity floor:** reinsert a name or beat when a third voice enters, ~3 untagged turns pass, or a run of short lines blurs the thread.
- **Name a speaker's first line** in a scene (or on re-entry) *within that line*. If the source reveals the speaker just after, pull that identification up.
- **Preserve source ambiguity** where Japanese deliberately leaves a speaker unplaced. Distinguish that from the ordinary case where register makes it obvious in Japanese — that one you must label in English.

## Voice & names
Edit dialogue and focalized narration against each character's `GLOSSARY.md` voice note, not against generic "good English." A recurring character with no voice note: stay conservative and add one.

`REZERO_KNOWLEDGE_BASE.md` gives canonical English spellings and **wins by default** — romanize to it (Reinhard, Lugunica, Priestella, Petelgeuse); never follow a legacy WCT variant. Your own romanization is kept only where the KB has no canonical form; either way, log the call. Invented proper nouns (Return by Death, Divine Protection, the Sanctuary) are roman, capitalized per glossary, not italicized.

**Craft target:** how the published Re:Zero LN reads. Toolkit: the English of the great translated realist novels — elastic sentence length as the engine of pace; free indirect discourse where the content is already the character's perception; deliberate repetition over elegant variation; concrete detail anchoring feeling; individuated speech; ragged interruptions left ragged. Both are bars to *emulate*, never texts to quote.

## Reviewing
The accuracy gate. Full rules: **`REVIEW.md`** — read it when reviewing, not when rendering.
- **Every render is reviewed**, and a review is cheap and standalone: reviewing an old final never requires re-rendering it. `python3 review_status.py` is the ledger, keyed by content hash, so a re-render silently re-opens the gate.
- **The reviewer translates the raw directly first**, plain and unpolished, and only *then* opens the final. Reading the English first anchors you to its readings; that order is the whole mechanism.
- **Two axes.** *Accuracy* (Class A/B) against your own translation: invented content, dropped content, wrong or mis-supplied speakers, flipped negation/tense/number, lost lexical payload, resolved ambiguity, glossary/KB violations, lost counts. Then *function* (Class F) on a second read of the final alone: unclear speakers, ambiguous referents, sentences that don't parse first time, surviving translationese, local incoherence — **including a passage that repeats itself and reads as an editing error.** An accurate sentence that confuses the reader is a real defect.
- **Function is also the veto.** A more literal word that flattens a voice or muddies a speaker is logged as declined, not applied.
- **Sentence-level edits only.** Zero edits is a valid result; two or three precise fixes is the healthy shape. A final wrong at paragraph scale on either axis is reverted and flagged for re-render, with a `## Re-render brief` in its note — a list of errors to avoid, never prose to copy.
- Findings go to `reviews/notes/<arc>/<chapter-id>.md`; the pass is recorded with `python3 review_status.py --record <finals>`. More than ~2 finals → **use the `review-batch` skill**.

## Files & workflow
- **Raws (never modify):** Arcs 1–10 complete, plus the IF routes.
  - **Chapters:** `raws_jp/arc_N/arcNN_chNNN_jp.md`. A few numbers have parallel-perspective A/B variants (Arc 4 ch 123a/123b, 124b–127b; Arc 7 ch 54b–59b), each its own file.
  - **IF routes:** `raws_jp/if/if_<story>_jp.md`. Sloth = `if_sloth` (Rem IF), Lust = `if_lust` (Butterfly Dream). `mimagau` is a two-parter.
  - **Arc extras — NOT chapters:** `raws_jp/arc_N/extras/…` holds the 幕間 interludes, 断章, 蛇足, 終幕 and the Arc 1 プロローグ. They are **not part of the numbered run** — never number one into the arc. Render only if asked; heading `# Interlude — Title`, final named `arcNN_intMM_final.md`.
  - **Side stories:** `raws_jp/side_stories/side_epNNN_jp.md`, outside the arc numbering.
  - **`raws_jp/READING_ORDER.md`** is the generated map of episode → file → subtitle, and the only record of where the extras sit; consult it whenever order matters.
  - A chapter with no raw cannot be rendered — say so, never fall back to WCT English.
- **Fetching:** `python3 scrape_syosetu_raws.py` (ncode `n2267be`) fetches what's missing. `--list` prints the map, `6` limits to an arc, `6:56-90` to a range, `if`/`extras`/`side` to one kind; `--index` refreshes the cached TOC, `--force` refetches. Episode numbers ≠ chapter numbers, so the script classifies by subtitle and verifies each fetch. `scrape_wct_chapters.py` fetches the WCT/partner-site English into `chapters/` and exists **only** to source the `/compare` page — that material is still never a translation reference, and the § Cardinal rule ban on lifting phrasing from it is unchanged.
- **Finals:** `final_chapters/arc_N/arcNN_chNNN_final.md`, `final_if_routes/if_<story>_final.md`.
- **`legacy_wct/`, `chapters/`, `if_routes/` — retired WCT material.** Reference only, never served. `lib/chapters.ts` and `lib/ifStories.ts` walk the repo by filename, so any new folder holding `*_final.md` you don't want published must be added to `IGNORE_DIRS` in both.
- **Reviews:** `reviews/ledger.tsv` is the gate record; `reviews/notes/<arc>/<chapter-id>.md` holds each review's findings. Both are written by `review_status.py` and the reviewing subagents — never hand-edited.
- `GLOSSARY.md` and `REZERO_KNOWLEDGE_BASE.md` are shared state — consult both every run; propose additions whenever you settle a name, term, voice or call. Subagents propose; the orchestrating session appends once.
- **House-style exemplar:** `final_chapters/arc_6/arc06_ch055_final.md` beside its raw. Nothing in `legacy_wct/` is a style reference.

## Batches
More than ~2 chapters → **`render-batch` skill**, then **`review-batch` skill** over the same set. They exist because rendering in the session's own context runs out of tokens: the orchestrator plans and verifies, subagents read the raws and write the finals. Their one hard rule is that **the orchestrating session never reads a raw or a final.**
- `python3 batch_status.py [arc|if]` — what still needs rendering.
- `python3 review_status.py [arc|if]` — what still needs reviewing (`--paths` for dispatch, `--record` to log a pass).
- `python3 check_render.py [paths]` — the mechanical checks. Run on every final before shipping and again after review edits; exit 0 means clean.

## Before shipping
1. **Invention/omission audit** (§ THE FIVE RULES, 1) — walk the raw against your English and confirm nothing was added at any paragraph end and nothing was dropped.
2. **Voice audit** (rule 2) — each character's tics present at every occurrence; Subaru's narration still sounds like him.
3. **Speaker-clarity audit** (rule 3) — every run of 3+ consecutive dialogue paragraphs, every point a third voice enters.
3b. **Withheld-name audit** (rule 4) — for every name the raw stages, grep your final for it and confirm the first occurrence is at or after the raw's own reveal line. Check attribution tags, not just narration.
3c. **Repeated-device audit** (rule 5) — list every wordless beat with the character it belongs to, then read the list as a list. If two entries are the same sentence, or if one restates the line that follows it, fix them. Count them against the raw: a beat that has silently vanished is as much a defect as one that repeats.
4. **Coverage check:** scene-break counts match the raw's dividers; every real quoted line accounted for; counted runs verified against the raw; English-to-Japanese character ratio ~2.2–3.0 per scene with no outlier (measured English-with-spaces against Japanese-without — the shipped finals sit at 2.42–2.63).
5. **`python3 check_render.py`** — it does the mechanical half (quotes, punctuation, CJK residue, paragraph length, repeated paragraphs, break counts, ratio). It cannot see speaker clarity, voice, or invention, which is what 1–4 are for.
6. Log new names, terms, voices and calls to `GLOSSARY.md`.
7. **Fidelity review** (§ Reviewing, `REVIEW.md`) — deliberately a separate pass with clean eyes, because the person who wrote a fluent wrong sentence is the person least able to see it.
