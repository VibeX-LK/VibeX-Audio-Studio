# 3.4.2 — PWA identity repair

Upload all files to the SAME Audio Studio repository and deployment folder as before. Do not upload to Memories Studio. The manifest ID is permanently `/vibex-audio-studio-pwa` (resolved relative to the origin, not the repository path). Do not change this ID in future Audio Studio updates. The app start URL and scope remain relative to the manifest folder. New manifest filename avoids older cached manifests. Both manifests contain the same ID. Audio editor and DJ processing code is unchanged. Existing recovery keys remain unchanged.

Before uninstalling the old conflicting app, export backups from both projects. Do not select delete browsing data: other apps under the same origin may share storage. If an old combined installation is still present, remove only that installation (keep site data), then reinstall Memories Studio from its own URL and Audio Studio from its own URL. If Memories Studio still uses a shared root ID, its developer should assign a different permanent ID such as `/vibex-memories-studio-pwa` in its own manifest. Do not upload Audio Studio files there. Verify the displayed version is 3.4.2. Browser installation itself must be tested on the target PC.

# VibeX Audio Studio 2.6 — Mobile touch and landscape correction

Upload every file from this ZIP to the existing GitHub Pages repository, replacing the previous copies. The header now shows **2.6** on mobile; use it to check that the updated build is loaded. Save a project backup before upgrading. On iOS, open the updated public URL in Safari, then use Share → Add to Home Screen. If a previously installed shortcut retains its old name, remove only that shortcut and recreate it after backing up the project. Both manifest names and the Apple home-screen title are `VibeX Audio Studio`; the OS may truncate the displayed label, and its Add to Home Screen dialog remains editable.

## Mobile controls
- Entire left track control panel is minimized by default; tap the `›` in the ruler to expand, `‹` to minimize. Tap a numbered track button (or sliders in expanded mode) to see BPM, Mute, Solo, Volume and Pan.
- Drag a waveform to select, its title to move, and its edge handles to trim/restore. Drag on a blank lane horizontally to navigate (seek at Fit; pan when zoomed), vertically to move between track pages. Drag the ruler to seek. Pinch with two fingers within the timeline to zoom. Page scroll and native tap zoom are suppressed in the mobile workspace; FX and dialog content can scroll when necessary.
- At Fit (1×), the navigation slider seeks through the audio. Above 1× it pans the timeline. Mobile +/- zoom changes in 1.25× steps.
- Landscape track height is calculated from available timeline height. Three rows appear at once when at least three tracks exist and the tested viewport has adequate space. Portrait and desktop retain 72px rows.
- Updated service-worker cache version, versioned manifest URL, explicit iOS standalone metadata. The app's identity and project storage schema remain unchanged.

## Verification
Chromium via Playwright, touch-enabled iPhone UA emulation: 780×320: 3 tracks (31px); 844×390: 3 (54px); 1190×520: 4 (54px); 390×740: 4 (72px); 1366×768 desktop: 4 (72px). No document overflow on these viewports. Actual Chromium touch input tested selection, clip move, edge trim, pinch (1× → 1.667×, unchanged clip positions), vertical lane swipe, navigation slider at Fit, panel toggle, track controls, repeated Fit taps (viewport scale 1, no scroll) and portrait rotation. No JavaScript page errors in these tests. The test environment blocked local HTTP navigation; PWA cache activation, install name on a physical iPhone, real Safari and refresh recovery were not verified in this release. MP3 encoding not reverified. Previous editing algorithms and project data format were retained.

## Earlier documentation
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


## 2.5 mobile update
- Landscape: compact controls and adaptive track heights, three rows when timeline height permits. Portrait and desktop retain 72px track height.
- Touch: pinch to zoom around finger midpoint; single-finger clip editing retained.
- Mobile VOL/PAN hidden by default; use sliders icon beside M/S to open track controls. Mixer unchanged.
- Full installed name and short name: VibeX Audio Studio. Existing home screen labels may need reinstalling or renaming.
- PWA cache version 2.5.0. Existing recovery database retained.

