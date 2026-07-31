# if_wrath (re-render) segment 6 (final L1730–2008) — fidelity review

## Boundary
- confirmed. Final L1729 is the `***` for the raw's divider at L2441; final L1731 (“Sh—shit… goddamn it…”) is raw L2443. The segment runs to the end of both files, and the final's last line (L2007) is raw L2781. No `Fin` artifact.

## Applied
### [A] L1791 — KB violation: Pack → Puck
WHY: パック. `REZERO_KNOWLEDGE_BASE.md` line 8 settles the spelling as **Puck**, and every other final in the corpus uses Puck; `if_wrath_final.md` is the only file that spells it “Pack.” **This is file-wide (28 occurrences across L171–L1793), not local to this segment** — applying only these two makes the file internally inconsistent, so the fix must be a single global `Pack` → `Puck` pass over the whole final. The two blocks below are the occurrences inside my range; they are correct in isolation but must not be applied alone.
OLD:
<<<
“What the hell was Pack doing…”
>>>
NEW:
<<<
“What the hell was Puck doing…”
>>>

### [A] L1793 — KB violation: Pack → Puck
WHY: as above; same global pass.
OLD:
<<<
“Pack is… no. Let’s not talk about that, not now. Not now, please…”
>>>
NEW:
<<<
“Puck is… no. Let’s not talk about that, not now. Not now, please…”
>>>

### [A] L1841 — tense (DL-0007)
WHY: Raw L2585 ナツキ・スバルはここで終わりだ。ここで、終わって――、 runs present, as does its deliberate twin at raw L2595. DL-0007 puts narration in past tense everywhere, and this final does back-shift everything around it, including that twin (L1851 “If Natsuki Subaru ended, then Emilia too, here—”) and the parallel free-indirect verdicts at L1921/L1925. L1841 is the only present-tense narration in the segment, so the pair no longer matches. Repetition, trailing dash and punch are unchanged.
OLD:
<<<
Natsuki Subaru ends here. Ends, here, and—
>>>
NEW:
<<<
Natsuki Subaru ended here. Ended, here, and—
>>>

## Declined
- [C] L1993 執務室 → “study”; “office” is the more exact word, but the room is a book-lined private chamber with a hidden door behind the shelves and “study” reads better in the sentence. Sole occurrence in the file, so no inconsistency is created.
- [C] L1997 開放する rendered “opened” with *the thing* as object (“that was what Subaru opened”). 開放 of a chained person leans toward *set free*, and “released” would remove the small ripple — but it would also hint at a living captive one beat before the chains and the eyes do the reveal, and it would break the raw's own doubling of 開放 across the thing (L2769) and the door (L2773). Function/ambiguity both argue for leaving it.
- [C] L1917 「甘やかすな。優しく接するな」 rendered as third-person imperatives (“Don't coddle him. Don't treat him gently.”). Standard free indirect discourse and it sets up the spoken “Don't be kind to me…!” at L1943; recasting would cost the paragraph its rhythm.
- [C] L1913 血を吐くほどに絶叫し → “Screaming until he nearly brought up blood” adds a hedge ほど does not quite carry; not worth a touch.
- [C] L1793 「今はいいから……」 → “Not now, please…” supplies a “please” the raw's から does not have; it is a fair reading of the pleading register.
- [C] L1807 疎んでいたはずだ → “was supposed to shun him” (present-ish) rather than “was supposed to have detested him”; the lexeme matches L1927's “gone on shunning me,” which is worth more than the tense nicety.
- [C] L1769 「ちゃんと会えた」 → “I really did get to you” loses a little of 会える (*meet*); reads better as it stands.

## Raw defects
- none

## Glossary proposals
- none. (Recommend the orchestrating session note in `GLOSSARY.md`/ledger that **Puck** is the only permitted spelling in IF finals, since this file drifted to “Pack” across two renders undetected.)

