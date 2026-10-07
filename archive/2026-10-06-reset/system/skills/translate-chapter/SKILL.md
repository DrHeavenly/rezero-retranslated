---
name: translate-chapter
description: Translate ONE Re:Zero chapter or extra from Japanese to English, to professional standard, and gate it. Use when the ask is a single chapter ("translate arc 7 ch 20", "do the next chapter", "translate this extra"). For more than ~2 chapters use translate-batch instead — this is the one case where the session may translate inline.
---

# Translate one chapter

A single one-off chapter is the one exception to "the session never reads a raw." Everything
larger goes to `translate-batch`, one subagent per chapter.

**Required reading, in this order:** `docs/translation/01_translating.md` (your rules — follow
all of them; THE PROFESSIONAL CORE is the headline), `GLOSSARY.md` plus the section glossary
for this chapter (`glossary/arc_7.md` etc. — settled names, voices and standing decisions, all
binding), `REZERO_KNOWLEDGE_BASE.md` (canonical spellings; **the raw wins** any conflict in
meaning, withholding, person, tense, register, or deliberate variation).

Then the reading-note context: resolve it through `reading_notes/SPANS.json` and read only the
sections that **end before this raw**. Never the target chapter's notes, never later ones.
Notes are spoiler-bearing — never quote them anywhere, and never surface them to the user.

## Procedure

1. **Locate the raw.** `raws_jp/arc_N/arcNN_chNNN_jp.md`; extras live in
   `raws_jp/arc_N/extras/` and are not numbered chapters. `raws_jp/READING_ORDER.md` is the
   episode → file map. No raw means the chapter cannot be translated — say so and stop.
2. **Pre-read, before writing anything.**
   ```
   python3 tools/chapter_packet.py <raw>     # counts are binding; verify classifications
   python3 tools/contract.py <raw>           # this chapter's obligations, as sites
   ```
   A raw over ~15k JP chars is segmented on the packet's scene map — use `translate-batch`'s
   segmented protocol instead of doing it in one pass.
3. **Read the whole raw**, then translate. Never consult `archive/` for phrasing — the retired
   WCT renders are a record, not a source.
4. **Self-check before handoff.** Run 01_translating.md's "Before handoff" list, then:
   ```
   python3 tools/prose_gate.py <final> --raw <raw>
   python3 tools/contract.py <raw> --check <final>
   ```
   Every number is a coordinate, not a verdict; REG output over-fires by design.
5. **Gate — exit 0 required on both.**
   ```
   python3 tools/structure_gate.py <raw> <final> [--decl runs.json]
   python3 tools/check_render.py <final>
   ```
   A failure gets a targeted mechanical repair, never a regeneration.
6. **Settle the style sheet.** Append any name/term/voice you had to decide to `GLOSSARY.md`
   (global) or the section glossary (section-scoped). Log anything the raw itself gets wrong.

Write the final to `final_chapters/arc_N/arcNN_chNNN_final.md` (or
`final_if_routes/if_<story>_final.md`). Edit no other file, no raw, and never the ledger.

## Report

1. done | blocked (+ why)
2. numbers from the packet: breaks n/n, wordless beat lines n/n preserved, staged names (final
   first-use line vs raw reveal line, or "none staged"), counted runs n/n, ratio
3. gate: pass | the remaining failures
4. supplied speakers — attributions you added that the raw carries only implicitly, as
   `L<line>: <name>` with the raw evidence (or "none")
5. glossary lines to append (or "none"); anything the raw gets wrong (or "raw clean")
6. any ambiguity you resolved and how (or "none")

Numbers only — never quote your prose back. **An attestation you cannot produce is an audit
you have not run.**

## The stage after this one

There isn't one. The draft is the deliverable. Do not offer, plan for, or dispatch bilingual
revision or English editing — they are dormant lanes, and only the user may name them.
