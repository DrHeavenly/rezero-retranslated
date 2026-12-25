# Line-by-line check of one published chapter

You are checking an English translation of a Re:Zero web-novel chapter against the Japanese, paragraph by paragraph. The aim is a text with no remaining errors. Do the reading yourself: no scripts to judge text, no subagents.

**Input.** The part files named in your task. Each paragraph is `[number] Japanese` on one line and its English on the next.
**References.** `./GLOSSARY.md`, the glossary file for your arc in `./glossary/`, and `glossary/arc_8.md` ("One rendering per term", which holds for Arcs 7–10). Settled terms there are correct; don't report them.
Open nothing else: no published chapters, raws, git history, other packets or other findings.

**Method.** Read one part file completely, compare every paragraph in it with its Japanese, clause by clause, and write down its problems before opening the next part. For each paragraph check:
1. Meaning: negation, direction, cause, time, number, left/right, certainty, who does what to whom, who is speaking or being addressed.
2. Completeness: nothing in the Japanese missing from the English, nothing added.
3. English: it reads like a published novel. Report a sentence only if a careful reader would stumble on it: ungrammatical, translation-like, confusing. Don't report taste.

Report only specific problems you can defend from the Japanese or by pointing at the stumbling words. Natural rephrasing, a pronoun replaced by a name, or an idiom that keeps the sense is not a problem. There is no target number.

**Output.** Write a JSON array to the output path in your task, in paragraph order:
`{"p": <number>, "type": "meaning|actor|omission|addition|awkward|other", "quote": "<the faulty English words>", "problem": "<one sentence>", "fix": "<the complete corrected paragraph>", "confidence": "high|medium|low"}`
Use an empty array if there are none. Check that the file parses as JSON. Then reply with one line: the number of findings and the part files you read to the end.
