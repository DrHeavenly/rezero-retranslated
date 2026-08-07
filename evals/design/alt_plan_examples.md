# alt_plan_examples.md — the comparison corpus behind `alt_plan.md`

Working examples produced 2026-08-05. **Not finals, not candidates for `final_chapters/`.** These
exist to be re-compared when translation instructions change; several are deliberately bad in
instructive ways. Nothing here is gated, recorded, or fit to publish.

## Authorship key — read before comparing

| Tag | Who wrote it | What it is |
| --- | --- | --- |
| **GLOSS** | Claude | Every word translated, Japanese form held. A diagnostic, never a candidate. |
| **V1 — default** | Claude | A competent pass with no project knowledge or style sheet. Deliberately naive. |
| **V2 — professional** | Claude | Current pipeline rules, drafted with the raw open. |
| **V3 — reconstructed** | Claude | Same rules, composed from the understanding rather than from the sentence. Approximates a raw-blind pass; not a true one, since the raw was still in context. |
| **V4 — external** | **Supplied by DrHeavenly** | Existing fan/legacy translation. Not written by Claude. |
| **V5 — external** | **Supplied by DrHeavenly** | High-prose-quality version. Not written by Claude. |

Japanese sources are cited by span rather than copied — the raws are in `raws_jp/` and are the
authority. Short phrases are quoted only where the analytical point depends on the exact wording.

Rankings recorded below are Claude's opinion at the time, on the combined standard
(structure + accuracy + readability + prose). They are not settled decisions.

---

# Set A — Arc 6 ch 61: word-for-word gloss vs. professional process

Source: [`raws_jp/arc_6/arc06_ch061_jp.md`](raws_jp/arc_6/arc06_ch061_jp.md), title line and
lines 5, 13, 23, 49–51, 11. Purpose: show what "translate every word" actually costs.

### A1 — chapter title (line 1)

- **GLOSS:** `——Stand-up-do (polite imperative).`
- **V2:** `"—Stand up."`

`なさい` is an imperative simultaneously softer and more commanding than the plain form — the
register of someone with the standing to give the order. No English morpheme carries it; it has to
move into who says it and how the line is punctuated.

### A2 — line 5

- **GLOSS:** `Jirijiri-ly, chest's-interior-at something-SUBJ burn-scorch-go sound does.`
- **V2:** `Deep in his chest, something is slowly charring — he can hear it.`

Three separate problems: a mimetic with no English word; a compound verb plus directional aspect
auxiliary that English gets from an adverb, not from stacked verbs; and `音がする` — literally
"sound does" — an idiom of perception that names no perceiver, which English forces.

### A3 — line 13

- **GLOSS:** `Heart's beat, not-audible. Breath-OBJ roughening-is but, probably lungs-TOPIC functioning-not.`
- **V2:** `His heartbeat — he can't hear it. He's breathing hard, but his lungs probably aren't working.`

None of the three clauses names a person. Every `he`/`his` in the English is a claim the raw never
made, added under grammatical duress — exactly the category the reviser audits.

### A4 — line 23

- **GLOSS:** `Now-then, how do-you-do -no SA, honorable-older-brother.`
- **V2:** `"So — what're you gonna do, mister?"`

`お兄さん` is not a brother; translating the word gives the wrong relationship. The katakana `サ` is
a speech tic — an ordinary particle written oddly to mark this speaker — and cannot be rendered as
itself. It becomes a consistent register decision, fixed once and held.

### A5 — lines 49–51 (the shared-verb hinge)

- **GLOSS:** `"Fuza—! Fuzake……" / "Fuzake-ing am-not SA. Rather, not-serious is the older-brother's side, isn't it?"`
- **V2:** `"Are you—! Are you kidding—" / "I'm not kidding. If anything, mister, isn't the one who isn't serious you?"`

She completes his broken-off verb and turns it back on him. A version that renders his stammer as
"Screw—!" and hers as "I'm perfectly serious" translates both sentences correctly and destroys the
exchange. One English verb has to work stammered *and* returned.

### A6 — line 11 (the inverse case)

- **GLOSS:** `————`
- **V2:** `————`

Identical on purpose. Four em-dashes because the author chose four. Form that carries pacing
transfers unchanged — the exact inverse of A1–A5, where preserving form is what breaks it.

---

# Set B — Arc 6 ch 61: default vs. professional

Purpose: isolate readability bought by deleting authorial content.

## B1 — lines 61–67 (the repeated adjective + the leaf)

**V1 — default**

