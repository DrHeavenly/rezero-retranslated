# Arc 9 six-way translation comparison

This round adds **Neon Tasks** to the Arc 9 comparison on Chapters 7, 28, and 47. All 15 original writer responses were reused byte for byte. Each of the three new drafts was generated in a fresh Gemini Task.

## Results

**Neon Tasks placed second at 8.725/10.** GPT-6.2 Sol high led at 8.832. The Tasks entry was 0.010 ahead of GPT-6.1 Sol high, with three head-to-head preferences each. Opus’s own scores put Neon Tasks narrowly first across the three chapters. GPT-6.2’s scores put it third.

| Rank | Entry | Chapter 7 | Chapter 28 | Chapter 47 | Overall |
|---:|---|---:|---:|---:|---:|
| 1 | GPT-6.2 Sol high | **8.960** | 8.765 | **8.770** | **8.832** |
| 2 | Neon Tasks | 8.935 | **8.775** | 8.465 | **8.725** |
| 3 | GPT-6.1 Sol high | 8.730 | 8.685 | 8.730 | 8.715 |
| 4 | Gemini 4 Neon High (Chat) | 8.710 | 8.755 | 8.425 | 8.630 |
| 5 | Gemini 4 Hydrogen High (Chat) | 8.800 | 8.735 | 8.285 | 8.607 |
| 6 | Opus 5.5 medium | 8.770 | 8.425 | 8.235 | 8.477 |

### Neon Tasks vs. Neon High Chat

Tasks led Chat by **0.095** overall and in four of six blinded head-to-head judgments. It led on all three chapter averages. Chapter 7 accounted for 0.225 of the 0.285 sum of the three chapter differences. Both judges favored Tasks there. Each of the other chapters split the council.

| Chapter | Tasks minus Chat | Opus preferred | GPT-6.2 preferred |
|---|---:|---|---|
| 7 | +0.225 | Tasks | Tasks |
| 28 | +0.020 | Chat | Tasks |
| 47 | +0.040 | Tasks | Chat |

- **Chapter 7.** Tasks keeps the shape of the silent replies and avoids adding that Rem might twist Subaru’s arm *off*. Chat better preserves Petra’s sisterly terms of address and Meili’s drawl.
- **Chapter 28.** Tasks keeps all 17 four-dash silences at full length and ends on the double meaning of “an interloper’s thrust.” The judges disagreed over what the sword points touch in the dragon’s jaws. The original Opus assessment and the fresh GPT-6.2 assessment favored reading the fangs as the antecedent of それに. The fresh Opus assessment preferred tip-to-tip contact. The new scores preserve that disagreement.
- **Chapter 47.** Tasks preserves the simultaneous weapons release and the gender ambiguity of the closing speaker. It reverses the order of Rem’s shinobi-to-maid correction. Both judges flagged that reversal.

The average difference between the Neon entries was small and concentrated in one chapter. The three matched drafts support a modest observed edge for Tasks on this sample.

## Method

- The new entry used the exact Japanese and translation instructions from the original run, preceded by a short instruction for saving the answer. Each Task used a separate folder and wrote its entire submitted answer directly to the writable response.txt. The files were captured after the app marked each Task complete.
- The native app showed **4 Neon** selected in Task mode. Task mode exposed no thinking-level control, while the original Neon Chat drafts were verified as **High**. This compares the two available product configurations. It cannot isolate an interface effect at equal thinking effort.
- Fresh sessions of **Opus 5.5 medium** and **GPT-6.2 Sol high** independently read the complete Japanese and all six anonymous drafts on each chapter. Labels and order were shuffled independently. Each judge used the original rubric of 60% fidelity, 20% natural English, 10% voice and register, and 10% completeness. The prompt clarified the originally requested chapter-heading format.
- Results use the six new assessments. Each model-chapter has one generation, and each chapter and judge has equal weight. Opus and GPT-6.2 also have drafts in the comparison. The direct comparison between the two Neon entries involves neither judge's own draft.

## Evidence

The Chapter 47 GPT-6.2 session reached its usage limit after writing both outputs. The saved assessment and score file cover all six drafts and passed the same completeness, arithmetic and quotation audit as the other assessments. Two quotations in the new round differ from their source drafts only in straight versus curly punctuation. Scores were recomputed from the four reported components, and the judges’ original ranks were retained.

- [Protocol](PROTOCOL.md), [frozen inputs](input-provenance.json), [file and input validation](input-validation.json), and [contextual source checks](VERIFICATION.md), and [evidence file hashes](evidence-manifest.json).
- [Scores for all six entries](scores.csv), [pairwise comparisons](results.json), and [original five-model report](../REPORT.md).
- Chapter 7 assessments from [Opus](ch007/council/slot-1/assessment.md) and [GPT-6.2](ch007/council/slot-2/assessment.md).
- Chapter 28 assessments from [Opus](ch028/council/slot-1/assessment.md) and [GPT-6.2](ch028/council/slot-2/assessment.md).
- Chapter 47 assessments from [Opus](ch047/council/slot-1/assessment.md) and [GPT-6.2](ch047/council/slot-2/assessment.md).
