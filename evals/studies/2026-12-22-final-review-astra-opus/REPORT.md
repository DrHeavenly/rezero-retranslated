# Minimal final-reviewer check

December 22, 2026. GPT-6.3 Astra low and Claude Opus 5.6 low against the saved GPT-6.2 Sol high reviews, on arc07_ch025 and arc09_ch001. [Protocol](PROTOCOL.md) · [results](results.json)

## Result

**Astra low is not as good a final reviewer as Sol high.** It fixed 16 of 42 real defects against Sol's 39. Opus low fixed 34, though it was graded by its own model.

| | Sol high | Opus 5.6 low | Astra low |
|---|---:|---:|---:|
| Planted errors restored (of 8) | 8 | 8 | 8 |
| Real defects fixed (of 42, all minor) | **39** | 34 | 16 |
| ...Arc 7 ch. 25 (of 28) | 27 | 23 | 11 |
| ...Arc 9 ch. 1 (of 14) | 12 | 11 | 5 |
| Edits rated English improvements | 46 | 24 | 12 |
| Edits rated neutral | 118 | 30 | 6 |
| Edits rated worse or error | 3 | 0 | 1 |
| Paragraphs changed (of 501, excluding planted) | 206 | 90 | 37 |

- **What Astra missed:** small omissions and additions left by the original translation. Examples: Arakiya's anger being aimed at Abel (arc07 block 70), the flame barrier turned into "line of fire" (block 72), Mizelda burning through the last of her life (block 206), Petra's polite 答えてください (arc09 block 170).
- **Why:** the session logs show one read-through and one batch of edits, about 2,300 to 2,400 output tokens per chapter, with only a name search of the references. It still reported complete coverage, so `review.json` would not reveal the problem.
- **Opus low** read everything and introduced no flagged errors with under half of Sol's edits. Two of the defects it alone fixed rest on its own model's judgment; without them it is 32 of 40 against Sol's 39.
- **Sol's flagged edits:** arc07 block 271 is a literal rendering of a slip in the Japanese (腕 for 胸), block 154 lost its closing punctuation, and arc09 block 72 is a clumsy repetition.

The coordinator (Opus 5.6) read all 26 defects Astra did not fully fix against the Japanese. Nearly all are real, though small. Two are arguable: arc07 block 271 (the source slip) and arc09 block 174.

## Limits

Two chapters, one session per model, one grader. The pool holds only defects that some reviewer touched. Sol's reviews date from November and exclude its checker stage. Astra was tested only at low effort, so this does not show how it reviews at medium or high.
