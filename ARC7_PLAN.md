# Arc 7 — render/review plan (temporary)

Working plan for taking Arc 7 through `render-batch` → `review-batch`. Delete once Arc 7 is
rendered and the ledger is clean. Not part of the toolchain; nothing reads this file.

## Scope — verified canonical Arc 7 only

116 raws in `raws_jp/arc_7/`, all of them numbered Arc 7 chapters:

- ch 001–110, plus the six parallel-perspective B-variants **054b–059b**.
- Every file matches `arc07_ch###[b]_jp.md`; every file's line 1 begins `第七章`; every
  `READING_ORDER.md` row for `arc_7/` is typed `chapter`.
- **No extras** — Arc 7 has no `extras/` directory: no 幕間, 断章, 蛇足 or 終幕.
- **No side stories, no IF routes.** The one gap in Arc 7's episode numbering (ep 511, between
  ch 013 and ch 014) is `side_stories/side_ep511_jp.md`, which is outside the arc numbering and
  outside this plan.

ch 001 has a final on disk, but it is a **placeholder render** — see § ch 001 below. So the wave
table covers the **115** chapters with no render at all, and ch 001 is handled separately at the
head of R1.

Publication order places 054b–059b **after** ch 060, not beside their A-counterparts.

## ch 001 — placeholder, review before discarding

`final_chapters/arc_7/arc07_ch001_final.md` exists but is a placeholder, and it has never been
through the gate (`review_status.py 7` shows it as **todo**, and there is no
`reviews/notes/arc_7/` note). **Expect it to need a re-render.**

It still gets reviewed *first*, and is not discarded before that happens. The reason is
mechanical, not ceremonial: `review-batch`'s re-render path is driven by the `## Re-render brief`
the review writes, and that brief — a list of what the previous attempt got wrong and what the
Japanese actually says at each point — is exactly the information delta `render-batch` requires
before it will dispatch a retry. Deleting the placeholder unreviewed throws that away and the
re-render starts blind.

Sequence, at the head of **R1**:

1. Dispatch one `review-batch` subagent on ch 001. Expect line 7 to come back
   `re-render recommended? yes`, with a complete `## Re-render brief` in
   `reviews/notes/arc_7/arc07_ch001.md`.
2. Leave it out of `--record` — it has not passed, which is correct.
3. Re-render it with the `render-batch` prompt **plus** the brief lines and the retry
   information-delta line, overwriting the placeholder in place. Run it alongside wave 1 rather
   than as a wave of its own.
4. It re-enters the gate in **V1**, with a **fresh subagent** — never the one that wrote the
   brief or the one that re-rendered it.

If the review comes back clean instead, record it and drop steps 3–4.

## Waves

Waves of 6 (a few of 5, one of 3), cut at story seams. Note this deviates from `render-batch`,
which specifies waves of **4** so a bad instruction is caught after 4 chapters rather than 40;
6 is a deliberate trade of that margin for wall clock.

| Wave | Chapters | n | Unit |
|------|----------|---|------|
| 1  | 002–007 | 6 | Arrival, Rem, "a man's life is hard" |
| 2  | 008–013 | 6 | Shudraku, the blood rite, Vollachia |
| 3  | 014–019 | 6 | Guaral, the siege opens |
| 4  | 020–025 | 6 | Natsumi Schwartz, the bloodless-capture plan |
| 5  | 026–031 | 6 | Round table, victory conditions |
| 6  | 032–037 | 6 | Road to the demon city, the castle's mistress |
| 7  | 038–043 | 6 | Chaos Frame |
| 8  | 044–049 | 6 | Loops — narrowing vision, "knock knock" |
| 9  | 050–055 | 6 | Eleven seconds, the utopia, the rhapsody |
| 10 | 056–060 | 5 | The Great Disaster → Taritta, aftermath |
| 11 | 054b–059b | 6 | **B-side, a wave to itself** |
| 12 | 061–066 | 6 | Sword-slave island, Sparca |
| 13 | 067–072 | 6 | The island, Hiain |
| 14 | 073–078 | 6 | Idra, "I know", arrival at the capital |
| 15 | 079–084 | 6 | Capital politics, the rebel side |
| 16 | 085–090 | 6 | The Five Apexes, the apex battle opens |
| 17 | 091–096 | 6 | The battlefield, the stone legions |
| 18 | 097–101 | 5 | Pleiades Battalion, "love is flame" |
| 19 | 102–107 | 6 | Countdown, the 104–106 trilogy, Chisha |
| 20 | 108–110 | 3 | The Great Disaster arrives, finale |

Two boundaries are load-bearing:

- **104–106** (『頂点乱麻』前編/中編/後編) is one continuous unit — never split across waves.
- **Wave 11 must run after waves 9–10 and after their glossary lines are appended.** The
  B-variants retell the same siege from the other side; shared terminology has to be settled
  first or the two sides will disagree.

## Prompts

`render-batch` calls 20–30 chapters a comfortable prompt. Four waves per prompt, glossary
proposals appended once at the end of each.

| Prompt | Waves | Chapters | n |
|--------|-------|----------|---|
| R1 | 1–4 (+ ch 001) | 001–025 | 24 + ch 001 |
| R2 | 5–8   | 026–049 | 24 |
| R3 | 9–11  | 050–060, 054b–059b | 17 |
| R4 | 12–15 | 061–084 | 24 |
| R5 | 16–20 | 085–110 | 26 |

R1 opens with the ch 001 review (§ ch 001) before wave 1 is dispatched, so the re-render can ride
along with wave 1 rather than trailing the prompt.

R3 is short on purpose: it carries the A/B seam and needs a **mid-prompt glossary append between
wave 10 and wave 11**, not only at the end.

**Reviews get their own prompts.** A render prompt cannot also review its own 24 chapters — a
30–40 file review is one comfortable prompt on its own, and stacked on a full render run it will
exhaust the session. V1–V5 mirror R1–R5, waves of 6, driven by `python3 review_status.py --paths 7`.

Order: R1 → V1 → R2 → V2 → … The gate stays close behind the render, so a systematic defect in
wave 1 is caught before ninety more chapters inherit it.

Total: **10 prompts.**

## Resuming

Both halves are resumable and re-running costs nothing, so this table is a map, not a commitment:

```bash
python3 batch_status.py 7          # what still needs rendering
python3 review_status.py 7         # what still needs reviewing (stale = re-rendered since review)
python3 review_status.py --paths 7 # paths for dispatch
```

A final that is re-rendered goes automatically stale in the ledger and comes back round for
review. Stopping early anywhere is safe.

One blind spot to watch: `batch_status.py` keys on *a final existing*, so it counts ch 001 as
done and will not surface the placeholder. `review_status.py` is the one that shows it —
currently `todo`. Until ch 001 is re-rendered and passes, trust the review ledger over the
render count for that chapter.
