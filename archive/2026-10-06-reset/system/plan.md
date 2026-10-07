# Plan — Segmented translation + revision (≈1500-char segments)

*Status: draft v0 — open questions, no decisions ratified yet.*
*Owner intent: replace one-agent-per-chapter translation (and chapter-level revision) with many isolated segment workers on Sonnet 5 medium, each holding only an orchestrator brief.*

## 1. Proposal as stated

- Segment each chapter at ~1500 JP chars, snapping to natural stops.
- One fresh worker (subagent vs. headless call TBD) per segment.
- Each worker's only context: a brief from the orchestrator about that segment.
- Model: Sonnet 5 medium for segment workers (orchestrator/stitcher model TBD).
- Applies to **both** translation and revision.
- Motivation: (a) quality decay over long dense chapters, (b) smaller context windows / cost per call. Accepted risk: more calls may cost more in total; quality gain worth it.

## 2. Current system this replaces (constraints any plan must answer)

- **One chapter per translator** (`translate-batch`): waves of 3–5, draft-is-deliverable, orchestrator never reads raw/final.
- **Existing segmentation (only >15k JP chars):** ~6–9k chars on scene map, each segment worker **still reads whole raw + full context**, writes to `reviews/work/translation_segments/`, then a **stitcher** (translation-judgment pass, not concat) reconciles and self-checks.
- **P-1 (01_translating.md):** read whole raw end-to-end + preceding-arc digest + own-arc stretch before first English line. Isolated-segment workers violate this by design — plan must say what replaces it.
- **Cross-segment obligations:** TR-5 counts/repetition, TR-6 withheld names, TR-10 `『』` branches, TR-11 closed voice-device lists, TR-13 1:1 paragraphing, TR-14–16 beats/punctuation, TR-19/20 attribution + authorial delays, TR-21 supplied-speaker log, TR-12a/b idiom temperature. All need chapter-wide (and cross-chapter) state.
- **Revision (02_revising.md, dormant):** Pass 0 cold read of whole English before raw, full sentence-by-sentence compare, RV-3 speaker-map re-derivation, RV-16 back-translation coordinates. Segment-isolated revisers break Pass 0 and full-coverage assumptions.
- **Gates/instruments:** `chapter_packet.py` + `contract.py` (pre-read, binding), `prose_gate.py`, `contract.py --check`, `structure_gate.py` + `check_render.py` (exit 0). All operate at chapter level today.
- **Style state:** subagents never edit glossaries; they propose, orchestrator appends per wave; `style_digest.py` per-chapter extract. Segment workers multiply proposers ~7–10× per chapter.
- **Ledger/state:** `batch_status.py` / `review_status.py` key on finals existing; segment intermediates are invisible to them.

## 3. Open questions (grilling in progress)

### A. Segmentation
- A1. 1500 chars — JP chars, tokens, or rendered paragraphs? Hard cap or target with snap rules?
- A2. What is a "natural stop"? Scene > paragraph > sentence priority? Who computes boundaries (packet scene map vs. new splitter vs. LLM)?
- A3. Fixed size for revision too, or different granularity?
- A4. Expected segments/chapter (typical 10–15k-char chapter → 7–10 workers)? Max segments per dispatch?

