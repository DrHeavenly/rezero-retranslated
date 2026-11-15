# Arc 8 Chapters 1–7 — completed production run

Fresh translations of Chapters 1–7 are accepted. Each received a separate fresh bilingual review against its complete Japanese source and passed the mechanical checks. The run stopped at Chapter 7 as explicitly requested. Chapter 8 was not dispatched.

| Chapter | Accepted English | Source body units | Applied reviewer corrections |
|---:|---|---:|---:|
| 1 | [English](../../../../final_chapters/arc_8/arc08_ch001_final.md) · [receipt](../../../../final_chapters/arc_8/arc08_ch001_final.md.acceptance.json) | 204 | 3 |
| 2 | [English](../../../../final_chapters/arc_8/arc08_ch002_final.md) · [receipt](../../../../final_chapters/arc_8/arc08_ch002_final.md.acceptance.json) | 261 | 0 |
| 3 | [English](../../../../final_chapters/arc_8/arc08_ch003_final.md) · [receipt](../../../../final_chapters/arc_8/arc08_ch003_final.md.acceptance.json) | 274 | 1 |
| 4 | [English](../../../../final_chapters/arc_8/arc08_ch004_final.md) · [receipt](../../../../final_chapters/arc_8/arc08_ch004_final.md.acceptance.json) | 216 | 2 |
| 5 | [English](../../../../final_chapters/arc_8/arc08_ch005_final.md) · [receipt](../../../../final_chapters/arc_8/arc08_ch005_final.md.acceptance.json) | 407 | 1 |
| 6 | [English](../../../../final_chapters/arc_8/arc08_ch006_final.md) · [receipt](../../../../final_chapters/arc_8/arc08_ch006_final.md.acceptance.json) | 297 | 3 |
| 7 | [English](../../../../final_chapters/arc_8/arc08_ch007_final.md) · [receipt](../../../../final_chapters/arc_8/arc08_ch007_final.md.acceptance.json) | 7 | 1 |

## Process and provenance

- Chapter 1 began in Gemini Spark. Its folder write/list/command tools returned CLIENT_TIMEOUT, so the completed draft and exact correction patches were recovered from its responses. Its independent review used a fresh temporary Chat.
- Chapters 2–7 used separate fresh temporary Gemini Chat sessions for every writer and reviewer. Hydrogen High was visibly selected and full input equality was verified. Structured JSON transport preserved Markdown and kept chapter prose out of the Codex coordinator’s context.
- The coordinator validated exact patch preconditions, performed local checks, and recorded the identified workers’ reported completion scopes on their behalf. The workers did not claim to execute CLI tools. Only tools/translation.py accept wrote canonical finals and acceptance receipts.
- Underlying server model IDs were not independently exposed. App selection is the model attribution; original model self-identifications (including unknown or gemini-3.1-pro) remain in the worker responses. Spark’s Chapter 1 effort was requested as high but was not exposed in Task mode.
- An existing historical-rank reference was clarified within its stated scope after Chapter 3’s reviewer caught its misuse. Chapters 1–2 were checked for that pattern; none was found. No shared glossary or production policy was changed.
- Chapter 6’s reviewer proposed a wordless-beat form already present in the draft. The exact-text check caught its incorrect old-text citation; the already-correct source-matching beat was retained, and the other three corrections were applied.
- The unusually short Chapter 7 source was compared with its live Syosetu episode and matched exactly. The immutable local source was used in full.

## Final verification

All seven acceptance predicates pass. Final files match reviewed candidates and receipts; writer/reviewer identities are distinct; worker hash records match the saved files; Japanese source hashes are unchanged; unresolved material issues are zero. All seven original saved English versions are preserved in hash-verified backups. The 43 instrument tests pass.

Chapters 8–74 have preparation packets only. No writer/reviewer task or English draft was started for them. Both local coordination controls enforce the requested Chapter 7 boundary.

- [Final validation](../../../../translations/batches/arc08-spark-20261114/final-validation.json)
- [Original backup verification](../../../../translations/batches/arc08-spark-20261114/original-backup-verification.json)
- [Source-length verification](../../../../translations/batches/arc08-spark-20261114/short-source-verification.json)
- [Batch status and run paths](../../../../translations/batches/arc08-spark-20261114/batch.json)

## Durable evidence snapshots

- Chapter 1: [writer handoff](evidence/arc08-ch001-spark-20261114/writer.json), [reviewer handoff](evidence/arc08-ch001-spark-20261114/reviewer.json), [checks](evidence/arc08-ch001-spark-20261114/checks.json). Complete frozen inputs, exact responses and candidates are alongside them.
- Chapter 2: [writer handoff](evidence/arc08-ch002-chat-20261114/writer.json), [reviewer handoff](evidence/arc08-ch002-chat-20261114/reviewer.json), [checks](evidence/arc08-ch002-chat-20261114/checks.json). Complete frozen inputs, exact responses and candidates are alongside them.
- Chapter 3: [writer handoff](evidence/arc08-ch003-chat-20261114/writer.json), [reviewer handoff](evidence/arc08-ch003-chat-20261114/reviewer.json), [checks](evidence/arc08-ch003-chat-20261114/checks.json). Complete frozen inputs, exact responses and candidates are alongside them.
- Chapter 4: [writer handoff](evidence/arc08-ch004-chat-20261114/writer.json), [reviewer handoff](evidence/arc08-ch004-chat-20261114/reviewer.json), [checks](evidence/arc08-ch004-chat-20261114/checks.json). Complete frozen inputs, exact responses and candidates are alongside them.
- Chapter 5: [writer handoff](evidence/arc08-ch005-chat-20261114/writer.json), [reviewer handoff](evidence/arc08-ch005-chat-20261114/reviewer.json), [checks](evidence/arc08-ch005-chat-20261114/checks.json). Complete frozen inputs, exact responses and candidates are alongside them.
- Chapter 6: [writer handoff](evidence/arc08-ch006-chat-20261114/writer.json), [reviewer handoff](evidence/arc08-ch006-chat-20261114/reviewer.json), [checks](evidence/arc08-ch006-chat-20261114/checks.json). Complete frozen inputs, exact responses and candidates are alongside them.
- Chapter 7: [writer handoff](evidence/arc08-ch007-chat-20261114/writer.json), [reviewer handoff](evidence/arc08-ch007-chat-20261114/reviewer.json), [checks](evidence/arc08-ch007-chat-20261114/checks.json). Complete frozen inputs, exact responses and candidates are alongside them.

[Evidence file hashes](evidence-manifest.json). Generated working runs and unused preparation packets remain local under the existing ignore rules.
