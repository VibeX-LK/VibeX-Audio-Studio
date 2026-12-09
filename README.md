# VibeX Audio Studio 2.4

## Setup
Upload all files to GitHub Pages (HTTPS) or serve this directory locally. The standalone HTML is also supplied separately. Chrome/Edge may offer PWA Install. The SW caches the app shell; MP3 export still requires a working lamejs encoder (CDN or a locally supplied lame.min.js).

## 2.3 changes
- Shelf audition button, compact cards, persistent drop hint, drag ghost and highlighted drop target. Shelf clips are excluded from mix until inserted.
- Centered transport with SVG pause/play symbols, highlighted Add Audio button.
- Clip/track BPM labels and selected clip settings in Edit & Effects. Manual BPM correction and target matching; Auto BPM adjusts all detectable clips to a common target. Estimate uses onset-energy autocorrelation, approximately 60–240 BPM; short/irregular clips can be unknown or half/double tempo. Pitch-preserving stretch is approximate. No beat-phase alignment; clip starts remain fixed and overlaps can change. Undo is available.
- Non-destructive fades show both envelope and reduced waveform amplitude.
- Recovery stores the multitrack session, shelf, source buffers and settings in IndexedDB for the same browser/origin/path. Use one tab, wait for Recovery saved before refreshing, and export a project backup. Browser quotas, private mode, clearing site data, a changed URL/browser, or refreshing during a pending write can prevent recovery. Undo history and unapplied Advanced FX edits are not recovered.
- VXM4 binary project: Compact PCM16 default (quantized; sources with samples outside +/-1 remain Float32) or lossless Float32. Shared source buffers and slice references eliminate repeated serialization of valid source views. Chunked async encoding avoids large Base64 strings. Files can still be large and browser memory limits apply. VXM2/VXM3 projects can still be opened. Older versions cannot open VXM4.

## Checks
Chromium document smoke test: shelf preview, SVG pause, manual and auto BPM matching, fade envelope/scaling, drag ghost/drop, compact binary generation and reloading, desktop/mobile viewport fit passed. Generated sample project: 2,872,478 bytes vs 7,654,699 bytes equivalent Base64 Float32 payload (approx. 62.5% smaller). Navigation to local origins was blocked by the test environment, so actual IndexedDB refresh/recovery, real download, PWA installation, and MP3 encoding were not verified. Actual large projects and mobile touch require user testing.

## 2.4 mobile and link previews
- Mobile-only layout: centered empty state, responsive header, centered playback, touch-friendly controls, accessible effects drawer and More menu shortcuts for Advanced FX, Install and Master volume. Desktop layout and existing audio/recovery logic retained.
- OG metadata, share-preview.png (1200×630), favicon.ico, Apple touch icon. No WhatsApp number or contact button.
- IMPORTANT: Exact deployed Pages URL was not provided. For reliable WhatsApp scraping, set absolute OG image and page URL before uploading. Run `python configure_share.py https://YOUR-PUBLIC-SITE/REPO/` or manually change `og:image` and `twitter:image` to the full HTTPS URL of share-preview.png and add `og:url` to the head. Default relative URLs may not be accepted by every scraper. Upload ALL files to the same Pages directory. Existing cached link previews may take time to refresh.
- Service worker cache updated to 2.4; IndexedDB recovery name unchanged to preserve sessions on the same URL.
