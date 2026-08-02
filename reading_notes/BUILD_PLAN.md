# reading_notes build plan — resumable from any session

Forward build, one arc at a time: readers (subagents, one span each, ~7 chapters) write
`_segments/arc_NN_sNN.md`; the orchestrator assembles `arc_NN.md` by concatenating segments in
order **by script, never reading them**, then one distiller subagent writes `digest_arc_NN.md`
(100–150 lines: arc in brief, cast, reveals table with chapter+line, state at arc end,
devices). Readers get `README.md` + the **digests** of all prior arcs as context (never full
notes). Reader replies must contain no plot content. Reader/distiller prompt templates: see
any completed segment's shape, or the orchestrating session's dispatch history; the format is
also described in `README.md`.

**Resume rule: a span whose `_segments` file is missing has not been read — re-dispatch it.**
Segments on disk are never re-read by the orchestrator; assembly is `cat` in order with an
arc-title header line.

**`SPANS.json`** is the authoritative span→raw-file map for arcs 4–10 (86 spans), generated
from `raws_jp/READING_ORDER.md` so extras (幕間/断章/蛇足/終幕) land in publication position.
Regenerate only if the raws change. IF routes and side stories are not in it (see below).

## Status (update as arcs complete)

- [x] Arc 1 — segments s01–s03, assembled `arc_01.md`, digest done
- [x] Arc 2 — segments s01–s07, assembled `arc_02.md`, digest done
- [x] Arc 3 — segments s01–s12, assembled `arc_03.md`, digest done
- [x] Arc 4 — s01–s20 (`SPANS.json`). Assemble + digest.
      **Chapter-model warning for Arc 4's tail** (headings swept; structure confirmed by the
      s18/s20 readers). From ch123 the arc bifurcates into two simultaneous **location
      threads** — not alternate versions, not a retelling. Each Ｂ unit has its own `『』`
      title and covers a different place over the same stretch of time; the two tracks are
      complementary halves of one timeline. Only ch123 marks both sides (`123Ａ`/`123Ｂ`, no
      unsuffixed 123); from ch124 on, the plain-numbered file *is* the A-track and `Ｂ` marks
      its counterpart. Publication order ran A to its end (…127, 128, 129) and then back-filled
      the B block (125Ｂ→126Ｂ→127Ｂ). ch130 is the first post-123 chapter with no track marker
      — the merge point — but the handoff is staged in 127Ｂ's coda, which overlaps in time
      with the A-track's close, and ch130 assumes the reader has both halves.
      Consequences: chapter identity must come from the full heading string, not number+suffix
      parsing; and reading order ≠ numeric order for ch124–130.
- [x] Arc 5 — s01–s12. Assemble + digest.
- [x] Arc 6 — s01–s13. Assemble + digest.
- [x] Arc 7 — s01–s17 (incl. 054b–059b B-variants, placed by publication order — placement
      confirmed against `READING_ORDER.md`). Assemble + digest.
      **Arc 7's B-track is NOT shaped like Arc 4's** (established from the raws' heading lines):
      - Each Ｂ chapter is a separately titled unit with its own `『』` title. Three of the six
        pairs are deliberate near-twins of their numbered counterpart's title (same noun with the
        location swapped, one phrase in two grammatical shapes, a person-name answering a
        person-name) — each pair must audibly answer itself in English.
      - **The numbered chapters carry no Ａ marker at all** — headings are plain `第七章５４`…
        `第七章５９`. Unlike Arc 4's ch123Ａ/123Ｂ, there is no both-marked chapter; the plain
        number *is* the counterpart and Ｂ is the only marked side.
      - The Ｂ track is a parallel simultaneous thread — a different **city** over the same
        stretch of time, welded to the numbered track by two explicit in-text time-stamps
        (a 同刻 narration line in ch054Ｂ, and a 「――同日、同刻、とある地にて。」 section header in
        ch060). Casts are almost wholly disjoint, unlike Arc 4's.
      - **Alignment is loose: do not build a per-chapter time table from the Ｂ numbers.**
        ch054Ｂ opens well before the numbered track's events and only its last section reaches
        the 同刻 stamp; ch055Ｂ then rewinds again inside the Ｂ track. Only the block as a whole
        is simultaneous.
      - Publication order: the numbered run goes one chapter past the Ｂ block's range (ch060 has
        no Ｂ counterpart), then the whole Ｂ block back-fills at once, then ch061. Reading order
        ≠ numeric order for ch054–061.
      - `GLOSSARY.md` DL-0035 is correct for Arc 7, but its "different viewpoints" should read
        *different locations*, as in Arc 4.
      - Marker form is a fullwidth Ｂ appended straight to the fullwidth number, space and title
        unchanged: `第七章５９Ｂ　『…』`. Identical across all six. The block is 54Ｂ–59Ｂ and stops
        one short of the numbered track — **there is no 60Ｂ** (same asymmetry as Arc 4's 128/129).
      - **ch061 is a strict successor of ch060, not of the Ｂ track and not a merge** — the join is
        verbatim (ch060 ends mid-blackout, ch061 opens inside the same blackout, same speaker), and
        ch064's last line reprints ch060's last line with one grammatical shift, bracketing the
        whole Ｂ block in publication order. Verified by corpus grep: ch061–064 contain **zero**
        occurrences of any Ｂ-track name or place, so **the Ｂ block is skippable for ch061–064**.
      - But the Ｂ block's *internal* joins are quotational (ch056Ｂ's last line is reprinted verbatim
        inside ch057Ｂ's opening), so a numeric ordering would break joins inside the block even
        though it would not break ch060→ch061.
      - Four of the six Ｂ titles are deliberate rewrites of their numbered twin's title, and that
        pairing is the reader's only signal of which front a chapter belongs to (one antonym pair;
        one pair that is the same phrase in two grammatical shapes; one differing only in the
        place-noun; one matched pair of bare-full-name chapters closing each track). **They need one
        joint English ruling, not six independent ones.**
