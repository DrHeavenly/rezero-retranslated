// Comparison passages for the IF routes, for /compare/if-routes.
//
// Unlike the Arc 6 set — which samples the arc systematically — this one is deliberately small
// and chosen: the scenes the fandom actually cites. The selection came from a research pass over
// wikis, fan explainers, edit and video titles, and the translators' own "memorable lines"
// call-outs, and each moment was then verified to exist in the Japanese raw before being used.
//
// Scope: the four routes that have an English fan translation to set beside ours — Pride, Wrath,
// Greed and Gluttony. The other four (Sloth, Azamuku, Sasageru, Mimagau) are translated in this
// project but have no fan version to compare against, so they are not represented here; a
// one-sided panel is not a comparison. `GLOSSARY.md` records which routes those are and why,
// including that the text fans host as a "Sloth IF" is a different work from ours.
//
// Fan attention is also very unevenly spread — Pride and Wrath carry most of the discussion — and
// the ordering below follows that rather than giving each route equal weight.
//
// Every quoted string is verbatim from its source file — the Japanese raw, the fan translation,
// or our final. Nothing is normalized or tidied on either side.

export type IfComparison = {
  id: string;
  /** Story slug, matching `lib/ifStories.ts` and the /if/<story> route. */
  story: string;
  /** Short scene label. Always present: every entry here is a chosen moment. */
  moment: string;
  /** Line in the Japanese raw, for provenance. */
  rawLine?: number;
  japanese: string;
  wct: string;
  ours: string;
  note: string;
};

export type IfRouteMeta = {
  slug: string;
  label: string;
  translator: string;
  /** Shown under the story heading; explains the comparison basis for this route. */
  basis: string;
};

/**
 * Ordered by how much the route is actually discussed, not by publication order — Pride and Wrath
 * carry most of the fandom's attention, and the page leads with them.
 */
export const IF_ROUTE_META: IfRouteMeta[] = [
  {
    slug: "pride",
    label: "Pride IF",
    translator: "Witch Cult Translations",
    basis:
      "The most-cited IF route, and the source of the single most-quoted line in any of them. The fan translation circulates as a PDF, so some of its scene breaks were lost in extraction; passages here were matched by content.",
  },
  {
    slug: "wrath",
    label: "Wrath IF",
    translator: "Witch Cult Translations",
    basis:
      "The route most often called the darkest corner of Re:Zero, and the other heavily discussed one. Its two best-known passages are typographic rather than verbal.",
  },
  {
    slug: "greed",
    label: "Greed IF",
    translator: "Witch Cult Translations",
    basis:
      "Discussed mostly through its closing line, which has escaped the story and become an Echidna quote in its own right.",
  },
  {
    slug: "gluttony",
    label: "Gluttony IF",
    translator: "Witch Cult Translations",
    basis:
      "Moderately discussed. Its defining device is a repeated word run that opens and closes the story, the structural twin of the Wrath IF's.",
  },
];