## Re-render brief
- not needed. Every defect the previous brief recorded for this range is fixed in the re-render. Verified individually:
  - Opening order restored (curse L1731 → collapsing-castle narration + knife + Dempsey roll L1733 → second curse L1735 → assassin L1737).
  - No invented paragraphs or invented paragraph-tails anywhere in L1731–2007; the three previously invented paragraphs (old L1623, L1801/L1803, L1011-class additions) and the two invented tails (old L2045, L2091) are gone, and no padding replaced them. Every final paragraph maps to raw content, and no raw sentence in L2443–2781 is unaccounted for.
  - Reinhard is not named ahead of the raw anywhere in this range.
  - Doubled 溺れていた payoff lands at L1753 (“He had only been drowning. He had only been a thing that was drowning, working desperately at catching a breath.”); the later 溺れ chain at L1951/L1953/L1979 is intact.
  - Raw L2479 → L1755 “Just that, and—” present; raw L2595 → L1851 present.
  - The black-and-white world restored at L1775, and the whole monochrome/colour system carries through L1931–L1935, L1971, L1977, L1989, L2007.
  - 姉様 → “Nee-sama” at L1909.
  - Terror run: script-verified 172 “fear” at L1891, four comma-separated then 168 run together, closing on a closed em dash, one paragraph, no hard line breaks. Lead-in unified on the same lexeme: L1887 = 2 “fear”, L1889 = 4 “fear”, matching 恐怖 ×2 and ×4; L1881's 恐怖の目で is also “fear.” 178 total, one word.
  - All ten wordless beats stand as their own minimal narration paragraphs and are correctly attributed: L1759 (Subaru, raw L2483), L1795 (Subaru, L2529), L1845 (Subaru, L2589), L1855 (L2599), L1929 (Emilia, L2687), L1959 (Emilia, L2721), L1973 (Emilia, L2737), L1983 (Emilia, L2753), L1991 (Subaru, L2761), plus the in-line 「――。」 pause at L1785. None of them paraphrases the sentence that follows.
  - それだけ restored: L1979 “What remained was only that. The last straw the drowning Natsuki Subaru could clutch at was that alone—” — predicate present, em-dash handoff into L1981 intact.
  - Tail clean: file ends at L2007 on the blood-coloured smile; no `Fin`, no note, no banner.
  - `*pale-pink*` at L2003 (italic for 『薄紅』, DL-0018) matches the roman callback at L125; 言った restored as “and said:”; L2005 is the non-question “So you've finally come to want to die, Barusu.”
  - Dialogue-final punctuation: no spoken line in this range takes a false interruption dash. The em dashes at L1783, L1831, L1911 are on genuinely unfinished/cut lines; every 「……」 ends on a single `…`. The terror run's closing `——` is inside narration, as the raw has it.
  - `python3 check_render.py final_if_routes/if_wrath_final.md` — 0 failures, 1 expected warning (the 172-word terror paragraph). Do not split it.

## Retry information delta
- The re-render consumed the previous brief essentially completely for this range: all ~25 prior findings verified fixed, and no new accuracy or function defect was found in an independent raw-first pass beyond the two below. That is the information the pipeline gains — this segment is now clean and needs no further re-render.
- **New, not in any prior note: the file spells パック as “Pack” throughout (28 occurrences), against the KB's canonical Puck.** Both renders shipped it and the first review missed it entirely, in this segment and in the four earlier segments that cover Puck's scenes. It is a mechanical, global fix, not a re-render trigger; `check_render.py` cannot see it, which is why it survived twice. Worth adding a KB-spelling grep to the mechanical checks.
- **New: DL-0007 back-shift was applied unevenly at L1841**, because the previous brief quoted its own present-tense gloss (“Natsuki Subaru ends here. Ends, here, and—”) as the target reading and the renderer copied the gloss verbatim. Lesson for brief-writing: a brief's glosses are content statements, not prose to copy; where a gloss runs present, say so explicitly.
