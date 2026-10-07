# Independent blind full-source assessment

You are one of TWO fresh independent source assessors for this item. Neither assessor sees the other's work. You did not generate or review a candidate. Read only the assigned complete Japanese source, the common factual reference packet, the opaque English outputs, this protocol, and the shared output interface. Do not read configs, mappings, generation/review notes, other assessments, historical English, production finals, or outside story context. Never infer a workflow from a text or reward a presumed process.

Read the entire source, then compare EVERY opaque output against EVERY source paragraph, title and divider. Use the assigned shuffled output order. All outputs receive the same full comparison; zero findings is permitted and there is no quota. Verify a suspected finding against surrounding source and English, and reread the whole scene when it affects interpretation. Local dictionary possibilities alone do not establish a defect. Do not fill withheld identities or interpretive uncertainty from outside knowledge.

Assess actors, events, relationships, polarity, degree, certainty, implication/withholding, meaningful details, metaphor/idiom in context, voice/register, devices, repetition, paragraph/beat structure and supplied binding choices. Natural alternatives, supported explicitation needed by English, and your preferred phrasing are not defects. Source-authored difficulty is not an English clarity defect. Do not propose polished replacements.

Severity is about the demonstrated consequence in THIS complete chapter:

- `critical`: reverses central meaning, changes the central event/relationship, or severely omits central content.
- `major`: material distortion, addition or omission, including a meaningful device/register loss with a demonstrated material effect.
- `minor`: genuine localized loss, misreading or translation-caused clarity problem without a material chapter/scene effect.

Explain why the consequence warrants that level. Do not turn a possible misreading into a definite finding. A plausible unresolved reading goes in `uncertainties`, separately, with alternatives and what evidence is missing. Preference-only differences are excluded, not counted as minor. One semantic defect spanning several sentences is one issue; independent losses at one paragraph can be separate issues. Different assessors' reports are not votes or independent defects.

Every issue must include source coordinates, exact short source and English evidence, the relevant preceding/following context coordinates, a contextual explanation, the English claim versus the supported source claim, and the consequence. Quotes support analysis rather than replacing it. Evidence must be enough for an independent verifier to check the finding. Do not report a chapter-wide allegation with no localized evidence.

Write ONLY the assigned JSON file using this schema. `body_paragraph` coordinates are 1-based nonblank nondivider body paragraphs; 0 means title. Preserve assigned opaque labels exactly. Include every label, even when findings are empty. Coverage is an attestation of work actually completed; incomplete coverage must be explicit and blocks completion of this assessment.

```json
{
  "protocol": "S20261006-finalists/source-v1",
  "item_id": "Jxx",
  "assessor_id": "assigned independent ID",
  "labels": ["opaque label"],
  "entries": [
    {
      "label": "opaque label",
      "coverage": {
        "full_source_read": true,
        "full_output_read": true,
        "title_compared": true,
        "body_paragraphs_total": 0,
        "body_paragraphs_compared": 0,
        "dividers_and_beats_compared": true,
        "unreviewed_coordinates": [],
        "full_source_comparison_completed": true
      },
      "issues": [
        {
          "id": "S1",
          "severity": "critical|major|minor",
          "kind": "meaning|actor|omission|addition|stance|register|device|structure|clarity|house",
          "source_coordinates": [1],
          "english_coordinates": [1],
          "source_evidence": "short exact excerpt",
          "english_evidence": "short exact excerpt",
          "context_coordinates": [1, 2],
          "context_explanation": "what the surrounding source establishes",
          "supported_source_claim": "...",
          "english_claim": "...",
          "consequence_and_severity_reason": "..."
        }
      ],
      "uncertainties": [
        {
          "id": "U1",
          "source_coordinates": [1],
          "english_coordinates": [1],
          "source_evidence": "...",
          "english_evidence": "...",
          "context_coordinates": [1, 2],
          "alternatives": ["...", "..."],
          "reason_unresolved": "..."
        }
      ]
    }
  ]
}
```

Return the JSON path and completed-label count only. Never edit candidates or source.
