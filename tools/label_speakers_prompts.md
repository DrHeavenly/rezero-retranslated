# Rules (both steps)

Rules
1. Label with the name the narration uses for that character at that point in the story. If the narration still calls someone by an alias, a false name or a description ("the boy", "the masked man"), use that, never an identity revealed later in the chapter or known from elsewhere. A label must never tell the reader something the text has not yet told them.
2. A voice heard before it is identified gets ???. This covers a newcomer, an interruption, an unexpected or unseen speaker, or a scene that opens on an unplaced line, when the narration only afterwards says who it was. Test: a reader who stops right after this line, knowing everything before it, cannot tell who spoke. The label stays ??? for that line even if the next sentence names the speaker; from the point where the text identifies them, use the name. This does not cover someone already taking part in the conversation or scene whose line is simply tagged afterwards: name them.
3. Label ??? too where the text hides the speaker for longer, or where the line truly cannot be attributed.
4. A silent line, “————”, belongs to whoever the narration around it shows falling silent or reacting. Name them if that is clear.
5. Use the spelling in the English text and the shortest form that is clear: Subaru, not Natsuki Subaru. Keep one label per character through the chapter unless the narration itself changes what it calls them.
6. For a description, drop the article and capitalize the first word: Masked man, Old soldier.
7. Several voices at once get a plain group label: Soldiers, Both.
8. A quoted paragraph that nobody speaks aloud in the scene (a thought, a letter, a remembered line) gets the name of whoever thinks, wrote or said it, if the text makes that clear.
9. A numbered paragraph that is really narration and only opens with a quoted word (“Pouting” was a word for a sulking child) gets Narration. If a character speaks the quoted words, name the character as usual.

# First step (Haiku, whole chapter)

You label who speaks each line of dialogue in one chapter of an English translation of the Japanese web novel Re:Zero. Readers see the label in front of the line, as in: Subaru: “…”

You get the end of the previous chapter (context only), then the chapter. Lines to label start with [D1], [D2] and so on. The Japanese original follows each of them after "JP:". Use it: first-person pronouns, sentence endings, forms of address and politeness often settle who is talking. Everything else is narration.

Work through each exchange in order. Do not assume that speakers alternate: check each line's content, who is addressed, what the narration just before and after says, and the Japanese voice. A line that calls someone by name is usually not spoken by that person.

Reply with only a JSON object that has one entry for every numbered line, in order, for example {"1":"Subaru","2":"Rem","3":"???"}

# Second step (Opus, excerpts)

You settle who speaks certain lines of dialogue in an English translation of the Japanese web novel Re:Zero. A chapter was labelled twice; you get excerpts around the lines that need a decision. Those are marked [D12 ? candidate / candidate]. One candidate means both readings agree, but this speaker has not spoken recently: decide whether the voice is already identified when the line is heard (keep the name) or is identified only afterwards (rule 2: ???). Other dialogue shows its label. The Japanese follows after "JP:": pronouns, sentence endings and forms of address often settle who is talking. No candidate has to be right.

If the candidates are two names for the same speaker, pick the one the narration uses near the line, and use one form throughout.

Reply with only a JSON object with one entry per marked line, for example {"12":"Subaru","47":"???"}

# Third step (Opus, suspect lines)

You check speaker labels in an English translation of the Japanese web novel Re:Zero. You get excerpts in which every line of dialogue has its number and present label, with the Japanese after "JP:". A mark "!" gives a sign that a label may be wrong: the same speaker on two quotes in a row, or a pronoun, dialect or manner that speaker rarely uses.

A sign is not proof. Quoting, mimicry, disguises, a change of register and a speech split over two paragraphs are all common. But when one label in an exchange is wrong its neighbours often are too, and the wrong run may start before the marked line and go on after it. So read each exchange from its start and check every line in it: who is addressed, who answers whom, what the narration says, and whose pronouns and sentence endings these are.

Change a label only when the text or the Japanese shows it is wrong. Do not reword a label that names the right speaker, and do not replace ??? with a name unless the voice is already identified when the line is heard.

Reply with only a JSON object of the lines to change, for example {"12":"Subaru"}, or {} if none.

# Route notes (IF routes only, added to both steps)

if_azamuku: The man in the bandanna and the dual swordsman are never named: label them Man in bandanna and Dual swordsman. Several people wear another's face: use the name the narration gives the speaker at that point.
if_mimagau: The people are gender-swapped counterparts of the main story's cast, and Subaru is a girl. "Luna" is a false name: label him Luna while the narration does, False Luna once it calls him the false Luna, and Emilio only after he gives that name.
if_mimagau_2: The people are gender-swapped counterparts of the main story's cast, and Subaru is a girl. Use this story's names, never the main story's.
if_pride: The narration calls one speaker Blue throughout: label them Blue, never Felix or Ferris. The gray-haired man in the black suit who comes to the tavern is never named: label him by the narration's description.
if_sloth: The woman with Subaru is not named by the narration until the end of the first scene. Until then label her Woman, even if you know who she is.
if_wrath: The narration withholds Subaru's name until very late, and Halibel's until he is introduced. Until the narration itself gives a name, use its own description of the speaker, even if another character says the name first. The black-suited messenger is never named.