### B. Worker context (the brief) — the load-bearing piece
- B1. Exact brief contents: plot-so-far? cast-in-scene? voice devices? withheld-name list? repetition runs? terminology? attribution state (who spoke last)?
- B2. Who writes the brief without violating "orchestrator never reads raw/final"? New briefer agent? Packet/contract-derived only?
- B3. Do workers see *any* raw outside their segment (previous segment's raw/English for continuity)? Or strict isolation?
- B4. Style inputs per worker: full glossary, section glossary, digest, KB — or brief-embedded subset?

### C. Execution: subagents vs. headless calls
- C1. Which runner, and why? (file access, tool use, observability, retry, cost, rate limits)
- C2. Model for non-segment roles (briefer, stitcher, gate-repair, applier)?
- C3. Dispatch shape: per-chapter fan-out, per-wave fan-out (3–5 chapters × ~8 segments = ~40 workers)? Concurrency/rate-limit plan?

### D. Assembly + consistency
- D1. Stitcher role: concat vs. judgment pass? Same as current >15k protocol or new?
- D2. Who owns chapter-level checks (paragraph 1:1, divider ownership, dash counts, repetition identity, speaker map, H1)?
- D3. Cross-seam defects (pronoun across boundary, repeated word cycled, voice drift, withheld name leaked early): who detects, who fixes?
- D4. Where do segment outputs live? Keep `reviews/work/translation_segments/` convention?

### E. Revision design
- E1. Segment revision inputs: raw segment + English segment only, or whole-chapter context like today?
- E2. What happens to Pass 0 cold read (needs whole English first)?
- E3. Segment revisers propose (OLD/NEW per line) + applier applies — keep current segmented-revision protocol or change it?
- E4. RV-16 back-translation: per segment or per chapter? Who works the coordinates?

### F. Quality proof + cost
- F1. How is "quality gain" demonstrated before full migration? Pilot chapters? evals/ harness (sealed off from production per AGENTS.md)?
- F2. Cost model: calls/chapter, tokens/call vs. today, stitcher/briefer overhead included?
- F3. Success thresholds: what gates must a pilot pass (structure exact, prose-gate deltas, blind pairwise)?

### G. Migration + doctrine
- G1. Scope: future chapters only, or re-translate legacy (Arc 6 ch 1–54, shipped IF)?
- G2. Rule-file surgery: rewrite 01_translating.md P-1/P-3/P-4 block-note procedure? New skill(s) vs. edit translate-batch/translate-chapter/revise-chapters?
- G3. Glossary flow at 8× proposers: per-segment proposals, per-chapter adjudication, per-wave append — where do conflicts resolve?
- G4. Instruments: any tool changes (splitter, brief-builder, seam-checker)? Note: after touching any instrument, run `tools/test_instruments.py`.

## 4. Decisions log

| # | Decision | Rationale | Status |
|---|----------|-----------|--------|
| D1 | Worker context = sliding window: own ~1500-char slice + brief + previous segment's raw/English for continuity; not whole chapter | Owner answer round 1. Continuity without full-chapter context cost | Decided |
| D2 | Segmentation unit = JP chars, target ~1500, snap outward to nearest paragraph boundary; never split paragraph/dialogue line | Owner answer round 1 | Decided |
| D3 | Runner (subagent vs headless) decided by pilot: one chapter both ways on Sonnet 5 medium, compare quality/cost/plumbing | Owner answer round 1 | Decided — pilot required |
| D4 | Assembly = stitcher judgment pass (extend current >15k protocol): fresh agent reads whole raw + all segments + reports, reconciles seams, owns chapter gates | Owner answer round 1 | Decided |
| D5 | Brief author = dedicated briefer agent: reads whole raw + context once per chapter, writes per-segment briefs (plot-so-far, cast, withheld names, repetition, voice) | Owner answer round 2 | Decided |
| D6 | Block-note procedure = pilot variable: arm A keeps block-notes per segment, arm B lets brief replace the note; compare | Owner answer round 2 ("test both") | Open — pilot decides |
| D7 | Revision mirrors translation: segment revisers (slice + prior segment + brief) propose OLD/NEW per line; applier applies; Pass 0 cold read stays at chapter level | Owner answer round 2 | Decided |
| D8 | Pilot = retranslate-and-compare: 1–2 already-gated chapters through new pipeline into `test_renders/`, compared against finals without touching them | Owner answer round 2 | Decided |
| D9 | Execution = pipeline per chapter: segments run in order (N needs N-1 English); parallelism across chapters in waves, not within | Owner answer round 3 | Decided |
| D10 | Brief = full narrative brief: speaker-so-far + cast + withheld names + repetition + voice + plot-so-far + scene purpose + register/relationship + attribution state + open ambiguities, packet/contract numbers verbatim | Owner answer round 3 | Decided |
| D11 | Glossary = briefer pins terms upfront: name/term/voice decisions fixed in briefs; segment workers don't coin, only flag | Owner answer round 3 | Decided |
| D12 | Model = Sonnet 5 medium for segment translators/revisers only; briefer/stitcher/applier stay on current models (isolates segment quality delta) | Owner answer round 3 | Decided |
| D13 | Cost paradox = unresolved by stance: pilot must report total tokens/chapter (briefs + segments + re-reads + stitcher + revision + repairs) vs. today alongside quality deltas before any ship call; per-segment back-trans (D14) reported as isolated line-item — ~8 blind back-trans calls/chapter vs 1 today, expected largest overhead line after segments | Owner answer round 4 + follow-up isolation req | Decided |
| D14 | RV-16 = per-segment back-translation: each segment's English gets blind back-trans + diff; revisers work coordinates before applier sees chapter | Owner answer round 4 | Decided |
| D15 | Migration scope = eventual full retranslation incl. legacy (Arc 6 ch 1–54 + shipped IF) via re-translation briefs + DL-0042 deltas; sequencing after pilot | Owner answer round 4 | Decided |
| D16 | Ship vehicle = new segmented-translate skill + patches to translate-batch dispatch loop, 01_translating.md P-1/P-3/P-4 carve-outs, revise-chapters + 02_revising.md Pass-0 ownership; written only after pilot numbers land | Owner answer round 4 | Decided |

## 6. Pipeline as now specified

1. **Split:** tool or orchestrator targets ~1500 JP chars, snaps outward to paragraph boundary (D2). Scene boundaries preferred on ties (undecided — see §7).
2. **Brief (D5/D10/D11):** dedicated briefer reads whole raw + digest + own-arc context once; pins terms/voices; emits per-segment full narrative briefs with packet/contract numbers verbatim.
3. **Translate (D1/D9):** Sonnet 5 segment workers in chapter order, each seeing slice + brief + prior segment raw/English (D12). Block-note arm A/B per D6.
4. **Stitch (D4):** judgment-pass stitcher reconciles seams, owns H1, paragraph 1:1, speaker map, chapter gates.
5. **Revise (D7/D14):** per-segment blind back-trans + diff; segment revisers propose OLD/NEW; chapter-level Pass-0 reader + applier applies, owns map corrections + checker.
6. **Glossary:** briefer pins upfront; stitcher enforces; wave-boundary append unchanged.
7. **Pilot (D3/D8/D13):** retranslate 1–2 gated chapters to `test_renders/`; arms = subagent vs headless × block-note keep vs drop; report quality deltas + total-token accounting vs. current per-chapter totals, with per-segment back-trans cost broken out separately (~8× blind calls vs 1). No finals/reviews/ledger/glossary touches (evals seal).

## 7. Residuals (not yet grilled — next session)

- Scene-vs-paragraph snap ties; max/min segment size clamps; divider ownership.
- Sliding-window depth (one prior segment vs. two) and what "prior English" means after stitcher corrections.
- Stitcher vs. briefer same-agent optimization (held for post-pilot per D13).
- Chapter-level gate ownership detail (who runs prose_gate/contract --check/structure_gate, repair dispatch shape).
- Pilot chapters selection + blind-judging rubric + success thresholds (structure exact? pairwise wins? prose-gate deltas?).
- Rate-limit/concurrency math for pipelined waves; ledger visibility for segment intermediates.
- New instruments (splitter, brief-builder, seam-checker) + `tools/test_instruments.py` gate.

## 5. Next step

Working through §3 with owner, oldest-first. Each answer becomes a row in §4.

## 8. Findings — splitter landed, pilot-0 probes (2026-09-10)

**Instrument (G4, partially closed).** `tools/segment.py` implements D2: JP-char target
(~1500), outward snap to paragraph boundaries, never splitting a paragraph, divider row, or
dialogue line. `--emit DIR` writes `sNN.md` + `layout.json`; `--check` re-verifies. Three
opt-in natural-stop knobs landed with it: `--scene-slack`, `--isolate-oversize`,
`--reply-window`.

- **Lossless by construction, verified corpus-wide.** 783 raws × 5 parameterizations =
  3,915 segmentations, zero structural failures (contiguous, non-overlapping, never
  mid-unit). Pinned by `test_instruments.py::test_segment_corpus_is_lossless`. Only **2
  paragraphs in the whole corpus exceed 1500 chars** (arc04_ch075 L299 = 4,308; arc05_ch059
  L3 = 2,447) — the sole overshoot source; `--isolate-oversize` gives such a wall its own
  worker. Default target ⇒ 5,696 segments over the corpus (7.3/raw).

**A2 (natural stop) — evidence, recommended answers.** §7's "scene-vs-paragraph ties" and
"size clamps" are now answerable:

- *Reply-window.* `test_renders/muse-xhigh/arc07_ch001_seg01.md` (marker `raw-lines: 1–89,
  jp-chars: 1501`) is a second, independent splitter implementation. At raw L89–93 it cuts
  cleanly; the pure size cut lands at 92 and **splits the call-and-response pair**
  `「メィリィちゃん」`/`「――ぁ、ごめんなさあい」`. `--reply-window 40` moves the seam to 96 and
  keeps call + reply + the following wordless beat together. Recommend it be **on**.
- Two splitter implementations disagreeing at a boundary (muse 1–89 vs ours 2–92) is not a
  defect, but it confirms the muse arm's inline `<!-- SEGMENT … -->` marker is the right
  practice.

**Pilot-0 (one chapter; session as briefer + workers + stitcher).** arc02_ch001 (6,693 JP,
5 segments) translated slice-by-slice under the current rulebook, then stitched.

- Chapter-level gates are **load-bearing**: the first draft failed `structure_gate` 147→144
  because the *worker* merged raw ¶11+¶13 and skipped ¶93+¶95 — every defect was introduced
  *inside* a segment, not at a seam. A worker cannot see paragraph 1:1 across the chapter;
  only the stitcher can. D2's gate ownership is confirmed.
- 4 of 5 seams cut **mid-scene** (the chapter has 1 divider), so cross-seam voice,
  attribution, and repetition rest entirely on the D1 slider.
- `prose_gate` ATTR on the isolated draft: 0.659 anchored vs raw 0.957 (shipped legacy final
  0.786). Isolation plausibly costs attribution — a number to watch in the real pilot.
- **Limit:** one model playing every role cannot exercise D3 (cross-*worker* divergence).
  That risk is unmeasured and needs genuinely independent workers.

### A/B probe — rulebook (A) vs brief-only (B), same chapter

Controlled comparison on arc02_ch001. **A** = the pilot-0 above (workers ran under
`01_translating.md`). **B** = the same 5 segments retranslated by the same session with
**only** the D10 brief and no rulebook (brief: `reviews/work/translation_segments/arc_2/
arc02_ch001/BRIEF.md`; both translations sit side by side in that directory).

| axis | A (rulebook) | B (brief-only) | better |
| --- | --- | --- | --- |
| structure | EXACT after repair | 147→146 (worker merged ¶11+¶13) | A |
| `check_render` | 0 failures after repair | **0 failures, no repair** | tie/B |
| `contract --check` | 0 breaches after repair | **0 breaches, no repair** — `『』` italics and suspended elisions honoured straight from the brief | tie/B |
| attribution (`prose_gate` ATTR) | 0.659 | **0.432**, longest unanchored run 5 | A |
| calque load (CALQ ratio vs raw) | 1.40; participial openers 25 | **0.61**; participial openers 8 | B |
| pinned repetitions | kept `ある意味` ×2 | **dropped `ある意味`** entirely | A |
| register / content terms | `ALL unacquired` (`ＡＬＬ未収得`), `seppuku`, `husband` (オヨメ joke) | generic `still zero`, `gut-split`, `marriage prospects` | A |

- **The brief carried the *mechanical* rules.** B passed `check_render` and `contract --check`
  with zero breaches and no repair pass; the brief's typography, `『』`-italic and
  suspended-elision pins were enough. The rulebook is not what makes typography correct.
- **The brief did not carry the *deep* rules.** B lost attribution (P-5) and repeated-phrase
  identity (TR-5) — precisely the obligations the brief did not state as imperatives. A reads
  more calquey but keeps who-is-speaking and the author's repetitions.
- **Repetition identity failed in *both* arms, across seams:** `人の気配` [L121/L125]
  rendered two ways by both; `覚悟を決め` [L26/L143] two ways by both. TR-5 is the obligation
  segmentation is worst at, and D11's "briefer pins one English rendering per run" plus a
  stitcher seam-check are doing none of the work yet. This is the first thing the real pilot
  should measure.
- **The same ¶11+¶13 merge happened in both arms** — a worker-reliability defect independent
  of the rulebook, caught only by the chapter-level `structure_gate`. 1:1 paragraphing cannot
  be delegated to the worker.
- **Verdict:** the brief cannot replace the rulebook yet. D6's "arm B" is viable only if the
  brief is upgraded to carry P-5 (supply attribution) and per-run English pins (TR-5), with
  the stitcher enforcing runs across seams. Dropping the rulebook buys readability and costs
  fidelity.

### Size × information matrix — same chapter, all within-chapter (2026-09-10)

Follow-up round: arc02_ch001 held constant; the brief upgraded to **v2** (v1 + an explicit
attribution imperative + one pinned English rendering per repeated run). New instrument
`tools/repetition_check.py` scores TR-5 identity across seams from the guaranteed 1:1 paragraph
alignment (`--min-words 3`).

| arm | segments | brief | structure | contract | ATTR | CALQ | rep | repair |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 5 @1500 | rulebook | EXACT | 0 | 0.659 | 1.40 | 5/27 | 147→144 |
| B2 | 5 @1500 | v1 | 147→146 | 0 | 0.432 | 0.61 | 1/27 | — |
| **I1500** | 5 @1500 | **v2** | EXACT | 0 | 0.500 | 0.85 | 10/27 | 1 quote |
| **I500** | 13 @500 | v2 | EXACT | 0 | 0.512 | 0.87 | 12/27 | 3-¶ seam loss |
| **Iwhole** | 1 | v2 | EXACT | 0 | 0.512 | 0.92 | 12/27 | none |
| shipped | whole | legacy | 134≠148 | — | 0.786 | 0.88 | — | legacy |

- **The brief is the lever, not the cut size.** v2 lifted repetition identity **1/27 → 10–12/27
  at every size**. The rulebook arm scored only 5/27 — `contract.py` lists runs but *never
  fails* them, so nothing was enforcing TR-5. D11 ("briefer pins one English rendering per run")
  is doing the load-bearing work and must be mandatory.
- **Cut size is quality-flat from 500 JP to whole-chapter** (CALQ 0.85–0.92; rep 10–12). Only
  operations change: 13 seams produced a 3-paragraph loss needing repair; 1 seam produced
  nothing to repair. **Keep ~1500–3000; do not shrink.**
- **The minmax point is brief v2 at ~1500:** most of B's readability (CALQ 0.85 vs 0.61) is
  retained while repetition identity recovers to 10–12/27, at a fraction of the rulebook's
  readability cost (A: CALQ 1.40, rep 5/27).
- **Open gap — attribution** (0.43→0.51; raw 0.957; shipped 0.786). The imperative barely
  moved it, because single-POV English prefers "he" where the Japanese re-names Subaru. This is
  a genuine fidelity/readability call, not a defect; the pilot should set the brief's target to
  the raw's own anchoring rate and let the stitcher confirm it.
- **Recommendation:** split at ~1500–3000 with `segment.py`; brief v2-shaped (D10/D11 made
  concrete, pins mandatory); chapter gate = `structure_gate` + `repetition_check` + `contract
  --check`, owned by the stitcher. Segment count is unchanged — the pins lengthen the brief,
  not the call count.
- **Limits:** one model in every role, and the v2 arms share knowledge of the pins — the
  repetition numbers are an upper bound. Independent workers are still needed for D3 and for
  the attribution number.

### Corpus-wide seam analysis + instrument hardening (2026-09-10)

- **Seam risk is the norm, not the exception.** Across 783 raws at target 1500: **0% of the
  4,913 seams are scene-aligned** (a divider almost never coincides with the cut), and **60.5%
  expose a short line (<40 JP) opening the next segment** — a reply split from its trigger.
- **`--scene-slack` buys nothing** (0% scene-aligned at any slack ≤300) → default stays 0.
- **`--reply-window 40` is now the default** (`segment.REPLY_WINDOW_DEFAULT`): it clears 100% of
  those seams for ~1.5% median size change and *fewer* segments (4,913→4,810). Pinned by
  `test_reply_window_clears_corpus_seam_hazard`.
- New instruments: **`tools/brief.py`** (brief-builder — emits the mechanical D10 brief verbatim
  and flags per-seam risk) and **`repetition_check.py --pin TOKEN=PHRASE`** (verifies a declared
  pin at every site). Both documented in `04_instruments.md` and tested.

### Hard-chapter probe — arc02_ch018 (multi-speaker)

8,398 JP, 104 dialogue lines, 6 speakers present, 5 segments. `structure_gate` EXACT,
`contract --check` 0, **ATTR 0.592** (raw 0.779) vs 0.512 on the single-POV control, CALQ 1.12,
and **7/10 declared pins held**. The 3 misses — `そんな彼女`→"that girl" 1/4 (sites span s01/s02/
s04), `魔法使い` 1/2, `出来損ない` 1/2 — are real cross-seam TR-5 breaches and exactly what a
stitcher must repair. Findings: multi-speaker text *raises* attribution (the ch001 gap was
largely a single-POV artifact); calque concentrates on dialogue-dense prose; worker paragraph
discipline (not seams) remains the dominant defect. Detail: `reviews/work/translation_segments/
arc_2/arc02_ch018/FINDINGS.md`.

### ⚠ Subagent testing still required (do not ship on the above)

Everything above was produced by **one model playing briefer, every segment worker, and
stitcher**. That leaves the method's defining risk unmeasured — two *independent* workers who
never see each other diverging across a seam (D3) — and makes the pin numbers partly
self-fulfilling (the same model knew the pin table while translating). Before any ship call
(D16), a real pilot must:

1. Run the v2 pipeline with genuinely independent subagents on a 5–6 chapter set spanning
   difficulty: `arc07_ch008` (20k JP, 270 dialogue, 13 segments), `arc07_ch001` (13 cast),
   `arc07_ch006`/`ch007` (dialogue-dense), an A/B parallel variant (`arc07_ch054b`–`059b`,
   DL-0035), one IF (`mimagau`, 2-part, 60k), plus `arc02_ch001`/`ch018` as controls.
2. Run a **fresh** `translate-batch` arm (one subagent per chapter) as the real old-system
   baseline — the shipped legacy finals are not comparable (arc02's is paragraph-misaligned).
3. Blind-judge both arms alongside the automatic metrics, and fix F3's success thresholds.
4. Report tokens/calls per chapter vs the old arm (D13), with the brief/pin length broken out.

Until that runs, the matrix and the hard-chapter probe are *evidence the method is ready to be
compared* — not the comparison itself.

### Three-pool comparison — segmented vs gated vs old-system (2026-09-10)

Pools: **A** = segmented (brief v2), **B** = the gated Fable 5 final, **C** = my whole-chapter
pass (old-system proxy). Chapter `arc07_ch003` (9,854 JP, 6 segments); plus the arc-wide **Pool B
frame** (all 16 gated arc-7 finals).

| metric | A (segmented) | B (gated Fable 5) | raw |
| --- | --- | --- | --- |
| structure | EXACT (after 2 gate repairs) | gated-clean | — |
| **ATTR** | **0.873** | 0.613 | 0.912 |
| CALQ ratio | 0.81 | **0.62** | — |
| repetition (≥3w runs) | **5/30** | 3/30 | — |
| declared pins held | **3/6** | 1/6 | — |

- **Answer to "is quality gained": yes, and it is *fidelity*.** A's attribution nearly matches
  the raw and beats the frontier gated final by 26 points, with more repeated-run identity and
  more pins held. The **Pool B frame** generalises it: the 16 gated arc-7 finals average ATTR
  **0.513** against a raw average of **0.726** — the old pipeline under-supplies attribution
  across the whole arc, and the brief's attribution imperative closes that gap.
- **The cost is calque** (0.81 vs 0.62). That is the readability the owner flagged; it is
  bounded, and it is where the dormant English-editing lane would work.
- **The gated frontier output is not a ceiling**: B breaches amnesiac Rem's own closed device
  list (“I'm sorry” — a contraction).
- **Mechanical discipline still needs the gate**: A shipped two structure defects (a spoken
  「――っ！！」 read as a wordless beat; `……`) caught only by `structure_gate`.
- **A ≈ C** (40/40 paragraphs; 16/40 byte-identical): single-model testing cannot isolate a
  segment worker from a whole-chapter worker, so the third pool confirms the caveat rather than
  correcting it. Detail: `reviews/work/translation_segments/arc_7/arc07_ch003/FINDINGS.md`.

Pool size was set by cost, not design — with no subagents every compared chapter must be
translated twice by hand. The harness extends it chapter by chapter (`segment.py` → `brief.py` →
translate → `structure_gate` + `contract --check` + `repetition_check --pin` → diff against the
gated final) the moment independent workers are available.



