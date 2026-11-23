# Arc 9 translation evaluation

November 20, 2026. Five models translated the same three complete Japanese web novel chapters in fresh sessions. Chapters 7, 28 and 47 cover an early reunion, a fight with a long recollection, and a late multi-viewpoint chapter. There are 15 first-pass drafts and six independent chapter assessments.

## Results

GPT-6.2 Sol high led the council average by **0.105 points** over GPT-6.1 Sol high. The difference shrinks to **0.030** using only Opus’s assessments, which exclude GPT-6.2’s scores for itself. The two Sol versions are close on these chapters. GPT-6.2 received the highest English and voice scores, and GPT-6.1 had a slight fidelity edge.

| Rank | Writer | Ch. 7 | Ch. 28 | Ch. 47 | Overall | Fidelity | English | Voice | Completeness |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | GPT-6.2 Sol high | 8.850 | 8.905 | 8.895 | **8.883** | 8.717 | 9.167 | 8.817 | 9.383 |
| 2 | GPT-6.1 Sol high | 8.705 | 8.600 | **9.030** | **8.778** | 8.733 | 8.683 | 8.333 | 9.683 |
| 3 | Gemini 4 Neon High | 8.740 | 8.470 | 8.630 | **8.613** | 8.483 | 8.467 | 8.600 | 9.700 |
| 4 | Opus 5.5 medium | 8.440 | 8.605 | 8.550 | **8.532** | 8.550 | 7.950 | 8.417 | 9.700 |
| 5 | Gemini 4 Hydrogen High | 8.225 | 8.695 | 8.325 | **8.415** | 8.283 | 8.217 | 8.367 | 9.650 |

| Chapter | Opus 5.5 medium’s first choice | GPT-6.2 Sol high’s first choice |
|---|---|---|
| 7 | Gemini 4 Neon High | GPT-6.2 Sol high |
| 28 | Gemini 4 Hydrogen High | GPT-6.2 Sol high |
| 47 | GPT-6.1 Sol high | GPT-6.1 Sol high |

- **The two Sol versions.** GPT-6.2 ranked above GPT-6.1 in four of six chapter judgments, including two of Opus’s three. In Chapter 28 it clearly described the sword points bracing against the dragon’s fangs and carried the closing thrust and third-party intervention in the same phrase. In Chapter 47, both judges preferred GPT-6.1. It kept the ending’s speaker gender implicit and preserved Al’s claim of victory within his staccato boast.
- **Gemini’s two settings.** Neon averaged 0.198 above Hydrogen and ranked ahead in four of six judgments. It kept Chapter 7’s sand-wind title echo and carried character diction through the reunion. Hydrogen was the stronger Gemini draft on Chapter 28 and had Opus’s first-place vote there. In Chapter 47, its wording made the culprit gloat in a passage whose immediate context favors Otto getting the last laugh.
- **Opus as writer.** Both judges found close attention to source details alongside stiff English, especially where syntax and idiom carried over directly. Its Chapter 28 draft kept the narrator’s deliberate clash between “all living things” and the inclusion of inorganic material. Neon’s 0.082 lead over Opus is close, and GPT-6.2’s assessment alone gives Opus a 0.023 edge by score.

## Method

- Every writer received byte-identical instructions and the full Japanese for each chapter. The packets supplied no glossary or prior English. The evaluation used one draft per model per chapter and no revision stage.
- The two judges were Claude Opus 5.5 medium and GPT-6.2 Sol high. Each read the complete Japanese and all five anonymized drafts per chapter in independently shuffled order.
- The weighted score gives source fidelity 60%, natural literary English 20%, voice and register 10%, and completeness and structure 10%. Overall scores are computed from the judges' original component ratings. Both judges and all three chapters carry equal weight.
- All six Gemini drafts came from separate native temporary chats. The app showed Gemini 4 Hydrogen or Gemini 4 Neon with High thinking selected before submission and the corresponding model label at capture. Attribution comes from the app UI. The draft capture exported the text without the outer code fence.
- All 15 drafts match the source's body-unit and scene-divider counts. The contextual checks distinguish semantic issues from punctuation or formatting differences.

The three chapters and one generation per model per chapter limit how widely the results apply. Both judges were also writers. Blinding concealed the author key, with residual risk that a judge recognized its own wording or favored familiar conventions. Each model-vs-judge-writer comparison can be checked against the other judge, except the Opus–GPT-6.2 pairing itself. The study tests the requested configurations in their respective agent or chatbot interfaces.

## Evidence

The score audit found seven English quotations with straight-versus-curly punctuation differences. Each matched the draft after punctuation folding. All submitted overall scores agreed with the weighted calculation to their reported precision. One judge counted the uniformly absent arc prefix in the headings toward completeness, although all drafts followed the requested heading format. The original assessments and component scores are preserved.

- [Frozen protocol](PROTOCOL.md), [input hashes](frozen-inputs.json), and [candidate and transport checks](input-validation.json), and [evidence file hashes](evidence-manifest.json).
- [Contextual source checks](VERIFICATION.md), [all score rows](scores.csv), and [pairwise results](results.json).
- Chapter 7 assessments from [Opus](ch007/council/slot-1/assessment.md) and [GPT-6.2](ch007/council/slot-2/assessment.md).
- Chapter 28 assessments from [Opus](ch028/council/slot-1/assessment.md) and [GPT-6.2](ch028/council/slot-2/assessment.md).
- Chapter 47 assessments from [Opus](ch047/council/slot-1/assessment.md) and [GPT-6.2](ch047/council/slot-2/assessment.md).
