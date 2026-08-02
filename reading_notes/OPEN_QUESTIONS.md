# Open questions the reading build could not settle

Things that need a **person's ruling**, not more reading. Collected during the `reading_notes/`
build so they are not lost in 86 span files. Spoiler-bearing — do not quote to the user in chat.

Each item says what is disputed, what the evidence is on each side, and who should decide.
When one is settled, record the ruling in `GLOSSARY.md` (or the relevant per-arc glossary) and
strike it here with a pointer.

---

## 1. The death ledger — source-side, not a notes error

**Status: diagnosed, needs a project policy.** Independently flagged from Arcs 4, 5, 6 and 7.

- Arc 6's sub-tallies all reconcile with the on-page deaths and each is confirmed twice in-text.
  Several readers went wrong because **two of the counters are separate counters, not one running
  total** (`digest_arc_06.md`).
- The genuine inconsistencies are: Arc 6's late grand total, which no addition the text supports
  will produce, and which collides with the ledger carried in from Arc 4; and `digest_arc_04.md`
  item 13, where the stated running total exceeds the derivable one by one.
- Arc 7's total is **underivable by design** — the raw states one loose figure early, then stops
  counting (`digest_arc_07.md`).
- One real notes error existed and is fixed: the Arc 6 ch040 burial is not a death (corrected in
  `_segments/arc_06_s06.md`, verified against ch041 l.5–15).

