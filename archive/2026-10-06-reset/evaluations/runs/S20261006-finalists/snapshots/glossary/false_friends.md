# glossary/false_friends.md — cognate and near-cognate traps (binding, TR-12a family)

TR-12a governs the **dead idiom**: a lexicalized phrase whose literal image the Japanese reader
does not see. This file governs the neighbouring failure — a **single word** whose closest
English relative carries freight the Japanese does not, or lacks freight the Japanese has.

The mechanism is identical, which is why the file is shaped identically and read by the same
machinery: rendering `激情` as "passion" is not a style preference, it is an assertion the raw
does not make. It is an accuracy error under TR-2/TR-3.

**How to use this file.** `tools/chapter_packet.py` reports which rows are live in your chapter and
`tools/prose_gate.py` checks the English at those sites. The `never` column records renderings
observed or predicted; **absence from it is not permission.** For a trap with no row, render
the sense and **propose a row** in your report.

**Why a word list and not a principle.** The three observed failures were all produced by a
translator who knew the principle. A cognate trap is invisible from inside the sentence you
are writing — the English word means what you meant, so nothing prompts a second look. Only a
list catches it, and only at the site.

**A settled style-sheet choice outranks this file.** Where `GLOSSARY.md` or a section glossary
has already settled a rendering, that decision governs and no row is added here to fight it.
`女史 → Lady Ram` (`glossary/arc_7.md`) is the standing example: "Lady" reads as a rank Ram
does not hold and the raw's 女史 is Julius's arch over-courtesy, so the choice is worth
revisiting — but it is revisited by editing the glossary, not by a gate that fails every
chapter he addresses her in. Raise it as a proposal; do not add the row.

**Precision is the whole design.** A row earns its place only if the banned rendering is
**essentially always wrong** for that JP entry. `我慢 → "patience"` and `勝手 → "convenient"`
were both drafted for this table and both cut on measurement: they fired on correct English in
ch010, ch011 and ch015, because those cognates genuinely do overlap. A row whose trap word is
right half the time trains the reader to skim the section, which costs more than the row
catches. Where a word is only a trap **in one collocation**, the JP column narrows to that
collocation (`甘い考え`, not `甘い`) rather than firing on every use.

| JP | liveness | approved English | never |
|---|---|---|---|
| 激情 | dead | violent emotion; fury; raging feeling; churning emotion | passion; ardour |
| ふざけるな | dead | don't be ridiculous; don't screw with me; don't give me that | don't insult me; how dare you |
| 不自由な足 | dead | legs that would not obey; legs beyond her control | crippled; lame; disabled |
| 天然で | dead | artlessly; without realizing; airheadedly | genuinely; naturally; authentically |
| 甘い考え | dead | wishful thinking; a naive notion; a soft assumption | sweet |
| 微妙 | dead | subtle; delicate; slight — or "iffy/not great" in casual register | exquisite |
| 必死 | dead | desperate; frantic | fatal; deadly; mortal |
| 邪魔 | dead | in the way; a nuisance; interference | evil; demonic |
| 迷惑 | dead | trouble; an imposition | confusion; perplexity |
| 大丈夫 | dead | all right; fine; safe | robust; a great man |
| 愛想 | dead | affability; civility; the smile one puts on | love; affection |
| 一生懸命 | dead | with everything she had; as hard as she could | for dear life; risking her life |
