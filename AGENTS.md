# Re:Zero WN → Novel Overhaul — Rules for Agents

## Mission
Input: a Re:Zero WN chapter or IF story **in Japanese**, from `raws_jp/`. Output: the same story in English, rendered so it reads like the **official Re:Zero light novel**. Finals go to `final_chapters/` and `final_if_routes/`.

Two stages, one pass, one person (you): **translate from the Japanese**, then **render** to novel quality. There is no lighter mode. You are not polishing someone else's English — every sentence is yours to compose from the Japanese.

Then a third stage, done fresh: **review** the finished final back against the raw for accuracy (§ Reviewing). A render is not shipped until it has passed that gate. The two stages answer different questions — rendering asks *does this read like the light novel*, reviewing asks *does it still say what the Japanese says* — and a translation is only good when both answers are yes.

> ## ⚑ TOP PRIORITY — SPEAKER CLARITY
> **The reader must always know exactly who speaks every line. Zero exceptions.** Unclear dialogue is a hard defect, not a style nit. Re-read every exchange as a first-time reader before shipping: if the answer to "could anyone be confused who says this?" is ever "maybe," fix it. When naturalness and clarity conflict, **clarity wins** — then rework the line until it is both.
> The only speaker that may stay unknown is one the Japanese itself withholds (a `???`, a not-yet-revealed voice). Preserve that exactly; never create new ambiguity. Mechanics: § Dialogue attribution.

## Cardinal rule — fidelity
The Japanese raw is the sole source of *content*. The LN is the target *register* only.
- Never import scenes, lines, or phrasings from the LN, anime, wiki, later chapters, or memory. If this chapter's Japanese doesn't say it, it doesn't exist. **Never lift phrasing from WCT** (`legacy_wct/`, `chapters/`, `if_routes/`).
- Preserve every plot beat, revelation, and **deliberate ambiguity**, in order. Fluency must never resolve what the source keeps open.
- Add nothing (no imagery, gesture, motive, transition, clarifying phrase). Cut nothing except pure translation-artifact redundancy.
- **Don't over-edit.** Rebuild sentences and paragraphs; do not rewrite the story, adjust characters, or "fix" apparent plot errors. Flat, blunt, cruel, verbose, or weird on purpose stays. Something genuinely wrong (typo, continuity error, garbled text): flag it, don't fix from memory. When unsure: do less.

## Translating (stage one)
Raw format: line 1 is the Japanese subtitle (`第六章５６　『これからの話』`) — that's the title, not prose. Then the story, one source paragraph per block. Scene dividers are rows of `※　※　※…`. Ruby is `漢字《よみ》`: the `《…》` is a reading gloss, never carried into the final — but where ruby deliberately differs from its base, that mismatch is content; decide how to carry it and log it.