## 2.7 mobile touch repair — deployment and verification
1. Save a project backup before updating. Replace **all** files in the existing GitHub Pages publishing directory (do not upload the ZIP itself or nest the files in another folder). Wait for the Pages deployment to finish.
2. Open the same site address with `mobile-update.html?v=27` appended to its directory URL, e.g. `https://YOUR-SITE/REPO/mobile-update.html?v=27`. This is a direct new entry that forces mobile layout and shares the same recovery database name as the original directory/index.html. It does not delete browser data. Do not keep both tabs editing at once.
3. Confirm the visible **2.7** badge. More > Display layout > Mobile (force) is a manual override; Auto detect restores automatic mode. More shows detected layout and viewport dimensions. `version.json` reports the uploaded build version. If the direct path is 404, the files have not reached that Pages directory. If it is old, check your publishing branch/path and completed deployment.
4. Fit (1x) navigation slider scrubs the playhead; after zoom it pans. Touch hit-testing uses the actual finger coordinate so short waveforms are not mistakenly treated as clip headers. Tap the number/gear for BPM/volume/pan, or arrow to expand/collapse the label panel. Two fingers zoom only the timeline. Single/double tap must not zoom the web page. Landscape adapts row height to display three rows when at least three tracks exist and normal available viewport height permits it. More > Demo provides four test tracks (use a new/empty session or save the current project first).
5. Manifest full/short name and Apple metadata remain `VibeX Audio Studio`. Existing shortcuts may keep old labels; iOS controls its own icon label length and suggested name. Rename the Add to Home Screen field manually if needed. Never clear browser site data unless a project backup is saved.
6. Network-first service worker 2.7.0, versioned registration and new entry reduce stale-cache problems. If offline, an existing cached app may still load. No deployed website was changed remotely.

### Verified in this build
Actual Chromium touch-input emulation (CDP), with four built-in demo tracks: 780x320 and 844x390 landscape 3 fully visible rows; 1190x520 forced landscape 4; 390x740 portrait 4; 1366x768 desktop 4. Page scroll extent zero, mobile Fit seek, panel expand/collapse, track settings dialog, waveform range selection and two-finger zoom passed in all four mobile test viewports. Desktop baseline: mobile mode off, 72px rows, 170px labels; no JS page errors in these tests. Local HTTP navigation was blocked by the test environment, so these tests used document loading, not a deployed Pages URL. Live GitHub deployment, PWA installation, service worker updates and physical iOS/Android behavior were not verified. Existing audio engine is retained; no full regression of every audio effect or MP3 encoder was run.

## 2.8 — Adjustable workspace
- Timeline navigation bar: track-height icon opens Auto / 40 / 52 / 60 / 72 / 96 px settings. Landscape limits height to fit three tracks where possible. Compact desktop rows retain level settings via the sliders icon.
- Up arrow on project bar hides upper editing tools; down arrow on navigation bar hides lower editing tools, navigation and clip shelf. Click the slim labelled bar to restore with animation. Header and transport stay visible. Display preferences persist locally.
- Upload all files together; cache 2.8. Existing recovery storage and project format unchanged.


## 2.9 Sound Separation
Stems button in editing dock, More, and Clip Inspector. Select clip or range. AI uses SCNet from @audio/neural-separate 0.7.1 via esm.sh (internet and supported browser required; model/runtime not bundled; AI end-to-end unverified in build environment). Kick/hi-hat are approximate frequency splits of the drum stem. Quick mode is offline stereo-center / band / transient estimation, NOT AI and cannot accurately isolate instruments. Mono vocals unavailable in Quick mode. Select up to 60 seconds on mobile or 180 seconds on desktop, with a 64 MB source PCM cap. Remove/Restore, Solo, sliders, Original/Preview, Apply with Undo, or Save enabled stems to Clip Shelf. No audio upload by editor. AI dependencies are third-party and fetched on demand. See https://audio.js.org/package/neural-separate/ .

