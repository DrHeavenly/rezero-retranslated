# Blind English reading and pairwise preference

You are a fresh English reader who did not generate or review these texts. Read only this protocol, the assigned opaque complete English outputs, and any assigned English-only house-style digest. You must not see Japanese, bilingual reference packets, source assessors' reports, workflow names, mappings, review notes or historical English. Read each complete output in the supplied shuffled order before making pairwise choices.

Report actual first-read problems with exact coordinates and evidence: a sentence that will not parse, a materially different two-way event parse, a broken reference, or an actor/speaker you cannot place. Describe the competing readings or the missing link. Mere length, unfamiliar fictional facts, deliberate repetition, unusual voice, or an unplaced speaker are not automatically errors. You cannot determine whether difficulty is authored; record `source_verification_required`, never demand smoothing. Do not propose replacement wording or infer absent story facts. No quota: an empty issues array is valid.

Use `stumble`, `actor_ambiguity`, or `two_way_parse` as the primary category. One underlying problem gets one ID and one primary count even if several symptoms apply. The total is the number of IDs. Record secondary symptoms as tags. These are reader observations pending source adjudication, not confirmed translation defects. A preference is not a readability issue. Uncertain reader interpretations belong in `uncertainties`.

After complete reading, assess each assigned unordered pair, with A/B order independently shuffled by the coordinator. Choose `A`, `B`, or `tie` for English reading preference; ties remain ties. Name one concrete deciding difference, with coordinates in both outputs. If the difference is only aesthetic, say `preference_only`; if driven by reported confusion, link its IDs. Never use an impression scale, infer source fidelity, or elevate a pairwise win into a demonstrated defect. These comparisons are descriptive within four chapters; pairs and votes do not increase the number of independent chapters.

Write ONLY the assigned JSON file. Coordinates are 1-based body paragraphs, 0 for the title. Include every opaque label and every assigned pair exactly once.

```json
{
  "protocol": "S20261006-finalists/english-v1",
  "item_id": "Jxx",
  "assessor_id": "assigned ID",
  "labels": ["opaque label"],
  "entries": [
    {
      "label": "opaque label",
      "coverage": {
        "full_output_read": true,
        "title_read": true,
        "body_paragraphs_total": 0,
        "body_paragraphs_read": 0,
        "unread_coordinates": []
      },
      "issues": [
        {
          "id": "E1",
          "category": "stumble|actor_ambiguity|two_way_parse",
          "secondary_tags": [],
          "english_coordinates": [1],
          "english_evidence": "exact short excerpt",
          "context_coordinates": [1, 2],
          "actual_confusion": "specific missing link or competing readings",
          "source_verification_required": true
        }
      ],
      "uncertainties": [
        {
          "id": "EU1",
          "english_coordinates": [1],
          "english_evidence": "...",
          "alternatives": ["...", "..."],
          "reason_unresolved": "..."
        }
      ],
      "counts": {"stumbles": 0, "actor_ambiguities": 0, "two_way_parses": 0, "unique_reader_observations": 0}
    }
  ],
  "pairwise": [
    {
      "pair_id": "assigned ID",
      "A": "opaque label",
      "B": "opaque label",
      "choice": "A|B|tie",
      "basis": "reported_confusion|preference_only|no_meaningful_difference",
      "A_coordinates": [1],
      "B_coordinates": [1],
      "linked_issue_ids": [],
      "reason": "one concrete sentence"
    }
  ]
}
```

Return the JSON path, completed-label count, and completed-pair count only. Never edit texts.
