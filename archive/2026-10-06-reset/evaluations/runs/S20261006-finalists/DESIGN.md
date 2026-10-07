# S20261006-finalists: preregistered workflow screening

Freeze this design and the three assessor configs before generating authors. This run selects a provisional default among actually tested candidates and measures execution overhead. It does not establish universal optimality, statistical equivalence, a mandatory review stage, or permission to adopt a production change. No production/reference/rule/ledger writes; no candidate becomes a final.

## Fixed scope and comparisons

The manifest fixes four distinct complete chapters, J01–J04, their immutable hashes, shared factual packets and house interface. They are purposively varied chapters, not a random sample. The evidence units are four chapters, never their hundreds of paragraphs, pairwise votes, or multiple outputs. Same-model shared priors remain a limitation after blinding.

- N and C: fresh direct translations on all four chapters.
- R and P: fresh separate bilingual revision and full-source patch audit of C on all four chapters. R/P never see one another or another drafting arm.
- F: scoped-reference current-rulebook anchor on J02/J03 only. F cannot be the four-chapter default; its conclusions apply only to those anchors.
- Fresh N and C repeats on J02/J03 are generated before assessment. They measure present-run variability; historical noise estimates are not substituted. They are not extra chapters or an arm with twice the sample size.

This is 22 planned artifacts, with original C shared by its two review workflows. Each candidate's completed initial bytes are frozen before uniform machine checks and targeted mechanical repair. Preserve hashes, failures, repairs and exceptions. Quality assessment uses the final experimental bytes; initial mechanical burden remains separately visible. A mechanically unsupported false positive is recorded with evidence, not silently repaired. No creative coordinator rewriting.

## Blinding and assessment dispatch

The coordinator assigns opaque labels and withholds the mappings, config names, generation notes and review claims from assessors. Identical final texts within an item are deduplicated for assessment and pairwise comparisons; each underlying workflow retains its own usage record. Independently shuffle output reading orders and pair A/B orders with saved seeds. A source assessor may see Japanese and the common packet; an English reader may see neither Japanese nor a bilingual packet.

For each item, dispatch TWO fresh independent bilingual assessors using `configs/judge-source.md`. Each compares all opaque outputs against the entire source, title, every body paragraph, divider and beat. They do not see each other's judgments. Empty findings are permitted. Coverage attestations must match coordinator counts, with no unreviewed coordinates. A missing coverage attestation blocks a completed result; it does not authorize inventing a score.

For each item, dispatch one fresh raw-blind English reader using `configs/judge-english.md`. The reader reads all complete opaque outputs and records concrete stumbles, actor ambiguities and materially different two-way parses. Record all unordered pairs of unique outputs once with independently shuffled A/B order and ties permitted. Pairwise preferences are descriptive secondary evidence; they cannot establish source fidelity or upgrade aesthetic differences into errors. No impression 1–5 scale is used.

After both source assessments and the English reading are frozen, dispatch one fresh independent bilingual adjudicator per item using `configs/adjudicate.md`. Supply the union of all reported issues and uncertainties, complete opaque texts/source/packet, and exact opaque before/after change lists for all review outputs. The adjudicator independently verifies the whole union and EVERY changed paragraph, not only the important findings. Reviewer necessity claims remain hidden. Confirmed/rejected/uncertain status and contextual severity are recorded independently of initial judge labels. New observed defects are explicitly marked; absence of a finding is not certification of absence.

Keep original reports immutable. Adjudication deduplicates the same semantic loss, never sums two judges' reports as two errors. Any corrected adjudication must preserve the superseded record and explain the changed evidence. No score-driven regeneration. Incomplete coverage receives a targeted completion dispatch, not a different assessment until the score improves.

## Endpoints and the prior-run failure to avoid

Primary: unique adjudicated confirmed critical and major source defects per candidate per chapter. Critical means a central reversal/change or severe central omission; major means a demonstrated material distortion/addition/omission or meaningful device/register loss; minor means a localized genuine loss. Uncertainty stays separate, and supported alternatives/preferences are excluded. Every finding and rejection needs localized evidence and the full-source contextual reason.

Secondary: confirmed localized source defects; source-validated English clarity defects; reader observations by category before validation; house/structure failures; necessary source corrections, clarity repairs, optional variations, introduced defects and unknown review changes. A source-caused readability difficulty remains visible as a reader observation but is not a translation defect. A semantic defect with a clarity symptom is counted once semantically. Mechanical errors are separate from semantic quality. Pairwise order preferences with ties are a secondary descriptive table, not a selection score.

The prior screening initially overcalled both severity and the necessity of stage edits; full-source context later showed many changes to be valid alternatives. Therefore reviewed paragraphs are checked in both before and after form, with distinct change components labelled necessary_source, clarity, optional, introduced or unknown. Smoothness, literal proximity, or a reviewer's label cannot prove necessity. Report both useful repairs and churn. A review method that corrects one loss while introducing another is assessed by its final defects and the separate change audit.

