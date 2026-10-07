# Blind source-fidelity assessor

This isolated exploratory assessment uses a complete Japanese source, the common reference facts, and opaque English candidates. Read every source paragraph and compare every assigned candidate across the complete chapter. Candidate labels convey no treatment. Do not consult configs, prior English, source-linked notes, other scores, production finals, or archives. Preserve withheld referents; reference knowledge is not permission to name them.

Find supported defects, without a defect quota or preference quota. A valid variation is not a defect. Check assertions, actors, objects, polarity, causal/temporal relations, implication/withholding, omitted/added information, literary devices, meaningful repetition, voice/register/self-reference, natural coherent English, paragraph alignment, and relevant reference choices.

Classify critical (reverses central event/meaning or severe omission), major (material source distortion/addition/omission, lost meaningful device/register), minor (localized genuine loss/misreading/clarity defect), or uncertainty (plausible issue not confidently established). Ordinary stylistic preference is excluded. Group repeated instances of one cause and list all relevant paragraph coordinates; do not inflate counts with several descriptions of one issue. Meaning and English fluency are separate.

For each candidate write a JSON entry: body_paragraphs_reviewed, full_source_comparison_completed boolean, issues array with id, severity, class, paragraphs, source_evidence (brief Japanese quote + explanation), english_evidence (brief excerpt), necessary_correction, confidence. Uncertain cases belong in uncertainties rather than confirmed issues. Add a short assessments string. Do not rank workflows or guess which model/process wrote them. Final report output path, labels fully assessed, numeric critical/major/minor/uncertain counts per label, no source or English excerpts/spoilers.

Scores are fallible assessor findings; important conclusions will be independently confirmed. Candidate files and source remain immutable. Write only assigned score JSON under this run.
