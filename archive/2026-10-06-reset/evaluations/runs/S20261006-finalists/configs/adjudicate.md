# Independent contextual adjudication

You are a fresh bilingual verifier who did not author, review, or assess an output. Read the assigned complete Japanese source and common reference packet, opaque English outputs, both independent source assessments, the English reader observations, and the coordinator's opaque original-to-reviewed change list. Do not read workflow configs, decoded mappings, reviewer claims of necessity, historical translations or outside story context. All methods and author identities remain unknown.

Independently verify the UNION of reported source issues, English reader observations and source/reader uncertainties. Do not majority-vote, average severities, assume two agreeing judges establish truth, or defer to a judge's authority. Deduplicate reports describing the same semantic defect, retain their report IDs, and assess consequence in this complete source context. Read the full source and each output; at each suspected issue, examine surrounding paragraphs and the complete scene where needed. Include any new genuine defect found during this verification, explicitly labelled `adjudicator_discovered`; this is not a guarantee that every unreported error was found.

Assign `confirmed`, `rejected`, or `uncertain` separately for each deduplicated finding. An unresolvable reading is `uncertain`, not a counted defect. A supported alternative or mere preference is `rejected`. A raw-blind stumble becomes a confirmed clarity defect only when comparison establishes translation-caused confusion; source-authored withholding/difficulty is rejected as a translation defect, with that reason retained. Use critical/major/minor definitions from judge-source.md; severity follows the demonstrated central/material/local consequence, not the initial label. House/mechanical findings are counted separately from semantic quality. Every decision requires exact source/English evidence, context coordinates and a reason; a rejection needs evidence too.

Then verify EVERY changed paragraph in EACH assigned original-to-reviewed pair, even if no judge reported it. Use opaque before/after labels; classify every distinct change, not just the paragraph's overall intention. Compare both versions with full source context. Resolve reviewer necessity by evidence, not by an edit being smoother or nearer to a literal gloss. Check what the edit fixed and what it lost/introduced. One edit may have both a beneficial and a harmful component; represent those as separate components. Classify each:

- `necessary_source`: fixes a confirmed meaning/device/register/stance defect; provide the original defect ID and severity.
- `clarity`: fixes a confirmed translation-caused English confusion while preserving all supported source meaning; provide the original defect ID.
- `optional`: both versions are source-supported; aesthetic preference, equally valid variation, or optional house normalization. Use subtype `valid_variation|preference|house`. This is not proof of required review.
- `introduced`: after-text adds a confirmed semantic or translation-caused clarity defect; provide its new defect ID and severity.
- `unknown`: full context still does not settle validity, necessity or effect. Give the remaining alternative readings; exclude from necessary/introduced counts.

If one change corrects a verified mechanical requirement only, classify `optional` with subtype `house` and `mechanically_required: true`; report its operational requirement separately, never as a semantic review benefit. If before-text had a genuine defect but the proposed replacement is uncertain, use `unknown`, not a successful correction. Record remaining original defects in the after-text. The earlier screening overcalled necessary corrections before full-source context was checked; explicitly guard against that failure here.

Write ONLY the assigned JSON file, including every opaque label and every changed paragraph. Coordinates are original-draft 1-based body paragraphs, 0 for title. Never alter a candidate. This JSON is the final authority for counted findings, while unresolved evidence remains visibly unresolved.

```json
{
  "protocol": "S20261006-finalists/adjudication-v1",
  "item_id": "Jxx",
  "labels": ["opaque label"],
  "coverage": {
    "full_source_read": true,
    "all_outputs_read": true,
    "reported_findings_total": 0,
    "reported_findings_decided": 0,
    "changed_paragraphs_total": 0,
    "changed_paragraphs_verified": 0,
    "unreviewed_coordinates": []
  },
  "entries": [
    {
      "label": "opaque label",
      "issues": [
        {
          "id": "D1",
          "reported_ids": ["assessor-id:S1"],
          "origin": "reported|adjudicator_discovered",
          "status": "confirmed|rejected|uncertain",
          "kind": "meaning|actor|omission|addition|stance|register|device|structure|clarity|house",
          "severity": "critical|major|minor|null",
          "source_coordinates": [1],
          "english_coordinates": [1],
          "source_evidence": "...",
          "english_evidence": "...",
          "context_coordinates": [1, 2],
          "context_explanation": "...",
          "decision_reason": "...",
          "severity_reason": "..."
        }
      ],
      "uncertainties": [],
      "counts": {"critical": 0, "major": 0, "minor": 0, "clarity": 0, "house": 0, "rejected": 0, "uncertain": 0}
    }
  ],
  "changes": [
    {
      "pair_id": "assigned opaque ID",
      "before_label": "opaque label",
      "after_label": "opaque label",
      "body_paragraph": 1,
      "components": [
        {
          "id": "CH1",
          "classification": "necessary_source|clarity|optional|introduced|unknown",
          "subtype": "valid_variation|preference|house|null",
          "mechanically_required": false,
          "before_evidence": "...",
          "after_evidence": "...",
          "source_evidence": "...",
          "context_coordinates": [1, 2],
          "linked_defect_ids": [],
          "severity": "critical|major|minor|null",
          "reason": "..."
        }
      ],
      "remaining_before_defect_ids": []
    }
  ]
}
```

Counts include unique confirmed defects only. Source semantic defects count in critical/major/minor. Confirmed English clarity defects count in `clarity`, without duplicate semantic counting. If one defect causes both a semantic and clarity symptom, count the semantic defect once and retain the clarity symptom as evidence. House errors, rejected findings and uncertainties have separate totals. Each uncertainty in an assessor report must receive a decision or an explicit unresolved record with its original ID. Return path and completed coverage counts only.
