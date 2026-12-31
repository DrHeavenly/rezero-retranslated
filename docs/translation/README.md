# Japanese → English

Each source goes through **prepare → translate → independent source review → check → accept**.

The writer reads [Translate](01_translating.md), [Output](output.md), the source and the references prepared for it. A fresh reviewer reads [Check against the Japanese](02_revising.md), the same output profile and references, the source and the draft. Neither reads the rest of the documentation. The coordinating session follows [the shared protocol](workflow.md) and uses `tools/translation.py`; [Commands](04_instruments.md) covers its use, repairs and the final pass.

## Default models

Run each role as its own fresh session. The reviewer is never the session that wrote the chapter.

- **Writer:** GPT-6.3 Astra, low reasoning effort. It ranked first in the [December 22 first-draft study](../../evals/studies/2026-12-22-arc09-new-models/REPORT.md). Its drafts tend to drop forms of address (such as Petra's 姉様), so reviewers should watch for that.
- **Reviewer:** GPT-6.2 Sol, high reasoning effort, or Claude Opus 5.6, low effort, with the diligence paragraph from [Commands](04_instruments.md) in its instructions. Astra is not used for review; see the [reviewer check](../../evals/studies/2026-12-22-final-review-astra-opus/REPORT.md).

## References

Canonical spellings and voice choices are in `GLOSSARY.md`, `REZERO_KNOWLEDGE_BASE.md` and `glossary/`. Preparation selects the whole records relevant to a source (`tools/references.py`); anything else is looked up specifically. [Reference ownership](05_style_sheet.md) explains what goes where.

## Acceptance

Only `accept` writes a final and the acceptance receipt beside it. The site and the status tools publish a final only when its bytes match a current receipt, so a later prose edit makes it stale until it is reviewed and accepted again. Revoking a receipt is explicit; glossary changes don't unpublish anything.

Most of Arc 7 was reviewed before receipts existed. `docs/publication-exceptions.json` pins those chapters' exact source and English bytes so the site can publish them.
