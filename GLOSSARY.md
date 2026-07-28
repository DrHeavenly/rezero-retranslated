# GLOSSARY.md

The single accumulating state document of the Re:Zero Web Novel Overhaul pipeline. See CLAUDE.md §5 for full rules. This file only ever grows or is explicitly superseded — entries are never silently deleted or edited.

---

## Meta

- Created: 2026-07-23
- Pipeline version: CLAUDE.md v2.0 — **source is the Japanese raw** (`raws_jp/`), translate then render (DL-0017)
- Chapters processed: Arc 6, Ch. 1 ("The Dragon Carriage's Way Back"), Ch. 2 ("His Way of Providing a Warm Welcome"), Ch. 3 ("The Little Girl's Cell") — all rendered 2026-07-23. Ch. 1–3 finals normalized to the standing typographic + spelling decisions below (DL-0003, DL-0004). Arc 6 Ch. 55 rendered 2026-07-23 from WCT, then **re-translated and re-rendered from the Japanese raw 2026-07-24** (DL-0017/0018) — the current final.
- IF routes processed: Gluttony IF (2026-07-23, from WCT — retired); Pride IF, Greed IF, Wrath IF (2026-07-24, from WCT — retired; see DL-0006 through DL-0014, which remain in force as rendering rules). **Pride IF was re-translated and re-rendered from the Japanese raw 2026-07-25** under CLAUDE.md v2.0 — see DL-0022 through DL-0027 — and is the current final. **Azamuku IF, Sasageru IF and Gluttony IF were translated and rendered from the Japanese raw 2026-07-27** (DL-0029 through DL-0036). **Greed IF and Wrath IF still await their Japanese pass** — the 2026-07-27 session ran out of budget before them; their raws (`if_greed_jp.md`, 2001 lines; `if_wrath_jp.md`, 2783 lines) are on hand and untouched, and the retired WCT renders stay in `legacy_wct/`, unserved.
- Japanese raws on hand: Arc 6 ch 55–90 (36 files) + all six IF stories, in `raws_jp/` (DL-0020/0021). Arc 6 ch 1–54 have no Japanese raw yet.
- Last 25-chapter glossary audit: not yet due (fewer than 25 chapters approved)

---

## ⚑ Retired — the WCT-derived renders

**2026-07-24: the pipeline switched sources.** Chapters are now translated from the Japanese raw (`raws_jp/`) and then rendered, rather than rendered from a Witch Cult Translations English text. See DL-0017.

Everything produced under the old pipeline has been moved to `legacy_wct/` and is no longer served by the reader app:

| Retired file | Note |
|---|---|
| `legacy_wct/final_chapters/arc_6/arc06_ch001_final.md`, `arc06_ch002_final.md` | Pre-ruleset prose; 3 empty-quote lines each. |
| `legacy_wct/final_chapters/arc_6/arc06_ch003_final.md` | Composed under the 2026-07-24 ruleset, but still from WCT English. |
| `legacy_wct/final_if_routes/if_gluttony_final.md` | Typography normalized (DL-0016); prose pre-ruleset — 35 empty-quote lines, em-dash density ~1/44 words, 9 over-long paragraphs. |
| `legacy_wct/final_if_routes/if_pride_final.md`, `if_greed_final.md`, `if_wrath_final.md` | Composed under the 2026-07-24 ruleset, but still from WCT English. |

These are **not** re-renders waiting to happen in the old sense — each needs a fresh translate-then-render pass once a Japanese raw exists for it. None currently has one. The WCT English raws in `chapters/` and `if_routes/`, and these retired finals, are reference only: permitted solely as a post-translation comprehension cross-check (CLAUDE.md § Translating), never for phrasing.

Served finals, all produced under the new pipeline: `final_chapters/arc_6/arc06_ch055_final.md`, `arc06_ch056`–`ch060_final.md`, and `final_if_routes/if_pride_final.md`, `if_azamuku_final.md`, `if_sasageru_final.md`, `if_gluttony_final.md`.

`legacy_wct/final_if_routes/if_gluttony_final.md` is superseded as of 2026-07-27 by the Japanese-sourced render; it is kept, not deleted. `if_greed_final.md` and `if_wrath_final.md` there remain the only record of those two routes, and are still not served — the reader app shows four IF stories, not six.

---

## Names & Romanization

