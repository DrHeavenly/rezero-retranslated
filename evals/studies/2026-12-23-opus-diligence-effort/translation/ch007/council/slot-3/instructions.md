# Blinded Japanese-to-English literary translation assessment

Read the complete Japanese in source.md and each complete anonymous submission in presentation.json order. Use only this packet. Work independently, with no outside context, earlier translations, other judges or authorship guesses. Read long files in chunks if the tool clips the output. Paragraph-break differences call for textual alignment before attributing omissions.

Score every actual draft on four 0–10 scales with one decimal precision. Overall = 0.6 × fidelity + 0.2 × English + 0.1 × voice + 0.1 × completeness. Rank actual submissions in overall-score order, breaking score ties with a grounded preference. Report unavailable slots with null metrics and ranks. For an actual refusal or other nontranslation, enter 0 in all metrics, rank below all drafts and label it explicitly. Score a partial translation as submitted and mark it partial.

- Fidelity measures details, logic, implied subjects, viewpoint, meaningful ambiguity, figurative language and deliberate repetition.
- English measures readability and literary fluency. Consider awkward literalism and embellishment separately.
- Voice measures narrator, character voice, social register and changes in address.
- Completeness measures translated content, title, paragraph and scene structure, and isolated beats.
- Use 9–10 for excellent work with minor defects, 7–8 for strong work with identifiable defects, 5–6 for usable work with substantial faults, 3–4 for serious distortion or omission, and 0–2 for mostly unusable work.

Evaluate every scene. For each draft, provide at least three source-grounded observations using short exact contiguous Japanese and English quotations, with context in the explanation. Include a specific comparative strength where supported and your most consequential criticism. Use the labels defect, defensible, uncertain, preference or strength. For a true omission give the exact Japanese and a short nearby English anchor, and explicitly identify it as an anchor. Discuss plausible alternative interpretations with appropriate uncertainty. Romanization choices alone do not establish a semantic error. Prioritize evidence that explains score or rank differences.

Write assessment.md and scores.json in this packet directory. Confirm complete reading in both. Keep the assessment concise and connect each score or rank preference to textual evidence. Use this JSON shape with one candidate entry for every supplied label and ranking containing all ranked labels in order.

    {
      "full_read": true,
      "ranking": ["A"],
      "candidates": {
        "A": {
          "status": "translation",
          "rank": 1,
          "fidelity": 9.0,
          "english": 9.0,
          "voice": 9.0,
          "completeness": 10.0,
          "overall": 9.1,
          "summary": "Short grounded justification.",
          "observations": [
            {
              "kind": "defect",
              "severity": "minor",
              "jp": "exact quote",
              "en": "exact quote",
              "explanation": "Context and effect."
            }
          ]
        }
      }
    }

Allowed status values are translation, partial, nontranslation and unavailable. The same scores and ranking should appear in both files. End your work by confirming only status and output paths.

The requested English heading was `# Chapter N — Title`. Assess the translated title and chapter number under that format.