> Everything about Louis Arneb was ambiguous. Her very existence was uncertain, indefinite in every respect.
>
> Louis's words had no solid foundation. They were like leaves drifting unsteadily on the surface of the water. If only he could conclude that all of it was arbitrary, that every word was twisted, then perhaps even this hesitation of his would clear away.
>
> But no — how dangerous was it, really, to take her words as a premise in the first place?

**V2 — professional**

> Vague. The way Louis Arneb existed was, in every respect, vague.
>
> Vague. It was vague.
>
> Louis's words — her words — had no footing under them, like a leaf swaying unsteadily on the surface of the water. If he could just decide, cleanly, that all of it was arbitrary, all of it twisted, would even this indecision clear?
>
> No — before that. How dangerous was it to think using her words as the premise at all?

**V3 — reconstructed** (written later in the conversation, as proof the tradeoff is mostly false)

> Vague. Every part of what Louis Arneb was, was vague.
>
> Vague, vague. That was all it was.
>
> Louis's words — her words — had nothing solid underneath them, a leaf drifting on water with nothing to hold it still. If he could just write the whole thing off as arbitrary, every word of it twisted to suit her, maybe even this indecision would lift.
>
> No — back up. How dangerous was it to think with her words as the premise at all?

**What V1 costs:** merges a one-word paragraph into the one above it; varies the repeated adjective
across four synonyms (the repetition *is* the mental state); repairs the deliberate mid-sentence
restatement of the subject; pluralizes a singular leaf; smooths a self-interruption into a pivot.

**V2 vs V3:** identical structure, identical fidelity. V3 reads better purely because its sentences
were built in English rather than transcribed. Nothing was traded for that.

## B2 — line 75 (the nine-fold denial)

**V1 — default**

> "There isn't any. None at all. Nope, nothing. I've got nothing. Not a shred of proof, I'm afraid. ...Does that comfort you at all?"

**V2 — professional**

> "There's none. There's none. There's none, I said. Because there's none. There is *none*. There's none, though. Even though there's none. That's the thing, there's none. That's just how it is, there's none, y'see. ...Is that a comfort to you?"

One word, nine times, with nine different sentence-final particles — nothing changes but the
tone-marker. She answers a desperate question by repeating the denial until it stops meaning
anything. V1 reads as five varied phrasings because it assumed redundancy. English can't carry the
particles, so the shifts rebuild from word order, italics and tags — but the **count** must survive
nine in, nine out. `chapter_packet.py` counts repeated runs precisely so this can't be lost
unnoticed.

## B3 — lines 95–103 (four paragraphs or one)

**V1 — default**

> Dying was terrifying. But this was a different sort of fear from the "Return by Death" he had experienced four times so far. The proposition weighing on Subaru's soul here and now was a death balanced against the loss of self. That was what death was supposed to be, fundamentally.

**V2 — professional**

> Dying is frightening. Terrifying.
>
> But it is a fear different from the "Return by Death" Subaru has tasted four times up to now.
>
> The proposition bearing down on Subaru's soul here and now is a death weighed on the scales against "loss of self."
>
> That is what "death" is supposed to be, properly speaking.

Four one-sentence paragraphs became one, and that is most of the damage — separate hits with white
space between them, consolidated, read as exposition. Smaller losses: two escalating fear-words
merged into one adjective; a deliberately physical "tasted" flattened to "experienced"; and two of
three bracketed terms unbracketed, quietly demoting named concepts to words.

---

# Set C — Arc 7 ch 1, lines 3–11