- [x] Arc 8 — s01–s11. Assemble + digest.
- [x] Arc 9 — s01–s09. Assemble + digest.
- [x] Arc 10 — s01–s04. Assemble + digest.
- [x] IF routes (`raws_jp/if/`, 9 files) → `if_routes.md` + digest; side stories
      (`raws_jp/side_stories/`, 17 files) → `side_stories.md` + digest.
      Both were read in one pass each rather than via `_segments`, so `SPANS.json` does not
      cover them and `assemble.py` does not build them — they are written directly.
      **The Lust IF (Ep 269, リゼロＥＸ 『胡蝶之夢』) has no raw and never will** — the author
      emptied the page at source, and `scrape_syosetu_raws.py` refuses to write a file for it
      (`DELETED_AT_SOURCE`). It is the one Ep in `READING_ORDER.md` with no file on disk; that
      is expected, not a scrape failure. Everything else in the reading order is present.

## Build complete — 2026-08-02

Every arc, both IF-route and side-story sets: read, assembled, digested. 108 segment files,
~30,350 lines of detailed notes, 12 digests. `assemble.py status` verifies segment completeness
at any time; a missing segment means that span was never read.

**What the build surfaced beyond the notes** — see `OPEN_QUESTIONS.md`. The reading pass turned up
a substantial defect list in the project's own reference files: a knowledge-base entry asserting as
settled fact something Arc 10 presents as an unproven suspicion; glossary entries whose glosses
supply identity the raws withhold; systematic citation drift (entries cite where a term was
*settled*, not where it first *appears*); blanket rules that should be speaker-scoped; and the
measurement explaining why "missing term" reports were unreliable (`GLOSSARY.md` carries the
Japanese headword on only ~32% of entries, and 27 of ~40 `glossary/if_routes.md` entries are
really main-line terms). None of that was the goal — it fell out of 86 readers checking seven
chapters each against the same reference files.

**Do the glossary work in this order**, or later steps redo earlier ones:
1. Add Japanese headwords to `GLOSSARY.md` entries (kills the false-missing class).
2. Promote or re-scope the 27 main-line entries out of `glossary/if_routes.md`.
3. Sweep for withholding leaks (`OPEN_QUESTIONS.md` §5a) — highest severity.
4. Fix the citation drift in one pass (§4), now actionable since all arcs are read.
5. Only then write `glossary/arc_8.md`, `arc_9.md`, `arc_10.md` from the digests' worklists.

## After the build

Next work item (user-decided): **translate Arc 6 ch 55–90** under the translate → revise →
edit stack (`AGENTS.md`), waves of 3–5. Translators read digests of arcs 1–5 + arc 6 detailed
notes for the stretch before their chapter (TRANSLATING.md P-1). Start is Arc 6 ch 55–90,
**not** Arc 7.

## Digest recompression complete — 2026-08-02

Glossary/QA sections are extracted to `glossary_reports/`, full pre-compression digests are
preserved in `_archive/`, and all 12 `digest_*.md` files satisfy the **hard cap of 6,000
characters each** (`wc -m`). The tier-2 priority order remains defined in `README.md`.
Everything else in the reading-notes build is complete (see above).

KB defects were fixed 2026-08-02 (see `OPEN_QUESTIONS.md` §2b). The remaining follow-on work
is the glossary work ordered in `README.md` and the "Build complete" section above; it is not
part of the reading-notes build.