Report chapter-level counts before totals, plus the number of affected chapters. Do not call findings a gold error rate, infer independence of assessors, use statistical significance/confidence intervals from n=4, or multiply sample size by paragraphs/votes. Two repeated anchor chapters give a descriptive variability envelope, not a validated equivalence margin for the other chapters. Keep a strict-material-first selection alongside the repeat-tolerant result so the judgment can be inspected.

## Optional extension fixed before generation

After the original 22 artifacts' adjudication is frozen, trigger the manifest's at-most-four-artifact extension only if either (a) R or P is the strict quality leader among the four-chapter arms and improves C in critical/major counts, or improves minor/clarity counts beyond the corresponding fresh-repeat envelope, without increasing critical count; or (b) the N/C difference in critical or major counts exceeds its fresh-repeat envelope. For this extension trigger only, compute envelopes for critical and major by the same sum-of-chapter-maxima procedure used for minor/clarity; the operating selection rule still permits no excess critical or major defects. An observed gain smaller than the relevant repeat envelope does not trigger (a). Choose the better review method by the quality tuple below, then lower measured usage on a tie; apply that method to the original N outputs on all four items. This tests whether compact drafting context is still needed.

Freeze the original assessments before extension. Use new opaque labels and fresh independent assessors for extension texts, with the same protocols and source/English coverage. Include direct originals when constructing changed-paragraph audits and pairwise comparisons. Report original and extended selections separately. Never extend only a favorable chapter or stop after the first favorable extension result. A reviewed-native workflow is eligible only after all four complete outputs have been assessed. If the extension is skipped, record the numerical trigger calculation and reason.

## Usage and execution accounting

Recover whitelisted per-agent token metadata from local rollout logs, without exposing prompts, private reasoning or source prose. For each complete workflow report uncached input tokens U, cached input tokens C, output tokens O, and reasoning tokens R as a subset of O. Do not add R again. Also record model/settings, calls, timestamps, elapsed time and telemetry availability. If a log gives total input I and cache C, derive U=I-C only when both use compatible units. Missing is unknown, never zero. Present measured sums and any unattributable platform overhead separately.

Charge the complete executable workflow: N or C drafting; C drafting plus R/P review and patch application; repairs/tool calls attributable to that workflow. Count shared C drafting once within each hypothetical complete C+review workflow, not once per stage nor zero for a reviewed result. Fresh repeats are benchmark overhead, not default production usage. Assessment, adjudication, experiment coordination are test overhead. Common reference-packet preparation is reported separately and also shown as an amortized common addition to every complete workflow; it must not disappear from raw-to-final accounting. Avoid pretending parallel wall time is a per-workflow serial latency sum; record stage durations and actual observed scheduling makespan separately.

No monetary budget or current price is assumed. Show hypothetical price-ratio sensitivity using cost-index U+c*C+o*O for c in {0,0.1,0.5,1} and o in {1,2,4,8}, holding uncached input at 1. This grid is a scenario analysis, not actual billing or a claim of probable prices. Reasoning is already inside O. Report break-even ratios for tradeoffs where practical, componentwise usage dominance, and quality/usage Pareto candidates. If prices are later supplied, recompute from components rather than raw total tokens.

## Small executable provisional selection rule

For each eligible four-chapter workflow, use adjudicated confirmed counts `critical`, `major`, `minor`, `clarity`; uncertainties and optional edits are not defects. Require completed assessment coverage and resolved/adjudicated mechanical exceptions. First find the exact lexicographic quality leader `(critical, major, minor, clarity)` summed over the four fixed chapters. This strict leader is always reported.

For minor and clarity axes, the repeat envelope is the sum, over J02/J03, of the largest absolute original-versus-repeat difference between N and C on that chapter. Also retain its largest single-chapter difference. No cancellations. An alternative is a repeat-near candidate only when it has exactly the leader's critical total, it has exactly the leader's major total, its excess over the leader on each minor/clarity aggregate axis is within that axis's observed envelope, and no chapter's excess exceeds that axis's observed largest single-chapter repeat difference. A zero envelope requires no observed deterioration. The chapter cap prevents totals hiding a concentrated regression. This is a declared small-screen decision convention, not evidence that the outputs are equivalent.

Among repeat-near candidates, remove componentwise usage-dominated candidates and pick the lowest measured `(O,U,C)` lexicographically. This explicit output-first tiebreak picks a provisional operating default without assuming monetary prices; it is not a dollar-cost optimum. Report all price-grid winners and changes under strict zero tolerance. If usage is incomplete, do not fabricate a measured-usage winner: retain the strict quality leader as provisional and label the cost decision unresolved. Pairwise taste does not override material fidelity or the repeat rule. Additional source uncertainty and important `unknown` changes must be disclosed next to the selected candidate; also show sensitivity if each unresolved material issue were counted adversely.

