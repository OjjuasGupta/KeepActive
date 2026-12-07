# Changelog

All notable changes to KeepActive are recorded here. Versions match `manifest.json`.

## 1.1.2 — 2026-12-07

### Changed
- English store name is now "KeepActive: Keep Teams Active & Screen Awake" (44 characters) so the two highest-intent searches, "keep Teams active" and "screen awake", appear early in the title.
- English store summary rewritten around the same two intents and kept within the 132-character limit.
- Visible version strings in the popup, Control Deck footer and setup guide now read v1.1.2.
- README package references and the CDP smoke test expectations updated to 1.1.2.

### Added
- `STORE-LISTING-EN.txt`: paste-ready Chrome Web Store title, summary and detailed description.
- `SEO-RANKING-PLAN.md`: 30-day measurement plan, publication checklist and content priorities.
- `robots.txt` and `docs/robots.txt` pointing crawlers at the GitHub Pages sitemap.

No functional code changes. Extension behaviour, permissions and host access are identical to 1.1.1.

## 1.1.1 — 2026-11-11

### Changed
- English store name is now "KeepActive: Keep Active on Teams & Keep Screen Awake" so the listing matches the two-word search "keep active". No code changes.

## 1.1.0 — 2026-11-10 (first Chrome Web Store submission)

### Added
- Occasional neutral click on the Teams page background (never buttons, links or inputs); on by default, toggle in the Control Deck.
- Occasional focus and visibility pings while the Teams tab is visible.
- Per-site toggles for `teams.microsoft.com` and `teams.cloud.microsoft`.
- Real keyboard, mouse, wheel and touch input in Teams tabs triggers Smart Pause immediately.
- Diagnostic Console entry for every activity cycle.
- Privacy policy contact section (`filmfrenzy777@gmail.com`); public copy published from `docs/` via GitHub Pages.
- Landing page in `docs/` with a self-hosted 3D scene (`site/`), reduced-motion fallback and social preview image.
- One-time rating prompt in the popup (store installs only, after 7 days and 2 hours of use; Later/No thanks respected; `lib/rating.js`).
- Marquee promo tile (1400×560) and a 36-second 1080p promo video (`tools/render-promo-video.mjs`).

### Changed
- Store title is now "KeepActive: Keep Screen Awake & Stay Active", with a new summary and detailed description for search.
- New Crimson & Cream "Presence" logo; toolbar badge shows active, paused and off states.
- 128 px icons now follow Chrome Web Store guidance (96 px artwork, 16 px transparent padding).
- Pointer events target the element under the pointer instead of the document.
- Setup guide accurately describes the optional background click.
- Store screenshots recaptured from the packaged build (`tools/capture-store-assets.mjs`).

### Fixed
- Lost diagnostic log entries: the content script now forwards entries to the service worker, which is the single writer.

## 1.0.0

- Initial internal release: display keep-awake, Teams Web activity, work schedule, Smart Pause and optional native helper (full build only).
