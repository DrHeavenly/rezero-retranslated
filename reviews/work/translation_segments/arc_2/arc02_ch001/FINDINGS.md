# Segmentation probe — findings

One real end-to-end run of the plan.md method (D1/D2) by the session acting as its own
segment workers, 2026-09-10. Not a final, not a candidate, not gated into anything.

## What was run

- `tools/segment.py raws_jp/arc_2/arc02_ch001_jp.md --emit` → 5 segments
  (s01 2–74, s02 75–124, s03 125–188, s04 189–266, s05 267–298; 6,693 JP).
- Each slice translated as an isolated pass (`sNN.en.md`), then stitched
  (`stitched_final.md`) and gated.

## Deterministic result (the splitter itself)

- **783 raws × 5 parameterizations = 3,915 segmentations, 0 structural failures** —
  every one lossless, contiguous, and paragraph-atomic. Pinned by
  `tools/test_instruments.py::test_segment_corpus_is_lossless`.
- Only **2 paragraphs in the whole corpus** exceed the 1500-char target
  (`arc04_ch075` L299 = 4,308 JP; `arc05_ch059` L3 = 2,447 JP) — the sole source of
  overshoot. `--isolate-oversize` gives such a wall its own worker.
- Default target produces 5,696 segments over the corpus (7.3 per raw).

## What the chapter-level gates caught (and therefore own)

The first stitched draft failed `structure_gate` **147 → 144**: as a worker I had merged
raw ¶11+¶13 in s01 and skipped raw ¶93+¶95 in s02. All three defects were introduced
*inside* segments, not at seams — and the chapter-level gate caught all three. This is the
evidence that D2's stitcher-owns-the-gates is load-bearing: a segment worker cannot see
paragraph 1:1 across the chapter, so only the stitcher can.

`check_render` also failed on my spaced em dashes (DL-0008, ~28) and an ASCII apostrophe;
`contract --check` failed on single-quoted `『』` terms (TR-10, 3 sites) and an unsuspended
elision (TR-14a). After a targeted repair pass the chapter reached
`structure_gate … EXACT` and `contract … breaches: 0`.

## Seam findings (where segmentation actually bites)

- **4 of 5 seams cut mid-scene** (only 1 divider in the chapter), so character/voice/
  repetition continuity across a seam rests entirely on the D1 sliding window.
- **Arc 7 ch 1, lines 89–93 is a call-and-response pair** (`「メィリィちゃん」` /
  `「――ぁ、ごめんなさあい」`). The pre-existing `test_renders/muse-xhigh/arc07_ch001_seg01.md`
  (marker `raw-lines: 1–89, jp-chars: 1501`) cuts at 89, leaving the pair together; the
  naive size-only cut lands at 92, splitting the call from its reply. This is the concrete
  "natural stop" failure A2 asked about. `--reply-window 40` moves the boundary to 96 and
  keeps call + reply + the following wordless beat together.
- **Two independent splitter implementations disagreed on a boundary** (muse: 1–89;
  this tool: 2–92). Boundary choice is implementer-dependent at the ~1500 mark, so the
  segment marker the muse arm writes is the right practice.

## Honest limits of this probe