export const ifComparisons: IfComparison[] = [
  {
    id: "if-pride-01",
    story: "pride",
    moment: "Subaru names himself Sin Archbishop of Pride",
    rawLine: 1829,
    japanese: "「――魔女教大罪司教、『傲慢』担当、ナツキ・スバルだ！」",
    wct: "“—Witch Cult Cardinal of Sin, Bishop of PRIDE, Natsuki Subaru!”",
    ours: "“—Sin Archbishop of the Witch Cult, representing Pride, Natsuki Subaru!”",
    note: "大罪司教 is one title, and 『傲慢』担当 means the one assigned to Pride, so the Japanese is a single rank plus a portfolio, delivered after the set-up line 「――俺の名前はナツキ・スバル」 as the second half of one introduction. The fan version splits it into two church ranks, “Cardinal of Sin, Bishop of PRIDE”, which invents a hierarchy the text does not have; everywhere else in the same PDF it renders 大罪司教 as plain “Cardinal” (Cardinal of Sloth, Cardinal of Greed), so Emilia's echo 「大罪司教……！」 comes back as “Cardinal...!” and no longer repeats the phrase he just used. Ours keeps the series-standard single title and renders 担当 as “representing”, so the name and Emilia's echo match. The all-caps PRIDE is the PDF's own styling; the raw only has corner brackets.",
  },
  {
    id: "if-pride-02",
    story: "pride",
    moment: "The man the world burned for, and the man she will kill",
    rawLine: 1843,
    japanese: "「世界を焼き焦がし、国を揺るがし、英雄を殺し、そして――」「――君に、殺される男だ」",
    wct: "“I'm the man who burned the world, rocked the country, killed the hero, and—” “—you will kill.”",
    ours: "“I scorched the world, shook a country, killed a hero, and—” “—and I’m the man who gets killed by you.”",
    note: "Japanese holds 男だ to the very last position: the whole chain of deeds is a relative clause and the sentence only resolves on 「――君に、殺される男だ」, the man who is killed by you. The fan version moves the copula to the front, “I'm the man who burned the world…”, so the closing beat is reduced to the fragment “—you will kill”, which reads as a statement about Emilia rather than the self-definition the line is; 殺される is also passive with Subaru as its subject, and that inversion is lost. Ours holds the copula for the second line so the reveal still lands last. Between the two lines the raw has a wordless 「――――」 for Emilia; the PDF drops it entirely, while ours supplies “Emilia said nothing.”, an interpretive addition rather than a translation.",
  },
  {
    id: "if-pride-03",
    story: "pride",
    moment: "Subaru's last breath answers the question",
    rawLine: 1879,
    japanese: "「――愛してる」",
    wct: "“—I love you.”",
    ours: "“—I love you.”",
    note: "愛してる is the heaviest of the Japanese forms and, in this route, the only place Subaru uses it on anyone but Beatrice. The two renderings are word for word identical, and there is no honest claim of an improvement here. The fan version actually does more with it than ours: a translator's footnote in the PDF flags that this is 愛してる rather than 好き, that Subaru had used it only on Beatrice, and that the distinction flattens in English because both were rendered “I love you”. Ours carries no such note, so an English-only reader gets the same sentence with less of the weight marked; the superscript footnote marker visible after the line in the extracted text is the PDF's, not the translator's punctuation.",
  },
  {
    id: "if-pride-04",
    story: "pride",
    moment: "Look at me, hate me, carve me into yourself",
    rawLine: 1807,
    japanese: "「――俺を見ろ、エミリア。俺を見て、俺を憎んで、俺を刻み込め」",
    wct: "“—Watch me, Emilia. See me, detest me, remember me.”",
    ours: "“—Look at me, Emilia. Look at me, hate me, carve me into yourself.”",
    note: "The line is built on repetition: 俺を four times, and 見ろ then 見て, the same verb twice, before 憎んで and 刻み込め. The fan version varies the verb into “Watch me” then “See me”, which dissolves the hammering repeat, and renders 刻み込め as “remember me”, replacing the imperative to carve or engrave something into yourself with an ordinary request. Ours keeps 見る repeated as “Look at me… Look at me” and keeps the engraving image, at the cost of a heavier phrase — “carve me into yourself” is clumsier English than “remember me”, and a reader may prefer the fan version's rhythm.",
  },
  {
    id: "if-pride-05",
    story: "pride",
    moment: "Why the fire had to take Reinhard and the Dragon too",
    rawLine: 1761,
    japanese: "「ラインハルトの、『剣聖』って名誉も地に落ちる。親竜王国ルグニカを守るはずの盟約ってのも、どこが起点になったかわからない以上、龍も救いようがない。これは、何度もやって試したから間違いない。結局、ラインハルトも龍も、体は一個なのさ」",
    wct: "“Reinhardt's prestige as Sword Saint's fallen to earth. Since we don't know what started the covenant which's meant to be protecting the Dragon's Kingdom of Lugnica, the Dragon's no rescue either. That's something I tested heaps of times so it's definitely right. In the end, Reinhardt and the Dragon are equal.”",
    ours: "“Reinhard’s honour as the Sword Saint falls into the dirt too. And that covenant that’s supposed to protect the Dragonfriend Kingdom of Lugunica—as long as nobody knows where it started, the Dragon can’t save it either. I’ve done it and tested it enough times, so there’s no mistake. In the end, Reinhard and the Dragon both only get one body.”",
    note: "The clinching sentence is 「結局、ラインハルトも龍も、体は一個なのさ」 — in the end Reinhard and the Dragon each have only one body, which is the whole logic of setting fires everywhere at once: neither saviour can be in two places. The fan version renders it as “Reinhardt and the Dragon are equal”, which is not what 体は一個 says and removes the reason the plan works. Ours keeps the single body. On the surrounding sentences the two are close, and the fan version's contracted voice (“that's something I tested heaps of times”) is a defensible reading of Subaru's 訥々 delivery.",
  },
  {
    id: "if-pride-06",
    story: "pride",
    moment: "The last line of the story",
    rawLine: 1923,
    japanese: "――たとえ、君が拒んでも、俺は君を忘れない。",
    wct: "—Even if you reject me, I will never forget you.",
    ours: "Even if you refuse me, I will not forget you.",
    note: "拒む is refuse or reject, and 忘れない is a plain negative, so both versions are accurate and the difference is one of shading. The fan version is arguably the better of the two here: it keeps the opening ―― that the raw's final line carries, and “reject” is the sense the scene wants, since what Emilia has just done is refuse him personally. Ours drops the dash, sets the line in italics instead, and chooses the flatter “refuse” and “will not”, where the fan version's “never” is an intensifier the Japanese does not literally have but that reads more like a closing line.",
  },
  {
    id: "if-wrath-01",
    story: "wrath",
    moment: "The wall of fear",
    rawLine: 2637,
    japanese: "恐怖、恐怖、恐怖、恐怖、恐怖恐怖恐怖恐怖〔…恐怖が計172回…〕怖恐怖――。",
    wct: "Fear, fear, fear, fear, fear fear  […] ar fear fear fear fear――",
    ours: "Fear, fear, fear, fear, fear fear  […] ar fear fear fear fear—",
    note: "The raw line is one paragraph containing 恐怖 exactly 172 times: four comma-separated, then 168 run together with no punctuation at all, closing on ――。 Ours reproduces the count exactly — 172 instances of \"fear\", the same four commas, the same unbroken run, closing on a single em dash. The fan version keeps the shape but not the arithmetic: it prints 348 instances, roughly double, which on a passage whose entire effect is the length of the block on the page is the one thing that had to be counted. Both open with the identical \"Fear, fear, fear, fear, fear fear fear…\", so the punctuation reading is the same in both; only the count differs.",
  },
  {
    id: "if-wrath-02",
    story: "wrath",
    moment: "Ram in chains, the last lines",
    rawLine: 2779,
    japanese: "「――やっと、死にたくなったの、バルス」\n\n――憎悪だけを理由に、自分を殺してくれる女の微笑は、血の色をしていた。",
    wct: "???: “――Finally, did you come wanting to die, Barusu?”\n\n――Solely because of her hatred, the girl that desired to murder his own self held a minute smile, with the color of blood.",
    ours: "“So you’ve finally come to want to die, Barusu.”\n\nThe smile of the woman who would kill him for hatred alone was the color of blood.",
    note: "死にたくなったの is a change of state — you have finally come to want to die — with no verb of arrival in it. The fan version reads it as a question about Subaru's physical arrival, \"did you come wanting to die\", which adds a motion the Japanese does not have and turns a statement into a question. In the closing line 殺してくれる carries the benefactive くれる, kill him as a favour done for him, and 女 is a woman; the fan version gives \"the girl that desired to murder his own self\", which loses the favour and lowers her age, and renders 微笑 as \"a minute smile\". Ours keeps the woman and the flat declarative, but drops the leading ―― that the raw puts on both lines, where the fan version keeps it.",
  },
  {
    id: "if-wrath-03",
    story: "wrath",
    moment: "The world goes monochrome",
    rawLine: 2101,
    japanese: "全てはモノクロだ。モノクロなのだ。",
    wct: "Everything was monochrome. Black and white.",
    ours: "It was all monochrome. Monochrome, all of it.",
    note: "The raw runs three separate terms for the same condition — モノクロ here, 白黒 at 1809 and 2181, 白と黒 at 2735 — and they are not interchangeable, because モノクロ is the loanword Subaru reaches for about his own perception. This two-sentence line repeats モノクロ twice for emphasis; the fan version translates the first as \"monochrome\" and the second as \"Black and white\", which collapses the repetition and, worse, silently equates the two terms the raw keeps apart. Ours repeats \"Monochrome\", and holds the split elsewhere as well: \"black and white\" for 白黒 at 1277 and 1555, \"the two colors of white and black\" for 白と黒 at 1971. On the 白黒 lines themselves the two versions are close to equivalent.",
  },
  {
    id: "if-wrath-04",
    story: "wrath",
    moment: "What the Purge King is",
    rawLine: 863,
    japanese: "粛清王は礼儀正しく、相対する相手に敬意を払い、その上で躊躇いなく暴力を行使する。\n\n病では、ない。これは呪いだった。\n\n粛清王は、消えない呪いに支配されている。",
    wct: "The Purge King was polite, respectful of his opponents, and yet, just like that without hesitation he would also carry out violence on them.\n\nNot a disease. But a curse.\n\nThe Purge King, he was ruled over by an indelible curse.",
    ours: "The Purge King was courteous, paid respect to whoever faced him, and on top of that used violence without hesitation.\n\nIt was not an illness. This was a curse. The Purge King was ruled by a curse that would not go away.",
    note: "その上で is additive — he is courteous, he pays respect, and on that basis he uses violence — so the violence issues from the courtesy rather than contradicting it. The fan version inserts \"and yet\", making it a contrast, which is the reading the character is built to defeat. Against that, the fan version is plainly closer on the page: the raw sets 「病では、ない。これは呪いだった。」 and 「粛清王は、消えない呪いに支配されている。」 as two separate one-line paragraphs and the fan version keeps them separate, where ours folds them, plus the following line, into a single block and loses the hammering rhythm.",
  },
  {
    id: "if-wrath-05",
    story: "wrath",
    moment: "Subaru shoves Emilia away",
    rawLine: 2731,
    japanese: "――エミリアは、いつか、スバルを許してしまうかもしれない。\n\nそんな日がこなければいいと願っていたが、それは、やはりきてしまった。",
    wct: "――That Emilia could, someday, forgive Subaru.\n\nThat such a day would never come had been his hope, and that was fine, but sure enough, it had surely materialized.",
    ours: "Emilia might, someday, forgive Subaru.\n\nHe had wished that day would never come, and it had come after all.",
    note: "許してしまうかもしれない is possibility plus しまう, the aspect of something happening that must not be allowed to happen: Emilia might end up forgiving him. The fan version gives \"could, someday, forgive\", which states a capacity rather than a feared outcome, and the following sentence becomes \"that was fine, but sure enough, it had surely materialized\", where the raw simply says he had wished the day would not come and it came. Ours keeps \"might\" and keeps the second sentence plain, but drops the leading ―― that marks this paragraph as an intruding thought, which the fan version preserves; neither version renders the しまう.",
  },
  {
    id: "if-wrath-06",
    story: "wrath",
    moment: "Beatrice held by the contract",
    rawLine: 613,
    japanese: "「勘弁してくれよ、ベアトリス。――俺を、守ってくれるって契約したろ？」",
    wct: "Human: “Come on now, Beatrice―― Wasn’t there a Contract to protect me?”",
    ours: "“Give me a break, Beatrice. You made a contract to protect me, didn’t you?”",
    note: "契約したろ？ has Beatrice as the agent: you contracted to protect me, didn't you. The fan version turns it into an impersonal existence question, \"Wasn't there a Contract to protect me?\", which removes her from the sentence at the exact moment the line is being used to freeze her with her own promise. 勘弁してくれよ is a plea to be let off, closer to give me a break than to the fan version's \"Come on now\". The fan version does keep the raw's ―― before 俺を, which ours drops.",
  },
  {
    id: "if-greed-01",
    story: "greed",
    moment: "Echidna's closing question",
    rawLine: 2001,
    japanese: "「――愛は何故、減るのだろうか」",
    wct: "――Why does love, always fade?",
    ours: "“—Why is it that love diminishes?”",
    note: "減る is the plain verb for a quantity going down — love as a measurable amount that depletes, which is what makes the line a proposition Echidna can call 永遠に解けぬ命題 two lines earlier. The fan version gives “fade”, which is about intensity dimming rather than quantity decreasing, and inserts a comma before “always” that has no counterpart in the Japanese and adds a frequency the raw does not state. Ours keeps “diminishes”, though “Why is it that…” is wordier than 何故 and slower than the fan version's shorter line; the gain is in the verb, not the rhythm.",
  },
  {
    id: "if-greed-02",
    story: "greed",
    moment: "The life-future-hope-possibility chain",
    rawLine: 747,
    japanese: "「命が、ある。命があれば、未来がある。未来があれば、希望がある。希望があれば、可能性がある。可能性があれば――」",
    wct: "There’s life, if there’s life, there’s a future, if there’s a future, there’s hope, if there’s hope, then there are possibilities. If there are possibilities, then――",
    ours: "“There’s life. If there’s life, there’s a future. If there’s a future, there’s hope. If there’s hope, there’s possibility. If there’s possibility—”",
    note: "The Japanese is five separate sentences, each ending in 。, so the chain lands as four discrete steps rather than one breath. The fan version joins the first four with commas into a single run-on and then puts a period in the one place the raw does not have a break, so the shape of the litany is inverted. Ours keeps the period after every link; against that, it flattens the pause in 「命が、ある」 into “There’s life.”, which the fan version does not preserve either. Both render 可能性 acceptably, the fan version pluralising it where the raw is bare.",
  },
  {
    id: "if-greed-03",
    story: "greed",
    moment: "Otto's parting words",
    rawLine: 1583,
    japanese: "　――僕は、あなたのことを友達だと思ってましたよ。\n\n　――あなたは、そうじゃなかったでしょうけど。",
    wct: "――I thought of you as my friend.\n\n――You wouldn’t have thought that though.",
    ours: "—I thought of you as a friend, you know.\n\n—Though you did not, I expect.",
    note: "思ってましたよ is polite past with the sentence-final よ, Otto telling Subaru something he assumes Subaru does not know; ours carries the よ as “you know”, the fan version drops it but supplies “my friend” where the raw has bare 友達. On the second line the fan version is the better English: 「あなたは、そうじゃなかったでしょうけど」 attaches でしょうけど to Subaru's state, and “You wouldn’t have thought that though” reads naturally, where ours (“Though you did not, I expect”) is stiff and front-loads the concessive. This is a passage where the fan translation holds up.",
  },
  {
    id: "if-greed-04",
    story: "greed",
    moment: "Even if what he wants to save weeps",
    rawLine: 765,
    japanese: "　――たとえ、救いたいものが泣いたとしても、俺は救いたい。",
    wct: "――Even if those who I want to save weep, I still want to save them.",
    ours: "*Even if what I want to save weeps, I want to save it.*",
    note: "The raw switches to 俺は here, dropping out of the third-person narration into Subaru's own voice; ours marks that shift typographically with italics, the fan version does not mark it at all. But the fan version reads 救いたいもの as people and gets “those… them”, and the prologue variant of the same line at raw 23 uses 救いたい相手, unambiguously a person, which supports that reading over ours. “What I want to save weeps, I want to save it” is colder than the Japanese warrants; the fan version is closer on the noun.",
  },
  {
    id: "if-greed-05",
    story: "greed",
    moment: "What the perfect outcome cost",
    rawLine: 1519,
    japanese: "　命を守ることで、未来を守り、希望を守り、可能性を守ること。\n\n　そのために、エミリアの心の『今』を犠牲にしている。\n\n　そしてそれがエミリアだけに留まらないことを、スバルは自覚しているのだから。",
    wct: "Protecting their lives, protecting the future, protecting hope, and protecting the possibility.\n\nThat’s why he was sacrificing Emilia’s heart of『now.』Because Subaru was aware that he would not stop at just Emilia.",
    ours: "By guarding life, to guard the future, to guard hope, to guard possibility.\n\nFor that, the *now* of Emilia’s heart was being sacrificed.\n\nAnd Subaru was well aware that it did not stop with Emilia.",
    note: "This is the same 命→未来→希望→可能性 chain from earlier, returning as a bill; the last sentence is 「それがエミリアだけに留まらない」 — the sacrificing does not stop with Emilia, i.e. Beatrice, Ram, Reinhard and the rest are being paid out the same way. The fan version turns it into “he would not stop at just Emilia”, which makes Subaru the subject and reads as a prediction about his future conduct rather than a statement about who is already being spent, and it also converts the closing のだから into a “Because” clause subordinated to the wrong sentence. Ours keeps 守ることで as instrumental (“by guarding life”) where the fan version levels all four verbs into parallel gerunds, losing the causal step.",
  },
  {
    id: "if-gluttony-01",
    story: "gluttony",
    moment: "The patchwork refrain that opens and closes the story",
    rawLine: 3,
    japanese: "ツギハギ、ツギハギ、形作っていく。\n\n　ツギハギして、生きていく。\n\n　いつか死ぬまで、ツギハギして、生きて、いく――。",
    wct: "Patching together, patching together, continuing to form its shape.\n\nPatching together, and continuing to live on.\n\nUntil the day comes where he would die, he would continue to patch it together, and live on――",
    ours: "Patchwork, patchwork, taking shape.\n\nPatched together, living on.\n\nUntil someday he dies, patched together, living, on—",
    note: "Between these lines the raw runs ツギハギ as a bare list to a fixed count of 32 (raw line 11) and then 4 more in the line after; ours reproduces 32 and the fan version gives 22, so the wall of repetition is a fifth shorter there. Both hold a single lexeme throughout — the fan version “patching together” everywhere, ours alternating the noun “patchwork” with the verb “patched together” as the raw alternates ツギハギ and ツギハギして. Ours also preserves the comma splitting 「生きて、いく」 in the final line, which the fan version smooths away; against that, ours drops the closing title card 『ゼロカラツギハグイセカイセイカツ』Ｆｉｎ entirely, and renders the title without セイカツ, where the fan version keeps both as “『Patching Together a Life in Another World From Zero』F I N”.",
  },
  {
    id: "if-gluttony-02",
    story: "gluttony",
    moment: "Subaru calls himself the only incompetent one",
    rawLine: 1521,
    japanese: "「そこまで話した覚えはないんだが……まぁ、順当な推察だな。やっぱり、どいつもこいつも有能だよ。無能なダメ人間は、俺一人しかいない」",
    wct: "「I don’t remember saying as much, but… well, it’s a reasonable guess. After all, every single one of you are quite competent. The only incompetent, no-good human being is me.」",
    ours: "“I don’t remember telling her that much… well, it’s a fair guess. Every last one of you really is capable. The one incompetent waste of a human being around here is me, and only me.”",
    note: "「俺一人しかいない」 is emphatic — there is only the one of me — and ours carries it with “is me, and only me”, where the fan version's “The only incompetent, no-good human being is me” puts the exclusivity on “only” earlier in the sentence and reads more cleanly for it. The fan version has a subject-verb error (“every single one of you are”); ours supplies “her” for the unstated object of 話した, which is contextually Echidna but is not in the raw. In the exchange just above, 「その件でしたら、一応」 is a hedged “more or less”, which ours keeps and the fan version overstates as “Of course I did.”",
  },
  {
    id: "if-gluttony-03",
    story: "gluttony",
    moment: "Why he put the Water Gate City under water",
    rawLine: 1707,
    japanese: "「時間稼ぎしようとしても無駄だぜ。言ったはずだぞ。都市を水浸しにしたのはお前を殺すためだって。――鼠一匹いない場所じゃ、お前でも打開策は見つからない」",
    wct: "「Even if you’re trying to buy time, I should mention that it’s pointless. The reason I flooded the city was to kill you. ――Even you won’t find a way to escape from this place, where there ain’t even a single damn rat left.」",
    ours: "“Stalling for time won’t do you any good. I told you already. I put this city under water in order to kill you. In a place without so much as one rat, even you can’t find a way out.”",
    note: "「言ったはずだぞ」 is a callback — I already told you — and the fan version dissolves it into “I should mention that it’s pointless”, which turns a repetition into a fresh remark and drops the sentence boundary the raw has. 鼠一匹いない is the load-bearing detail, since Otto's blessing works through animals, and both versions keep the rat; the fan version's “ain’t even a single damn rat left” adds an intensifier the raw does not have but is the livelier line of the two. Ours also drops the em dash that sets off the final clause in the Japanese, which the fan version keeps.",
  },
  {
    id: "if-gluttony-04",
    story: "gluttony",
    moment: "The plan to read every Tome of the Dead",
    rawLine: 2249,
    japanese: "「俺は、俺を知ってる奴を全員殺して、その全員の『死者の書』を閲覧する。心当たりが全滅したら、最後はお前だ。それで、お前の本を読む。それでも……」\n\n　だから、いつか殺すと、ラインハルトにも約束したように。",
    wct: "「I kill everyone who knows me, and I read their『Books of the Dead.』If I wipe out everyone who knows me, then the last one would be you. After that, I’ll end up reading your book, and yet…」\n\nThat’s why he had promised Reinhard that he’d kill him someday as well.",
    ours: "“I’m going to kill every single person who knows me, and read all of their Tomes of the Dead. When everyone I can think of is wiped out, the last one is you. And then I read your book. Even so…”\n\nAnd so, just as he had promised Reinhard he would kill him someday.",
    note: "The trailing 「~ように」 makes the Reinhard line a comparison feeding the next paragraph about Shaula — he will kill her just as he promised to kill Reinhard — and ours keeps it as a fragment, matching the raw's unfinished grammar. The fan version closes it into “That’s why he had promised Reinhard”, which reverses the direction of the reasoning and severs the link to Shaula. In the speech itself the fan version is solid: 心当たり as “everyone who knows me” loses the sense of leads he can think of, which ours keeps, but its 「それでも……」 as “and yet…” is as good as our “Even so…”.",
  },
];

/**
 * How many of the eight IF routes have an English fan translation. The other four are translated
 * in this project but have nothing to compare against, so they do not appear on the page.
 */
export const IF_ROUTES_WITH_FAN_TRANSLATION = IF_ROUTE_META.length;
export const IF_ROUTES_TOTAL = 8;

export function ifRouteMeta(slug: string): IfRouteMeta | undefined {
  return IF_ROUTE_META.find((r) => r.slug === slug);
}