Read the whole raw first — scene structure, who is in the room, who knows what — then translate. Never translate-and-polish sentence by sentence: a fluent wrong sentence is far harder to catch than a clumsy one.
- **Translate meaning, not words.** Work out what the sentence *does* (asserts, whose head you're in, what it withholds) and write English that does that. Never gloss literally then repair — that is how calque survives.
- **Preserve the semantic inventory when you recast.** After composing natural English, account for every meaning-bearing head noun, predicate, modifier, quantifier, hedge, comparison, and relationship label in the Japanese. A part of speech may change only when the same assertion and register survive. Do not flatten a predicate noun into a generic adjective: `すごい奴` → “an amazing guy,” not merely “incredible.” Natural English is not permission to keep only the gist.
- **Supplied subjects are the #1 fidelity risk.** Japanese drops subjects; English usually can't. Verify each supplied subject against the scene; where the raw leaves the actor open, recast rather than guess. Same for number, tense, definiteness.
- **Keep counts and repetitions.** Seven stacked adjectives stay seven. Parallel constructions that recur later must be rendered *identically* both times.
- **Register is per character, from the Japanese.** `かしら` → Beatrice's "…, I suppose / …, in fact"; `ッス` → Shaula's brash casual; elongated vowels → Meili's sing-song `~`; plain/blunt → Ram's clipped; keigo → Julius/Frederica. Read the character's `GLOSSARY.md` voice note *before* translating their lines; render each tic identically every time.
- **Self-reference** follows DL-0005: Ram/Rem's third-person self-naming → first person; Beatrice's stays third person as "Betty." How others address them is untouched.
- **Honorifics and address forms** carry over exactly as attached (`-sama`, `-kun`, `onii-san`, `お師様` → "Master-sama"), never localized. A shift in how one character addresses another (`エミリアたん` → `エミリアちゃん`) is plot; preserve it.
- **Typographic apparatus is not prose — convert it:** divider rows (`※　※　※`, `◆◆◆`, any symbol row) → `***` where a real break belongs, else drop. `『』` → proper nouns/Authorities/place names roman Title Case per glossary (Return by Death, Taygeta, the Trial); conceptual/emphatic ones italic (*Self*, *Soul*, *death*, and *Natsuki Subaru* when it means the pre-amnesia man). `「――――」`/`「――っ」` → narration beats, never empty quotes. `――` → prune hard; keep only genuine cut-offs and true appositives. Full-width indents (`　`) and tool scaffolding (`# My Book`, `### Scene One`) → delete.
- **Titles:** translate the Japanese title yourself. If a `legacy_wct/` title is a fair reading of the same Japanese, prefer keeping it so the app's index and links stay stable; log the call.
- **Forced ambiguity:** where Japanese is open and English demands a choice, take the reading the scene supports and log it in `GLOSSARY.md`.
- **WCT's one permitted use:** *after* your translation is finished, consult `legacy_wct/` or `chapters/` as a comprehension cross-check only. Never before, never for phrasing, never as a style tiebreaker. WCT differing is not evidence you are wrong — re-derive from the Japanese. Log real discrepancies.

## Rendering (stage two)
- **Rebuild paragraphs.** The raw arrives as runs of one-sentence paragraphs. Merge into book paragraphs: same speaker/mode, one continuous moment, ≤ ~6 sentences / ~120 words. Never merge across a speaker change, scene break, mode change (narration/dialogue/interior), or discourse reset ("The next morning,"). Keep a one-line paragraph isolated where it lands a beat.
- **Rewrite calque/awkward prose** for the same meaning: topic-fronting ("As for the door, it was open" → "The door was open"), stacked hedges, redundant restatement, dangling modifiers, unwanted passives, pronoun overload, stock-phrase calques — only where it is translation noise, not an authorial choice.

## Reviewing (stage three)
The accuracy gate. Full rules: **`REVIEW.md`** — read it when reviewing, not when rendering.
- **Every render is reviewed.** One chapter rendered → review it after. A batch rendered → review the batch after, as the closing step of the run. `python3 review_status.py` is the ledger of what has and hasn't passed, keyed by content hash, so a re-render silently re-opens the gate.
- **A review does not imply a re-render.** Reviewing an already-finished final is just a review — cheap, standalone, and the normal way to raise fidelity on chapters rendered earlier.
- **The reviewer translates the raw directly and compares** — plain, unrendered, no polish — and only *then* opens the final. Reading the English first anchors you to its readings; that order is the whole mechanism.
- **Two axes, both checked.** *Accuracy* (Class A/B) against your own translation: wrong or invented speakers, mis-supplied subjects, flipped negation/tense/number, dropped or invented content, lost lexical payload (including head nouns hidden by fluent paraphrase), ambiguity the raw kept and the final resolved, glossary/KB violations, lost repetition counts. Then *function* (Class F) on a second read of the final alone, as a first-time reader: unclear speakers, ambiguous referents, sentences that don't parse first time, surviving translationese, local incoherence. **An accurate sentence that confuses the reader is a real defect and gets fixed** — accuracy never excuses prose the reader has to fight. A Class F repair must not change what the sentence says.
- **Function is also the veto.** A more literal word that flattens a voice, muddies a speaker, or reads as translationese is not applied; it is logged as declined. And F is a *defect* class, not a polish pass — prose that reads fine and could merely read differently is left alone.
- **Sentence-level edits only.** No paragraph restructuring, no scene-level attribution rebalancing, no re-typesetting — those were settled at render time. Zero edits is a normal, valid result; two or three precise fixes is the healthy shape.
- Findings go to `reviews/notes/<chapter-id>.md`, dropping the final file’s `_final` suffix (for example, `arc06_ch074.md`); the pass is recorded with `python3 review_status.py --record <finals>`. More than ~2 finals → **use the `review-batch` skill** (`.agents/skills/review-batch/`).
- **A final that is wrong at paragraph scale — on either axis — is a bad render, not a review job.** Widely paraphrased, unclear across a whole scene, systematically calqued, or past ~8 edits and still going: the reviewer reverts, leaves the file untouched, and writes a `## Re-render brief` in its note. That brief is then handed to the re-render as binding guidance — a list of errors to avoid, never prose to copy — and the new render is reviewed by a fresh pair of eyes.
- **Re-render retries are gated by new information, not an attempt count.** A failed render is useful when it exposes a better review method or produces new actionable knowledge for the next render: a new/revised review brief, corrected raw interpretation, changed rule, glossary/KB decision, or tooling improvement. Before every retry, state that information delta explicitly. Never dispatch another render with the same effective inputs; changing the prose alone does not count. If a failed review adds no actionable information beyond the prior brief and the governing rules are unchanged, stop and surface it to the user.

## Formatting
- Markdown for a book toolchain: one paragraph per block, single blank line between, no hard line breaks inside a paragraph, no double blank lines except around `***`.
- **Scene break:** a line of exactly `***`. Break at scene/location change, non-trivial time skip, POV change, any death/loop reset, entering or leaving a dream/vision/memory/trial.
- **Interior monologue** (silent first-person words): *italics, no quotes*, no added "he thought" (keep tags the source has, in roman). Third-person narrated thought stays roman. Remove the source's thought markers.
- **Emphasis:** *italics only*, never bold. Shouting = the words plus a sparing `!`. Keep ALL-CAPS only where the typography is the device (inhuman/mechanical voice).
- **Dialogue:** American double curly quotes; single for quotes-within-quotes. New paragraph per speaker. Terminal punctuation inside the quote. Interruption: em dash before the closing quote; trailing off: `…`. A lone `"…"` (a pointed silence) stands as its own paragraph.
- **Empty/no-speaker quote lines:** never leave an empty pair of quotes. Render the beat as narration fitting the moment (`Silence.`, `No answer came.`, a held breath). Reserve quotes for something a character genuinely voices, including wordless sounds.
- **Punctuation:** `……`/`...` → single `…`; `――`/`--` → em dash `—` set closed, no spaces; straight quotes/apostrophes → curly.
- **Set-apart text** characters read (letters, gospel pages, inscriptions, incantations) → blockquote (`>`), roman.
- **Numbers:** spell out one–one hundred and any number opening a sentence; numerals for precise larger values; times spelled out unless the source is deliberately precise. Never change a quantity.
- **Delete serialization artifacts:** TL notes, part markers, banners, nav links, credit lines, app scaffolding. More generally, strip any non-story residue — stray dividers marking no break, orphaned punctuation, doubled markers, placeholder text. Removing junk is not removing content; flag anything you're unsure of rather than deleting blind.
- **Heading:** `# Chapter N — Title`. Interludes/side chapters: `# Interlude — Title`.

## Dialogue attribution
The raw gives `「…」` lines with **no speaker labels**; attribution rides on particles, register, and context, none of which survive into English. You are *supplying* the entire attribution layer. Compose it line by line — work out who speaks every line from the Japanese before writing any of them.
- Mix four shapes across an exchange, never defaulting to one: (a) **no tag**, in a clean two-person volley; (b) an **action/description beat** that also characterizes; (c) plain **`said`/`asked`**, position varied; (d) an **evident-tone verb** (`muttered`, `cried`, `put in`) only when the line's own content carries that tone. Never reach for "retorted/sneered/protested" to add colour the source lacks.
- **Monotony ceiling:** no two adjacent attributions take the same shape; the mid-sentence `"…," Name said, "…"` split is used sparingly. **Clarity floor:** reinsert a name or beat when a third voice enters, ~3 untagged turns pass, a beat could read as another character's, or a run of short lines blurs the thread.
- **Name a speaker's first line** in a scene (or on re-entry) *within that line*, not only in the narration after it. If the source reveals the speaker just after, pull that identification up. Once a voice is established, let clean volleys run untagged.
- **Preserve source ambiguity** where Japanese deliberately leaves a speaker unplaced. Distinguish that from the ordinary case where the raw needs no label because register makes it obvious in Japanese — that one you must label in English.

## Prose — tells to avoid
Never introduce these; repair only where the source instance is translation noise.
- No signposting ("Indeed," "Moreover," "In that moment," "Little did he know"). One hedge max where the source hedges once. No unearned rule-of-three triads.
- Repeat the clearest word — no synonym-cycling (source says "sword" four times → "sword" four times). This also protects glossary terms, which have one rendering each.
- Dashes: real interruption/appositive only, ~one pair per paragraph unless the source is itself dashed. **Actively prune** — the raw's `――` habit yields far more than English wants; replace non-working dashes with a comma, period, or nothing.
- No added vague intensifiers ("very, truly, somehow, quite") or filler verbs ("proceeded to," "began to," "found himself," "couldn't help but"); keep them where they are a character's voice.
- Preserve the source's show/tell balance and psychic distance — don't add interiority or objective distance. Keep concrete sensory detail intact; never abstract or add it.
- Vary sentence length toward the source's own uneven pulse; don't impose a metronome. Never compress or summarize for tempo — pacing is the author's.

## Voice & names
Each character keeps a distinct register; edit dialogue and focalized narration against their `GLOSSARY.md` voice note, not against generic "good English." Signature tics render identically every time. Subaru's pop-culture riffing, Roswaal's drawl, Beatrice's "…, I suppose," Emilia's earnest simplicity, Meili's drawn-out vowels + "onii-san," Anastasia's dialect, Petelgeuse's mania are features. A recurring character with no voice note: stay conservative and add one.

`REZERO_KNOWLEDGE_BASE.md` gives canonical English spellings and **wins by default** — romanize to it (Reinhard, Lugunica, Priestella, Petelgeuse); never follow a legacy WCT variant. Your own romanization is kept only where the KB has no canonical form; either way, log the call. Invented proper nouns (Return by Death, Witch of Envy, Divine Protection, the Sanctuary, spell names) are roman, capitalized per glossary, not italicized.

## Craft target
Destination = how the published Re:Zero LN reads. Toolkit = the English of the great translated realist novels (*Crime and Punishment* — Garnett / McDuff / Pevear & Volokhonsky): elastic sentence length as the engine of pace; free indirect discourse where the content is already the character's perception; expressive but sparing punctuation; deliberate repetition over elegant variation; concrete detail anchoring feeling; individuated speech; ragged interruptions left ragged. Both are bars to *emulate*, never texts to quote or fetch.

## Files & workflow
- **Raws (never modify):** the whole WN is on hand — Arcs 1–10 complete, plus the IF routes.
  - **Chapters:** `raws_jp/arc_N/arcNN_chNNN_jp.md`. A few chapter numbers have parallel-perspective A/B variants (Arc 4 ch 123a/123b, 124b–127b; Arc 7 ch 54b–59b) and each variant is its own file: `arc04_ch123a_jp.md`.
  - **IF routes:** `raws_jp/if/if_<story>_jp.md`. Sloth = `if_sloth` (Rem IF), Lust = `if_lust` (Butterfly Dream). `mimagau` is a two-parter: `if_mimagau_jp.md` + `if_mimagau_2_jp.md`.
  - **Arc extras — NOT chapters:** `raws_jp/arc_N/extras/arcNN_extMM_<kind>_jp.md` holds the 幕間 interludes, 断章, 蛇足, 終幕 and the Arc 1 プロローグ. They are deliberately kept out of the chapter folders and **are not part of the numbered run** — never treat one as a chapter or number it into the arc. Render only if asked; heading is `# Interlude — Title`, and the final is named `arcNN_intMM_final.md` (the app's `int` kind), keeping MM from the raw's `extMM`.
  - **Side stories:** `raws_jp/side_stories/side_epNNN_jp.md` — standalone 番外編/特別編/学園リゼロ！ shorts that sit outside the arc numbering, named by episode so they keep publication order.
  - **`raws_jp/READING_ORDER.md`** is the generated map of episode → file → Japanese subtitle. It is the only place the extras' position relative to the chapters is recorded; consult it whenever order matters.
  - A chapter with no raw cannot be rendered — say so, never fall back to WCT English.
- **Fetching:** `python3 scrape_syosetu_raws.py` (Syosetu ncode `n2267be`) fetches everything missing. `--list` prints the whole map, `6` limits to an arc, `6:56-90` to a chapter range, `if` / `extras` / `side` to one kind; `--index` refreshes the cached TOC (`raws_jp/.episode_index.tsv`), `--force` refetches existing files. Episode numbers ≠ chapter numbers (リゼロＥＸ and 幕間 episodes interleave), so the script classifies by subtitle and verifies each fetch against the index. `scrape_wct_chapters.py` is retired; do not run it.
- **Finals:** `final_chapters/arc_N/arcNN_chNNN_final.md`, `final_if_routes/if_<story>_final.md`.
- **`legacy_wct/`, `chapters/`, `if_routes/` — retired WCT material.** Reference only, never served. `lib/chapters.ts` and `lib/ifStories.ts` walk the repo by filename, so **any new folder holding `*_final.md` you don't want published must be added to `IGNORE_DIRS` in both.**
- **Reviews:** `reviews/ledger.tsv` is the gate record (final → content hash at review time, so an edited final reverts to unreviewed); `reviews/notes/<chapter-id>.md` holds each review’s findings, with `_final` removed from the final’s basename. Both are written by `review_status.py` and the reviewing subagents — never hand-edited.
- `GLOSSARY.md` and `REZERO_KNOWLEDGE_BASE.md` are shared state — consult both every run; propose additions whenever you settle a name, term, voice, or translation call.
- **House-style exemplar:** `final_chapters/arc_6/arc06_ch055_final.md`, translated from `raws_jp/arc_6/arc06_ch055_jp.md`. Read it beside its raw before your first render. Nothing in `legacy_wct/` is a style reference.

## Batches
More than ~2 chapters at once → **use the `render-batch` skill** (`.agents/skills/render-batch/`), then the **`review-batch` skill** (`.agents/skills/review-batch/`) on the same set. They exist because rendering in the session's own context runs out of tokens after a few chapters: the orchestrator plans and verifies, subagents read the raws and write the finals. Their one hard rule is that the orchestrating session never reads a raw or a final.
- `python3 batch_status.py [arc|if]` — what still needs rendering; finished chapters are skipped, so a batch is always resumable.
- `python3 review_status.py [arc|if]` — what still needs reviewing (`--paths` for dispatch, `--record` to log a pass). Hash-keyed, so it is resumable too and a re-render re-opens the gate.
- `python3 check_render.py [paths]` — the mechanical half of the checklist below, calibrated against the shipped finals. Run it on every final before shipping, and again after review edits; exit 0 means clean.

## Before shipping
1. **Speaker-clarity audit** (§ TOP PRIORITY) — every run of 3+ consecutive dialogue paragraphs, every point a third voice enters.
2. **Coverage check** (DL-0022 method): scene-break counts match the raw's dividers; every real quoted line accounted for, wordless beat-lines rendered as narration; English-to-Japanese character ratio ~2.2–3.0 per scene with no outlier. **Ratio is measured English-with-spaces against Japanese-without** — the shipped finals sit at 2.42–2.63 that way, and at 1.97–2.15 if English spaces are stripped too, so the method has to match or the band looks wrong.
3. **Mechanical checks:** no empty quote pairs; no straight quotes/apostrophes; no `……`/`...`/`――`/`※`/CJK residue; no paragraph over ~120 words; no double blank lines; em dashes no denser than ~1 per 90 words. `check_render.py` does 2 and 3 — run it rather than eyeballing, but note it can't see speaker clarity or craft, which is what 1 and 4 are for.
4. **Final craft read** for rhythm, word choice, and attribution balance.
5. Log new names, terms, voices, and translation calls to `GLOSSARY.md`.
6. **Fidelity review** (§ Reviewing, `REVIEW.md`) — a fresh direct translation of the raw, compared against the render, with small accuracy edits applied and the pass recorded in `reviews/ledger.tsv`. Steps 1–5 are the renderer's; this one is deliberately a separate pass with clean eyes, because the person who wrote a fluent wrong sentence is the person least able to see it.
