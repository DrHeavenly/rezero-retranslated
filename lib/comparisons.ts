export type ComparisonKind = "random" | "standout";

export type Comparison = {
  id: string;
  chapter: number;
  chapterTitle: string;
  kind: ComparisonKind;
  japanese: string;
  wct: string;
  ours: string;
  note: string;
};

export const comparisons: Comparison[] = [
  {
    id: "arc6-ch01-a",
    chapter: 1,
    chapterTitle: "The Road Home by Dragon Carriage",
    kind: "random",
    japanese:
      "「そんな無性に心配な顔しても意味なんてないかしら。……ベティーが気にしておくのよ。何かあれば、スバルよりよっぽど早く気付くかしら」",
    wct: "There’s no point in making such an excessively worrisome face, I suppose… Betty will take care of it, in fact. If something happens, Betty will notice it much faster than Subaru, I suppose.",
    ours: "There is no point making such an unbearably worried face, I suppose. Betty will keep watch. If anything happens, Betty will notice far sooner than Subaru, in fact.",
    note: "気にしておく means Beatrice will keep an eye on the matter; WCT has “take care of it,” which reads as handling it rather than watching it. Both versions carry Beatrice’s verbal tics through. The gap here is small.",
  },
  {
    id: "arc6-ch04-a",
    chapter: 4,
    chapterTitle: "The Reason I’m Taking You With Me",
    kind: "random",
    japanese: "「恥ずかしい話……目が覚めたとき、最初に見るのが俺であってほしいからだ」",
    wct: "It’s embarrassing but… It’s because I want me to be the first person she sees when she wakes up.",
    ours: "It’s embarrassing to say… because when she wakes up, I want the first thing she sees to be me.",
    note: "The Japanese names no one, and the next line is 誰が、とは言わなかった — he did not say who. Both versions supply “she,” so both give away what the source withholds. The only real difference is that WCT’s “I want me to be” is awkward English.",
  },
  {
    id: "arc6-ch07-a",
    chapter: 7,
    chapterTitle: "Toward the Sea of Sand",
    kind: "random",
    japanese:
      "「そこまで辿り着いた奴の話も聞かない。噂じゃ賢者様は今も、塔の上から砂丘を見下ろして、不埒な輩に天罰を下すって話だが……見たわけじゃないしな。俺にはあの砂丘自体、餌をぶら下げて獲物を狩るための罠に思えてならんよ」",
    wct: "Never heard of anyone getting that far. According to rumors, the Sage is still watching for anything below, in the dunes, from the top of the tower, punishing insolent people… But it’s not like I’ve witnessed it. I can’t help thinking that the sand dunes themselves are a bait, a trap for hunting prey.",
    ours: "I’ve never heard from anybody who got that far. Rumor has it the Sage is still up at the top of that tower looking down on the dunes, calling heaven’s judgment down on anyone insolent enough… but nobody’s seen it. To me the whole dune looks like a baited trap waiting for prey.",
    note: "天罰 is specifically heavenly punishment, which our version keeps and WCT reduces to “punishing insolent people.” In the other direction, 見たわけじゃないしな is the shopkeeper about himself, and WCT’s “it’s not like I’ve witnessed it” holds that first person where ours widens it to “nobody’s seen it.” Each version is closer on one half of the line.",
  },
  {
    id: "arc6-ch09-a",
    chapter: 9,
    chapterTitle: "Cross the Sand Time",
    kind: "random",
    japanese:
      "　足下の砂を蹴りつけ、声を荒げるスバルにユリウスの言葉が詰まった。スバルは困惑するユリウスの前で地面にしゃがむと、砂を掌ですくって唇を尖らせる。",
    wct: "Subaru kicked the sand at his feet, raising his voice, and Julius was at a loss for words. Squatting on the ground in front of a bewildered Julius, Subaru scooped out sand with his palm with his lips pursed in a pout.",
    ours: "Subaru kicked at the sand and raised his voice, leaving Julius at a loss. He crouched in front of the bewildered knight, scooped sand into his palm, and pouted.",
    note: "WCT keeps 足下の, “the sand at his feet,” which our version drops. Ours avoids WCT’s doubled “with his palm with his lips” and does not repeat Julius’s name. Content is otherwise the same in both.",
  },
  {
    id: "arc6-ch02-a",
    chapter: 2,
    chapterTitle: "His Own Kind of Welcome",
    kind: "standout",
    japanese:
      "「私の手助けの有る無しに関わらず、君は君の目的を達する。そうであると信じているからこその、君の力の及ばない部分での協力だ。実に対等な関係じゃーぁないの」",
    wct: "You will reach your goal with or without my help. That’s why I believe my cooperation is an unnecessary portion of your power. It really isn’t an eeeeven~ relationship.",
    ours: "With or without my help, you will accomplish what you set out to accomplish. It is because I believe that of you that I lend a hand only where your own strength cannot reach. A perfectly equal arrangement, wouldn’t you saaay?",
    note: "実に対等な関係じゃないの is a rhetorical assertion that it is an equal relationship; WCT renders it as “It really isn’t an eeeeven~ relationship,” reversing the claim. 君の力の及ばない部分での協力 means help in the areas Subaru’s own strength cannot reach, which WCT turns into “my cooperation is an unnecessary portion of your power.”",
  },
  {
    id: "arc6-ch02-b",
    chapter: 2,
    chapterTitle: "His Own Kind of Welcome",
    kind: "standout",
    japanese:
      "「さすがにそこまで考えられるのは、他陣営への肩入れすぎるので止めますよーぅ」\n　エミリアの前向きさに、アナスタシアが何故か救われる形になる。",
    wct: "Anastasia: [To think of it like that’d be too favorable to another camp, so I’m gonna stop ya there.]\nFor some reason, Anastasia was being rescued by Emilia’s words of optimism.",
    ours: "“Carrying it that far is rather too much favor toward another camp, so I shall put a stop to it, I should saaay.”\nEmilia’s way of facing forward had, for whatever reason, ended up rescuing Anastasia.",
    note: "The drawn-out ーぅ ending marks the line as Roswaal’s, and the sentence after it says Emilia’s optimism ended up rescuing Anastasia. WCT tags the line “Anastasia,” which leaves her rescuing herself. Our version keeps Roswaal’s drawl on the line.",
  },
  {
    id: "arc6-ch05-a",
    chapter: 5,
    chapterTitle: "Each One’s Unease",
    kind: "standout",
    japanese:
      "「そうかもしれないわね。今回はレムとラムも一緒だし、メィリィとアナスタシアさんに、スバルのことも守らなきゃいけないんだもん」",
    wct: "You may be right. Rem and Ram are coming along too. Subaru will have to be protected by Meili and Anastasia.",
    ours: "Maybe you’re right. This time Rem and Ram are with us, and Meili and Anastasia-san, and I have to protect Subaru as well.",
    note: "In the Japanese, Emilia is the one doing the protecting, and Meili, Anastasia and Subaru are all things she has to protect. WCT makes Meili and Anastasia Subaru’s protectors instead, which removes the point of Subaru’s next line about being slipped into the non-combatant category. WCT also drops the -さん on Anastasia.",
  },
  {
    id: "arc6-ch05-b",
    chapter: 5,
    chapterTitle: "Each One’s Unease",
    kind: "standout",
    japanese:
      "「まーぁ、説得力がないのは仕方ないかもだけどね。ともあれ、ユリウスくんが余所の陣営の粗探しに腐心する……なんて卑しい性格じゃないと思ったのは事実さ。だから君にも話は聞いてもらいたい。事は命に関わることなのでね」",
    wct: "Weeell~, maybe my lack of persuasion just can’t be helped. Julius-kun is doing everything he can so other camps can find faults… I really do think you do not possess a lowly personality. That’s why I want you to listen too. This is a life-threatening matter, after all.",
    ours: "Weeell, perhaps it can’t be helped that it carries no weight coming from me. In any case, it is a fact that I judged Julius-kun not to have the sort of base character that troubles itself picking holes in another camp. So I would like you to hear this too. The matter touches on a life.",
    note: "The Japanese is one sentence: Roswaal judged that Julius is not the sort of base character who busies himself hunting for flaws in another camp. WCT breaks it at the ellipsis and turns the first half into “Julius-kun is doing everything he can so other camps can find faults,” which states the opposite of what Roswaal concluded.",
  },
];