Source: [`raws_jp/arc_7/arc07_ch001_jp.md:3-11`](raws_jp/arc_7/arc07_ch001_jp.md#L3-L11) — opening
line, wordless beat, three narration paragraphs.

**V1 — default (Claude)**

> When the smoke finally cleared, Ram was overcome by a rare feeling of helplessness.
>
> Her pale pink eyes went wide as she strained to see through the haze still hanging in the air. But no matter how desperately she searched that empty space, she couldn't find what she was looking for. There was no movement, no sign of the boy in black or the little girl in blue — nothing at all in the gaping hole before her.

**V2 — professional (Claude)**

> —When the smoke cleared, Ram was made to taste a helplessness she rarely knew.
>
> "————"
>
> Opening her pale crimson eyes wide, she strained them at the space where the smoke still hung.
>
> But even seeking something within that emptiness, not one of the things she sought was found.
>
> Something that moved, or else a black something and a blue, lovely something — she sought such things in the space where a hole had been punched open, but they were nowhere to be seen——,

**V3 — reconstructed (Claude)**

> —When the smoke cleared, Ram was made to feel something she almost never felt. Helpless.
>
> "————"
>
> She opened her pale crimson eyes wide and strained them into the space where the smoke still hung.
>
> But nothing comes of searching an emptiness. Not one thing she wanted was in it.
>
> Something moving. Or a black something, and a blue something, small and sweet. She looked for them in the space where a hole had been torn open, and they were not there——,

**V4 — external, supplied by DrHeavenly**

> …As soon as the plume of smoke cleared up, Ram felt a rare sense of helplessness.
>
> Ram: […]
>
> She opened her pale crimson eyes, straining them as she peered into the room which still had smoke hovering over it. However, even as she did so, searching for something amongst the emptiness, the ones which she was seeking were nowhere to be seen.
>
> She looked for those people in the room where a large hole had appeared, someone moving, or someone in black, along with the adorable blue one; however, they were nowhere to be found…

### Findings

- **The wordless beat.** V1 deletes it. V4 keeps it, but as a bracketed script line — four em-dashes
  have a duration on the page a bracketed ellipsis doesn't, and speaker labels are supposed to live
  in `dialogue_speakers/`, outside the prose.
- **Paragraph count.** V1 fuses three narration paragraphs into one; the raw steps — strain to see,
  find nothing, itemize what isn't there — because the search happens in stages.
- **The anonymous nouns — the largest and least visible loss.** The raw says *thing* five times.
  Ram is scanning debris for anything of the right shape and colour; that is genuinely all she has.
  V1 ("the boy in black or the little girl in blue") and V4 ("those people… someone… the adorable
  blue one") both hand the reader an identification the character has not made. V4 also reorders so
  "those people" arrives *before* the itemization, making the leak earlier and harder.
- **`空間` → "the room"** (V4, twice). It's a shattered, hole-punched volume of a collapsed floor.
  "Room" gives it walls and ordinary architecture.
- **The causative-passive** (`味わわされた`): she was *made* to taste it. V1 "overcome by" and V4
  "felt" both make it weather.
- **The trailing `――、`.** The raw is cut off mid-sentence by the shout on the next line. V1 closes
  it with a full stop; V4 ends on an ellipsis, which is trailing off — the opposite gesture.
- **V4's prose is not smooth either:** heavy relative clauses, a dangling appositive after "those
  people," an odd register on "adorable."

**Ranking recorded:** V3 > V2 > V4 > V1 on the combined standard. On smoothness alone, V1 wins and
V4 is last — V4 pays the accuracy cost without collecting the fluency.

---

# Set D — Arc 7 ch 70, lines 545–573

Source: [`raws_jp/arc_7/arc07_ch070_jp.md:545-573`](raws_jp/arc_7/arc07_ch070_jp.md#L545-L573).
The five-way set; this is the corpus's centrepiece.

**V1 — default (Claude)**

> Half-dead himself, he found a grim joke coming out of his mouth, addressed to a gladiator beast that was already dead.
>
> Breathing was hard — his nose was completely stopped up with blood. His eyes were watering and blurred too, and when he wiped them with a finger it was as though a dim red curtain had been drawn over them. And there, closing in on him and him alone, came a loathsome death god. Subaru raised a trembling middle finger at it.
>
> "You there. What are you doing in a place like this?"
>
> In the middle level of the island, in the area they called the courtyard, the death god cracked his own neck and muttered the question. Black bandana, the face of an affable young man — Todd. Watching the finger Subaru was holding up at him, he came slowly closer. "Looks to me like everyone on this island got wiped out, but…" He drew a large knife with practiced ease, his expression dubious.
>
> He must have been wondering how he'd ended up in a situation that made so little sense. Running into a living person here couldn't have been part of his plan, and the sense of having walked into an ambush must have unsettled him. But Subaru had known that if he waited here, Todd would come. He'd have avoided the meeting if he could, but there was no avoiding it. With no one else left alive, this death god was the only one he had any chance of talking to before he died.

**V2 — professional (Claude)**

> In a state of near death, at a gladiator beast that is dead, a joke comes out that cannot be laughed at.
>
> Breathing is difficult because his nose has been entirely stopped up by nosebleed. His eyes, too, well and blur, and wiping them with a finger, it becomes as though a dim red curtain has been hung over them.
>
> Toward Subaru alone, the death god drawing slowly nearer is vile.
>
> At that vile death god, Subaru raised a trembling middle finger.
>
> And then——,
>
> "——You there, what are you doing in a place like this?"
>
> In the middle layer of the isolated island, in the place called the courtyard, the death god cracked the bones of his own neck and muttered.
>
> Wearing a black bandana, with a face that put on the look of a fine young man — the death god, Todd. Looking at Subaru, who was raising a middle finger toward him, he comes walking slowly nearer.
>
> "As you can see, I thought the island's lot had died root and branch, but……"
>
> Todd, drawing a large knife with deft efficiency, is dubious-faced as he looks at Subaru.
>
> He must be thinking that he has fallen into a situation unexplainable in various ways. That he has met a living human here should be, for Todd, outside expectation.
>
> That he fell into the sensation of having been lain in wait for, too, Todd must have thought eerie.
>
> But Subaru knew that if he waited here, he would come.
>
> If it could be finished without meeting, he did not want to meet, but this is a facing that cannot be avoided by any means.
>
> No one at all is left alive any longer, and the one with whom there is a possibility of talking, in the interval until Subaru dies, was this death god alone.

**V3 — reconstructed (Claude)**

> Nearly dead himself, at a gladiator beast that is dead already, a joke comes out that can't be laughed at.
>
> Breathing is hard — his nose is packed solid with blood. His eyes water and blur, and when he wipes them with a finger it's as if a dim red curtain has come down over them.
>
> Toward Subaru and only ever toward Subaru, something is coming slowly closer. A death god. Vile.
>
> At that vile death god, Subaru raised a trembling middle finger.
>
> And then——,
>
> "——What're you doing in a place like this, friend?"
>
> The island's middle level, the place they call the courtyard: the death god cracked the bones of his own neck and said it half to himself.
>
> Black bandana, a face doing a decent young man — the death god. Todd. He watched the middle finger Subaru was holding up at him and came slowly on.
>
> "Way it looked, I figured everyone on this island had died right down to the roots, but……"
>
> The knife Todd pulls is a big one, and he pulls it neatly. He's looking at Subaru like something doesn't add up.
>
> He must think he has landed in a situation there's no accounting for, in several ways at once. Meeting a living person here can't have been anywhere in Todd's expectations.
>
> And that sense of having walked into a wait — Todd must have found that eerie too.
>
> But Subaru had known that if he waited here, he would come.
>
> If not meeting him had been on offer, he would have taken it. This was a facing there was no getting around.
>
> No one at all was left alive now, and in the time before Subaru died, the only one there was any chance of talking to was this death god.

**V4 — external, supplied by DrHeavenly**

> While near death, he made a joke that the lifeless Gladiator Beasts did not laugh at.
>
> It was difficult to breathe because his nose was completely blocked by blood. His eyes had also become moist and misty, and upon wiping them with his fingers, it was like a faint red curtain would cover them.
>
> Towards Subaru, and Subaru only, slowly approached an absolutely disgusting Death God.
>
> To that disgusting Death God, Subaru erected his trembling middle finger.
>
> And then――,
>
> ???: [――Hey you, what are you doing in a place like this?]
>
> In the middle stratum of the Island, in the place known as the courtyard, the Death God muttered as he cracked the bones in his neck.
>
> Wearing a black bandana and giving the outward appearance of a friendly young man, was the Death God―― Todd. As he looked at Subaru, who had raised the middle finger towards him, he gradually drew closer.
>
> Todd: [As you can see, I'd thought every guy on the Island had died, but…]
>
> Todd skillfully pulled out a large knife, wearing a puzzled face as he looked at Subaru.
>
> In many ways, he was probably thinking he had gotten into an unexplainable situation. Meeting a living person here must have been outside of Todd's expectations.
>
> The feeling of falling into an ambush, certainly had also been ominous to Todd.
>
> However, Subaru knew that if he waited here, he would come.
>
> If he could finish this without meeting him, he would rather have that, but this was a confrontation he could not avoid no matter what.
>
> There was no one else left alive anymore, and in the time until Subaru died, the only one to have any chance of speaking to him was this Death God.

**V5 — external, supplied by DrHeavenly**

> Nearly dead himself, he blurted out some unfunny joke at the dead gladiator beasts. His breathing was labored, his nose was thoroughly stopped up with blood. His eyes brimmed and blurred, and when he wiped them with his fingers a bright red screen flashed over everything, consuming his vision entirely. There was one reaper closing in, slowly, on Subaru alone; a feral, sadistic figure. At that vicious reaper, Subaru raised a trembling middle finger.
>
> And then—
>
> "Hey you, what are you doing in a place like this?"
>
> On the island's middle tier, in the spot called the courtyard, the reaper cracked his neck loud and murmured it, an air of brutality teeming on the edges of his tone. With a black bandana wound about his head and the face of a wholesome young man: it was the Death Reaper, Todd. Watching Subaru with that middle finger raised at him, he stalked towards him like a fierce lion teasing its prey.
>
> "As you can see, everyone on this island was dead down to the roots, or so I figured, but…"
>
> Todd drew a large knife with practiced economy, his look dubious as he studied Subaru. He was no doubt thinking he had landed in a situation that resisted explanation. Meeting a living human here had to be outside Todd's expectations. And the feeling of having walked into someone lying in wait for him must have struck Todd as eerie besides.
>
> But Subaru had known that if he waited here, the man would come. If he could have gone without meeting him, he never wanted to meet him again; but this was a face-to-face that could not be avoided. With no one else left alive, in the time remaining before Subaru died, the only one there was any chance at all of talking with was this reaper.

### Findings

**Where V4 wins over V1.** It keeps the paragraphing — the joke, the ruined body, the approach, the
finger, and the hanging `そして――、` all stay separate, and dialogue stays clear of narration. It
keeps the doubled `いやらしい` across consecutive sentences, where V1 uses one adjective then a
pronoun. And it preserves the withheld speaker with a `???:` label until the reveal — clever, though
it imports a format the raw doesn't have and makes the reveal partly redundant.

**Line 545 — the one genuinely double line.** `笑えない冗談` is a set phrase (a joke that isn't
funny) *and* parses as a joke its audience cannot laugh at. Both readings are live, and the doubling
is almost certainly deliberate given the line before it. V4 picks the second arm and states it as a
past event ("did not laugh at"), converting a potential into something someone checked, and
pluralizes an unmarked noun. V1 and V5 pick the first arm and lose the corpse-audience gag. English
offers a free out — "a joke that can't be laughed at" holds both with no strain (V2, V3). **The
clearest case in the corpus of preserving ambiguity costing nothing.**

**Register misses, in four of five versions.** `好青年ぶった` is *putting on* the face of a fine
young man, said with contempt — only V2 and V3 carry the feigning. `お前さん` is a folksy, faintly
avuncular second person, and the friendliness is the weapon; "Hey you" makes him a generic thug.

**Tense.** The raw alternates — present for what's happening to Subaru's body and the approach, past
for completed acts. V4 flattens nearly all of it to past.

**Other V4 losses:** `根こそぎ` (root and branch) → "every guy on the Island," count right and
violence gone; a spurious comma and "certainly" where `はず` marks Subaru *inferring*, which is what
this entire run of paragraphs is.

**V5 — best English, only version that invents.** Its virtues are real: the best-written prose of the
five, and the most accurate handling of Subaru's inference modality ("no doubt," "had to be," "must
have struck"). Its failures are a class of their own:

- *"He stalked towards him like a fierce lion teasing its prey"* — the raw says he slowly walks
  closer. No lion, no stalking, no prey. Worse, it argues against the same sentence's
  affable-young-man descriptor: the menace is that he looks like a nice guy walking toward you.
- *"An air of brutality teeming on the edges of his tone"* — no source span at all.
- *"A bright red screen flashed over everything, consuming his vision entirely"* — the raw is a *dim*
  curtain *draped*. Both halves inverted, plus an invented clause. The haziness was the point.
- *"A feral, sadistic figure"* — two invented adjectives for a word meaning nasty/repulsive, and the
  second instance becomes "vicious," breaking the deliberate repetition V4 preserved.
- Fuses lines 545–551 into one paragraph — the same structural error as V1.
- `死神` rendered as both "reaper" and "Death Reaper"; needs one glossary-bound term.

**Ranking recorded:** V3 > V4 > V5 > V2 > V1.

V4 rises to second here because its structural preservation outweighs its losses and its one content
divergence is a defensible reading of a genuinely double line. V5 lands third because everything
wrong with it is *removable* — strike four clauses, restore three paragraph breaks, unify the term,
and it likely beats V3. V2 ranks below V5 because its problem is not localized: the fix is
re-translation of every sentence. V1 goes last despite reading most pleasantly, because in a passage
whose entire effect is pacing, it is the only version that destroys the pacing.

---

## Why this corpus exists

V5 is the proof that the readability is reachable on this material — it is a better writer than the
professional pass, working the same source. It is also the proof that the additions did not buy the
readability: the lion, the teeming brutality and the flashing screen are decoration, and the good
sentences are good because of verb choice and rhythm. That pair of facts is the entire argument of
[`alt_plan.md`](alt_plan.md), and this file is its evidence.

**Next step, per the plan:** turn these into the frozen calibration set — write agreed-correct
treatments of each contested point above, and score future instruction changes against them.
