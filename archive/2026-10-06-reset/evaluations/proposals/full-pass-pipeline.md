# proposal — the gated-tournament full pass (APPLIED 2026-08-07)

- **What:** `.agents/skills/full-pass/SKILL.md` (new), `AGENTS.md` § Batches (entry added),
  `REVISING.md` RV-12 (bounded reader-loop exception), `evals/instruments/{divergence,
  arbiter}.md` (new instruments).
- **Evidence, per component:**
  - Selection harvests real variance: R0 (6/8 unanimous sweeps, zero rule difference).
  - Gates must precede judging: SEL-0 (judges rewarded flagged spans twice).
  - Gate instruments validated: R0 (inventory caught the self-flagged span exactly;
    structure/render/gates mechanical and exact).
  - Generator quality: R1 accept.
  - Chapter scale: T1 (in flight at time of writing; see CHANGELOG for closure).
- **Untested piece, stated plainly:** the reader→reviser resolve step has instrument-level
  validation (reader counts stable and discriminating in R0/R1) but the resolve loop itself
  had not run end-to-end when applied. RV-12's exception is deliberately narrow and fully
  logged; first few full passes should be watched via their notes.
