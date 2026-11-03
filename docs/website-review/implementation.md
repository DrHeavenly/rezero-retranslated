# Reader and library implementation

This implements the agreed website review with the owner's corrections: less explanation, no About page or production-method presentation, and copy-only passage reports. Changes remain local until explicitly published.

## Reader-facing changes

- Mobile entry puts reading actions and current coverage before decoration. The edition name remains visible in the mobile wordmark.
- The home is a compact arc overview. A short starting guide links earlier arcs at WCT, and unavailable arcs clearly distinguish this edition's coverage from other translations.
- Arc contents use chapter-range groups, precise number/variant jumps, an unread filter and saved completion counts. B chapters use the same rows as the main contents and retain their source order.
- Search handles Japanese titles, Unicode/punctuation normalization, and exact B variants. The native search dialog has a visible Close control and keyboard navigation.
- A shared preference hides browsing titles, next-chapter titles, arc names and arc artwork. It is applied before the first paint on later visits.
- Reading history separates opened/in-progress chapters from explicit completion. Bookmarks store content-derived paragraph anchors and offsets. Legacy visit marks migrate as opened, and newer imported decisions win without overwriting more recent progress.
- A compact sticky reader bar keeps contents, chapter navigation and settings available. Settings include 80–200% text, serif/sans-serif, line spacing, column width and system/light/dark/warm themes. Preferences still work for the session when persistent storage is unavailable.
- Paragraph links and issue reports use the canonical public domain. Reports copy the selected passage, its link and edition version; nothing is sent. The private repository is never linked from the interface. An optional external Re:Zero community link sits at the chapter ending.
- Chapter source links use exact identities from the existing source index, including B variants, interludes and multipart IF routes. Unmapped identities use an accurately named index fallback.
- Publication and known revision dates are available in a collapsed history control. Dates come from recorded publication history and valid acceptance/repair metadata rather than filesystem modification times.
- An updates page and RSS feed distinguish publication from revision. Empty IF and comparison collections are absent from primary navigation. Publication-edge actions make no release-date promise.
- Arc entry pages use existing original vector artwork and short introductions; chapter prose remains visually quiet. Literata and the Japanese title fonts are self-hosted with their licenses.
- Arc pages offer full-title and numbered EPUB editions, with source links and a version identifier. Both are generated solely from published chapters in reading order.
- Explicit offline saving downloads the arc, navigation pages, scripts, styles and fonts. The previous copy remains usable until a refresh succeeds. The offline library lists and removes saved arcs. Offline links request saved HTML documents so navigation and settings remain usable.
- Canonical URLs, sitemap, robots, share image and web-app manifest use `https://rezero-retranslated.vercel.app`.

## Boundaries

No chapters, raws, acceptance receipts or publication exceptions were modified. Existing untracked Arc 8 work and local launch configuration were left alone. No new translations, IF routes or comparisons were generated. There is no new comment service or public issue repository; reports are intentionally copy-only, and the community link is optional. No external messages were sent, and no deployment, commit or push was performed.

## Verification

Completed checks:

- `npm run build` — 139 static pages/routes generated successfully, including both EPUB modes and the discovery metadata.
- `npm run lint` — TypeScript passes.
- `npm test` — all 43 publication/instrument checks pass.
- `npm run test:reader` — all five search, source-identity and progress-data checks pass.
- `PLAYWRIGHT_CHANNEL=chrome npm run test:reader:browser` — all 22 desktop/mobile scenarios pass in isolated Chrome profiles.
- `git diff --check` — no whitespace errors.

Browser checks cover first-screen entry, exact B and Japanese-title search, chapter order and jumps, precise paragraph resume, manual completion and unread filtering, spoiler preferences after reload, settings persistence and 200% text at a 320px viewport, legacy progress migration, selected-passage report links, EPUB ZIP/XML integrity and reading order, canonical URLs and feeds, offline chapter navigation, failed-refresh preservation, and removal of saved arcs. The tests caught and resolved a selected-passage reporting bug before the successful final run.

No production deployment or live-site browser check was performed. The implementation is saved locally and remains uncommitted.