The following standard-library-only function makes the rule runnable on decoded aggregate JSON. `rows` contains four-chapter workflows only, each with `name`, `eligible`, `per_item` (J01–J04 count dictionaries), and `usage` (`uncached_input`, `cached_input`, `output`; unknown values are null). `repeat_pairs` contains the four N/C original-repeat pairs on J02/J03, each with `item`, `arm` (N or C), `base`, `repeat` count dictionaries. Reject incomplete inputs rather than imputing them.

```python
def select(rows, repeat_pairs, zero_tolerance=False):
    axes = ('critical', 'major', 'minor', 'clarity')
    items = ('J01', 'J02', 'J03', 'J04')
    usage_keys = ('output', 'uncached_input', 'cached_input')
    candidates = [r for r in rows if r['eligible']]
    if not candidates:
        raise ValueError('no completely assessed four-chapter workflow')
    for r in candidates:
        if set(r['per_item']) != set(items):
            raise ValueError('four fixed chapters required')
        for item in items:
            for a in axes:
                v = r['per_item'][item][a]
                if not isinstance(v, int) or v < 0:
                    raise ValueError('confirmed counts required')
    if (len(repeat_pairs) != 4 or
        {(p['item'], p['arm']) for p in repeat_pairs} !=
        {(i, a) for i in ('J02', 'J03') for a in ('N', 'C')}):
        raise ValueError('fresh N and C pairs on both anchors required')
    for p in repeat_pairs:
        for side in ('base', 'repeat'):
            if any(not isinstance(p[side][a], int) or p[side][a] < 0
                   for a in axes):
                raise ValueError('repeat confirmed counts required')
    totals = lambda r: tuple(sum(r['per_item'][i][a] for i in items)
                             for a in axes)
    strict = min(candidates, key=lambda r: (totals(r), r['name']))
    envelope, cap = {}, {}
    for a in axes[2:]:
        delta = [max(abs(p['base'][a] - p['repeat'][a])
                     for p in repeat_pairs if p['item'] == i)
                 for i in ('J02', 'J03')]
        envelope[a], cap[a] = sum(delta), max(delta)
        if zero_tolerance:
            envelope[a] = cap[a] = 0
    def near(r):
        if totals(r)[:2] != totals(strict)[:2]:
            return False
        return all(
            totals(r)[axes.index(a)] - totals(strict)[axes.index(a)]
                <= envelope[a]
            and all(r['per_item'][i][a] - strict['per_item'][i][a]
                    <= cap[a] for i in items)
            for a in axes[2:]
        )
    near_rows = [r for r in candidates if near(r)]
    measured = lambda r: all(isinstance(r['usage'].get(k), (int, float))
                              and r['usage'][k] >= 0 for k in usage_keys)
    if not all(measured(r) for r in near_rows):
        return {'selected': strict['name'], 'strict': strict['name'],
                'usage_decision': 'unresolved', 'envelope': envelope,
                'near': [r['name'] for r in near_rows]}
    u = lambda r: tuple(r['usage'][k] for k in usage_keys)
    frontier = [r for r in near_rows if not any(
        all(x <= y for x, y in zip(u(s), u(r))) and u(s) != u(r)
        for s in near_rows)]
    chosen = min(frontier, key=lambda r: (u(r), r['name']))
    sensitivity = {}
    for c in (0, 0.1, 0.5, 1):
        for o in (1, 2, 4, 8):
            price = lambda r: (r['usage']['uncached_input']
                              + c * r['usage']['cached_input']
                              + o * r['usage']['output'])
            best = min(price(r) for r in near_rows)
            sensitivity[f'cached={c},output={o}'] = [
                r['name'] for r in near_rows if price(r) == best]
    return {'selected': chosen['name'], 'strict': strict['name'],
            'usage_decision': 'output-first measured tiebreak',
            'envelope': envelope, 'chapter_cap': cap,
            'near': [r['name'] for r in near_rows],
            'usage_frontier': [r['name'] for r in frontier],
            'hypothetical_price_winners': sensitivity}
```

Run the function again with `zero_tolerance=True` to show the strict quality/usage result. The report must name the actual tested configuration and explain any extra confirmed defects tolerated by the repeat-near choice. If quality-versus-usage changes the answer, present that tradeoff rather than call one workflow universally optimal. F's two-anchor result and repeat outputs remain diagnostic, not eligible full-scope defaults. Freeze this rule; departures require explicit dated amendments before inspecting results relevant to the departure.

Preregistration clarification before author generation: the operating near-tie set permits no additional confirmed critical OR major defects. Fresh-repeat major differences remain diagnostic, not permission to select a materially worse observed output. Minor/clarity tolerances are descriptive only.

Before any new candidate judging, the extension trigger is clarified to include a review benefit in minor/clarity that exceeds fresh-repeat variation; diagnostic critical/major envelopes are computed explicitly despite not granting operating tolerance. This preserves the preregistered maximum of four extension artifacts.
