# Arc 9 new-model translation comparison

Frozen 2026-12-22, before any new draft was generated.

Question: do GPT-6.3 Astra low, Claude Opus 5.6 low or Claude Sonnet 5.6 medium translate as well as the current standard, GPT-6.2 Sol high?

**Sample.** The same three complete chapters as the [November 20 study](../2026-11-20-arc09-five-models/PROTOCOL.md): Arc 9 Chapters 7, 28 and 47 (25,373 Japanese characters), with byte-identical writer prompts. One first-pass draft per model per chapter, no glossary, no review stage.

**Baseline.** The three GPT-6.2 Sol high drafts from November 20 are reused byte for byte and verified by hash. They are not regenerated.

**Writers.** Nine new drafts, each from a fresh agent session. The agent reads one prompt file in a neutrally named folder and writes response.txt beside it. The first submitted draft stands. Retry only when delivery or capture fails, and record it. Refusals and truncation are outcomes. Session logs are audited afterwards for reads outside the assigned folder.

**Judges.** GPT-6.3 Astra medium, Claude Opus 5.6 medium and GPT-6.2 Sol high. Each judges all four anonymous drafts of a chapter in a fresh session (nine sessions). Labels and reading order are shuffled independently per chapter and judge. Judge folders have neutral names, sit outside the repository, and contain no key. The key is written only to the study folder, which judges are told not to open. Instructions are the November 20 instructions plus the heading-format note from the Neon Tasks round.

**Scoring.** Overall = 60% fidelity, 20% English, 10% voice, 10% completeness, recomputed from submitted components. Judges are averaged within a chapter, then chapters equally.

**Self-judging.** Three of the four writers share a model with a judge. For each comparison with Sol, also report the result using only judges whose model is neither of the two being compared: Opus for Astra–Sol, Astra for Opus–Sol, Astra and Opus for Sonnet–Sol. Opus and Sonnet share a vendor, so Astra alone is also shown for Sonnet–Sol.

**Reading the result.** A lead below 0.15, or one that reverses between judges, is a close result. Decisive defect claims are checked against the Japanese after scoring; submitted scores are never changed. Scores are not comparable in absolute terms with the November rounds, whose judges and field differed. Three chapters with one draft each show direction, not a general ranking. Nothing here enters production, and no production rule changes without an explicit owner decision.

## Amendment: Gemini Helium high (2026-12-22, after the four-way scores were seen)

The owner asked for Gemini Helium high after the four-way round was scored. It writes one draft per chapter from the same prompts, as a T3 agent session (Antigravity, thought level high). The frozen four-way round stands unchanged as round 1.

Round 2 is a fresh five-way blinded round: the 12 existing drafts byte for byte plus the three Helium drafts, new shuffles, nine new judge sessions, same judges, instructions and scoring. Helium's position comes only from round 2. For the original four, both rounds are reported, and a comparison with Sol that changes direction between rounds is called close. No judge shares Helium's model, so all three count as outside judges for it.
