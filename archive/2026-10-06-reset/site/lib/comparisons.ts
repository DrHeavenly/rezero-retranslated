/**
 * Arc 7 accuracy comparisons.
 *
 * Every quoted string here is verbatim from its source file — the Japanese raw,
 * the existing fan translation, and our final — so each claim in a note can be
 * checked against the raw rather than taken on trust.
 *
 * The counts are the output of a full-chapter audit, not of the quoted passage:
 * each chapter was read end to end in all three versions and every divergence
 * of the fan translation from the Japanese was classified. That is the point of
 * publishing them. A single quoted passage proves nothing on its own — anyone
 * can find one bad line in any translation — so the passage is shown as one
 * instance of a rate that was measured across the whole chapter.
 *
 * This is a record of what differs, not a judgement of the people who made the
 * other version. It was produced under difficult constraints, at speed, years
 * ago, and it is the reason most English readers have read Arc 7 at all.
 */

export interface ComparisonCounts {
  /** Every divergence from the Japanese found in the chapter. */
  total: number;
  /** Changes what happens, who does it, or what is revealed. */
  major: number;
  /** Alters meaning or evidential force without changing events. */
  medium: number;
  /** Word choice and nuance; the sense survives. */
  minor: number;
  /** English mechanical errors: agreement, tense sequence, punctuation, typos. */
  mechanical: number;
}

/** One worked instance behind a count, quoted so it can be checked. */
export interface DivergenceExample {
  japanese: string;
  wct: string;
  ours: string;
  note: string;
}

export interface Comparison {
  id: string;
  chapter: number;
  chapterSlug: string;
  chapterTitle: string;
  /** Short neutral label for the quoted passage. */
  moment: string;
  japanese: string;
  wct: string;
  ours: string;
  note: string;
  counts: ComparisonCounts;
  /**
   * A sample from each band, so a reader can open a figure instead of taking
   * it on trust. Deliberately a sample: the counts are of the whole chapter,
   * and the dialog says how many of how many it is showing.
   */
  examples: {
    major: DivergenceExample[];
    medium: DivergenceExample[];
    minor: DivergenceExample[];
  };
  mechanicalExamples: string[];
}

/** Who made the translation being compared. */
export const FAN_TRANSLATION_LABEL = "Witch Cult Translations";

