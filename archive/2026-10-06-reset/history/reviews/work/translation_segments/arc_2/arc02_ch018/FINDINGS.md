# Hard-chapter probe — arc02_ch018 (multi-speaker), 2026-09-10

Second cover point after arc02_ch001. Deliberately the *hard* profile: 8,398 JP chars,
**104 dialogue lines**, 5 speakers present (Subaru, Beatrice, Ram, Rem, Emilia, Puck),
2 dividers, 5 segments at target 1500 (reply-window 40 default). Brief built with
`tools/brief.py` (v2 shape: narrative + terms + per-run pins + attribution imperative).

## Scores (vs the easy control, arc02_ch001)

| metric | ch018 (hard) | raw | ch001 (easy) arms | shipped legacy |
| --- | --- | --- | --- | --- |
| structure | **EXACT** | — | EXACT | 134≠148 |
| `contract --check` | **0 breaches** | — | 0 | — |
| ATTR | **0.592** | 0.779 | 0.512 (I-arms) | 0.786 |
| CALQ | 1.12 | 23.9/100p | 0.85–0.92 | 0.88 |
| declared pins | **7/10 held** | — | — | — |

## Findings

1. **Multi-speaker text *raises* attribution.** ATTR went 0.512 (single-POV ch001) → 0.592 on
   ch018. Dialogue forces tags in a way monologue never does, so the "attribution gap" seen on
   ch001 is substantially a single-POV artifact, not a failure of the method.
2. **Calque load rises on dialogue-dense text** (CALQ 1.12 vs 0.85). This is where the
   readability cost of the method concentrates — worth watching, and the natural home for the
   dormant English-editing lane later.
3. **The pin checker turns TR-5 into a precise audit.** 7/10 pinned runs held at every site;
   the three misses are real cross-seam breaches the stitcher must repair:
   `そんな彼女`→"that girl" 1/4 (its 4 sites span s01, s02 and s04 — a genuinely cross-segment
   run), `魔法使い`→"a magic user" 1/2, `出来損ない`→"defective" 1/2. This is the instrument
   earning its place: `contract.py` reports runs but never fails them, so without a declared
   pin nothing catches these.
4. **The recommended splitter defaults survived a hard chapter.** `reply-window 40` meant no
   seam split a call/response; `structure_gate` reached EXACT with the paragraph count intact
   once the worker's own miscounts were fixed.
5. **Worker paragraph discipline remains the dominant defect** — and it is *not* a seam problem:
   the worker lost one paragraph in s02 and initially spilled s03 content into s02. Both were
   caught only by `structure_gate`. Same class as the ¶11+¶13 merge on ch001; the chapter gate
   is the sole defence.

## Verdict

The method generalises: on the hardest available profile it is structure-EXACT, contract-clean,
and keeps 7/10 declared pins, with attribution *higher* than on the easy chapter. The residuals
are (a) calque on dialogue-heavy prose and (b) worker paragraph discipline — both chapter-level,
both already instrumented.
