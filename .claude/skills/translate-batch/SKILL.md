---
name: translate-batch
description: Translate a chapter range or multiple Japanese sources using fresh writers/reviewers and the shared acceptance protocol.
---

# Many sources

Follow [the shared protocol](../../../docs/translation/workflow.md) for every source. Resolve the range with `tools/batch_status.py`; skip only accepted bytes, not an existing stale draft/final. Include every requested A/B variant and IF part; extras require an explicit request.

Keep chapter prose out of the coordinator's context. Dispatch one writer per complete chapter up to available concurrency, then a fresh reviewer per draft, on the [default models](../../../docs/translation/README.md). Reviewers must not be their chapter's writer. Use the same role/output profiles and scoped references as single-source work.

At each wave, settle shared proposals, repair affected candidates and accept matching checked bytes before dispatching further work. Catch systematic defects early. No fixed per-prompt chapter cap; schedule for actual capacity and use generated status to resume. A long source needs segmentation only when actual model/output limits require it; finish with complete source review.

Report accepted identities/counts and unresolved exceptions. Do not return prose, invent attestations or regenerate whole chapters for formatting errors.
