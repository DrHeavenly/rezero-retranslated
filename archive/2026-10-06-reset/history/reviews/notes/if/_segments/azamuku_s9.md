# if_azamuku segment 9 (final L1932–2344) — fidelity review

## Boundary
- confirmed. Final L1933 (“Shaken by the shoulder, slapped on the cheek…”) = raw L1947, the paragraph immediately after the raw's divider at L1946; final L1931 is the matching `***`. Final ends L2343 on Chisha's closing line, raw L2361; the raw's `《了》` (L2363) is correctly absent — no serialization artifact in the tail.

## Applied
- none (re-render threshold passed — see brief)

## Declined
- [C] L1957 「チシャの狙い」 is named in the raw; final has “the man who had built this situation.” Clear enough, name is one line above.
- [C] L1985 “in an Empire where they were scarce” unpacks 貴重な存在 into a claim about the Empire; supported, harmless.
- [C] L2041 スバルは悔しがる → “Subaru swore” invents an audible act, but a flatter verb costs more than it buys here.
- [C] L2143 “At the same words” (raw それと同じ言葉に) is opaque, but the raw is itself odd; “At those same words” would be the fix.
- [C] L2171 黒髪の美丈夫 → “a black-haired beauty” drops the male head-noun; context supplies it one clause later.
- [C] L2195 “this Excellency” (この皇帝閣下) reads awkwardly beside “this Emperor” used elsewhere.
- [C] L2249 / L2321 頬を硬くした / 頬を歪める → “set his cheek” / “bent his cheek”; both are odd English but consistent with each other.
- [C] L2317 大嘘つき → “a colossal liar,” where the same word at L1927 (outside range) is “great liars”; the raw repeats the term.
- [C] L2343 the closing line absorbs 次第 into “begs leave to…” rather than carrying Chisha's “such is the case.”

## Raw defects
- L2217 「チシャが主の名を呼んだ」 — the raw says Chisha “called his master's name,” but the line he speaks is 「閣下」, not a name. Reproduced as-is by the final; leave it.

## Glossary proposals
- **Katyua** (カチュア) — Rem's friend in the imperial capital, named once (raw L2003). The final spells her **Katya**, which drops a mora; not in `GLOSSARY.md` or the KB. Settle one spelling before re-render.
- Out of range but flagged, since it is the confirmed defect class 5: final **L369** has “the Three Great Mabeasts.” 三大魔獣 → **Three Great Witchbeasts** per `GLOSSARY.md` / KB. Only occurrence of “mabeast” in the file; none inside my range.

## Re-render brief

Segment 9 covers raw L1947–L2361 (final L1933–2343): Subaru waking drugged in the crate, the escape by Louis's teleport and Madelline's dragon-bone whistle; Chisha's last exchange with Cecilus; Chisha's death wearing Vincent's face; the Great Disaster coda and the two-voice declaration. The prose is largely accurate and reads well — the failures are local, but there are enough of them, and one is systematic and not repairable sentence by sentence.

**Systematic defect, stated as a rule.** The raw runs **seven** wordless `「――――」` beat lines in this segment (raw L2061, L2157, L2183, L2201, L2265, L2281, L2291). The render handles them by a single invariant formula — “Cecilus said nothing.” / “Neither of them said anything.” / “Chisha said nothing.” / “Neither of them said anything.” / “Nobody said anything.” — and **drops two of them entirely** (raw L2061 and L2265). Two of the survivors are also misattributed. Rule for the re-render: *every `「――――」` gets its own minimal narration beat, attributed to the one character whose silence it is, and no two of them may use the same sentence frame.* Specifically:
- raw **L2061** (dropped; final between L2045 and L2047) — Rem's turn, taken wordlessly: she raises the whistle instead of answering. Beat belongs to Rem.
- raw **L2157** (final L2141) — Cecilus, struck silent by Chisha's farewell. Correctly placed; only the formula is the problem.
- raw **L2183** (final L2167 “Neither of them said anything.”) — **wrong**. Vincent has just spoken (「存外、感慨も湧かぬものだな」); the silence is **Chisha's**, answering from the throne.
- raw **L2201** (final L2185) — Chisha, after 「――だが、欺瞞だ」. Correct, formula aside.
- raw **L2265** (dropped; final between L2247 “So—” and L2249) — the wordless shove itself / Vincent's reaction to it.
- raw **L2281** (final L2263 “Neither of them said anything.”) — **wrong**. Vincent has already been shoved clear and Chisha is alone in his own head; this is **Chisha's** silence alone.
- raw **L2291** (final L2273 “Nobody said anything.”) — Chisha's dying silence, the beat before 「男は死んだ」. Attribution should not be a crowd.

