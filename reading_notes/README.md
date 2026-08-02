# reading_notes/ — the translator's read of the whole work

Professional rule one (`TRANSLATING.md` P-1): read the entire work before translating any of
it. The WN is ~4M characters and no single context can hold it, so this directory is the
project's persistent read: **per-arc notes written by reader agents**, covering what a
translator needs to have "already read":

- plot, in order, per chapter span — what happens, what it changes
- cast: who appears, when they are first named, how they speak, what they know and when
- **staged reveals and withheld names** — what the story is saving, and the exact chapter/line
  where each is finally supplied (the single most important content here)
- running devices: refrains, repeated constructions, named typography habits, motifs
- continuity: state that later chapters depend on (injuries, promises, items, aliases)

**Two tiers:**

1. **Detailed notes** — `arc_01.md` … `arc_10.md`, `if_routes.md`, `side_stories.md`. The
   archive. Built in batch waves by reader subagents (one span per agent, assembled in order
   by the orchestrator). **Nobody reads these end-to-end** — they are for targeted lookup
   (grep one arc for one fact) and as the source for tier 2.
2. **Digests** — `digest_arc_01.md` … `digest_arc_10.md`, `digest_if_routes.md`,
   `digest_side_stories.md`. **Hard budget: ≤6,000 characters (~2k tokens) each**, enforced —
   a digest that outgrows it gets recompressed, not waved through. Contents, in priority
   order: what is **still withheld** at unit end (with chapter+line cites — this bounds what
   English may not name early), first-supply cites for landed reveals, continuity state at
   arc end, one-line voice notes for recurring cast, corpus-wide devices. **This is what a
   translator actually reads**: the digests of every prior arc, plus the detailed notes for
   their own arc's recent stretch. All prior digests together cost roughly ~10k tokens.

Two side tiers, **not** translator reading:

- `glossary_reports/` — the glossary/QA findings each distiller surfaced (missing terms,
  scope errors, cite corrections, withholding leaks), extracted from the digests where they
  once bloated the translator path. Input for glossary maintenance; see `OPEN_QUESTIONS.md`.
- `_archive/` — the full pre-compression digests, kept so nothing distilled is lost. Nobody
  reads these in any workflow; they exist so hard cuts in tier 2 are safe.

Both tiers are updated when a translation pass surfaces something the notes missed.

## Raw conventions (settled — readers need not re-derive these)

- **Ep numbers** come from `raws_jp/READING_ORDER.md`, and are carried per span in `SPANS.json`.
  Never derive them by counting forward from the previous arc: IF routes are interleaved into
  the publication numbering, so the run is not contiguous.
- **The unindented first body line is not a defect.** Body paragraphs normally open with a
  fullwidth space; the first one often does not — 266 of 757 chapters, spread across every arc.
  Because it is a third of the corpus and not all of it, this is source-side variation, not a
  scrape artifact. Record it if a span depends on it, but it needs no flagging chapter by
  chapter, and nothing downstream should "normalize" it.
- **Ep gaps inside a span are always an interleaved IF route or side story — never a missing
  chapter.** A span covering 7 chapters across 8 Ep slots is normal. Every gap in Arcs 4–10 has
  been checked against `READING_ORDER.md` and accounted for. Arc 6's five gaps, for instance,
  are Ep 427 / 434 / 443 / 473 (the Greed, Pride, Wrath and Gluttony IFs) and Ep 486 (a side
  story). Do not flag these, and do not renumber around them.
- **制御搭 vs 制御塔 is settled as a source habit — do not re-flag it per chapter.** Corpus-wide
  counts: 116 uses of the non-standard 制御搭, *all* of them in Arc 5 (28 files); the standard
  制御塔 appears 10 times — once in Arc 5 (ch054 l.21), and otherwise only in Arc 7 (ch066,
  ch069 ×4, ch072) and the Gluttony IF (×3). So the author wrote 搭 throughout Arc 5 and had
  switched to 塔 by Arc 7. Same referent either way. It needs one English ruling in
  `GLOSSARY.md`, not a per-span note.
- **Genuine raw defects** (dropped particles, unclosed 「, wrong kanji, mis-attributed
  dialogue) *are* worth a `raw note` bullet: a translator will hit them and must not silently
  smooth them over.

Rules:
- Notes are **spoiler-bearing by design**. Never quote or summarize their content to the user
  in conversation — the user reads the story on the site.
- Notes are working material, not deliverables: telegraphic, factual, no prose to copy. They
  must never be used as a phrasing source for translations.
- Translators read the notes for their arc **and all arcs before it**; revisers may consult
  them for continuity questions; editors never need them.
- Not served by the site (`lib/chapters.ts` walks only `*_final.md`).
