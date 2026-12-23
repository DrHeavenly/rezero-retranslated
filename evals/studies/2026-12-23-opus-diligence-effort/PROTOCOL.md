# Opus 5.6: high effort as a translator, a diligence instruction as a reviewer

Frozen 2026-12-23, before any new draft or review was generated. The owner asked two questions:

1. Is Opus 5.6 high a meaningful improvement on Opus 5.6 low at translation?
2. Does telling Opus 5.6 low to be extremely diligent improve it as a final-pass reviewer?

Not tested: Opus high as a reviewer, or the diligence instruction for translation.

**Translation.** Same three complete chapters, prompts, dispatch text, instructions and judges as the [December 22 study](../2026-12-22-arc09-new-models/PROTOCOL.md): Arc 9 Chapters 7, 28 and 47; GPT-6.3 Astra medium, Opus 5.6 medium and GPT-6.2 Sol high. Three new Opus high drafts. The saved Sol high, Astra low and Opus low drafts are reused byte for byte. One fresh four-way blinded round with new shuffles (nine sessions, six of them GPT). Saved scores are not reused: judges score drafts relative to the field, so all four are re-judged together.

**Review.** Same two chapters, packets and grader brief as the [December 22 reviewer check](../2026-12-22-final-review-astra-opus/PROTOCOL.md): arc07_ch025 and arc09_ch001, each with 4 planted errors. Two new reviews by Opus low with the December 22 dispatch text plus one paragraph: "Be extremely diligent. Check every sentence of the English against the Japanese, and do not finish until you are sure you have found and fixed everything that is wrong, missing, added or awkward." The saved Sol high and Opus low reviews are reused. One blind grading session per chapter by Opus 5.6 medium over every block any of the three changed. No checker stage. Astra low is left out: that question is settled.

**Rules.** One fresh session per draft, review, judgment and grading. The first submission stands; retry only if delivery fails, and record it. Judges and graders see random labels, neutral folder names and no key.

**Reading it**

- Translation: a mean lead below 0.15, or one that reverses between judges, is a close result. Astra and Sol are the outside judges for high against low and are reported separately.
- Review: a gap of a few defects is a tie. The grader is Opus, so the two Opus arms compare fairly, and comparisons with Sol favour Opus if anything.
- Three and two chapters, one session each: direction only. One session per arm cannot separate a small effect from run-to-run variation.
- Output tokens per session, where logs show them, are reported beside quality.

Nothing here enters production, and no production rule changes without an explicit owner decision.