## 3.0 — DJ Mix workspace
- DJ Mix is a separate full-window workspace, with two metallic animated jog wheels, library, pitch/rate, cue, loop, hot cues, EQ/filter knobs, real signal meters, equal-power crossfader and master limiter.
- The library reads edited timeline clips and shelf clips; import adds audio to the existing Clip Shelf. Use Disk A/B in the inspector to send the selected clip/range. Deck loads are snapshots; resend after later edits. DJ performance settings/cues are session-only, not part of the VXM project or auto-recovery. Existing editor projects remain compatible.
- The DJ engine has its own Web Audio context. Main/FX/library audition and DJ output may be assigned to separate exposed hardware outputs on a secure browser implementing AudioContext.setSinkId. No simulated device names. If unavailable, both contexts play the default output. A separate USB sound card or independently exposed output may be needed. Physical routing was not tested.
- Live preview: switch ON in Edit & Effects. Gain, speed and high/low cut update while auditioning; remaining effects regenerate the selected-range preview on parameter change (not seamless). Apply commits via existing edit logic. Stem pad mode is available in the main separation dialog and DJ. Quick is approximate; optional SCNet AI downloads at first use and is not verified here. Kick/HiHat are estimated bands. Existing 60s mobile / 180s desktop limit applies. DJ Sync adjusts playback speed (and pitch) by estimated BPM, not beat-grid alignment; jog seeks rather than physically simulating scratching. DJ recording uses browser MediaRecorder format, not guaranteed MP3. Recording and physical multi-output are unverified.
- Tests: Chromium loaded HTML using set_content (local HTTP navigation blocked); two-deck playback, live stem muting in Quick, crossfader, main/DJ simultaneous playback on distinct contexts, live speed preview, main stem apply, and 1366×768 / 390×740 / 844×390 workspace bounds. No physical mobile/device testing or live PWA deployment.


## 3.1 update
Upload all ZIP files to the same HTTPS GitHub Pages directory. The red DJ Mix button opens a separate named browser tab (`?dj=1`); allow popups. If opened from a local HTML file, it falls back to an in-page DJ workspace. The library is shared by BroadcastChannel; use Refresh in the DJ library after edits or send a selected clip directly via Disk A/B. DJ tab does not write editor auto-recovery. DJ imports and deck state are session-only.

Settings Center includes routing, device refresh/access/test, volumes, remembered devices, RPM, LEDs, crossfade curve, auto mix duration, jog sensitivity, auto gain, links to editor layout/height/export controls, snap/live preview, separation engine, and settings export/reset. Routing requires a secure context, compatible browser and distinct devices; granting device access may request microphone permission but the stream is stopped immediately. Separate tabs and physical sink routing not end-to-end tested in this environment. Earlier proposed features such as MIDI learn, cloud backup, advanced GPU controls, themes/languages, and full customizable shortcuts are not implemented in this update.

Quick stems approximate source bands. Limits: desktop 360s or 130 MB decoded input, mobile 180s or 64 MB decoded input, whichever comes first. AI retains earlier 180s/60s limits and 64 MB decoded input; runtime unverified. Long clips can use substantial RAM; select shorter ranges if needed. Auto Mix crossfades between loaded decks, then stops the outgoing deck; it is not a continuous playlist or beat-phase matcher. Angular jog seeks audio rather than emulating true scratch sound. Background browser timer throttling may affect auto mix.

Tests: JS syntax and Chromium same-document playback, stem mute, channel volume, angular jog, auto crossfade, layout. Synthetic audio only. Browser navigation blocked, so deployment, cross-tab communication, PWA installation, AI model, real hardware outputs and mobile physical touch remain unverified.

