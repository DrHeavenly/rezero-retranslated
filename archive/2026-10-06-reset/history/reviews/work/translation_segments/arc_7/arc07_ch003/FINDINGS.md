# Three-pool comparison — arc07_ch003 『ＶＳレム』, 2026-09-10

Pools: **A** = segmented (brief v2, 6 segments, reply-window 40) · **B** = the gated final
(Fable 5, frontier) · **C** = my whole-chapter pass (old-system proxy). Plus the arc-wide
**Pool B frame** (all 16 gated arc-7 finals).

## Scores

| metric | A (segmented, mine) | B (gated Fable 5) | raw |
| --- | --- | --- | --- |
| structure | **EXACT** (after 2 repairs) | gated-clean | — |
| `contract --check` | 0 | 0 | — |
| **ATTR** | **0.873** | 0.613 | 0.912 |
| CALQ ratio | 0.81 | **0.62** | — |
| repetition (runs ≥3w) | **5/30** | 3/30 | — |
| declared pins held | **3/6** | 1/6 | — |
| Rem closed device list | honoured (0 contractions) | **breached** ("I'm sorry", L39) | — |

**Pool B frame (16 gated arc-7 chapters):** ATTR mean **0.513** vs raw mean **0.726**; CALQ mean
0.844; rep 161/754 (21%). The frontier pipeline anchors ~21 points *below* the Japanese across
the arc.

## Findings

1. **Quality is gained — and it is fidelity, not readability.** A's attribution (0.873) nearly
   matches the raw (0.912) and beats the frontier gated final (0.613) by 26 points; A also holds
   more repeated-run identity (5/30 vs 3/30) and more declared pins (3/6 vs 1/6). The brief's
   attribution imperative and pin table are doing exactly what they were added for. Across the
   whole arc the gated frontier output sits at 0.513 vs the raw's 0.726 — so this is a general
   gap in the old pipeline, not a one-chapter fluke.
2. **The cost is calque.** A's CALQ 0.81 vs B's 0.62: the brief-driven output is more
   Latinate/passive/participial. This is the readability the user noticed; it is the price of the
   fidelity gain, and it is bounded (still well under the rulebook arm's 1.40 seen on ch001).
3. **Mechanical discipline still needs the gate.** A arrived with two real structure defects —
   a spoken line 「――っ！！」 rendered as “—!!”, which the gate read as a *wordless beat* (beats
   7→8, dash count 1 vs 4), and two `……` ellipses. Both caught only by `structure_gate`. B, being
   gated, is clean.
4. **The gated frontier pipeline breaches its own Rem device list.** B renders amnesiac Rem's
   line with “I'm sorry” — a contraction, forbidden by her closed list — while A holds the list.
   The old system's output is not a fidelity ceiling.
5. **A ≈ C, as predicted without subagents.** C (a fresh whole-chapter pass over the same
   range) matched A's paragraph count 40/40 and was byte-identical on 16/40 paragraphs; the rest
   is within-model wording variation. Single-model testing cannot isolate a segment worker from a
   whole-chapter worker — the third pool confirms the caveat rather than correcting it.

## Honest limits

One chapter, three pools; cost, not design, set the pool size (no subagents ⇒ every compared
chapter must be translated twice by hand). The harness is ready to extend it chapter by chapter:
`segment.py` → `brief.py` → translate → `structure_gate` + `contract --check` +
`repetition_check --pin` → compare against the gated final. A *large* pool still needs the
independent workers plan.md's ⚠ section names.
