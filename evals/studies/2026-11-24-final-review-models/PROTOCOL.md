# Final-pass reviewer comparison (Arcs 7–10)

Frozen 2026-11-24, before any review was dispatched. Owner request: choose the model for the planned third, final-scrutiny pass over Arcs 7–10 by testing reviewers on a small sample of 3–4 chapters. Owner noted a concern that Gemini 4 Neon wrote and reviewed most of the existing finals, but asked for it to be tested anyway.

## Arms

| Arm | Model and setting | Transport |
| --- | --- | --- |
| neon | Gemini 4 Neon, native Gemini Mac app, Task mode, "Deeper analysis, 4 Neon" (effort not exposed) | A GPT-6.2 Sol operator drives the app through computer use, as transport only |
| sol | GPT-6.2 Sol, reasoning effort high | Fresh Codex child task per chapter |
| opus | Claude Opus 5.5, effort medium | Fresh Claude child task per chapter |

One fresh session per arm per chapter, 12 reviews in all. No arm sees another arm's work.

## Sample

Seed 20261124, one chapter drawn uniformly from each producer stratum (B variants and prologues excluded):

| Chapter | Stratum (who wrote and reviewed the current final) | JP chars | Blocks |
| --- | --- | ---: | ---: |
| arc07_ch025 | Arc 7 publication exception: Gemini 4 Argon base, later GPT-6.1 Sol repair | 11,346 | 292 |
| arc08_ch044 | Arc 8, Gemini 4 Hydrogen writer and reviewer | 11,396 | 252 |
| arc09_ch001 | Arc 9, Gemini 4 Neon writer and reviewer | 10,790 | 217 |
| arc10_ch003 | Arc 10, Gemini 4 Neon writer and reviewer | 13,427 | 260 |

Two Neon-produced and two non-Neon chapters let the report describe, without claiming significance, whether Neon reviews its own family's prose less critically.

## Inputs

Each packet (`packets/<chapter>/<arm>/`) holds byte-identical inputs across arms: the immutable Japanese, the English under review (`draft.md`), a block-paired reading aid (`aligned.md`), the scoped references and output profile prepared by `tools/translation.py prepare --kind evaluation` (runs `evals/runs/R20261124-review-<chapter>`), and the frozen [reviewer profile](REVIEWER_PROFILE.md). Hashes: [frozen-inputs.json](frozen-inputs.json).

The reviewer profile is a candidate third-pass profile. It keeps the production reviewer's method (English first, then complete block-by-block comparison, minimal corrections in `reviewed.md`) and adds English-quality improvement where a better rendering is at least as faithful, because the owner's goal for this pass covers both fidelity and English quality. It also requires a `review.json` change log.

**Canaries.** The English under review is the current accepted final with four hidden errors planted per chapter (16 in all: negation, actor, omission, certainty, register and detail errors, 11 major and 5 minor), recorded in `private/plants.json` before dispatch. Reviewers are not told about them. They give every arm the same known defects, so recall can be measured directly rather than only against what the three reviewers jointly found. The plants were written by the coordinator (Claude Opus 5.5), which is also the opus arm's model; they are checked against the Japanese, not stylistic, but that link is disclosed.

## Dispatch rules

Preserve every first completed output. A transport failure before delivery may be retried once on the same arm, recorded. A refusal, truncation or incomplete coverage is an outcome, not a retry trigger. Record task identity, model, settings, start and end times and any usage telemetry the transport exposes. Neon follows [Gemini Tasks](../../../docs/translation/gemini-tasks.md) selection and attribution rules; the operator records the Task identity, selector shown, exact prompt and terminal state, and does not read or judge the prose.

## Assessment (phase 2)

Diff each `reviewed.md` against `draft.md` by block; the diff, not the self-report, defines what an arm changed. For each chapter, pool every block any arm changed. Show assessors the Japanese block with context, the input English block and each arm's version under per-chapter random labels, with unchanged versions included so "left alone" is visible. Assessors do not see model names, `review.json` rationales, or which blocks were planted.

**Amended 2026-11-24 after dispatch, by owner instruction.** The original plan used GPT-6.2 Astra high and Claude Fable 5.2 high as non-contestant assessors. Fable 5.2 failed on usage credits and the owner ruled out both as too expensive. The four Astra tasks were cancelled unfinished; no assessment from either was used. Instead, each of the three contestant models assesses every chapter blind, in a fresh session with the same settings as its review (Neon via the Gemini Tasks operator, Sol high, Opus medium), with labels shuffled independently per assessor. Each assessor may recognize its own wording, so every result is also reported with the arm's own assessor excluded. For each pooled block they judge whether the input English had a real defect (fidelity major/minor, English quality, none) and rate each version: fixes the defect, improves English, neutral, worse English, or introduces a fidelity error. Disagreements are reported, not averaged away. Decisive disputed items get a contextual source check by the coordinator, recorded separately.

## Measures

1. **Canary recall**: planted errors corrected, per arm, out of 16 (and 11 major). Corrected means the reviewed block restores the Japanese meaning; partial or wrong fixes are counted separately.
2. **Natural defects fixed**: non-canary blocks where both assessors find a real fidelity defect in the input and rate the arm's version as fixing it, as a share of the union across arms. Single-assessor findings reported separately.
3. **Harm**: versions either assessor rates as introducing a fidelity error, and both-assessor cases.
4. **English improvement**: versions rated as improving English, and versions rated worse.
5. **Change volume and precision**: blocks changed, and the share of changes that fix a defect or improve English.
6. **Report honesty**: whether `review.json` matches the actual diff and claimed coverage.
7. **Practicality**: completion, time, failures, and the effort needed to run each arm on ~300 chapters.
8. **Self-family check** (descriptive): each arm's natural-defect yield on the Neon-produced chapters vs the others.

No pooled score decides the result. The report states which arm, if any, leads on canary recall and verified fixes without more harm, and calls a split a split. Four chapters and one session per cell cannot establish a general ranking. No output from this study enters production; if a model is chosen, the real pass runs fresh on the accepted finals.