**Decision needed:** whether translated chapters print the raw's own number wherever the raw
prints one (the distiller's recommendation), or whether the project keeps a reconciled ledger and
accepts divergence from the source. Affects any chapter that states a count.

## 2. ~~Chisha Gold's death — two segments disagree~~ — RESOLVED, and the question was malformed

**Status: struck. It was never a real dispute; this entry conflated two characters.**

Adjudicated by the Arc 8 distiller, which had read all of Arc 8: `_segments/arc_07_s17.md` and
`digest_arc_07.md` are **right** — the death is landed on-page. Evidence: three independent flat
narration statements in Arc 8 (two omniscient, one inside a third party's interior) plus a
first-person statement by the character with most reason to know; all cited by line in
`digest_arc_08.md`. The one hedge (arc08 ch011 l.559 「命を落としたと思われる」) is POV-scoped — it
sits inside the viewpoint of the one character who could not know first-hand, so it reports that
character's epistemic position, not the narration's.

**The orchestrator (this file) caused the confusion.** `_segments/arc_08_s02.md`'s "belief-only,
with an explicit in-raw correction in ch008–014" finding is real and correctly observed, but it is
about a **different Arc 7 death** — another character reported as one person's belief and
corrected in the subject's own mouth in Arc 8. s02 never made that claim about Chisha; this entry
merged the two names when it was written.

**Lesson worth keeping:** when a segment reports a conflict, carry the segment's own referent
verbatim. Paraphrasing a "character X is/isn't dead" finding across two reports is exactly where
names get swapped.

## 2a. The Theresia interval — a local source contradiction, not an arc-vs-arc one

**Status: escalated.** Originally logged (via `digest_arc_05.md` cross-arc item A) as a numeric
interval two arcs state differently, i.e. something a translator might settle by preferring one
arc. `_segments/arc_09_s04.md` shows the two figures **inside a single chapter, 328 lines apart**.

**Consequence:** it cannot be resolved by choosing an arc, because the source disagrees with
itself locally. Same shape as the death-ledger finding (§1): the honest options are to print what
the raw prints at each site and let the discrepancy stand, or to pick one figure project-wide and
knowingly diverge from the source at the other. Recorded as a `raw note`, not corrected.

## 2b. The three KB defects — RESOLVED 2026-08-02, KB edited

All three items the build charged against `REZERO_KNOWLEDGE_BASE.md` are fixed in place, each
verified by full census first:

- **KB l.20 (the Arc 10 leak, `digest_arc_10.md` group 0 #1):** the entry asserted as fact what
  the raw keeps as an unproven 疑惑 (arc10 ch003 l.305–339, ch005 l.159–207). Now hedged, with the
  cites and a "never state it as fact" instruction in the entry itself.
- **The wrong-character epithet** (flagged from Arc 8 on, census-confirmed in `arc_09_s01`): the KB
  gave one epithet to two characters; all 64 corpus uses belong to one of them, zero ever adjacent
  to the other, whose real epithet has its own 43 uses. Removed from the wrong line, kept on the
  right one, with a do-not-restore note.
- **KB l.47 vs `glossary/if_routes.md` l.9/l.37** (`arc_09_s05` item 5): not a real collision —
  two similar titles, 魔人 (7 uses) vs 魔女 (125 uses), belong to two different characters, and the
  IF glossary already said so. The KB entry now distinguishes them explicitly; both files stand
  as written. The two-way redaction hazard (§5a) is untouched and still applies.

Neither glossary file needed changes; both errors were KB-only (grep-verified).

## 3. Glossary-file vs glossary-file collisions

**Status: reported, needs adjudication.** A class that first appeared in Arc 7 and grew in Arc 8:
the same term settled two different ways in two different files, so a translator must currently
choose per occurrence. `digest_arc_07.md` logs five; `_segments/arc_08_s01.md` adds an epithet
assigned to two different beings, and a rank system with three competing settled English forms
across three files.

**Decision needed:** one ruling per collision, and a policy on which file wins by default.

**One is now decidable rather than merely reported:** the 一将/二将 rank collision across three
files. `GLOSSARY.md:27` calls it a "historical rank system", but Arc 9 dates it to the present day
with named sitting holders (`digest_arc_09.md`), so it resolves in favour of the two files that
agree against that entry.

## 3a. Occurrence counts in the notes may be understated — re-run before relying on one

**Status: MEASURED AND BOUNDED — but NOT one-directional.** Two independent re-verification passes:
the Arc 10 distiller re-ran **30** censuses (**7 wrong**), the IF distiller **47** (**4 wrong**),
the side-stories distiller found **3 more**. Roughly a quarter of counted claims are off.

**Correction to an earlier version of this entry:** it claimed the error runs "too low, never too
high". That is false. `digest_side_stories.md` found three counts in the notes that are **high**
(119→111, "~20"→15 of 16, 806→800), and the IF pass found one claim of a corpus hapax that is
really 36 occurrences. **Errors run both ways, so an unverified count cannot be assumed to err
safely in either direction.** The Arc 10 sample happened to be all understated: (e.g. 25→27, "four files"→6 files/14
occurrences, a claimed hapax that has 5 occurrences, a term claimed exclusive to one arc that also
appears three arcs earlier). So the defect is real, one-directional, and runs at roughly a quarter
of counted claims — enough to re-verify any count that carries a ruling, not enough to distrust
the notes generally. Original finding below. `_segments/arc_10_s02.md` first measured a voice
tic at **17** corpus occurrences; a full census returned **140 across 36 files**. The first number
came from a truncated grep (default result caps / `head`), not a full count. The reader caught it,
re-ran, and *inverted its own finding* — the glossary was right about the tic and wrong only about
where it stops.

Many segments cite corpus-wide counts as the evidence for a ruling ("N occurrences, all belong to
X", "one deviation in 67", "settled at all N occurrences"). Capped greps understate; eyeballed or
remembered figures can overstate. Either way the ruling built on top is unsafe.

**Worked example of the cost** — `if_routes.md` put a name on the main line's import-ban list as an
IF-only item. Full census: **36 occurrences, 34 of them in one main-line Arc 7 chapter** that names
it openly six times. An undercount had produced a rule forbidding a term the main line uses freely
(`digest_if_routes.md` §3.1).

**Action:** before any ruling that turns on a count, re-run the census with an explicit full count
(`grep -ro … | wc -l` and a file list), not a previewed grep. Counts already double-checked this
way and safe: the 制御搭/制御塔 census in `README.md`, the unindented-first-line census (266/757),
and the glossary Japanese-coverage table in §6a below.

## 3b. `glossary/if_routes.md` is mostly a main-line glossary — QUANTIFIED

**Status: answered, ready to act on.** From Arc 7 onward every arc reported the same thing: terms
logged as "missing" turned out to be settled in `glossary/if_routes.md` but scoped to an IF route,
so main-line readers treat them as out of scope. `reading_notes/if_routes.md` settles it by going
entry by entry:

- **27 of ~40 entries are main-line terms**, not IF-specific — **11 of them spine vocabulary for
  Arcs 7–9**. A 30-row table with corpus counts is in `if_routes.md`.
- The remaining ~13 are confirmed genuinely route-specific and should stay scoped.

**Action:** promote the 27 out of the IF file (or re-scope them in place) before the Arc 8/9/10
glossaries are written, otherwise those files will re-settle terms that already have rulings.

Related, same file: a **global voice note in `GLOSSARY.md` is sourced from one IF route** — its two
signature items occur once and three times in the corpus. Three arc digests independently flagged
them as missing and were right; the note is misfiled rather than wrong. (Corrected by
`digest_if_routes.md`: it is *not* true that they never appear in the main line — one occurs twice
in Arc 8, in a different character's mouth. That is what makes it misfiled rather than unsupported.)

**Counter-example that proves §3a's cost.** `if_routes.md` listed a name as an IF-only item on the
main line's import-ban list. A full census returns **36 occurrences across 2 files, 34 of them in
one main-line Arc 7 chapter that names it on the page six times** — it is main-line canon.
`digest_if_routes.md` §3.1 removes it from the ban and moves it to the main-line worklist. An
undercount had produced a rule forbidding translators from using a term the main line uses openly.

## 4. Systematic citation drift in the glossaries

**Status: mechanical, ready to fix in one sweep.** The glossaries were largely written from render
work on later chapters, so entries cite where a term was **settled**, not where it first
**appears** — sometimes off by a whole arc, in two cases by ~90 and ~350 chapters. Every arc
digest from 5 onward carries a "cite corrections" group with the true first cites.

**Not a ruling — just needs doing**, ideally after all arcs are read so it happens once.

## 5. Blanket rules that are really speaker-scoped

**Status: reported.** Entries phrased "at every occurrence" / "always render X as Y" that other
speakers break — a form of address settled as one character's word that others also use, a voice
tag written for declaratives that meets interrogatives, an accent rule written for short lines
that meets a full scene. The fix is **rescoping the rule, not changing the rendering**.
`digest_arc_06.md` warns that "at all N occurrences" phrasings will keep breaking as later arcs
add cites and suggests dropping the counts entirely.

## 5a. Glossary entries that leak what the raw withholds — highest severity

**Status: at least one confirmed, needs a sweep.** Distinct from the scoping problems below,
because following the entry actively damages the text rather than making it inconsistent.

`_segments/arc_08_s09.md` found a settled spell entry whose gloss **names the caster the raw
deliberately leaves unnamed**. A translator applying it would resolve an intentional omission.
Two related defects in the same family: one entry names a specific caster in its gloss when a
different character casts it repeatedly later, and one glosses a spell by a shape it does not have
in its later appearances.

**Action:** sweep every glossary entry for glosses that supply identity, agency or outcome the
source withholds at that point, and rewrite them as descriptions rather than identifications.
The arc digests' "reveals — seeded, still withheld" sections are the checklist for what must stay
unsupplied.

## 6a. `GLOSSARY.md` entries mostly lack the Japanese term — inflating every "missing" count

**Status: measured, mechanical, should be fixed before the glossary pass.**

Entry lines containing the Japanese source term:

| file | entry lines | contain Japanese |
| --- | --- | --- |
| `GLOSSARY.md` | 77 | 25 (32%) |
| `glossary/arc_6.md` | 54 | 49 (90%) |
| `glossary/arc_7.md` | 44 | 43 (97%) |
| `glossary/if_routes.md` | 40 | 23 (57%) |

Readers grep a raw's Japanese term against the glossaries to decide whether it is settled. Against
`GLOSSARY.md` that mostly **fails even when the term is settled**, so the term is logged as
"missing entirely." Confirmed instance: `_segments/arc_07_s17.md` reported the Vollachia arc's two
most load-bearing institutional terms as unsettled anywhere; both are in fact settled in
`GLOSSARY.md` — one filed under Arc 8, one under Arc 9 — and a third name it flagged is settled
too (`_segments/arc_08_s04.md` caught this). The real defect there is entry **scope and filing**,
not absence.

**Consequence: the "missing entirely" counts in every arc digest are inflated by an unknown
amount and must be re-checked against the Japanese before anyone acts on them.** Adding the
Japanese headword to each `GLOSSARY.md` entry fixes the whole class at once.

## 6. Terms with no entry anywhere

**Status: reported, large.** Arc 7's biggest debt is absence rather than conflict, and several
arrive as **sets that need one joint ruling** rather than piecemeal decisions: the 亜人 species
names, an epithet list supplied as one unbroken run, the six paired Ｂ-chapter titles (whose
pairing is the reader's only signal of which front a chapter belongs to), and the seat/rank
systems. Also: the two most load-bearing institutional terms of the Vollachia arc, and one
character with 1000+ corpus occurrences who has **no voice note in any glossary file**.

## 7. Smaller, already-evidenced

- **CLOSABLE NOW — `GLOSSARY.md:44` Petra's age.** The entry's voice note describes her as
  fourteen. The raw passage that mentions fourteen (arc07_ch005 l.137) attaches it to Garfiel and
  describes Petra separately as still childlike. Independently reported by the Arc 6 and Arc 7
  digests; `_segments/arc_09_s05.md` item 36 then supplied a later cite showing the raw is
  internally consistent across three arcs, so **the error is in the glossary, not the source**.
  The register advice in the entry is sound — only the number is wrong. Fix the number, keep the
  note. **Third independent report, and `digest_arc_09.md` supplies the decisive forward-dated
  cite** (arc09 ch032 l.163) showing the raw is internally consistent across Arcs 6, 7 and 9 and
  the glossary simply misdates the note by an arc. A separate defect in the same entry: its
  register clause is written from her maid scenes and does not survive Arc 9's largest chapter
  (`_segments/arc_09_s09.md` item 23).
- `GLOSSARY.md` DL-0033 (who holds a particular title) is contradicted by two Arc 6 chapters
  taking opposite sides of the same question — authorial, not editorial.
- `GLOSSARY.md` DL-0035 is correct for Arc 7, but "different viewpoints" should read *different
  locations* (see `BUILD_PLAN.md`).
- An Arc 3 group name is spelled two ways in adjacent chapters (flagged by the Arc 3 distiller).
- A character's gender is deliberately never committed to by the narration; English forces a
  pronoun. Needs a strategy before translation reaches them.
- Arc 7 ch023 treats something as a return and references a prior occasion with **no antecedent
  anywhere in the corpus** (verified by corpus-wide grep). Either it points outside the WN or it
  is an authorial slip. A translator must neither invent a back-reference nor flatten it.
