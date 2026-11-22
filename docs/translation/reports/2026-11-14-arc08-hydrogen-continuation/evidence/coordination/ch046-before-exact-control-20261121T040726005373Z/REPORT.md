# Arc 8 Gemini continuation

Chapters 1–45 were accepted during the Hydrogen continuation. The user authorized Gemini 4 Neon High for both roles on Chapters 46–74.

Each new chapter uses a fresh temporary Gemini Chat writer and a separate fresh bilingual reviewer, exact worker-authored patches when needed, mechanical checks, and CLI acceptance. Attribution comes from the visible app selector at dispatch and capture. The app does not independently expose the server model ID.

| Chapter | Chat selector | Source body units | Reviewer replacements | Insertions |
|---:|:---|---:|---:|---:|
| 8 | Hydrogen High | 228 | 1 | 0 |
| 9 | Hydrogen High | 293 | 2 | 0 |
| 10 | Hydrogen High | 402 | 2 | 0 |
| 11 | Hydrogen High | 296 | 3 | 0 |
| 12 | Hydrogen High | 321 | 0 | 0 |
| 13 | Hydrogen High | 396 | 2 | 0 |
| 14 | Hydrogen High | 390 | 2 | 0 |
| 15 | Hydrogen High | 191 | 0 | 0 |
| 16 | Hydrogen High | 309 | 28 | 0 |
| 17 | Hydrogen High | 252 | 1 | 0 |
| 18 | Hydrogen High | 295 | 5 | 0 |
| 19 | Hydrogen High | 338 | 5 | 0 |
| 20 | Hydrogen High | 317 | 2 | 0 |
| 21 | Hydrogen High | 221 | 2 | 0 |
| 22 | Hydrogen High | 418 | 2 | 0 |
| 23 | Hydrogen High | 347 | 1 | 0 |
| 24 | Hydrogen High | 386 | 2 | 0 |
| 25 | Hydrogen High | 321 | 1 | 0 |
| 26 | Hydrogen High | 357 | 7 | 0 |
| 27 | Hydrogen High | 446 | 4 | 0 |
| 28 | Hydrogen High | 300 | 11 | 0 |
| 29 | Hydrogen High | 186 | 16 | 0 |
| 30 | Hydrogen High | 239 | 0 | 0 |
| 31 | Hydrogen High | 241 | 0 | 0 |
| 32 | Hydrogen High | 254 | 6 | 0 |
| 33 | Hydrogen High | 231 | 2 | 0 |
| 34 | Hydrogen High | 275 | 2 | 0 |
| 35 | Hydrogen High | 204 | 1 | 0 |
| 36 | Hydrogen High | 248 | 0 | 0 |
| 37 | Hydrogen High | 222 | 0 | 0 |
| 38 | Hydrogen High | 221 | 0 | 0 |
| 39 | Hydrogen High | 233 | 8 | 0 |
| 40 | Hydrogen High | 182 | 3 | 0 |
| 41 | Hydrogen High | 225 | 3 | 0 |
| 42 | Hydrogen High | 202 | 0 | 0 |
| 43 | Hydrogen High | 268 | 2 | 0 |
| 44 | Hydrogen High | 251 | 2 | 0 |
| 45 | Hydrogen High | 187 | 1 | 0 |

**45/74 main chapters accepted.**
Next role is Chapter 46 writer. Chapters 46–74 remain pending.
The Chapter 46 writer is running with Neon High.

Chapter 46’s Markdown plus JSON transport test kept the full frozen packet. Neon High displayed “Request was cancelled” again after about five and a half minutes, before exposing a copyable response. The transport change alone did not unblock the chapter. [Attempt evidence](evidence/neon/recoveries/ch046-markdown-transport-20261121T034944788934Z/attempt.json).

A further Chapter 46 Neon High test used a fresh production run with 29 reference records. It excluded eight records whose guidance was specific to IF routes and retained the full source, frozen profiles, and Markdown plus JSON response format. Gemini received the exact 43,041-byte packet and began generating. [Attempt evidence](evidence/neon/recoveries/ch046-scoped-references-20261121T035805309667Z/attempt.json).

The first seven chapters have their own [production report](../2026-11-14-arc08-hydrogen/REPORT.md). Chapter 46’s four Hydrogen High captures and previous stop are preserved in the original chapter evidence and the pre-Neon coordination snapshot.

See the [continuation procedure](RESUME.md), [current validation](evidence/coordination/neon-current-validation.json) and [evidence manifest](evidence-manifest.json).