- The session was briefer, workers, and stitcher at once, so cross-*worker* divergence
  (D3's pronoun/voice/repetition drift) could not be exercised — one model stays
  self-consistent. That risk is unmeasured here and needs genuinely independent workers.
- `prose_gate` ATTR: the stitched probe anchors 0.659 of dialogue vs the raw's 0.957
  (shipped arc-2 final: 0.786). Isolation plausibly costs attribution; worth a number in
  the real pilot.

---

# Second round — size × information matrix (2026-09-10, later)

Same chapter (arc02_ch001, 6,693 JP) throughout, so every comparison is within-chapter. New
instrument: `tools/repetition_check.py` (the TR-5 seam-checker) scores how many of the raw's
27 counted runs share an identical English rendering across their sites. `min-words 3`.

| arm | segments | brief | structure | contract | ATTR | CALQ ratio | rep (≥3 words) | repair needed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 5 @ 1500 | rulebook | EXACT | 0 | 0.659 | 1.40 | 5/27 | 147→144 |
| B2 | 5 @ 1500 | v1 brief (no pins, no attribution) | 147→146 | 0 | 0.432 | **0.61** | 1/27 | not repaired |
| I1500 | 5 @ 1500 | **v2 brief (pins + attribution)** | EXACT | 0 | 0.500 | 0.85 | 10/27 | 1 quote fix |
| I500 | 13 @ 500 | v2 brief | EXACT | 0 | 0.512 | 0.87 | **12/27** | **3-paragraph seam loss** |
| Iwhole | 1 | v2 brief | EXACT | 0 | 0.512 | 0.92 | **12/27** | none |
| shipped | whole | legacy pipeline | 134≠148 | — | 0.786 | 0.88 | — | legacy |

## Findings

1. **The brief is the lever; the cut size is not.** Adding the two obligations v1 omitted —
   an explicit *supply-the-attribution* imperative and *one English rendering pinned per
   repeated run* — lifted repetition identity from **1/27 to 10–12/27 at every segment size**,
   with `structure_gate` EXACT and `contract --check` at 0. The rulebook arm (A) scored only
   **5/27**: the contract lists runs but *never fails* them, so an unprimed translator varies
   them freely. Neither A nor B2 was actually doing TR-5.

2. **Cut size is quality-flat from 500 JP to the whole chapter.** CALQ 0.87 / 0.85 / 0.92 and
   rep 12 / 10 / 12 at 500 / 1500 / whole. What *does* change is operational: the 13-seam arm
   dropped raw L269–273 at one seam and needed a repair; the 1-seam arm needed none. **Larger
   segments are safer at equal quality — do not shrink below ~1500.**

3. **Readability vs fidelity is a movable frontier, and the pins move it cheaply.** Rulebook A
   is the most translationese (CALQ 1.40) *and* only mid-pack on repetition (5/27). Brief-only
   B2 is the most readable (0.61) but worst on repetition (1/27). Brief v2 sits at CALQ 0.85
   with rep 10–12 — it recovers most of the fidelity at ~0.24 CALQ, a fraction of the rulebook's
   readability cost. **This is the minmax point.**

4. **Attribution is the one remaining gap** (0.43 → 0.51 across the arms; raw 0.957; shipped
   legacy 0.786). The imperative helped only marginally. Cause: the chapter is single-POV, so
   natural English says “he” where Japanese re-names Subaru. Whether to match the raw's naming
   rate is a real fidelity/readability call, not a bug — recommend the brief state the raw's
   own anchoring rate as the target and let the stitcher confirm it.

5. **Paragraph discipline is size-independent and gate-dependent.** The ¶11+¶13 merge recurred
   in B2 and A; I500 lost three paragraphs at a seam. Only the chapter-level `structure_gate`
   caught any of it. 1:1 paragraphing cannot be delegated to the worker at any size.

## Recommended segmentation at translation (translation stage only)

- **Cut at ~1500–3000 JP**, paragraph-aligned, `segment.py`. Larger is operationally safer at
  equal measured quality; smaller buys nothing and adds seam risk and calls.
- **The brief, not the rulebook, carries the fidelity bar.** It must be v2-shaped: plot-so-far,
  cast + voice, pinned terms, **per-run English renderings**, and an **explicit attribution
  imperative**. This is D10/D11 made concrete.
- **Chapter gate stays**: `structure_gate` + `repetition_check` + `contract --check`, owned by
  the stitcher. `repetition_check` is the only instrument that sees a run split across seams.
- **Cost**: segment count is unchanged; the pins lengthen the brief, not the call count.

**Limits.** One model played every role, and the v2 arms share my knowledge of the pins — treat
the repetition numbers as an upper bound. The ATTR gap and any D3 cross-*worker* divergence
still need genuinely independent workers; the matrix above is the pilot's first three cells.

