# The Leonida Files

A personal GTA VI side-mission wiki for a phone. Static files. No server, no build step to run it.

## Run it
- Open `index.html` through any static host (`python3 -m http.server`), or open `dist/leonida-files.html` directly (one file, same app).
- Progress, bookmarks and notes save in the browser (`localStorage`, key `leonida-files/v1`). My Files has Export and Import.

## What is verified
Nothing in here was tested in the game. Every mission, trick, glitch and cheat comes from a source linked on its page.
- Missions: PowerPyx walkthroughs plus the GTA6 Community Wiki. Guides marked Partial or Stub list what is missing.
- Cheats: one written list, unverified.
- No map pins. No trailer timestamps (no source gave any).
- See the in-app "Sources and gaps" page for the sources I read and the ones that refused automated reads.

## Add or update an entry
Data lives in `js/data/*.js`.
1. Never change an `id`. Bookmarks and progress use it. To rename or merge, keep the old id in `LF.aliases` in `meta.js` (`old-id: 'new-id'`).
2. Step ids default to `s1`, `s2`, ... by position. If you insert a step in the middle of a guide, give the new step an explicit `id` and give the later steps explicit ids first (`id:'s3'`) so saved checkmarks stay on the right step.
3. Update `LF.CHECKED` in `meta.js` when you re-check sources.
4. Glitches: set `label`, `ver.last` (version and date of the latest successful report) and `ver.patched`. Leave `ver.last` as `null` if no source states a version. The app shows "Version unknown".
5. Run `node tools/validate.mjs`. It checks unique ids and that every place, character, trick and guide reference resolves.
6. Run `python3 -I tools/build.py` to rebuild `dist/leonida-files.html`.
7. Phone checks: serve the folder and run `node tools/e2e.cjs http://localhost:8123/index.html` (needs Playwright).

## Spoilers
Hidden by default and reset on reload. In guide data: `sp:1` on a `pre` item, `dec.o[].c` (decision outcomes), `fin.out`, and `nameSpoil:1` for names. Search never indexes hidden text.

## Chapters and "missed" status
`js/data/avail.js` lists only closing windows, time limits and risks that a source documents. Everything else shows as open from its chapter. Add an entry there when a source documents a new window.
