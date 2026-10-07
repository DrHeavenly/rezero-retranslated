---
name: eval-loop
description: Test translation prompt or workflow changes in isolated evaluation runs before proposing adoption.
---

# Compare workflows

Follow evals/README.md. Prepare with `tools/translation.py prepare <raw> --kind evaluation --run <id>`. Freeze complete sources, profiles and decision rules; use fresh writers/reviewers, blind assessors, fresh repeats and contextual verification of source findings and every changed paragraph. Measure complete workflow use. Count chapters as samples; uncertainty and preference are separate from defects.

Keep runs isolated. They cannot be accepted as production; no candidate is promoted by renaming. Write a proposal and evidence report. Change production rules only when the user explicitly instructs adoption. Do not reuse the retired historical noise floor or pretend same-model judgments establish universal optimality.
