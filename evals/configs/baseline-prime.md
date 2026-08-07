# config overlay — baseline-prime

**No overrides.** Identical to `baseline.md`: follow `TRANSLATING.md` exactly as written.

This is not a second configuration. It is the *same* configuration dispatched a second time,
to fresh subagents, so that run 0 can measure how much two runs of the same rules differ.
That difference is the noise floor, and every later claim in `CHANGELOG.md` is measured
against it.

It exists as a separate file only because the harness keys candidate directories on config
names. Do not edit it to differ from `baseline.md` — if it differs, run 0 measures nothing.