**The climax's unison is lost — highest-value fix.** Raw L2321 is `「「――神聖ヴォラキア帝国、第七十七代皇帝、ヴィンセント・ヴォラキア」」` — **doubled** corner brackets, i.e. Subaru and Vincent speaking it **together**, Subaru finishing the sentence Vincent broke off at 「俺は――」 after shouting 「お前は！！」. Final L2303 renders it as one ordinary quoted line with no indication of two voices, so it reads as Vincent alone; the payoff of the whole scene disappears. It also inverts the raw's order (empire → rank → name), which places the name last as the punch. Render it in the raw's order and mark the unison.

**Point-by-point, in order:**

1. **final L1949 / raw L1963.** 「こんな騒ぎがあったらすぐに……」 ends in a **trailing off**, and すぐに (“immediately”) is dropped: final has “with a commotion like that I'd have—”. Trailing off is `…`, not an interruption dash; keep “immediately.”
2. **final L1971 / raw L1985.** Misparse of subject and hedge. Raw: これを仕組んだチシャに言い含められているのだろう — *Chisha* is the one who set this up and who instructed the escort, and the whole thing is Subaru's **conjecture** (のだろう). The final says “whoever had arranged this on Chisha's instruction had been told…”, which hands the arranging to a third party and states it as fact.
3. **final L1995 / raw L2009.** 「せめて、せめて話し合えよ！」 repeats せめて **twice**; final has “At least talk to me about it!” once. Counted repetition — reproduce both.
4. **final L2009 / raw L2023.** Rem's 「私も、この人も」 — “Me too, and this person too.” 「この人」 is her distancing label for Subaru and it is character-load-bearing; the final's “Neither of us is.” deletes it. Also 「大丈夫、ではないです」 carries a pause the final smooths out.
5. **final L2037 / raw L2051.** Person error inside direct address: Subaru is speaking **to** Louis, and the raw is 正面から褒めるのが癪 — “to your face.” The final has “which grates to say to **her** face.” Also 「お前、そのテレポートで…」 loses the vocative お前.
6. **final L2057 / raw L2073.** Evidential dropped: 一切人に懐かない**という**凶暴な性質の飛竜 is reported lore (“flying dragons are *said* to take to nobody except…”); the final asserts it flatly as fact.
7. **final L2081 / raw L2097.** A real quoted line is deleted: 「ちょっと！」と抗議するレム → “a protesting Rem.” Rem's word should survive.
8. **final L2241 / raw L2257.** Garbled — does not parse. Final: “Whether the thing that a nobody bit-player called Chesha Trim had put on the mask of Chisha Gold and deceived everything he had **in order to want** could be obtained. The result.” Raw: the result of whether the thing he **sought** — having put on the 『面』 called Chisha Gold, and deceiving even **everything he had gained by doing so** (そうして得た全て) — could be obtained. Rebuild the sentence; keeping “The result.” as the trailing fragment is a good call and worth preserving.
9. **final L2267 / raw L2285.** 遠ざけた**はずの**共犯者 — “the accomplice he was supposed to have sent away.” The はず is the sting of the line; the final has plain “the accomplice he had sent away.”
10. **final L2297 / raw L2315.** 「とっくにわかってるはずだ」 is a modal claim about what Vincent must already know; the final's “you understood it a long time ago!” asserts it flatly.
11. **final L1989 / raw L2003.** カチュア rendered “Katya-san”; settle the spelling (proposal above) before re-rendering.

**Calls the render got right — keep them.** The six-verb run plus the triple 欺いて at raw L2165 is exact (“cheated, falsified, lied, plotted, trapped, snared, deceived and deceived and deceived”). The five 燃やす of the coda (raw L2305–2313) are five, all on the same lexeme “burned.” Glossary terms are clean throughout the segment: Invisible Providence / Invi-Pro, the Art, lowercase mask, sword wolf, Nine Divine Generals, Yang Sword, Sacred Vollachia Empire, Crystal Palace, Great Disaster, Fate-sama, Stargazer. No Witchbeast/mabeast term occurs in this range. Chisha's 当方 / 次第 / なぁ tics and Cecilus's register are carried well. The bandana man and twin-sword man do not appear here, and nothing in the segment resolves a withheld name. `《了》` is correctly deleted.

## Retry information delta
- not applicable (first review of this segment)