| Canonical form | Variants seen in source | First chapter seen | Notes |
|---|---|---|---|
| Natsuki Subaru | Subaru | Arc 6 Ch 3 | Protagonist/narrator. |
| Emilia | — | Arc 6 Ch 3 | |
| Julius | Juukulius (not seen spelled out in this chapter's text) | Arc 6 Ch 3 | |
| Anastasia | Anastasia Hoshin (surname not used in this chapter's text) | Arc 6 Ch 3 | Associated name rendered "Eridna" in this chapter's text — ratified as the interim canonical form (DL-0002 does not cover this; see note below). Monitor spelling consistency against future chapters per §5.3/§8.6 before treating as fully settled. |
| Frederica | Frederica Baumann (surname not used in this chapter's text) | Arc 6 Ch 3 | |
| Meili | Meili Portroute (surname not used in this chapter's text) | Arc 6 Ch 3 | |
| Garfiel | "Garf" (nickname, used by Frederica) | Arc 6 Ch 3 | |
| Roswaal | — | Arc 6 Ch 3 | |
| Ryuzu | — | Arc 6 Ch 3 | Named only, does not appear on-page. |
| Elsa | — | Arc 6 Ch 3 | Named only (deceased), does not appear on-page. |
| Mimi | — | Arc 6 Ch 3 | Named only, does not appear on-page. |
| Mathers | "the ancient Mathers bloodline" | Arc 6 Ch 3 | House/family name. |
| Reid | Reid Astrea (surname not used in this chapter's text) | Arc 6 Ch 55 | First-gen Sword Saint; named only here (left on a lower floor), not on-page. KB spelling "Reid." |
| Rem | — | Arc 6 Ch 55 | Named only (asleep, off-page); central to Ram's arc this chapter. First-person self-ref rule (DL-0005) recorded but no on-page speech yet. |
| Petelgeuse Romanée-Conti | "Betelgeux Romanée-Conti" / "Betelgeux Romanee-Conti" (unaccented) | Pride IF | Canonical per KB reconciliation. Subaru's familiar shortening is the raw's own 「ペテさん」 → **"Pete-san"** (confirmed against the Japanese 2026-07-25, not an inheritance). Accent restored in all instances. |
| Elsa Granhiert | — | Pride IF | Epithet "Guthunter" → **Bowel Hunter** per KB. Major on-page role in Pride IF. |
| Meili Portroute | "Mei Lee" | Pride IF | Canonical per KB. The raw has her address Subaru as 「お兄さん」, so the Japanese-sourced final uses **"onii-san"** throughout, per the honorifics rule and her standing voice note. (The retired WCT final's "mister" was a localization; superseded 2026-07-25.) |
| Julius Juukulius | "Julius Euclius" | Pride IF | Canonical per KB. Epithet 『最優』 renders **"the Finest of Knights"** (KB canonical) — *not* WCT's "the Impeccable"; the vocative 「『最優』さん」 is **"Finest of Knights-san"**. See DL-0024. |
| Reinhard van Astrea | "Reinhardt van Astrea" (most WCT sources, incl. Pride/Gluttony/Greed IF); "Reinhard van Astrea" (Wrath IF) | Pride IF | **Reinhard** is canonical per the KB and DL-0015; every source variant normalizes to it. All four IF finals re-normalized 2026-07-24. |
| Regulus Corneas | — | Pride IF | Sin Archbishop of Greed. Addressed "Regulus-san" by Subaru. |
| Felt | — | Pride IF | |
| Rom | — | Pride IF | Named only; the Loot House's proprietor. |
| Puck | — | Pride IF | Calls Emilia **"Lia."** |
| Crusch Karsten | — | Pride IF | Erased from the world by the White Whale's fog; named only, never on-page. |
| Anastasia Hoshin | — | Pride IF | Named only. |
| Russell | Russell Fellow (surname not used in this text) | Pride IF | Named only; the death dealer's employer. |
| Satella | — | Pride IF | Emilia's alias in the opening loops; Subaru uses it until the Royal Selection notice reveals "Emilia." Both forms preserved exactly where the source uses them. |
| Blue | — | Pride IF | Subaru's designation for the broken knight-healer (raw 『青』), identified in-text as **Felix Argyle** (raw フェリックス・アーガイル). **Subaru's designation stays "Blue"** — never normalized to "Ferris." Julius's dying recognition 「ふぇ、りす……君は……」 renders **"Fe… ris… you…"**; that is the character speaking a name, not the narration resolving the epithet. |
| Tom, Dick, and Harry | "Tom Dick and Larry" (WCT) | Pride IF | The three alley thugs. The raw names them itself: Subaru dubs the trio 「トンチンカン」 (a word meaning *incoherent nonsense*) and calls them トン / チン / カン. Rendered with the English stock phrase for three interchangeable nobodies — **Tom, Dick, and Harry** — which reproduces the device (one dismissive set phrase carved into three names). See DL-0023. |
| Petra-chan | — | Pride IF | Named by Meili as one of her (murdered) friends. Almost certainly **not** the Arc 6 Petra Leyte; left exactly as the source has it, unglossed. |
| Echidna | — | Greed IF | Witch of Greed; Subaru's contracting party. On-page throughout Greed IF (first substantial appearance in the project). |
| Petra Leyte | — | Greed IF | Fourteen in Greed IF; Subaru's personal maid. |
| Garfiel Tinsel | — | Greed IF | |
| Otto Suwen | — | Greed IF | Leaves the camp in Greed IF (remembered speech only). In **Wrath IF** he appears unnamed as the black-suited messenger who addresses Subaru as "Natsuki-san" — **left unnamed**, see DL-0010's sibling note under Open Flags. |
| Volcanica | the Divine Dragon | Greed IF | Named only. |
| Lewes | — | Greed IF | Named only, in connection with the Sanctuary evacuation; a Ryuzu-line name WCT uses. Kept as the source has it. |
| Cecilus Segmunt | — | Wrath IF | Vollachia's First General of the Nine Divine Generals; epithet **the Blue Lightning**. Note the collision: the KB gives "the Blue Lightning" as a Julius epithet too. Both are the source's own usage; neither is altered. |
| Halibel | — | Wrath IF | Kararagi's strongest; epithet **the Admirer**. A beastman shinobi. |
| Sigrum | — | Wrath IF | The elderly merchant killed on a coin toss. |
| Russell Fellow | — | Wrath IF | Named only, as the sender of the offering. |
| Frederica Baumann | — | Wrath IF | Collared and forced to serve as the Purge King's maid. |
| Vincent Vollachia | — | Azamuku IF | Seventy-seventh Emperor of the Sacred Vollachia Empire; also appears masked as **Abel**. KB canonical. Imperial first person 余 → "I" in markedly formal, archaic diction (DL-0034). |
| Chisha Gold | "Chesha Trim" (his original name, given at the end) | Azamuku IF | The Fourth of the Nine Divine Generals; epithet **the White Spider** (『白蜘蛛』). Self-reference 当方 → **"this one"**; ～次第 → **"such is the case"**; ～なぁ → **"I should say"** (DL-0034). |
| Arakiya | — | Azamuku IF | The Two; epithet **the Spirit Eater** (『精霊喰らい』). Four hundred years on, in Sasageru IF, **the Diamond Princess** (『金剛姫』). Terse, fragmentary speech. |
| Madelline Eschart | — | Azamuku IF | The Nine; epithets **the Cloud Dragon** (『雲龍』) and **the Flying Dragon General** (『飛竜将』). Dialect ender っちゃ → **"…, mind"** (DL-0034). |
| Berstetz Fondalfon | — | Azamuku IF | Chancellor of the Empire. Humble self-reference 私奴 → "this servant." |
| Cufman Iluluks | — | Azamuku IF | Second General; of the Insect Cage clan. Sister **Katya Iluluks** (カチュア) named in passing. |
| Goz Ralphon | — | Azamuku IF | The Five; epithet **the Lion Knight** (『獅子騎士』). Framed as a traitor; never on-page. |
| Olbart Dunkelken | — | Azamuku IF | The Three; epithet **the Wicked Elder** (『悪辣翁』). Old-man register; laugh "Ka-ka-kakka!" |
| Yorna Mishigure | — | Azamuku IF | The Seven; epithet **the Polychrome** (『極彩色』). Archaic courtesan register (ありんす/しんしょう) rendered as elevated, old-fashioned diction. |
| Moguro Hagane | — | Azamuku IF | The Eight; appears once as the shifting stone statue of the garden. |
| Groovy Gamlet | — | Azamuku IF | The Six. Named only. |
| Ubilluk | — | Azamuku IF | The Crystal Palace's **Stargazer** (『星詠み』). Drawled 「ぼかぁ」 → the fixed tic **"Myself, I…"** |
| Gustav Morello | — | Azamuku IF | Governor of Ginunhive, the Gladiator Island; of the Multi-Armed. Self-reference 本職 → "this officer." |
| Priska Benedict | — | Azamuku IF | The name Priscilla Barielle went by then; appears only as a mask Chisha wears. |
| The bandana man / the twin-sword man | — | Azamuku IF | Two of Abel's people. **Left unnamed** — the raw withholds both, and the bandana man refuses to let even his partner say his name. (Named in Gluttony IF as **Todd Fang**, a different story's raw; see DL-0035.) |
| ■■■ | ■■■ | Sasageru IF | The Witch of Melancholy, and the name the world's rules will not let anyone say, write or remember. **Reproduced as the raw's own black blocks, verbatim**, including the partial 「ペ■■」 → "Pe■■" — see DL-0032. |
| Veig Adgard | — | Sasageru IF | **the Mad Prince** (『狂皇子』) of the Holy Kingdom of Gusteko; the world's only **spiritkin** (精霊人). Pompous 我輩 → **"we"** (DL-0034); his doubling of his own verbs is preserved verbatim. |
| Nicola Suwen | — | Sasageru IF | Otto Suwen's descendant four hundred years on; merchant. |
| Lumela Ia Juukulius | "Ia" (her quasi-spirit name) | Sasageru IF | One of Julius's six spirits, now a Great Spirit and a spirit princess of the Juukulius domain. Sisters **Rapicha, Soyone, Dolena, Kiara, Cinica**, all killed by the Mad Prince. |
| Rosalind Vollachia | — | Sasageru IF | The **Unified Emperor** four hundred years on; descendant of Abel and Medium. Archaic child-emperor register; catchphrase 「不敬じゃぞ、不敬」 → **"Impertinence. Impertinence."** |
| Clind | — | Sasageru IF | Revealed as a dragonkin; alive four hundred years on. Tic: a one-word summarizing noun appended to each utterance ("Request." "Great debt." "Bitter regret." "Well said."). |
| Amyu Sears | — | Gluttony IF | Fourteen; the only survivor of a village Subaru destroys. Opens and re-enters the story. |
| Regin Suwen | — | Gluttony IF | Otto's younger brother; a livestock doctor. Killed on-page, then read via his Tome of the Dead. |
| Chuden | — | Greed IF (unrendered) | Vice-chairman of the Hoshin Company. Logged from the raw for the future pass. |

---

## Honorifics Policy

Default policy per CLAUDE.md §5.3: follow WCT's own established Manual of Style. Honorifics are kept where WCT keeps them, dropped where WCT drops them, attached as WCT attaches them. No project-specific honorifics opinion. Any deviation requires a Decision Log entry naming the specific case and reason.

---

## Terminology

| Term | Canonical rendering | Type | Capitalization | Italics? | Source of decision |
|---|---|---|---|---|---|
| Confinement Room | Confinement Room | place | Title Case | No | Arc 6 Ch 3 |
| Witchbeast | Witchbeast | creature/faction | Capitalized | No | Arc 6 Ch 3 |
| Witchbeast Master | Witchbeast Master | title/epithet | Title Case | No | Arc 6 Ch 3 |
| Witchbeast Den | Witchbeast Den | place | Title Case | No | Arc 6 Ch 3 |
| Desert Labyrinth | Desert Labyrinth | place | Title Case | No | Arc 6 Ch 3 |
| Sage's Eye | Sage's Eye | place/entity | Title Case | No | Arc 6 Ch 3 |
| the Sage | the Sage | title/epithet | Capitalized ("Sage") | No | Arc 6 Ch 3 |
| Miasma | Miasma | magic/phenomenon | Capitalized | No | Arc 6 Ch 3 |
| Pleiades Watchtower | Pleiades Watchtower (shorthand "the Watchtower" acceptable after first mention) | place | Title Case | No | Arc 6 Ch 3 |
| Augria Sand Dunes | Augria Sand Dunes | place | Title Case | No | Arc 6 Ch 3 |
| White Whale | White Whale (shorthand "the Whale" acceptable after first mention) | creature/epithet | Title Case | No | Arc 6 Ch 3 |
| Bowel Hunter | Bowel Hunter | creature/epithet | Title Case | No | Arc 6 Ch 3 |
| Eight Arms | Eight Arms | creature/epithet | Title Case | No | Arc 6 Ch 3 |
| Witch's Lingering Scent | Witch's Lingering Scent | magic/phenomenon | Title Case | No | Arc 6 Ch 3 |
| Lolimancer | Lolimancer | nickname/epithet (Subaru) | Title Case | No | Arc 6 Ch 3 |
| Hikikomori | Hikikomori | romanized Japanese common noun | Capitalized as a loanword | Yes — italicize on first appearance per chapter per §3.6 | Arc 6 Ch 3 |
| Insignia incident | Insignia incident | event name | Title Case ("Insignia") | No | Arc 6 Ch 3 |
| Priestella | Priestella | place (Water Gate City) | Title Case | No | Arc 6 Ch 1 (canonical per DL-0003; source variant "Pristella") |
| Darepanda | Darepanda | invented item/pun name | Capitalized | No | Arc 6 Ch 3 — attested spelling in WCT's own body text (source glosses it as a variant of "Tarepanda" in a deleted translator's note, but the body text itself reads "Darepanda"); ratified as the interim canonical form per §2.1, no external-knowledge substitution. |
| Taygeta | Taygeta | place (Watchtower library floor) | Title Case | No | Arc 6 Ch 55 |
| Green Room | Green Room | place (room in the Watchtower) | Title Case | No | Arc 6 Ch 55 |
| the Trial | the Trial | event/test (Watchtower) | Capitalized ("Trial") | No | Arc 6 Ch 55 (consistent with KB "The Trials") |
| Return by Death | Return by Death | Authority/power | Title Case | No | Pride IF (source ALL-CAPS "RETURN BY DEATH" normalized to roman Title Case per §Emphasis — it is an invented proper noun, not emphasis) |
| Sin Archbishop of [Sin] | Sin Archbishop of Sloth / of Greed; "representing Pride" | rank | Title Case | No | Pride IF — source "Cardinal of Sin," "Bishop of PRIDE," "Cardinal of Sloth/Greed" all normalized per KB reconciliation |
| Unseen Hand | the Unseen Hand | Authority | Title Case | No | Pride IF |
| Fingers | the Fingers | Witch Cult rank/bodies | Capitalized | No | Pride IF (lowercase "fingers" kept inside Petelgeuse's and Subaru's dialogue where the source has it) |
| Possession | Possession | Authority | Capitalized | No | Pride IF |
| Gospel | the gospel | Witch Cult item | lowercase in dialogue as the source has it | No | Pride IF |
| Guiltylowe | Guiltylowe | Witchbeast | Title Case | No | Pride IF (source "Guiltilaw"; canonical per KB) |
| Loot House | the Loot House | place (Capital slums) | Title Case | No | Pride IF |
| Shopper's Lane | the Shopper's Lane | place (Capital street) | Title Case | No | Pride IF |
| Dragonblade | the Dragonblade | weapon (Reinhard's) | Title Case | No | Pride IF — source's own term; not substituted with any external canonical name |
| Lugunica | Lugunica (adj. Lugunican) | place (the Kingdom) | Title Case | No | KB canonical; source variant "Lugnica" normalizes to it per DL-0015. All finals reconciled 2026-07-24. |
| That Person | That Person | epithet (Beatrice's awaited one) | Title Case | No | Greed IF / Wrath IF — see DL-0010. Greed IF's source renders it 『They』, Wrath IF's "That Person"; unified to the latter. |
| Great Rabbit | the Great Rabbit | Witchbeast | Title Case | No | Greed IF — source "Sizeable Hare" normalized to the KB canonical, see DL-0012. |
| Forbidden Library | the Forbidden Library | place | Title Case | No | Greed IF / Wrath IF — the project's established rendering (used in `arc06_ch002_final.md` and `if_gluttony_final.md`, and dominant in the raws); the two stray "Forbidden Archive" instances in the Greed IF source were normalized to it. |
| Royal Selection | the Royal Selection | event | Title Case | No | Greed IF — the source's stray "Royal Election" normalized to the project's established form. |
| Return by Death | Return by Death | Authority/power | Title Case | No | Greed IF — 『Return by Death』 brackets stripped; roman, not italicized, per CLAUDE.md §Names. |
| Door Crossing | Door Crossing | magic (Beatrice's) | Title Case | No | Wrath IF |
| Magic Hour Crystal | Magic Hour Crystal | object (timekeeping) | Title Case | No | Greed IF — source also has "Magical Hour Crystal"; unified to the shorter form. |
| Black Crystal | the Black Crystal | object (Subaru's pendant) | Title Case | No | Greed IF |
| Divine Protection of Soul Language | Divine Protection of Soul Language | Divine Protection (Otto's) | Title Case | No | Greed IF — the source's own rendering; not substituted with the KB's descriptive phrasing. |
| Pandemonium | Pandemonium | place (the organization's castle) | Title Case | No | Wrath IF |
| Pleiades | Pleiades | organization (the Purge King's) | Title Case | No | Wrath IF — note the collision with the Pleiades Watchtower; the source names both, and neither is altered. |
| Purge King | the Purge King | title/epithet (Subaru) | Title Case | No | Wrath IF |
| Heavenly Sword | the Heavenly Sword | rank/goal (swordsmanship) | Title Case | No | Wrath IF |
| Dream Sword Masayume / Fiend Sword Murasame / Dragon Sword Reid | as given | named swords | Title Case | No | Wrath IF |
| Nine Divine Generals | the Nine Divine Generals | rank (Vollachia) | Title Case | No | Wrath IF |
| Four Great Nations | the Four Great Nations | place-group | Title Case | No | Wrath IF |
| Four Great Spirits | the Four Great Spirits | entities | Title Case | No | Wrath IF |
| Witch of Glaciation | the Witch of Glaciation | epithet (Emilia) | Title Case | No | Wrath IF |
| Beast of the End | the Beast of the End | epithet (Puck) | Title Case | No | Wrath IF |
| Elior Forest | Elior Forest | place | Title Case | No | Wrath IF |
| the Nine Divine Generals; the One–the Nine | as given | rank + seats (Vollachia) | Title Case | No | Azamuku IF — 一将/二将 → "First General"/"Second General"; the seats 『壱』–『玖』 → the One, the Two … the Nine |
| the Sacred Vollachia Empire | the Sacred Vollachia Empire | place | Title Case | No | Azamuku IF (神聖ヴォラキア帝国); "the Unified Vollachian Empire" four hundred years on, Sasageru IF |
| Lupugana | Lupugana | place (imperial capital) | Title Case | No | Azamuku IF |
| the Crystal Palace | the Crystal Palace | place | Title Case | No | Azamuku IF (水晶宮) |
| Chaos Flame | Chaos Flame, the demon city | place | Title Case | No | Azamuku IF (魔都カオスフレーム) |
| Ginunhive, the Gladiator Island | Ginunhive | place | Title Case | No | Azamuku IF (『剣奴孤島』); 剣奴 → "gladiator"; 『呪則』 → **the Curse Rule** |
| the Great Disaster | the Great Disaster | event | Title Case | No | Azamuku IF (『大災』) |
| the Art / mask | the Art; a mask | power (Chisha's) | "the Art" Title Case; "mask" lowercase | No | Azamuku IF — see DL-0030 |
| sword wolf | sword wolf | epithet (Vollachian) | lowercase | No | Azamuku IF (剣狼) |
| the Wise Emperor | the Wise Emperor | epithet (Vincent) | Title Case | No | Azamuku IF (『賢帝』) |
| the Magritza Guillotine | the Magritza Guillotine | event/place | Title Case | No | Azamuku IF |
| Invisible Providence | Invisible Providence (short form "Invi-Pro") | Authority | Title Case | No | Azamuku IF — the raw uses the katakana インビジブル・プロヴィデンス, Subaru's own coinage, not 見えざる手; the KB lists both, so the katakana form is kept where the katakana is what the raw has. Contrast the **Unseen Hand** row (Pride IF), which renders 見えざる手. |
| Beatromin | Beatromin | invented noun (Subaru) | Capitalized | No | Azamuku IF |
| the Agzad Frozen Glacier | the Agzad Frozen Glacier (the Agzad Canyon) | place | Title Case | No | Sasageru IF (アグザッド絶氷河/渓谷) |
| the Mogorade Great Vent | the Mogorade Great Vent | place | Title Case | No | Sasageru IF (モゴレード大噴口) |
| the Witch of Melancholy | the Witch of Melancholy | epithet | Title Case | No | Sasageru IF (『憂鬱の魔女』). Note the collision with the KB's Hector, Witch of Melancholy/Gloom: this is a different, later Witch, and neither is altered. |
| Compress Agony / Compression | Compress Agony; Compression | Authority (the Witch of Melancholy's) | Title Case | No | Sasageru IF (『コンプレス・アゴニー』/『圧縮』) |
| the Cursed Blade Aion | the Cursed Blade Aion | demon sword | Title Case | No | Sasageru IF (『呪剣』アイオーン) |
| Divine Protection of Adaptation / Solitude / Repetition / Indomitability | as given | Divine Protections (the Mad Prince's) | Title Case | No | Sasageru IF |
| spiritkin | spiritkin | species | lowercase | No | Sasageru IF (精霊人), formed on the established "dragonkin" (竜人) |
| the Boulder / the Spirit Beast / the Slasher | Muspel the Boulder; Odglass the Spirit Beast; the Slasher | Four Great Spirits | Title Case | No | Sasageru IF (『石塊』/『霊獣』/『通り魔』) |
| E.M.M. / E.M.T. | E.M.M.; E.M.T. | magic (Subaru & Beatrice) | as given | No | Sasageru IF (Ｅ・Ｍ・Ｍ / Ｅ・Ｍ・Ｔ) |
| Ol Shamak / Al Shamak | as given | shadow magic | Title Case | No | Sasageru IF / Azamuku IF |
| Nii-cha | Nii-cha | Beatrice's name for Puck | Capitalized | No | Sasageru IF (にーちゃ) — kept, per the honorifics rule, as her own address form |
| Earlham Village | Earlham Village | place | Title Case | No | Sasageru IF — the raw's アーラム romanizes as "Arlam"; the KB canonical **Earlham** wins per DL-0015. |
| Kostuul | Kostuul | place | Title Case | No | Sasageru IF (コスツール) |
| the Tome of the Dead | the Tome of the Dead (pl. Tomes) | item (Taygeta) | Title Case | No | Gluttony IF (『死者の書』) |
| patchwork | patchwork | refrain | lowercase | No | Gluttony IF (ツギハギ) — the 32-repetition run is reproduced at exactly 32 |
| the Hoshin Sayings | the Hoshin Sayings | corpus of aphorisms | Title Case | No | Sasageru IF (ホーシン語録) |
| zori / kiseru / kunai / shinobi / kata | as given | romanized Japanese common nouns | lowercase | Yes — italicize on first appearance per story, as with *Hikikomori* | Wrath IF (*kata* in Wrath IF; *kimono* left roman as a naturalized English word) |

---

## Voice Notes

*(All notes below are provisional — one chapter of evidence only. Per §5.5, propose re-review once each character has appeared in 2–3 chapters.)*

### Natsuki Subaru
- Register: informal, conversational, first-person self-narrating voice that bleeds into the surrounding third-person narration; rambling asides, meta/pop-culture-flavored self-commentary.
- Signature constructions: mid-sentence trailing-off ("There's that too, but."); rhetorical self-interruption and self-mockery; stacked exclamation points and short punchy retorts in dialogue; casual contractions ("gonna," "wanna," "dunno").
- Tics & catchphrases: "Emilia-tan" (affectionate nickname, always hyphenated); self-referential third-person naming ("Natsuki Subaru will..."); exclamatory rejection ("Okay, rejected!"); "*ultra cool*" as a self-aware catchphrase.
- Pronouns/address: calls Emilia "Emilia-tan"; addresses others by name/title as given to him.
- What NOT to "fix": his digressive, run-on narration voice and stacked exclamation points; self-deprecating exaggeration; informal register bleeding into third-person narration appears to be authorial/focalized, not translation noise — do not smooth it toward neutral prose.
- Evidence: Arc 6 Ch 3 only — provisional; needs corroboration from further chapters before being treated as stable.

### Emilia
- Register: earnest, simple, warm; elongates words for emphasis.
- Signature constructions: short repeated exclamations for emphasis ("I'm against it! I am against it!"); trailing ellipses when uncertain ("I-I'll try…?").
- Tics & catchphrases: vowel-elongation for enthusiasm ("reaaally"); doubled emphatic lines as deliberate repetition, not redundancy.
- Pronouns/address: uses first names, no honorifics of her own, for the party.
- What NOT to "fix": elongated-vowel spelling and doubled emphatic exclamations — both read like translation noise (repetition) but are voice/emphasis and must survive per §2.3.
- Evidence: Arc 6 Ch 3 only — provisional.

### Julius
- Register: formal, elevated, self-consciously courteous even when critical; long subordinate clauses; avoids contractions in most of his dialogue, with rare exceptions (this chapter has one: "it's," in "But do you think it's possible?").
- Signature constructions: hedged, multi-clause criticism; formal concessive openers ("Nevertheless," "Although,").
- Tics & catchphrases: addresses Emilia as "Emilia-sama"; uncontracted verb forms throughout ("I do not believe," "I am wondering").
- Pronouns/address: addresses Subaru by name plainly; maintains formal register even in banter.
- What NOT to "fix": his stacked subclauses and formality would fail the §4.4 hedge-stacking/overqualification checklist if this were narration, but this is characterization (§4.2 Q3) — leave every subclause intact.
- Evidence: Arc 6 Ch 3 only — provisional.

### Anastasia
- Register: working-class/merchant dialect, contractions and dropped g's rendered phonetically.
- Signature constructions: dialect spelling ("floatin'," "'round," "ain't," "didn'tcha," "what'cha," "ya," "ya should've").
- Tics & catchphrases: addresses others with "-chan"/"-kun" regardless of their age ("Beatrice-chan," "Natsuki-kun"); short rhetorical questions ("So?", "…is that it?").
- Pronouns/address: familiar, unceremonious address toward everyone including nobility/adults.
- What NOT to "fix": every dropped-g/dialect spelling is voice, never to be normalized to standard English.
- Evidence: Arc 6 Ch 3 only — provisional.

### Frederica
- Register: polite, formal maid register; deferential but capable of dry understatement.
- Signature constructions: formal imperative/instructional phrasing ("I shall be guiding you all, now."); apologetic framing when discussing her brother's conduct.
- Tics & catchphrases: addresses Subaru as "Subaru-sama"; calls Garfiel "Garf" affectionately but "my foolish younger brother" when apologizing for him.
- Pronouns/address: -sama for Subaru; formal titles generally.
- What NOT to "fix": her formality should not be smoothed into casual English even where the register reads stiff by modern standards.
- Evidence: Arc 6 Ch 3 only — provisional.

### Meili
- Register: childlike, playful, blunt; states dark subject matter matter-of-factly, without apparent affect. (Corroborated Arc 6 Ch 55: same sing-song affect while probing Subaru about "yesterday.")
- Signature constructions: elongated syllables for a sing-song childish affect ("pre~tty," "cu~te," "Oka~y," "lo~t"); simple declarative sentences even for menacing content.
- Tics & catchphrases: "onii-san" for Subaru, "onee-san" for Emilia; "Mama" (always this word, never a name); "bad animal-sans" for Witchbeasts (the -san honorific attached to "animal" itself, not to a proper name).
- Pronouns/address: onii-san/onee-san address forms; -san attached even to non-name nouns as her own idiosyncrasy.
- What NOT to "fix": elongated/childish spelling and her flat affect toward violence and danger — both are characterization, not a tone mismatch to be smoothed over.
- Evidence: Arc 6 Ch 3 only — provisional.

### Ram
- Register: cool, clipped, imperious; blunt declaratives; dry contempt (esp. toward Subaru).
- Signature constructions: flat matter-of-fact judgments; the snort "hah" as punctuation.
- Tics & catchphrases: calls Subaru "Barusu"; **self-reference is rendered in the FIRST person**, per DL-0005 — WCT's third-person self-naming ("Ram is disappointed," "better than Ram's") is converted to "I am disappointed," "better than mine," etc., to match the anime English sub's voice. Her imperious register is otherwise untouched.
- Pronouns/address: "Barusu" for Subaru; addresses others plainly/by title.
- What NOT to "fix": her coldness, self-confidence, and contempt are voice, not noise. The ONLY licensed change to her self-reference is third→first person (DL-0005); do not soften the attitude the first-person form now carries.
- Evidence: Arc 6 Ch 1 (self-reference conversions applied there) — provisional.

### Rem
- Register: gentle, earnest, devoted (asleep for most of Arc 6; rarely on-page speaking).
- Tics & catchphrases: **self-reference rendered in the FIRST person**, per DL-0005 — WCT third-person self-naming ("Rem thinks…") becomes "I think…", matching the anime English sub. (Same rule as Ram.)
- Pronouns/address: attaches honorifics as WCT gives them.
- What NOT to "fix": only the third→first self-reference conversion is licensed (DL-0005); nothing else about her register.
- Evidence: none on-page yet in rendered chapters — provisional, rule recorded ahead of her first speaking scene.

### Beatrice
- Register: archaic, haughty, affectionate-beneath-the-prickliness; inverted, sentence-final tics.
- Signature constructions: line-final "…, I suppose" / "…, in fact" (WCT "kashira" rendering — repetition is the point, never varied away).
- Tics & catchphrases: **refers to herself in the THIRD person as "Betty" — always "Betty," never "Beatrice" and never converted to first person** (DL-0005). This is the inverse of the Ram/Rem rule and matches the anime English sub, where "Betty" is her iconic self-name. Others may call her "Beatrice"/"Beatrice-chan"/"Beako"; only *her own* self-reference is fixed to "Betty."
- Pronouns/address: "Betty" for herself; "Mother" for Echidna; addresses Subaru by name.
- What NOT to "fix": the "…, I suppose / in fact" tics and the third-person "Betty" self-reference — both are voice, preserved verbatim every time.
- Evidence: Arc 6 Ch 1–2 — provisional.

### Shaula
- Register: brash, flirtatious, ditzy; teasing devotion to Subaru; comic-relief cadence that turns unsettling when the mood is grave.
- Signature constructions: playful complaints and mock-offense; blunt reported speech when quoting "Master-sama."
- Tics & catchphrases: calls Subaru "Master-sama"; the self-satisfied interjection **"I'm Maicching~"** (rendered verbatim, elongated tilde kept); references her own figure for comic effect.
- Pronouns/address: "Master-sama" for Subaru.
- What NOT to "fix": her silliness and the "Maicching~" tic are voice; do not normalize even when the surrounding scene is serious (the tonal clash is noted in-text as deliberate).
- Evidence: Arc 6 Ch 55 — provisional (first voice note; corroborate in later chapters).

### Natsuki Subaru — Pride IF variant
- Register: the same slangy, contraction-heavy, self-narrating voice as the main story ("gonna," "kinda," "dunno," "heck," "wouldda," "'bout"), but stripped of the pop-culture riffing and warmth; the jokes that remain are flat and cruel, aimed at people he is about to kill.
- Signature constructions: dropped subject pronouns at the head of a sentence ("Went out of my way to pick you up," "Wouldn't be able to pull off part of my goal that way"); mock-courtesy toward victims, always as an honorific and never localized ("Regulus-san," "Pete-san," "Blue-san," "Finest of Knights-san," "Margrave-san" — all of them the raw's own 「さん」); the flat two-beat sentence used as a verdict ("You went after Emilia. Make the regret a long one.").
- Tics & catchphrases: none of the main-story ones appear ("Emilia-tan," "ultra cool," "Okay, rejected!" are all absent) — **do not import them.**
- What NOT to "fix": his affectlessness about killing, and the abrupt swings from banter to sincerity, are the whole point of this route. Do not soften the cruelty and do not warm up the register toward main-story Subaru.
- Evidence: Pride IF only — provisional, and expressly scoped to this IF route.

### Elsa Granhiert
- Register: unhurried, courteous, faintly caressing; complete, well-formed sentences even mid-slaughter. Almost no contractions.
- Signature constructions: polite hedged openers ("Goodness," "Oh my," "It seems," "I do believe"); the aesthetic verdict delivered as a compliment ("Wonderful. Beautiful."); pleasure-words attached to violence ("it's wonderful," "very, very lovely").
- Tics & catchphrases: "Wonderful"; announcing her own name and title before a fight ("Elsa Granhiert. The Bowel Hunter."); frank statements of appetite stated as simple preference ("I do the things I want to do").
- What NOT to "fix": her courtesy is not politeness, it is appetite; never make her snarl, and never contract her speech to raise the tempo of a fight scene.
- Evidence: Pride IF — provisional.

### Petelgeuse Romanée-Conti
- Register: shrieking, archaic, over-Latinate; long exclamatory clause-chains that break into single hammered words ("My! *Faculties!*").
- Signature constructions: rhetorical triads of near-synonyms ("At this juncture, at this opportunity, in these very circumstances"); "*Indeed!*" / "*Exactly!*" / "*Correct!*" as one-word confirmations; degenerating repetition under stress ("what are you saying what are you saying areyousayingareyousaying").
- Tics & catchphrases: *diligence*, *sloth*, "the Witch's love," "gospel," "vessel"; self-harm mid-speech.
- Typography: WCT sets his shouting in ALL-CAPS. Per CLAUDE.md §Emphasis this is **normalized to italics**, used at the peaks only (his voice is human, not mechanical) — not converted to a wall of italics, and never left as caps.
- What NOT to "fix": the clause-stacking, the elongated vowel runs ("diligenceeeeeeeeeeeee"), and the sheer redundancy are characterization; do not prune them as translation noise.
- Evidence: Pride IF — provisional.

### Reinhard van Astrea
- Register: measured, uncontracted, formally courteous even to a mass murderer; complete sentences, no slang, no rhetorical flourish.
- Signature constructions: concessive openers ("Fundamentally, this is where I would advise you to surrender, but—"); flat statements of duty; the plain declarative used as a death sentence ("But it will be the day of your death").
- What NOT to "fix": his stiffness is the character. He is also the only figure in this route whose composure cracks — that crack is carried by *what* he says, never by loosening his diction.
- Evidence: Pride IF — provisional.

### Regulus Corneas
- Register: aggrieved, hectoring, self-congratulating; long self-justifying sentences that collapse into shrieked questions.
- Signature constructions: stacked "?!" interrogatives; moral vocabulary turned inside out ("Do you comprehend the immorality and the wickedness of your deeds!"); recitations of his own modesty ("Wanting for little, conscious of sufficiency, humble and without avarice").
- Tics & catchphrases: refers to his wives by number; "prat," "strumpet," "scum" as insults.
- What NOT to "fix": the total sincerity of his self-image — the horror of him is that he is not being ironic. Never write him as knowingly hypocritical.
- Evidence: Pride IF — provisional.

### Blue (Felix Argyle)
- Register: hollowed-out, childlike, repetitive; short broken sentences circling a hole in his memory.
- Signature constructions: the unanswerable question repeated ("Someone, tell me. Tell me. Why am I…"); seeking reassurance in doubled tags ("Right? Right?").
- Tics & catchphrases: **"Her Highness"** for the person the White Whale erased (raw 「殿下」, which carries no gender; English forces one and the same scene names the erased person as Crusch Karsten — see DL-0025. The *person* stays missing; only the pronoun is settled); "Subaru-sama." The raw gives him one surviving katakana 「ネ」 sentence-final (「必要なこと、なんですよネ？」), rendered as a soft tag question rather than as cat-speak — the register is hollowed out, not playful.
- What NOT to "fix": the repetition is the damage. Do not vary it away, and do not give him back a coherent object for his devotion.
- Evidence: Pride IF — provisional.

### Puck
- Register: light, dry, faintly amused, with steel under it; contractions, short sentences.
- Tics & catchphrases: calls Emilia **"Lia."**
- Evidence: Pride IF — provisional (one short scene).

### The nameless death dealer (Russell's man)
- Register: precise, formal, mordant; no contractions; merchant's aphorisms delivered deadpan.
- Signature constructions: the flat correction of a compliment ("That man's right hand is at the end of his arm. What I am is a slave."); refusing intimacy as policy ("This way we can both relax").
- Naming: **unnamed on purpose** — he declines to give a name and declines to ask for one. Never invent one.
- Evidence: Pride IF — provisional.

### Echidna
- Register: poised, playful, faintly pedantic; complete and balanced sentences, few contractions; an academic's precision wrapped in a hostess's charm.
- Signature constructions: the softening tag "…, you know?" and the coy interrogative "…, mhm?"; mock-wounded protests ("How scathing of you"); the flat, clinical restatement of a cruelty as though it were a finding ("It would be more convenient for you if she were a doll who simply did as you said").
- Tics & catchphrases: "My, my"; "Good grief"; "Truly a pity"; addressing Subaru as "contractor-dono" when she is being theatrical; the shared figure "like parallel lines."
- What NOT to "fix": her cruelty is delivered in the same even, courteous tone as her kindness — never sharpen it into a sneer. The poison and the comfort must sound identical, because to her they are the same act.
- Evidence: Greed IF — provisional (one story, but a large body of dialogue).

### Petra Leyte
- Register: bright, warm, dutifully formal with the edges of a fourteen-year-old showing through.
- Signature constructions: elongated vowels when her guard drops ("sunnyyyyyy"); the tag "y'know"; the slip from maid's register into a girl's complaint and back ("Jeez, please stop treating me like a kid").
- Pronouns/address: "Subaru-sama," even when she is scolding him.
- What NOT to "fix": the wobble between the maid's shell and the child underneath is the character; do not smooth her into one or the other.
- Evidence: Greed IF — provisional.

### Garfiel Tinsel
- Register: rough, clipped, heavily elided slang; aggression as a cover for a wounded pride.
- Signature constructions: dropped initial syllables rendered with an apostrophe ("'Ut yer trap," "' don't need t' stand"); "yer," "wi'out," "ya," "'m gonna."
- What NOT to "fix": every elision is voice. Do not regularize his speech even where it strains readability.
- Evidence: Greed IF — provisional.

### Roswaal L. Mathers
- Register: courteous, arch, insinuating; long clauses delivered at leisure, with the drawl written into the spelling.
- Signature constructions: elongated vowels on a stressed word, placed unpredictably ("quiiiiiite," "feeeeeel," "wooonder," "talkaaaaaative," "Iiiiiiiiiiiif," "thaaaaaaaaaat"); praise used as pressure; the clown's shrug deployed at the cruelest line.
- What NOT to "fix": the elongations are the voice and must be reproduced letter for letter, not summarized as "he drawled." Do not regularize their vowel counts.
- Evidence: Greed IF, Pride IF, Wrath IF — provisional.

### Cecilus Segmunt
- Register: chatty, theatrical, cheerfully rude; a swordsman with a performer's vocabulary and no political instincts at all.
- Signature constructions: stage-and-script metaphors ("the world's star actor," "ad-lib"); breezy self-deprecation immediately after a display of lethal skill; questions asked of people he is about to kill.
- Tics & catchphrases: "boss" for Subaru; "-san"/"-dono" attached liberally; the deliberate mispronunciation **"ocyan"** for *ocean* (a katakana joke — reproduce it, never correct it); "Mayonnaise is scary" as his stated weakness.
- What NOT to "fix": his flippancy in grave scenes is the point, and so is the fact that he is not joking about the Heavenly Sword. Never make him sound sinister; the horror is that he does not.
- Evidence: Wrath IF — provisional.

### Halibel
- Register: laconic, dry, worldly; a heavy elided dialect, slower and lazier than Garfiel's.
- Signature constructions: "ya," "yer," "'round," "ain't," "prolly," "don't'cha," "haven't'cha," "ta" for *to*, "mah" for *my*.
- Tics & catchphrases: "Su-san" for Subaru, "Ce-san" for Cecilus; the kiseru pipe as punctuation between lines.
- What NOT to "fix": the dialect, and the unhurried tempo that survives even a crisis.
- Evidence: Wrath IF — provisional.

### Natsuki Subaru — Wrath IF variant (the Purge King)
- Register: quiet, courteous, apologetic — and absolute. He asks rather than orders, thanks people he is about to kill, and apologizes for frightening them.
- Signature constructions: polite address to subordinates and victims alike ("Sigrum-san," "Halibel-san," "Cecilus-san"); the flat interruption ("I'm talking"); a rambling digression offered as courtesy and functioning as threat; one-word verdicts ("Heads," "Tails," "Hmm").
- What NOT to "fix": the politeness is not irony and not a mask he drops — it is how the fear expresses itself. Never write him as gloating, and never let the register break, except where the source itself breaks it (the screaming refusal at the end).
- Distinct from the Pride IF variant, which is cold and mocking; do not blend them.
- Evidence: Wrath IF — provisional, and expressly scoped to this IF route.

---

## Open Flags (Greed IF / Wrath IF)

- **The unnamed messenger (Wrath IF)** — the black-suited young man who delivers Russell Fellow's offering, opens the Kingdom's assault, and later knifes Subaru while calling him "Natsuki-san." The source never names him and WCT labels his one recalled line only as an epithet of Subaru's. Every signal points one way, and the concealment is clearly deliberate: **left unnamed**, per the fidelity rule on preserved ambiguity. Do not resolve it in any later render.
- **The opening strangling scene (Wrath IF)** — neither party is named; the woman is identified only by pink irises and the word "Barusu" at the story's close. Preserved. The source's pronouns for the victim alternate between "they" and "him"; rendered consistently as **he**, which the source itself uses, without resolving the identity.
- **Image captions in the raws** — `greed_if_route.md` contains a stray "Art Source" line and an inline "(TL Note: …)" gloss; `wrath_if_route.md` contains "Cecilus OBORERU / [Picture Source]" and a bare "Halibel" caption. All removed as tooling residue per §Strip leftover rendering junk.
- **"Petra-chan" (Greed IF)** — the Greed IF Petra is the Arc 6 Petra Leyte and is unrelated to the dead friend Meili names in Pride IF. The collision is coincidental; neither was altered.

---

## Open Flags (Pride IF)

**Four of the five flags below were artifacts of the WCT extraction and are closed by the Japanese source** (`raws_jp/if/if_pride_jp.md`, 2026-07-25). They are kept, not deleted, so the guesses stay auditable against what the raw actually says.

- ✅ **CLOSED — `"...oi, son."`** (Julius's dying line) — the guess was "…Poi. Son.", a dropped leading "p" echoing Subaru's "trust is a sweet poison." The Japanese is 「……ぉ、く」 (raw l. 1271): the tail of 毒 *doku*, "poison," with the voiced consonant lost as his voice fails — the same device, independently confirmed. Current final: **"…oi… son."**
- ✅ **CLOSED — `"Fhel, is... you..."`** (Julius recognizing Blue) — the Japanese is 「ふぇ、りす……君は……」 (raw l. 1257), a broken *Ferisu*. Rendered **"Fe… ris… you…"**; the old guess "Fel… is that… you…" inserted a verb the source has not got.
- ✅ **CLOSED — `"—σσσσ"`** (the Guiltylowe's growl) — the Japanese is 「――――ッッ」 (raw l. 1643), an ordinary wordless beat-line, not damage. Rendered as narration: **"Something roared beside him."**
- ✅ **CLOSED — trailing contamination** (WCT raw ll. 1371–1899, see DL-0006) — an artifact of that file only. The Japanese raw ends cleanly at 『ゼロカラアヤマツイセカイセイカツ』　～fin～, which is a serialization sign-off and is not rendered.
- ⚑ **OPEN — "Petra-chan"** (raw l. 865, 「ペトラちゃん」) — Meili names a dead friend with a name that collides with Arc 6's Petra Leyte. Confirmed present in the Japanese. Left untouched.

---

## Decision Log

DL-0001 | 2026-07-23 | Arc 6 Ch. 3 | Third-party "Quickdraft"-style compiling-tool boilerplate (e.g. a placeholder "# My Book" / "## Chapter One" header, and an empty trailing "### Scene One" heading) found wrapping the actual WCT content in a `_raw.md` file is treated as a serialization/tooling artifact under the spirit of §3.10, even though §3.10 does not literally enumerate a third-party compiling tool's template headers. Node 1 removes it and replaces the placeholder heading with the correct `# Chapter N — Title` per §3.4, sourced from WCT's own published chapter title (bibliographic metadata, not invented). | Prevents this judgment from being re-derived chapter by chapter whenever a raw file arrives pre-processed through this (or a similar) compiling tool; keeps the removal auditable and consistent. | scope: global (any future `_raw.md` exhibiting this same compiling-tool boilerplate pattern) | supersedes: —

DL-0002 | 2026-07-23 | Arc 6 Ch. 3 | Some raw source files render all dialogue in script-style cues (`Name: [dialogue]`), a parsing artifact of the sourcing tool rather than WCT's usual inline-quote convention. Node 1 converts brackets to double curly quotes (`Name: [text]` → `Name: "text"`), keeping the "Name:" prefix exactly as positioned in the source, inventing no dialogue tag/verb. Unattributed speakers marked `???:` are left as `???:` — the ambiguity of who is speaking is preserved, not resolved. Sub-case: a wordless collective reaction rendered as a dialogue-style line attributed to a group label (e.g. "Everyone: [——]") containing only a dash and no actual words is given the same mechanical treatment — brackets to quotes, doubled dash to a single em dash — with no new formatting convention invented for it. | Keeps this conversion uniform across any future chapter sourced through the same script-style tooling, and prevents re-litigating the wordless-collective-reaction sub-case each time it recurs. | scope: global (any future `_raw.md` using this `Name: [...]` script format, including its wordless-collective-reaction sub-case) | supersedes: —

DL-0003 | 2026-07-23 | Arc 6 Ch. 1 | Canonical spelling of the Water Gate City is **Priestella**; the WCT source variant **Pristella** is normalized to it in every final. Per the ruling that `REZERO_KNOWLEDGE_BASE.md` / `GLOSSARY.md` decisions carry more authority than any already-finalized chapter (finals may contain mistakes), this supersedes the earlier informal use of "Pristella" in the first-approved Ch. 3 final; that final was re-normalized to "Priestella" on this date. | Locks a single canonical spelling matching the KB so the name never forks across the arc. | scope: global (all chapters, all arcs) | supersedes: —

DL-0004 | 2026-07-23 | Arc 6 Ch. 1 | Typographic house style for all finals is **American literary convention with curly (typographic) quotation marks**: `"…"` for speech, `'…'` for quotes-within-quotes, `'` for apostrophes/elisions (incl. dialect: `'bout`, `fightin'`). Straight ASCII quotes/apostrophes in a final are normalized to their curly forms; line-initial dialogue takes an opening `"`. This supersedes the straight-ASCII-quote rendering used in the first-approved Ch. 3 final, which was re-normalized to curly quotes on this date; Ch. 1–2 were rendered curly from the outset. | KB/CLAUDE.md authority over prior finals; makes the quote convention enforceable and uniform rather than per-chapter drift. | scope: global (all chapters, all arcs) | supersedes: —

DL-0005 | 2026-07-24 | Arc 6 Ch. 1 | **Character self-reference is aligned to the anime English sub** (owner-directed voice convention). Specifically: (a) **Rem and Ram** — where WCT has them refer to themselves in the third person by name ("Ram is disappointed," "better than Ram's"), convert to the first person ("I am disappointed," "better than mine"); (b) **Beatrice** — keep her third-person self-reference but always as **"Betty"** (never "Beatrice," never first person). This applies to a character's *own* self-reference only; how others address them is unchanged, and no plot content, lines, or imagery are imported from the anime — this governs English voice/register alone. Applied retroactively to Arc 6 Ch. 1 (four Ram lines converted); Beatrice already conformed. | Aligns the finals' character voices with the established, widely-recognized anime-sub English register these characters "sound like," while staying within a voice/register choice rather than a content import; recorded so future renders don't re-litigate it or drift. | scope: global (all chapters, all arcs; Rem, Ram, Beatrice) | supersedes: —

DL-0006 | 2026-07-24 | Pride IF | **A raw file may contain trailing content that belongs to a different story; it is excluded, not rendered.** `if_routes/pride_if_route.md` ends the Pride IF story at raw l. 1370, followed by (a) a translator's footnote on *aishiteru*, (b) roughly 520 lines of the Arc 6 Ch. 3 raw text ("The Little Girl's Cell"), pasted in whole with its own `Name: [dialogue]` script cues and translation notes, and (c) a trailing `### Scene One` compiling-tool stub. This is sourcing/tooling contamination of the same family as DL-0001 and DL-0002, not story content, and the Ch. 3 material is already rendered separately at `final_chapters/arc_6/arc06_ch003_final.md`. Node removes all of it and flags the raw file for a human to repair at source. The raw is never modified. | Prevents a whole foreign chapter being silently appended to an IF-route final, and prevents the judgment being re-derived if another raw arrives with the same paste error. | scope: global (any raw file whose tail contains content from a different chapter/story) | supersedes: —

DL-0007 | 2026-07-24 | Pride IF | **Present-tense WCT narration is rendered in past tense.** The Pride IF translation is narrated almost entirely in the English present ("Subaru turns toward the voice"); every other source in this project (Gluttony IF, all Arc 6 chapters) is past. Present tense here is a translator's stylistic choice at the point of language transfer, not an authorial device — Japanese narration alternates non-past and -ta freely — and the target register (the official English LN, and the translated-realist-novel toolkit in CLAUDE.md §Craft target) is past tense. Finals are therefore uniformly past tense across the reader app. Tense conversion is treated as register repair, never as license to alter what happens. | Keeps every page of the reader app in one narrative tense, and settles the question before the next present-tense source arrives. | scope: global (all chapters, all IF routes) | supersedes: —

DL-0008 | 2026-07-24 | Pride IF | **Em dashes are set closed** (`word—word`), per CLAUDE.md §Punctuation normalize ("set closed, no surrounding spaces"). The Pride IF re-render is conformed to this. Flagged: `final_if_routes/if_gluttony_final.md` and the Arc 6 chapter finals were rendered with spaced em dashes (` — `) and do **not** yet conform; they should be normalized in a later pass. Recorded so the two styles are not treated as a live choice. | The rule already exists in CLAUDE.md but was not applied in the first round of finals; this pins which way the drift gets resolved. | scope: global (all finals) | supersedes: —

DL-0009 | 2026-07-24 | Pride IF | **Unattributed montage lines get light attribution.** Where the source runs a block of quoted lines from different speakers with no tags at all, identifying each only by voice (Pride IF's five-line accomplice montage: Meili, Elsa, Blue, the nameless death dealer, Roswaal), each line receives the lightest possible tag or beat. This is not treated as resolving a deliberate ambiguity under the fidelity rule, because every speaker is unambiguously determinable from their own voice-note tics inside the line; the TOP PRIORITY speaker-clarity rule governs. Genuinely withheld speakers (`???`, a not-yet-revealed voice) remain unattributed as always. | Draws the line between "the source withholds a speaker" (preserve) and "the source expects you to recognize a voice" (tag it), so the montage device is not used as a loophole against the clarity floor. | scope: global | supersedes: —

DL-0010 | 2026-07-24 | Greed IF / Wrath IF | **Beatrice's awaited one is rendered "That Person" everywhere.** The two sources render 何あの人 differently: Greed IF uses 『They』, Wrath IF uses "That Person." Left as-is, 『They』 produces sentences that misparse in English ("you're not They!"), and the two finals would fork on a term central to Beatrice's whole arc. Both are normalized to **That Person** — roman, Title Case, treated as an invented proper noun per CLAUDE.md §Names — and the Greed IF render was conformed before shipping. | Settles a term that recurs across routes and would otherwise be re-decided per file, and removes a genuinely unreadable construction without resolving any ambiguity the source keeps. | scope: global | supersedes: —

DL-0011 | 2026-07-24 | Wrath IF | **[SUPERSEDED BY DL-0015 — the ruling below was reversed by the owner on 2026-07-24; recorded, per §"never silently deleted," so the reversal is auditable.]** ~~The project's established spellings win over a single source's canonical ones: "Reinhardt," not "Reinhard"; "Lugnica," not "Lugunica."~~ The Wrath IF translator uses the KB-canonical "Reinhard van Astrea" and "Lugunica," while Pride IF, Gluttony IF and the Arc 6 chapter finals use "Reinhardt" and "Lugnica" — the exact two spellings CLAUDE.md §Names names as established WCT house style to be left alone. Wrath IF is normalized to the project's forms so the reader app does not fork the kingdom's name and the Sword Saint's name between stories. **Flagged for a human:** the KB reconciliation table points the other way, and if the call is reversed, the fix belongs in the KB and in every final at once, not story by story. | Prevents a visible fork across the app, and records that this went against the KB table on purpose rather than by oversight. | scope: global (all finals) | supersedes: —

DL-0012 | 2026-07-24 | Greed IF | **"Sizeable Hare" is normalized to "Great Rabbit."** The Greed IF source calls the third of the Three Great Mabeasts the "Sizeable Hare"; other raws in the project call it the "Great Rabbit," which is also the KB canonical. Since WCT itself forks here, this is not an established house-style spelling to preserve, and the KB governs. | Keeps one of the Three Great Mabeasts under a single name across the corpus. | scope: global | supersedes: —

DL-0013 | 2026-07-24 | Wrath IF | **A translator's stated numeral convention does not override CLAUDE.md's.** Wrath IF's translator notes an intent to "write numbers by full" and spells out a death toll as "one-hundred-twenty-six-thousand-seven-hundred-and-two." CLAUDE.md §Numbers calls for numerals on precise larger values, so the final reads **126,702**. The quantity is untouched; only its typography changes. | Keeps number style uniform across the app when a source's own convention conflicts with the house rule. | scope: global | supersedes: —

DL-0014 | 2026-07-24 | Greed IF | **A voice heard through a magical channel gets no special typography; it gets attribution.** Greed IF's source distinguishes Echidna's speech inside the dream world (`[Echidna: …]`) from her speech transmitted through Subaru's crystal pendant (`"Echidna: …"`). Rather than invent a typographic device for the second — which would collide with the italics reserved for first-person interior monologue — both are set as ordinary dialogue, and the channel is carried by tags and beats that also satisfy the speaker-clarity rule ("came the witch's voice through the stone"). | Resolves how to render telepathic/spirit speech without adding a fourth typographic convention to a house style that already assigns italics, blockquote and roman specific jobs. | scope: global | supersedes: —

DL-0015 | 2026-07-24 | project-wide (owner ruling) | **The knowledge base's canonical spelling wins by default; "Reinhard" and "Lugunica" are correct, not "Reinhardt" and "Lugnica."** DL-0011 had kept the WCT variants on the strength of a parenthetical in CLAUDE.md §Names that listed "Reinhardt" and "Lugnica" as established house style to be left alone. The owner has ruled the other way: those two are exactly the kind of troubled variant the KB exists to correct, and the parenthetical was wrong to name them. Applied across every final on this date — 160 instances of Reinhardt → Reinhard and 15 of Lugnica → Lugunica, in `if_pride_final.md`, `if_gluttony_final.md`, `if_greed_final.md`, `if_wrath_final.md`. CLAUDE.md §Names was rewritten so the KB governs by default rather than only "unless it overrides," and its two bad examples were replaced with the correct forms; the KB's own hedging notes on both entries were settled to match. **The residual judgment call is narrower now:** a WCT spelling is kept only where the KB offers no canonical form for it (e.g. "Arlam"), and that call gets logged. | Removes the ambiguity that produced the wrong call twice — the rule and its examples now point the same way as the KB, so this cannot be re-derived incorrectly from CLAUDE.md alone. | scope: global (all chapters, all IF routes, CLAUDE.md, REZERO_KNOWLEDGE_BASE.md) | supersedes: DL-0011

DL-0016 | 2026-07-24 | Gluttony IF | **A typography pass may be run on a pre-ruleset final without re-rendering it, and must stop at typography.** `if_gluttony_final.md` was normalized in place to the standing house style: 1,210 straight double quotes → curly, 892 straight singles → curly (12 genuine quote-within-quote spans set as ‘…’ first, and the one narration scare quote — “Self-discovery” — set as house-style doubles), 371 spaced em dashes set closed, 8 trailing newlines reduced to one. The 11 `.—` artifacts this exposed — a sentence-ending period butted against a dash that did no interruptive work — were pruned to a plain sentence break, since leaving them would have been worse than the state before the pass. Verified by stripping all quote, dash and whitespace characters from the file before and after: **the letter content is identical**, so nothing was rendered, only re-punctuated. What the pass deliberately did **not** touch: the 35 empty-quote lines, the em-dash density, and the over-long paragraphs, all of which are rendering decisions that need the raw open beside them. Those are recorded under **Pending re-renders** above. | Separates a safe mechanical sweep from a render, so an old final can be made typographically consistent with the app immediately without anyone mistaking that for it having been brought up to the ruleset. | scope: global (any pre-ruleset final awaiting re-render) | supersedes: —
DL-0017 | 2026-07-24 | project-wide (owner ruling) | **The pipeline's content source is now the original Japanese, not a WCT English translation.** Ch. 55 was translated from `raws_jp/arc_6/arc06_ch055_jp.md` and rendered in one pass, and the owner judged the result clearly better than polishing WCT's English — most visibly in the opening dream sequence, where WCT's version garbles the 『魂』/『自分』 passage into near-incoherence and a direct translation does not. The old pipeline's outputs were moved to `legacy_wct/` and delisted from the reader app (`IGNORE_DIRS` in `lib/chapters.ts` and `lib/ifStories.ts`; the header's IF link now hides when no IF stories are served). CLAUDE.md gained a § Translating stage-one section and a § Before shipping checklist, and every rule that had been anchored to WCT's habits was re-anchored to the Japanese. **WCT keeps exactly one permitted use:** a comprehension cross-check *after* the translation is finished, never for phrasing and never as a style tiebreaker. | The translation and the render were always one judgment; splitting them across two people meant inheriting someone else's misreadings and calques as if they were the source. Owning both stages raises the ceiling and makes fidelity checkable against the actual source. | scope: global | supersedes: the WCT-as-sole-source clause of the cardinal rule
DL-0018 | 2026-07-24 | Arc 6 Ch. 55 | **The WN's 『』 brackets split two ways, by what they contain.** Proper nouns, Authorities and place names inside 『』 are set roman in Title Case per the glossary (Return by Death, Taygeta, the Trial) — they are names, not emphasis. Conceptual or emphatic 『』 are set in italics (*Self*, *Soul*, *death*, *amnesia*), including the chapter's load-bearing distinction between the amnesiac narrator "Natsuki Subaru" (roman) and the pre-amnesia man *Natsuki Subaru* (italic) that the plot turns on. This ratifies for the Japanese source what the earlier WCT-derived Ch. 55 final had already settled for *Natsuki Subaru*. | 『』 is a single mark doing two unrelated jobs; mapping both to one English device would either capitalize concepts or italicize proper nouns, and the second would collide with the § Names rule that invented proper nouns stay roman. | scope: global | supersedes: —
DL-0019 | 2026-07-24 | Arc 6 Ch. 55 | **Where the Japanese delays naming a speaker, the speaker-clarity rule wins and the name moves up.** The raw introduces Meili by description four paragraphs after her first line (「メィリィ、だ」); her line was tagged at first utterance instead. Emilia's first line in the waking scene was left untagged, because there the delay *is* the content — Subaru hears her before he can see her, and he names her himself three paragraphs later. Three further fixes of the same class: Beatrice cutting into a Subaru/Ram volley untagged, Ram's "Beatrice-sama…", and Ram's "Swallow it, he says…". Emilia's "Chan…" kept the source's own 寂しげに descriptor, pulled up onto the line rather than left in the narration after it. | Separates the two cases the TOP PRIORITY rule's exception is easy to over-apply to: a source that withholds a speaker *as a plot/POV effect* (preserve) versus one that merely names them a beat later *because Japanese register already made it obvious* (fix). | scope: global | supersedes: —
DL-0020 | 2026-07-24 | project-wide | **The Japanese source is Syosetu ncode `n2267be`, and episode numbers are not chapter numbers.** Arc 6 runs from episode 403 (ch 1) to 497 (ch 90), with five リゼロＥＸ side stories interleaved inside that range (eps 427, 434, 443, 473, 486), so the offset changes four times across the arc and must never be computed — `scrape_syosetu_raws.py` maps by subtitle and verifies each fetched subtitle against the chapter it is filed as, refusing to write on a mismatch. Fetched 2026-07-24: Arc 6 ch 56–90 plus all six IF stories (`raws_jp/`, 42 files, 2.4 MB, 0 failures). Ch 55's raw was re-fetched to strip the QuickDraft envelope it inherited from the old manual route; verified identical across all 392 text blocks, so the existing Ch 55 final is unaffected. **Syosetu answers a throttled request with a bogus 404 rather than a 429**, which is why the episode map is baked into the scraper rather than read from the 8-page index on every run, and why retries use a long exponential backoff. | The interleaved EX episodes make the naive "chapter + constant offset" assumption wrong in a way that would silently file the wrong chapter under the right name — the most damaging failure available to this pipeline, since the error would only surface mid-translation. | scope: global | supersedes: —
DL-0021 | 2026-07-24 | IF routes | **The four sin-IF routes are Syosetu リゼロＥＸ episodes titled 『ゼロカラ◯◯イセカイセイカツ』, and each was identified by matching its Japanese opening to the existing English raw.** カサネル (ep 427) = **Greed IF** (「夢、夢を見ていた。薄らがない夢を、繰り返される夢を…」 ↔ "A dream, I saw a dream. A dream that wouldn't fade, a dream that kept repeating…"); アヤマツ (ep 434) = **Pride IF** (「激しい『熱』」 ↔ "the violent HEAT"); オボレル (ep 443) = **Wrath IF** (「――憎悪に満ちた声を聞いた。」 ↔ "――I heard a voice ripe with hatred."); ツギハグ (ep 473) = **Gluttony IF** (「ツギハギ、ツギハギ、形作っていく。」 ↔ "Patching together, patching together, continuing to form its shape."). Each match is sentence-for-sentence, not thematic. **Two further IF stories have no English render in this project:** アザムク (ep 719, 「――それは、ありえたボタンの掛け違い。」) and ササゲル (ep 771, 「――神様、仏様、オド・ラグナ様。」); both are downloaded and keep their romanized slug until named. They are **not** in the 外典 work (n9525ii), which holds unrelated EX shorts. | The routes are named for sins in English but for verbs in Japanese, with no title-level correspondence at all, so the mapping cannot be derived from the names and had to be established from the text. Recording it prevents re-deriving it — or guessing it wrong — on the next fetch. | scope: global (all four IF routes) | supersedes: —

DL-0022 | 2026-07-25 | Pride IF | **Pride IF is re-translated and re-rendered from the Japanese raw** (`raws_jp/if/if_pride_jp.md` — Syosetu リゼロＥＸ ep 434, 『ゼロカラアヤマツイセカイセイカツ』), replacing the WCT-derived final now retired to `legacy_wct/`. It is the second final produced under CLAUDE.md v2.0 and the first IF route. Coverage was verified structurally against the raw before shipping, not by feel: **13 scenes on both sides** (12 rows of `※　※　※…` → 12 `***`), every scene's English-to-Japanese character ratio between 2.2 and 2.8 with no outlier, and **every real quoted line accounted for** — of the raw's 312 quoted lines, 31 are wordless beat-lines (28 × `「――――」`, plus `「――ッ！」`, `「――ッ！！」`, `「――――ッッ」`) that render as narration per the empty-quote rule ("He said nothing.", "A startled cry tore out of the girl.", "The impact came.", "Something roared beside him."), leaving 281 real lines of dialogue, all present. The final contains **zero empty quote pairs**. Heading: `# Pride IF — Erring From Zero in Another World` (the title puns 誤つ *ayamatsu* against the series' 始める *hajimeru*); `lib/ifStories.ts` splits the heading at the dash, so the app's index label stays "Pride IF" and existing links are unaffected. | Records the verification method as much as the result: scene-by-scene ratio and quote-count reconciliation is what makes "nothing was dropped" a checkable claim rather than an impression, and it is cheap to repeat on the next route. | scope: global (verification method applies to every route/chapter render) | supersedes: the WCT-derived `if_pride_final.md` (retired, not deleted)

DL-0023 | 2026-07-25 | Pride IF | **The alley thugs are named in the source, and the pun is rendered with an English stock phrase.** The raw has Subaru dub the trio 「トンチンカン」 — a real word meaning *incoherent, off-the-mark nonsense* — and then use its three syllables as their individual names (トン / チン / カン). The retired final carried WCT's "Tom, Dick, and Larry" and the glossary had kept it on the premise that the trio was *unnamed* in the source; the Japanese shows that premise was simply wrong. Rendered **Tom, Dick, and Harry**: the English stock phrase for three interchangeable nobodies, which reproduces the device (one dismissive set phrase carved into three names) where a transliteration (Ton/Chin/Kan) would need a gloss the fidelity rules forbid. | Fixes a case where an inherited coinage was ratified on a factual claim about the source that nobody had checked against the source. When a WCT name is kept, the reason must be "the Japanese has no name here," verified — not "the English page has one." | scope: global (any inherited coinage justified by an unverified claim about the raw) | supersedes: the "Tom, Dick, and Larry" names-table row

DL-0024 | 2026-07-25 | Pride IF | **DL-0015's "the KB wins by default" governs translated epithets, not only romanized spellings.** Julius's 『最優』 renders **"the Finest of Knights"** (KB canonical), not WCT's "the Impeccable," which the KB itself lists as a variant; the vocative 「『最優』さん」 renders **"Finest of Knights-san"**, since honorifics are never localized and the retired final's "Mister Impeccable" broke that rule as well. Narration's 「この『最優』の騎士」 becomes "this knight, the Finest of Knights." | The glossary row that kept "the Impeccable" rested on exactly the reasoning ("WCT house style") that DL-0015 overturned for Reinhardt/Lugnica; extending the ruling to epithets stops the same argument being re-run per term. | scope: global (all epithets with a KB canonical form) | supersedes: the "the Impeccable" clause of the Julius Juukulius names-table row

DL-0025 | 2026-07-25 | Pride IF | **Blue's 「殿下」 is "Her Highness."** The Japanese honorific carries no gender; English forces a choice, so CLAUDE.md § Translating's rule applies — take the reading the surrounding scene supports and log it. The same scene has Subaru identify the erased person as **Crusch Karsten** by name, from the Selection notice, so "Her" resolves nothing the raw keeps open. The retired final's "His Highness" was a WCT artifact that the glossary had frozen as un-correctable damage; there is no damage in the Japanese. What stays open is what the source keeps open: Blue cannot name or picture the person he is missing. | Distinguishes a gender the source genuinely withholds (preserve) from a grammatical gap that Japanese does not have to fill and English does (fill it from the scene, and say so). | scope: global (殿下 and comparable genderless titles) | supersedes: the "His Highness" clause of the Blue voice note

DL-0026 | 2026-07-25 | Pride IF | **A leading 「――」 inside a quoted line is a pacing mark, and is deleted unless it continues an interrupted sentence.** The raw opens 63 dialogue lines with `――`; the first pass through this render had converted 30 of them and left 33 standing. A leading em dash now survives **only** where the previous paragraph ends on one and the utterance is genuinely split across it (16 of them, e.g. "Which is to say, the point was—" / "—this whole summoned-to-another-world thing…", and the two utterances broken by an intervening narration paragraph, "I'm going to—" / "—without fail—" and "…and—" / "The impact came." / "—is killed by you."). The other 17 were pruned, including `「――ッ！」` before words ("—! A whore like you—" → "A whore like you—") and `「――？」` ("—? Awfully clean about it" → "Awfully clean about it, aren't you?"). The same pass set **78 spaced em dashes closed** per DL-0008 (the render had drifted back to ` — `) and removed four `. —Word` onsets. Result: em-dash density falls from 1 per 102 words to **1 per 116**, in line with Wrath (1/105) and Greed (1/110). | Gives the "prune hard" instruction a test that can be applied mechanically and audited — *does a sentence actually continue across this dash?* — instead of leaving it to taste, which is how half of them survived the first pass. | scope: global | supersedes: —

DL-0027 | 2026-07-25 | Pride IF | **The speaker-clarity audit caught a misattribution, not just a vagueness.** 「――パックか」 is *Subaru* recognizing the spirit (the sentence-final か is recognition, and Puck's next line, 「気安く呼んでくれるもんだね」, only makes sense as a reply to Subaru using his name), but the line had been left untagged directly under Puck's own first line and above a paragraph about Emilia — where every reader would have taken it for Emilia's. Rendered **"Puck, huh," Subaru said.** Three further fixes of the ordinary kind, all at points where the raw names the speaker only in the paragraph after: Elsa tagged at her first line in the Reinhard confrontation, at the scene-opening 「――あなたは、どうして私を手助けしてくれるのかしら？」, and at the scene-opening 「また必ず会いましょう？」. | Records that the audit's value is not only cosmetic: reading every line back as a first-time reader is what surfaced a line attributed to the wrong character, which no mechanical check would have caught. | scope: global | supersedes: —

DL-0028 | 2026-07-25 | Arc 6 Ch. 56–60 | **Five finals left unlogged by an interrupted session were verified complete rather than discarded, and needed only the apostrophe half of the typography pass.** `arc06_ch056`–`ch060_final.md` were untracked and unrecorded, so completeness was established structurally before keeping them, by the DL-0022 method: each final's last paragraph renders its raw's last line; scene-break counts match the raws exactly (0/0, 1/1, 0/0, 2/2, 1/1 rows of `※　※　※…` → `***`); every real quoted line is accounted for, with the raws' 4–15 wordless `「――――」` beat-lines per chapter rendered as narration and **zero empty quote pairs** left on the page; and the English-to-Japanese character ratio sits at 2.76–2.91 against the exemplar Ch. 55's 2.98, with no outlier. No TODO markers, no CJK residue, no `……`/`――`/`※` residue, no paragraph over 120 words. What the interrupted session had *not* run was the quote normalization: **724 straight apostrophes → curly** across the five (107/171/155/133/158), including 11 quote-within-quote spans that had been opened with a curly `‘` and closed with a straight `'`. Verified per DL-0016 by stripping all apostrophe characters before and after — **letter content identical**. Em-dash density (1 per 146–259 words) and the spaced dashes flagged by a naive grep were checked against Ch. 55 and left alone: every one is either the `# Chapter N — Title` heading or a paragraph-final dash leading into the next quoted line, exactly as the exemplar sets them. | Records the distinction that decided whether this work survived: a final missing a *mechanical* pass is complete work with a checklist step outstanding, not an abandoned render, and coverage reconciliation is what tells the two apart without re-reading the Japanese line by line. A full speaker-clarity audit against the raws was **not** re-run and is not claimed. | scope: global (any final inherited from an interrupted session) | supersedes: —
