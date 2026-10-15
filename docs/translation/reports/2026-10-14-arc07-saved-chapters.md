# Saved Arc 7 chapters: mechanical check — October 14, 2026

Checked the existing English with `tools.translation.mechanical`, without normalization or prose edits. The requested range is Chapters 31–50; other uncommitted saves (4–30) were also checked before committing. No translation or bilingual source review was performed.

- Requested range (31–50): 14 pass, 3 fail, 3 missing.
- All saved chapters (4–47): 30 pass, 14 fail.
- Chapters 48–50 have no saved English files in the current final, work, or evaluation folders.
- Chapter 31 has 264 total blocks including the heading (263 body units), as claimed. Its saved heading is “A Talk Between Hometown Compatriots”; the handoff quoted a different title. No title correction was attempted.
- No acceptance receipts were found for Chapters 4–47. After this check, the owner approved publishing these exact saved versions through the [site exception manifest](../../publication-exceptions.json); the mechanical findings remain unchanged.

## File cleanup

- Renamed the malformed Chapter 36 filename to `final_chapters/arc_7/arc07_ch036_final.md` with identical contents.
- Retained the existing canonical Chapter 37 file and preserved its older malformed extra copy in `archive/superseded/2026-10-14-manual-save-cleanup/arc07_ch037_saved_duplicate.md`.
- Verified that every pre-existing chapter file retained its exact SHA-256 content hash after these moves.

## Results

Body unit counts exclude the heading and include scene dividers. A structural failure can also shift the coordinates used for wordless-beat checks; flagged positions are not a semantic diagnosis.

| Chapter | Japanese body units | English body units | Result | Mechanical findings |
| --- | ---: | ---: | --- | --- |
| 4 | 289 | 289 | pass | None |
| 5 | 331 | 331 | pass | None |
| 6 | 360 | 356 | fail | structure: 1, wordless-beat: 9 |
| 7 | 338 | 338 | pass | None |
| 8 | 579 | 575 | fail | structure: 1, typography: 1, untranslated-script: 1, wordless-beat: 11 |
| 9 | 450 | 443 | fail | structure: 1, wordless-beat: 8 |
| 10 | 338 | 338 | pass | None |
| 11 | 443 | 443 | pass | None |
| 12 | 387 | 385 | fail | structure: 1, wordless-beat: 13 |
| 13 | 354 | 354 | pass | None |
| 14 | 304 | 304 | pass | None |
| 15 | 312 | 312 | pass | None |
| 16 | 407 | 407 | pass | None |
| 17 | 526 | 526 | pass | None |
| 18 | 531 | 529 | fail | structure: 1, wordless-beat: 4 |
| 19 | 244 | 244 | pass | None |
| 20 | 531 | 524 | fail | structure: 1, wordless-beat: 11 |
| 21 | 223 | 221 | fail | dash-spacing: 1, structure: 1, wordless-beat: 3 |
| 22 | 307 | 304 | fail | structure: 1, wordless-beat: 5 |
| 23 | 703 | 609 | fail | structure: 1, wordless-beat: 15 |
| 24 | 594 | 430 | fail | structure: 1, wordless-beat: 9 |
| 25 | 291 | 204 | fail | structure: 1, wordless-beat: 6 |
| 26 | 317 | 317 | pass | None |
| 27 | 321 | 321 | pass | None |
| 28 | 271 | 271 | pass | None |
| 29 | 213 | 213 | pass | None |
| 30 | 265 | 265 | pass | None |
| 31 | 263 | 263 | pass | None |
| 32 | 311 | 311 | pass | None |
| 33 | 378 | 378 | pass | None |
| 34 | 467 | 467 | pass | None |
| 35 | 296 | 296 | pass | None |
| 36 | 292 | 292 | pass | None |
| 37 | 180 | 180 | pass | None |
| 38 | 364 | 364 | pass | None |
| 39 | 428 | 428 | pass | None |
| 40 | 270 | 270 | pass | None |
| 41 | 346 | 346 | pass | None |
| 42 | 277 | 277 | pass | None |
| 43 | 393 | 393 | pass | None |
| 44 | 287 | 283 | fail | structure: 1, wordless-beat: 5 |
| 45 | 337 | 331 | fail | structure: 1, wordless-beat: 3 |
| 46 | 244 | 244 | fail | wordless-beat: 1 |
| 47 | 312 | 312 | pass | None |
| 48 | — | — | missing | English file absent |
| 49 | — | — | missing | English file absent |
| 50 | — | — | missing | English file absent |

The adjacent JSON report records source/output SHA-256 hashes, the checker hashes, exact failure coordinates and counts. Passing these checks establishes mechanical consistency only; it does not establish translation accuracy or production acceptance.