## Release 3.2 (2026-12-11)
- Deck A pitch moved left and playback buttons right; central Auto Mix button.
- Auto Mix starts A/B as needed, supports both playing, uses current fader position during transition, and handles outgoing deck end. Load two tracks; click Auto Mix; waits until configured seconds before end or starts transition immediately if both are playing. Turn loop off. One transition only, not a playlist engine. Background timer throttling may affect fade smoothness.
- Blue A/red B clip header buttons send the **whole edited clip**. Inspector buttons still support selected ranges. Popups must be allowed for separate DJ tab. Standalone file may use same window.
- Vocal/Instrumental quick estimates are not real isolation. AI buttons request SCNet; browser imports @audio/neural-separate 0.7.1 from esm.sh; weights downloaded on first use. AI runs in overlapping chunks; internet and substantial memory required. AI output solo uses actual estimated stem buffers, not EQ residual. Real model inference could not be tested here because network access was unavailable. Select Quick explicitly in the separation dialog if you only need approximate processing. AI may still fail on unsupported browsers or large clips; use shorter ranges. Kick/HiHat are frequency estimates within the drum stem.
- Independent DJ IndexedDB stores library, decks, levels, cue points, tempo, loop and play positions. Wait for Session saved before refresh. After refresh press Play (browser autoplay restriction); unsaved last seconds and running processing/recording are not recoverable. Main editor retains its own recovery database. Do not clear browser data; keep project backups. Physical device routing and actual refresh/cross-tab tests not verified (browser navigation blocked).
- Tests: desktop HTML loaded via Chromium set_content; 4 demo clips, 8 deck buttons, mirrored A deck, two-deck Auto Mix A→B and no uncaught JS errors in tested scenario. Full GitHub deployment, mobile hardware, AI and actual persisted reload unverified.
- PWA: upload all files in this ZIP; install from HTTPS or localhost. Cache version bumped to 3.2. Existing hosted projects and Windows localhost projects are separate browser origins; manually export/import projects to move them.
- Windows launcher (separate EXE): unsigned 64-bit Go executable embeds the web package, serves only 127.0.0.1:18632 and opens installed Edge/Chrome in app mode. Keep console open, Ctrl+C stops server. Browser required; no Electron or bundled Chromium. Windows runtime untested. First use may trigger SmartScreen. Do not bypass your organization's security policies. Source in separate Windows-source ZIP.

## 3.3 — GitHub Pages DJ navigation repair (2026-12-11)
- Publish **all files** from this archive at the Pages publishing root (not an enclosing folder). `index.html` is the regular entry; `studio-33.html?v=33` is a fresh verification entry; `mobile-update.html` forces mobile layout.
- Main DJ Mix button opens the DJ workspace in the same page, just like the offline HTML. Edit returns to multitrack. No popup or BroadcastChannel is required for regular DJ use or loading a clip into either deck. Main and DJ audio engines remain separate.
- Optional: More → DJ Mix — separate browser tab, using `dj.html`. Direct URL `dj.html` also works as an independent DJ entry. Keep only one DJ console active to avoid competing session writes. For cross-tab clip assignment, open the separate tab from More and wait for it to load; the default in-page clip assignment is used if a peer is not ready. Separate tab behavior has not been verified on a deployed site.
- Existing same-origin IndexedDB recovery keys are kept; don't clear site data. Save a project backup before replacing files. Version 3.3 appears in the editor and DJ header. Service worker caches 3.3 entry files and uses network-first navigation. An old installed app may need to be closed and reopened after the update.
- No changes to AI model, MP3 encoder, editing algorithms or Windows build. AI stems and hardware output routing remain subject to previously stated limits.


## 3.4 DJ keyboard shortcuts & library removal
Use the Keys button in DJ Mix or Settings > DJ Console. Delete removes the selected DJ sound after confirmation; unload ejects a deck without deleting the library entry. Original files and normal timeline clips are untouched. DJ-only imports are removed from the shelf (editor Undo can recover them); hidden editor audio can be shown with Restore hidden. Browser key actions are scoped to DJ workspace and are not global system hotkeys.
Upload every file to GitHub Pages; use studio-34.html?v=34 if an older cache remains.