export const comparisons: Comparison[] = [
  {
    id: "a7-001",
    chapter: 1,
    chapterSlug: "ch001",
    chapterTitle: "Baptism",
    moment: "Ram searching the smoke-filled gap",
    japanese:
      "　動くもの、あるいは黒いものと青い可愛らしいもの、そうしたものをぽっかりと穴の開いた空間に求めるが、それらは全く見当たらず――、",
    wct: "She looked for those people in the room where a large hole had appeared, someone moving, or someone in black, along with the adorable blue one; however, they were nowhere to be found…",
    ours: "Something moving—or something black, and something blue and lovely—she sought them in that space with its gaping hole, and there was no sign of them anywhere—",
    note: "The Japanese uses もの three times — 動くもの / 黒いもの / 青い可愛らしいもの — “thing,” not 人 or 誰か: Ram registers shapes, not identified people. 空間 is “space,” the gap where the room had been. WCT supplies “those people” and “someone moving, or someone in black,” naming them as persons, and renders 空間 as “the room.” Ours keeps “something” three times and “that space with its gaping hole.” What WCT loses is the deliberate depersonalisation — Ram cannot yet resolve the shapes into Subaru and Rem — and the fact that the room itself is no longer there.",
    counts: { total: 121, major: 7, medium: 36, minor: 78, mechanical: 24 },
    examples: {
      major: [
        {
          japanese: "記憶としてはほとんど真新しいユリウスですら、動揺しているのが手に取るようにわかるのだ。",
          wct: "even the practically brand spanking new Julius, at least as far as her memories were concerned, could easily tell that she was shook.",
          ours: "even Julius, nearly brand-new as far as her memory was concerned, was so plainly shaken she could read it at a glance.",
          note: "動揺している describes Julius, whom Anastasia observes; the fan version makes Julius the observer and an unnamed “she” the shaken one.",
        },
        {
          japanese: "スバルの不出来が理由で追い込まれたラムは、切り札としてレムと負担を分け合うことを選択した。",
          wct: "Due to Subaru's worsening condition, Ram needed to change things to avoid being cornered.",
          ours: "Driven into a corner because of Subaru's failures, Ram had chosen, as her trump card, to split her burden with Rem.",
          note: "追い込まれた is passive past: Ram was already cornered. The fan version makes it an action taken to avoid being cornered, and reads 不出来 as Subaru's condition.",
        },
        {
          japanese: "声を硬くしたスバルに、レムは早口で応じ、足に力を込めようとする。",
          wct: "Her voice trembled as she attempted to refute his strong claim.",
          ours: "Subaru's voice had gone stiff; Rem answered in a rush and strained to force strength into her legs.",
          note: "声を硬くした attaches to Subaru; the fan version transfers the voice change to Rem and drops 早口, answered rapidly.",
        },
      ],
      medium: [
        {
          japanese: "『緑部屋』の精霊の癒しがあって回復力は増していても、焼け石に水だった。",
          wct: "Even if his recovery was augmented by the healing of the spirit of the “Green Room”, it was bound to eventually fail him.",
          ours: "Even with the Green Room spirit's healing raising his powers of recovery, it had been a drop of water on a hot stone.",
          note: "焼け石に水 states the healing was already negligible against his exhaustion; the fan version converts it into a prediction that it would fail later.",
        },
        {
          japanese: "ベアトリスがちゃんとこちらの会話についてきていることの方が、アナスタシア的には驚きではあった。",
          wct: "it was quite the surprise to Anastasia that Beatrice, who should have been quite close to them, had come to this meeting.",
          ours: "what actually surprised Anastasia was that Beatrice, who was supposed to be on intimate terms, was properly keeping up with this conversation.",
          note: "会話についてきている means following the conversation; the fan version renders it as attending the meeting, changing what surprises Anastasia.",
        },
        {
          japanese: "そのまま猛烈な勢いで背中から幹に激突し、息が詰まる。",
          wct: "Unable to shriek, his legs lost balance due to the impact, and Subaru's body flew backwards.",
          ours: "He slammed spine-first into a trunk with tremendous force, and his breath jammed in his chest.",
          note: "The clause 背中から幹に激突し、息が詰まる is absent from the fan version; the collision with the tree and the loss of breath are dropped.",
        },
      ],
      minor: [
        {
          japanese: "それは木々の隙間、生い茂った葉々の向こうから覗いた微かな変化。",
          wct: "That was a slight change peeking through the gaps of the dense trees beyond the fallen leaves.",
          ours: "A gap between trees; a slight change glimpsed beyond the thick-grown leaves.",
          note: "生い茂った means densely growing; the fan version renders the leaves as fallen.",
        },
        {
          japanese: "メィリィが目を細め、「はいはい」と肩をすくめた。",
          wct: "narrowed her eyes and said “Yeah, of course” with a shrug of her shoulders.",
          ours: "narrowed her eyes and shrugged: “Yes, yes.”",
          note: "はいはい is a dismissive brush-off; “Yeah, of course” reads as sincere agreement.",
        },
        {
          japanese: "不意に、横合いから飛びかかってくる人影が、スバルに馬乗りになるレムの体を勢いよく突き飛ばした。",
          wct: "Suddenly, a petite shadow slammed into Rem's body from the side",
          ours: "Without warning, a figure came flying in from the side and shoved the Rem mounted on Subaru violently off him.",
          note: "人影 means a human figure; the fan version adds “petite” and calls it a shadow, the word used for 影 elsewhere in the chapter.",
        },
      ],
    },
    mechanicalExamples: [
      "Surely Emilia would be in an absolute hurry when thinking about the two people who's status remained unknown…",
      "And thumped back onto the ground, her knees having given away.",
      "As a result, the majority of Ram's burden of pain, who was said to be the strongest of the Oni Clan, flowed into Rem.",
      "The abrupt awakening of his consciousness, woke up Subaru's upper body as though crashing into him.",
    ],
  },
  {
    id: "a7-005",
    chapter: 5,
    chapterSlug: "ch005",
    chapterTitle: "It’s Tough Being a Man",
    moment: "Rem’s last resistance before the jump",
    japanese:
      "　レムはなおも抵抗しようとしたが、止めるための言葉を選ぶ間にスバルの足が地面を蹴っていた。落下する予感、それにレムの手がスバルの服をぎゅっと掴む。",
    wct: "Rem was attempting to resist even as of now, but Subaru had already pushed off against the ground with his feet, while he was carefully selecting the words to get her to stop. Bracing herself for the fall, Rem grabbed onto Subaru’s clothes firmly with her hand.",
    ours: "Rem tried even then to resist, but in the time she took choosing words to stop him, Subaru’s feet had kicked off the ground. The premonition of falling—and at it, Rem’s hands clutched tight onto Subaru’s clothes.",
    note: "The Japanese reads 「レムはなおも抵抗しようとしたが、止めるための言葉を選ぶ間に…」. The topic marked by レムは carries into 言葉を選ぶ, so Rem is the one searching for words, and 止める targets Subaru’s jump; 蹴っていた marks the kick as already completed before she finds them. WCT gives the word-searching to Subaru — “while he was carefully selecting the words to get her to stop” — reversing who is trying to stop whom and deleting Rem’s last attempt to resist. Ours keeps Rem as the searcher and the aspect intact. WCT also turns 「落下する予感」, a sensation, into a deliberate act: “Bracing herself for the fall.”",
    counts: { total: 55, major: 6, medium: 24, minor: 25, mechanical: 16 },
    examples: {
      major: [
        {
          japanese: "止めるための言葉を選ぶ間にスバルの足が地面を蹴っていた",
          wct: "but Subaru had already pushed off against the ground with his feet, while he was carefully selecting the words to get her to stop.",
          ours: "but in the time she took choosing words to stop him, Subaru’s feet had kicked off the ground.",
          note: "The subject of 選ぶ is Rem, who is choosing words to stop Subaru; the fan version assigns that action to Subaru.",
        },
        {
          japanese: "ただし、最小限でも十分以上の威力があり",
          wct: "However, its power was enough to cause him to receive minimal damage",
          ours: "But even the minimum carried force more than sufficient",
          note: "十分以上の威力があり says the force exceeded sufficiency even at minimum; the fan version makes the force the cause of the damage being minimal.",
        },
        {
          japanese: "それも、スバルたちから見た眼下、十メートル近い崖下を流れている。",
          wct: "the water was gushing down a cliff nearly ten meters tall",
          ours: "it flowed below them—down a cliff nearly ten meters beneath where they stood.",
          note: "崖下を流れている places the river at the foot of the cliff; the fan version has the water pouring over the cliff instead.",
        },
      ],
      medium: [
        {
          japanese: "もちろん、異世界の常識と照らし合わせ、",
          wct: "Of course, in direct opposition to the norm in this world,",
          ours: "Of course, held against the common sense of another world,",
          note: "照らし合わせ means compared against; the fan version converts the comparison into opposition and relocates 異世界 to “this world”.",
        },
        {
          japanese: "俺は、自分がしてもらったことは、周りもしてもらっていいと思うんだよな……",
          wct: "What others did for you, could also be done for them as well… is what I think……",
          ours: "Me, I figure whatever was done for me, the people around me deserve to have done for them too…",
          note: "自分 refers to Subaru himself as the past beneficiary; the fan version shifts that person to second-person “you”.",
        },
        {
          japanese: "自分を穿った射手を狙い、猛然と森を這い始めた。",
          wct: "beginning to slither through the forest, uncaring of how many plants it damaged along its way.",
          ours: "and began furiously crawling through the forest.",
          note: "The fan version adds a clause about plants being damaged that has no counterpart in the Japanese sentence.",
        },
      ],
      minor: [
        {
          japanese: "もがく手や足は無意味に水を掻いて",
          wct: "His floundering feet paddled the water meaninglessly",
          ours: "His struggling hands and feet raked the water to no purpose",
          note: "手や足 names hands and feet; the fan version drops 手 and keeps only the feet.",
        },
        {
          japanese: "スー坊もなかなか業の深いことを……",
          wct: "You're being fairly greedy, telling me to act like that……",
          ours: "that’s asking something wicked of a body…",
          note: "業が深い means sinful or karmically burdened, not greedy.",
        },
        {
          japanese: "しっかりとこちらを見ているお約束ぶりだ。",
          wct: "with Subaru noting it as a common turn of events, something he often saw in mediums such as anime and manga.",
          ours: "true to the classic form—she was watching him plenty well through the gaps between her fingers.",
          note: "お約束ぶり names a stock convention; the fan version adds an explicit reference to anime and manga not present in the line.",
        },
      ],
    },
    mechanicalExamples: [
      "a powerful obstruction was wedged itself between the two, and he was fortunate to have an extremely narrow escape from death.",
      "the bleeding snake let out a shriek that made the sky tremble, sounding like it two things were grated against one another to produce an ear-splitting screech.",
      "but she left a strong impression on Subaru with how everything about her, except for her looks, were faithful to the role she was entrusted with.",
      "who has three of my fingers broken, and who’s ribcage is in a state that’s a bit suspicious……",
    ],
  },
  {
    id: "a7-008",
    chapter: 8,
    chapterSlug: "ch008",
    chapterTitle: "The Name",
    moment: "Todd explains why Witchbeasts are rare",
    japanese:
      "「それはそうだろ。魔獣なんて、そうそう出くわすもんじゃない。魔獣大国のルグニカならともかく、王国との国境線でもないところなんだぞ」",
    wct: "Todd: [Of course you did. You don’t just run into a Witchbeast everyday do ya? Now it’s a different story if you’re talking about the Witchbeast Kingdom of Lugunica, but they don’t appear anywhere within Vollachia’s borders.]",
    ours: "“Of course you did. Witchbeasts aren’t things you just run into. Lugunica the great Witchbeast nation would be one thing, but this isn’t even anywhere near the border with the Kingdom, you know?”",
    note: "Todd’s reason is geographic. The Japanese runs 魔獣大国のルグニカならともかく、王国との国境線でもないところなんだぞ: ならともかく sets Lugunica aside, and でもない means “this isn’t even a place on the border with the Kingdom” — we are nowhere near where witchbeasts might spill over. WCT replaces that with “they don’t appear anywhere within Vollachia’s borders,” a blanket claim the Japanese never makes and one the scene immediately contradicts, since a witchbeast is in the forest. Ours keeps the border clause. What is lost is Todd’s actual inference, which is why he treats the sighting as an emergency.",
    counts: { total: 127, major: 14, medium: 36, minor: 45, mechanical: 32 },
    examples: {
      major: [
        {
          japanese: "目を細め、ジャマルを睨みつけるトッド。",
          wct: "Squinting his eye, Jamal scowled at Todd.",
          ours: "Eyes narrowing, Todd fixed Jamal with a glare.",
          note: "Subject and object are reversed: the Japanese has Todd glaring at Jamal (ジャマルを睨みつけるトッド).",
        },
        {
          japanese: "木の匙をくわえ、渋い顔で答えたトッドにスバルは思案する。",
          wct: "Picking up his wooden spoon with a bitter face, Todd answered Subaru’s pondering.",
          ours: "Wooden spoon in his mouth, Subaru pondered the answer Todd had given with a sour face.",
          note: "Subjects swapped: Subaru holds the spoon and does the pondering; Todd only supplies the answer already given.",
        },
        {
          japanese: "魔獣大国のルグニカならともかく、王国との国境線でもないところなんだぞ",
          wct: "Now it’s a different story if you’re talking about the Witchbeast Kingdom of Lugunica, but they don’t appear anywhere within Vollachia’s borders.",
          ours: "Lugunica the great Witchbeast nation would be one thing, but this isn’t even anywhere near the border with the Kingdom, you know?",
          note: "The Japanese says the camp is nowhere near the Kingdom border; the fan version substitutes an invented claim about all of Vollachia.",
        },
      ],
      medium: [
        {
          japanese: "それは何を言われても、でしょう",
          wct: "I wonder what that even means.",
          ours: "That will hold whatever you say to me.",
          note: "Rem's flat assertion that nothing said will change this becomes a question about meaning, losing the finality of 何を言われても.",
        },
        {
          japanese: "頼み事を聞いてやらないわけじゃねえが",
          wct: "I listened to his request as a favor,",
          ours: "Not that I never hear out his requests,",
          note: "Habitual double negative (ないわけじゃねえ) is rendered as a single completed past act, changing aspect and modality.",
        },
        {
          japanese: "アウグリア砂丘とプレアデス監視塔は、魔獣の総本山と言っても過言ではない",
          wct: "the place he went to after – Pleiades Watchtower – could be called without exaggeration, Witchbeast headquarters",
          ours: "the Augria Sand Dunes and the Pleiades Watchtower... might without exaggeration be called the headquarters of Witchbeast-kind",
          note: "The first of the two coordinated nouns, アウグリア砂丘 (Augria Sand Dunes), is dropped from the list.",
        },
      ],
      minor: [
        {
          japanese: "寄り付いてくる虫は尋常じゃない数いるからね",
          wct: "the sheer amount of flies hovering approaching her gets way over the top",
          ours: "the bugs that come swarming around her are no ordinary number",
          note: "虫 is the general bugs/insects of the suitor metaphor; narrowing it to “flies” picks a species the Japanese does not name.",
        },
        {
          japanese: "げえ、藪蛇",
          wct: "Ghaa, I shot myself in the foot.",
          ours: "Gack. Poked the bush, got the snake.",
          note: "藪蛇 is replaced with an unrelated English idiom, dropping the snake-from-the-bush image the phrase is built on.",
        },
        {
          japanese: "よお、腰抜け。",
          wct: "Heya, you pussy.",
          ours: "Yo, coward.",
          note: "腰抜け means coward; the chosen slur adds a crudeness and register not present in the Japanese word.",
        },
      ],
    },
    mechanicalExamples: [
      "He caught his foot on something just as left the tent, and fell over in a heap.",
      "She didn’t brush it off nor broke it, but she simply pushed it away.",
      "considering how cute Lia is, the sheer amount of flies hovering approaching her gets way over the top",
      "he threw up his guzzling, melting organs, while falling down towards the darkness.",
    ],
  },
  {
    id: "a7-011",
    chapter: 11,
    chapterSlug: "ch011",
    chapterTitle: "The Rite of Blood and Life",
    moment: "Two voices, and whose glance it is",
    japanese:
      "「――？　どうかしたノ～？」\n\n「きっと、ホーに見惚れタ。ホー、村で一番美人」\n\n「わひゃ～、私、困っちゃうノ～」\n\n　スバルの窺う視線について、隣の女性とウタカタがそう話している。",
    wct: "Blonde woman: [――? What's the matter?]\n\nUtakata: [Definitely in love with Hol. Hol is the prettiest girl in village.]\n\nBlonde woman: [Wahaa～, Me, that's so embarassing～]\n\nPeeping into Subaru's line of sight, Utakata spoke to the woman at her side.",
    ours: "“—? Is something the matterrr~?”\n\n“Taken with Ho, for sure. Ho, prettiest in the village.”\n\n“Wahya~, oh, I’m all flusteeered~.”\n\nAbout Subaru’s measuring glance, the woman at his side and Utakata were talking so.",
    note: "The narration reads スバルの窺う視線について、隣の女性とウタカタがそう話している. The topic marked by について is Subaru’s own searching glance, and the conjunctive と makes both 隣の女性 and ウタカタ subjects of 話している. WCT gives “Peeping into Subaru’s line of sight, Utakata spoke to the woman at her side,” moving the glance to Utakata and reducing two speakers to one, which leaves the preceding “What’s the matter?” unaccounted for. Ours keeps both speakers and leaves the glance with Subaru. Separately, ホー acquires a consonant as “Hol,” and 見惚れる (staring admiringly) becomes “in love with.”",
    counts: { total: 88, major: 11, medium: 30, minor: 47, mechanical: 26 },
    examples: {
      major: [
        {
          japanese: "見たとこ、穴の底ってわけじゃなさそうだが",
          wct: "From the looks of it, it just seems like the bottom of a hole but…",
          ours: "Doesn’t look like the bottom of a pit, from what I can see…",
          note: "The negation ってわけじゃなさそう (doesn't seem to be) is rendered as an affirmative “it just seems like”, reversing Subaru's reading of the location.",
        },
        {
          japanese: "なら、俺たちの狙う勝利条件は、もうちょぴっと上だ",
          wct: "What we should really aim for is that area right above its pit organ. That’s our ticket to victory.",
          ours: "So the win condition we’re aiming for sits juuust a smidge higher.",
          note: "上 (higher, i.e. a higher win condition) becomes a physical target “right above its pit organ”, inventing a body location the Japanese never names.",
        },
        {
          japanese: "スバルのすぐ真横に頭を落とした大蛇の倒れた震動",
          wct: "the giant snake that had collapsed onto the ground beside him, having lost its head.",
          ours: "That it was the tremor of the giant serpent’s head crashing down right beside him",
          note: "頭を落とした here means the serpent lowered its head; the fan version turns it into decapitation, adding an event the Japanese does not state.",
        },
      ],
      medium: [
        {
          japanese: "たったの一合、戦い始めてからなら三十秒ほどしか経っていない",
          wct: "A mere thirty seconds had elapsed since this fight started.",
          ours: "One exchange—thirty seconds, more or less, since the fight had begun.",
          note: "The clause たったの一合 (a single exchange of blows) is dropped, removing the measure of how little combat has actually occurred.",
        },
        {
          japanese: "そんな無謀にも走りかけたけど",
          wct: "I’ve also started running in that sort of reckless manner before",
          ours: "I nearly did bolt for something exactly that reckless…",
          note: "The auxiliary かけた marks an action almost begun and not carried out; the fan version renders it as something Subaru actually did.",
        },
        {
          japanese: "スバルの背中に刺さっていたナイフ",
          wct: "the knife that had been stuck in Subaru’s shoulder",
          ours: "the knife that had stood in Subaru’s back",
          note: "背中 (back) is rendered as “shoulder”, relocating the wound the knife made earlier in the chapter.",
        },
      ],
      minor: [
        {
          japanese: "あんだと？",
          wct: "And?",
          ours: "Say what?",
          note: "あんだと is a challenge to what was just said; “And?” reads as a request to continue rather than an objection.",
        },
        {
          japanese: "大気が噛み殺される",
          wct: "choking the atmosphere with bloodlust",
          ours: "the very air bitten dead",
          note: "噛み殺される describes the air being bitten shut by the jaws; “bloodlust” adds an emotional element absent from the Japanese.",
        },
        {
          japanese: "髪を黄色く染めた女性",
          wct: "Blonde woman:",
          ours: "a woman with hair dyed yellow",
          note: "染めた marks the hair colour as dyed, matching the other Shudraq; the speaker tag “Blonde” presents it as natural colouring.",
        },
      ],
    },
    mechanicalExamples: [
      "Even while gnawing on her ham bone, and despite with her gentle looks, she was Shudraqian through-and-through.",
      "Stiffening up at the realisation of his blunder, an angry shout rang out as Subaru's head, along with his hair, was grabbed.",
      "Its long tongue flicked over its burnt side, then moved its eyes to Subaru and out rose a great bellow from within its gaping maw.",
      "Blonde woman: [Wahaa～, Me, that's so embarassing～]",
    ],
  },
  {
    id: "a7-013",
    chapter: 13,
    chapterSlug: "ch013",
    chapterTitle: "Being No God",
    moment: "A pun that had to survive translation",
    japanese:
      "「は。それこそ、貴様以外に知りようのない問いかけよな。俺に何を答えてほしい。何もかもが泡沫の夢で、事態は平和裏に進んだと聞ければ満足か？」\n\n「ウタカタって子がいたから、その泡沫と紛らわしいな……」",
    wct: "Abel: [Hm. I suppose that is a question no one but you would ask. How would you like me to answer? Everything was a dream, we avoided utter catastrophe and the situation is approaching a peaceful conclusion. Would hearing that satisfy you?]\n\nSubaru: [You know Utakata and utter cata-strophe kinda sound similar, you might confuse me with the girl if you say that…]　[2]",
    ours: "“Hah. That question, of all questions, none but you could ever answer. What is it you would have me say? That the whole of it was an *utakata* dream—foam on the water—and matters resolved themselves in peace? Would hearing that content you?”\n\n“There’s a kid here called Utakata, so that’s one confusing choice of word…”",
    note: "知りようのない means “unknowable”: a question no one but Subaru could know the answer to. WCT renders it “a question no one but you would ask,” moving knowing to asking. 泡沫の夢 is a foam-bubble dream, and 事態は平和裏に進んだ is past tense, “matters proceeded peacefully.” WCT inserts “we avoided utter catastrophe,” a clause with no Japanese source, shifts to “is approaching a peaceful conclusion,” and rebuilds Subaru’s line as a “cata-strophe” homophone, adding a footnote to explain the original. Ours keeps utakata glossed as “foam on the water,” so word and girl’s name coincide as in Japanese.",
    counts: { total: 63, major: 4, medium: 15, minor: 44, mechanical: 22 },
    examples: {
      major: [
        {
          japanese: "少なくとも、レムが失われるまでの短時間では、絶対に。",
          wct: "During the short time in which he had lost Rem, at the very least. Certainly.",
          ours: "Not, at the very least, in the scrap of time before Rem would have been lost. Never.",
          note: "失われるまでの means the time before Rem would be lost; the fan version renders it as time during which he had already lost her.",
        },
        {
          japanese: "何もかもが泡沫の夢で、事態は平和裏に進んだと聞ければ満足か？",
          wct: "Everything was a dream, we avoided utter catastrophe and the situation is approaching a peaceful conclusion. Would hearing that satisfy you?",
          ours: "That the whole of it was an *utakata* dream—foam on the water—and matters resolved themselves in peace? Would hearing that content you?",
          note: "The fan version inserts “we avoided utter catastrophe,” absent from the Japanese, and turns the completed 進んだ into an ongoing “is approaching.”",
        },
        {
          japanese: "印象最悪のままきてんだ。高望みはしない、それが俺のライフスタイル……",
          wct: "She was brought here with the worst impression of me. I won't wish for more, that's my lifestyle.",
          ours: "Her impression of me's been rock-bottom from the start. Don't aim too high—that's my lifestyle…",
          note: "きてんだ describes the situation having come this far; the fan version supplies Rem as subject and an event of her being brought here.",
        },
      ],
      medium: [
        {
          japanese: "実際に鬼の面というわけではあるまい。",
          wct: "since the Oni existed as a race in this world, it could not be an actual Oni mask.",
          ours: "presumably it was not literally an oni's mask.",
          note: "The hedge ではあるまい (probably not) is rendered as the flat impossibility “could not be,” removing Subaru's inference.",
        },
        {
          japanese: "……あなたの方がよっぽど重傷でしたよ。",
          wct: "[…You're the one who was seriously injured.]",
          ours: "“…You were far more gravely wounded than I am.”",
          note: "The comparative あなたの方がよっぽど (far more than me) is dropped, losing the implication that Rem herself is also injured.",
        },
        {
          japanese: "それが、貴様の貢献だ。褒美も取らせた",
          wct: "That was your contribution. You even received a reward.",
          ours: "That is your contribution. And I have seen you rewarded for it.",
          note: "Causative 取らせた (I had the reward given) becomes a passive “you received,” dropping Abel as the agent granting it.",
        },
      ],
      minor: [
        {
          japanese: "スバルの右腕に浮かび上がった、醜く黒い紋様。",
          wct: "A dreadfully dark pattern that had surfaced on his right arm.",
          ours: "The ugly black pattern that had surfaced on Subaru's right arm",
          note: "醜く (ugly) becomes “dreadfully” and 黒い (black) becomes “dark,” shifting the description from appearance to menace.",
        },
        {
          japanese: "薬草の副作用だ。",
          wct: "It was the side-effects of the medicine.",
          ours: "A side effect of the herbs.",
          note: "薬草 specifies medicinal herbs; the fan version generalizes to “medicine.”",
        },
        {
          japanese: "広場に顔を見せたスバルを出迎えたのはミゼルダだった。",
          wct: "The person who welcomed Subaru as he showed up at the clearing, guided by Rem, was Mizelda.",
          ours: "was greeted the moment he showed his face in the square—by Mizelda.",
          note: "広場 is the settlement's square; the fan version renders it “clearing,” a natural forest opening rather than a built space.",
        },
      ],
    },
    mechanicalExamples: [
      "While he was in filled with deep emotion, thinking about how he wanted to make that realization in a better environment――,",
      "She declared that as she looked as Subaru, who grew silent as he glanced down at his unnaturally taintless arm.",
      "What in the world was was he talking about――",
      "He saw through the reason of my hesitation, Subaru thought, his breath catching in his throat from Abel’s words.",
    ],
  },
];

/** Totals across every audited chapter, for the page's summary strip. */
export function auditTotals() {
  return comparisons.reduce(
    (acc, c) => ({
      chapters: acc.chapters + 1,
      total: acc.total + c.counts.total,
      major: acc.major + c.counts.major,
      medium: acc.medium + c.counts.medium,
      minor: acc.minor + c.counts.minor,
      mechanical: acc.mechanical + c.counts.mechanical,
    }),
    { chapters: 0, total: 0, major: 0, medium: 0, minor: 0, mechanical: 0 },
  );
}
