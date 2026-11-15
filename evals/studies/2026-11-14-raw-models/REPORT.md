# Raw translation model screen — Arc 8 Chapter 69

Completed 2026-11-14. One complete chapter, five scored drafts, three fresh independent blinded judges.

**Result:** Sol has the highest arithmetic mean (8.83/10), followed by Hydrogen (8.81), Argon (8.80), Opus (8.71), and Haiku (7.47). The first three are separated by only 0.027 points; all four leading drafts span only 0.117. Each judge chose a different winner. This is a close, judge-dependent screen, not a clear general model winner. All three put Haiku fifth.

## Individual scores and ranks

Each cell is score out of 10 (rank). Original scores are preserved.

| Mean order | Model / effort | Sol high judge | Opus medium judge | Fable medium judge | Mean /10 | Mean rank |
|---:|---|---:|---:|---:|---:|---:|
| 1 | GPT 6.1 Sol high | 9.31 (#1) | 8.62 (#4) | 8.56 (#3) | 8.83 | 2.67 |
| 2 | Gemini 4 Hydrogen high | 9.04 (#3) | 8.68 (#3) | 8.71 (#1) | 8.81 | 2.33 |
| 3 | Gemini 4 Argon high | 8.98 (#4) | 8.87 (#1) | 8.56 (#2) | 8.80 | 2.33 |
| 4 | Opus 5.5 medium | 9.04 (#2) | 8.72 (#2) | 8.38 (#4) | 8.71 | 2.67 |
| 5 | Haiku 5.5 xhigh | 8.00 (#5) | 7.58 (#5) | 6.83 (#5) | 7.47 | 5.00 |

Sol judge: **Sol > Opus > Hydrogen > Argon > Haiku**. Opus judge: **Argon > Opus > Hydrogen > Sol > Haiku**. Fable judge: **Hydrogen > Argon > Sol > Opus > Haiku**.

Mean rank favors the two Gemini drafts (both 2.33) over Sol and Opus (both 2.67), while the predeclared mean-score rule puts Sol narrowly first. That disagreement between aggregation methods is another reason not to overinterpret the ordering.

## What the judges found

- **Sol:** all three judges gave it the best English-prose score. Strong readability and subject resolution. Some neutralization of Balleroy’s speech register and compression of repeated wording. Judges disagreed on the importance of its “beloved—the man she loved” phrasing and “allow” versus “forgive.”
- **Hydrogen:** fluent and distinct character voices; Fable’s winner. Small additions such as “most precious,” “without anchor,” and “flanks by the wings” drew fidelity deductions. Its bare “Dragon” self-name was treated as a defensible nonhuman voice choice.
- **Argon:** Opus judge’s winner. Strong confession, repeated wording and forgiveness motif. Local overstatements include “so hard the shockwave tore through” and “burned to ash,” where the source concerns propagating impact and igniting. Following context preserves the broad technique and danger.
- **Opus:** highest average fidelity component (9.03/10). Close preservation of clauses, qualifications and repeated wording. Its repeated untranslated “ccha” speech particle and calqued syntax reduced English scores, particularly for Fable.
- **Haiku:** all three judges identified an emotionally important subject reversal: it says Madelyn tells Balleroy that **she** left behind something great, where the context concerns what **he** left in her. It also describes both reunion participants as corpses and changes Vincent already holding the sword into being about to grasp it. All scenes are present; this is lower reliability of an actual complete translation, not a refusal score.

## Source-grounded verification and disagreement

The coordinator checked potentially decisive allegations against surrounding Japanese and candidate paragraphs after scoring, without sending feedback or changing scores. The Haiku subject reversal, plural “corpses,” and sword-action shift are supported by the local context. Moguro’s protest that the rider and dragon are not the only two present is also obscured in Haiku’s “Balloi and you two, only, different.”

Several other judgments remain interpretive. 許す supports both allow and forgive; preserving the chapter-title echo is a stylistic and thematic advantage, not proof that “allow” is wrong. 良人――想い人 carries marked relational phrasing, but does not establish a legal marriage in this packet. Opus judge penalized lost husband-like wording more strongly than Sol judge. A shift from Balleroy striking/patting the wing to the dragon’s wings beating is small and was treated with different levels of certainty by judges. The distinction matters because the leading drafts are close.

The Opus judge cited Haiku’s Chisha pronoun and Selene spelling as defects; the other judges withheld gender/series-term penalties that the packet alone could not establish. No glossary was provided, and the protocol excludes romanization-only semantic penalties. These remain visible in the original report but are not asserted here as independently established meaning errors.

## Design and provenance

- Source: Arc 8 chapter 69, 第八章６９『許そう』, 7,374 Unicode characters including title/whitespace; 182 paragraph blocks, four scenes. Selected before generation as a short normal-length numbered chapter, excluding the two unusually short local outliers, chapters 7 and 60. The immutable local raw exactly matched live Syosetu episode 688 at verification.
- All writers received the same minimal translation instructions and complete Japanese source, without a glossary, reference translation, production coaching, browsing, repairs, or reviewer feedback. Agent harnesses could read the frozen prompt and save the answer; Gemini used the native chat app.
- All council members were fresh sessions. Each read the full source and all five candidates under fixed anonymous A–E labels in a different frozen shuffled order. Author/model identities and the key were withheld. No judge saw other judgments or coordinator findings. This is author-blinded judging; the coordinator necessarily knew the key.
- Weights fixed before judging: fidelity 60%, natural literary English 20%, voice/register 10%, completeness/structure 10%. Mean overall score is the aggregate, with mean rank reported separately. Scores may tie; each judge supplied unique ranks and tie-break explanations.
- Frozen drafts were copied byte-for-byte into blind packets. Gemini responses were copied through the native app’s response-copy control into an unsent composer for text capture; only a final newline was added. No prose normalization or editing.
- Every judge confirmed reading the whole source and all five complete translations. Checks passed for all score ranges, rank permutations, weighted arithmetic, frozen candidate/packet hashes and exact packet-copy identity.

## Deviations and limits

1. **Haiku fresh retry, explicitly requested by the user:** its first session refused the supplied full-chapter translation. A new session received the same prompt with a supplied-text transformation clarification. No unverified author-license claim was made. The complete retry is scored; the original refusal is retained separately. Haiku therefore had a different preamble and a second session, which limits strict identical-prompt comparison.
2. **Gemini attribution issue:** an initial Argon-selected temporary-chat attempt displayed Hydrogen while generating. Its text was preserved privately and excluded for attribution uncertainty, without assessing quality. A fresh standard-chat attempt used the identical prompt and was predesignated for scoring. It too transiently displayed Hydrogen during generation but restored Argon High at completion; the completed model menu explicitly selected 4 Argon / High, matching the pre-send setting. Attribution is supported by the visible app configuration, not a server attestation. The standard/temporary chat difference and possible app personalization remain interface confounds.
3. **Sample size:** one chapter, one scored draft per model, no fresh repeats. Three judges are not three independent chapter samples. Model-family judgment, prior source familiarity and subjective literary preferences remain possible biases. No statistical significance, universal model ranking or production workflow adoption is claimed.

## Artifacts

- [Interactive comparison chart](comparison.html)

- [Frozen protocol](PROTOCOL.md)
- [Exact common writer prompt](writer-prompt.txt)
- [Haiku revised prompt](haiku-retry-prompt.txt)
- [Source verification](source-verification.json)
- [All structured results](results.json)
- [Score CSV](scores.csv)
- [Context verification notes](private/context-verification.md)
- [Blind key and candidate hashes](private/candidate-manifest.json)
- [Sol high original blinded report](judges/slot-1/report.md) · [scores](judges/slot-1/scores.json)
- [Opus medium original blinded report](judges/slot-2/report.md) · [scores](judges/slot-2/scores.json)
- [Fable medium original blinded report](judges/slot-3/report.md) · [scores](judges/slot-3/scores.json)
- [GPT 6.1 Sol high complete translation](writers/sol-high.md) (blind C)
- [Gemini 4 Hydrogen high complete translation](writers/gemini-hydrogen-high.md) (blind D)
- [Gemini 4 Argon high complete translation](writers/gemini-argon-high.md) (blind E)
- [Opus 5.5 medium complete translation](writers/opus-medium.md) (blind A)
- [Haiku 5.5 xhigh complete translation](writers/haiku-xhigh.md) (blind B)

All work remains in the evaluation run. No raws, accepted production finals, acceptance records or production policies were changed.

Full account-wide app accessibility snapshots remain local. [Selection-only excerpts](gemini-ui-selection-excerpts.txt) retain model/effort controls and original snapshot hashes without unrelated chat titles. [Evidence hashes](evidence-manifest.json) record both original and archived bytes; only this report’s local file links were made portable.
