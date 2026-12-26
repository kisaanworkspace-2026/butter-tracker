# Kisaan Butter Tracker Shepparton — v7 setup and update guide

## Folder layout
- apps-script/  Code.gs and appsscript.json → paste into the Google Apps Script project bound to your Sheet
- app/          index.html, config.js, manifest.json, sw.js, icons → upload to GitHub Pages (public repo, root or /app)
- docs/         this guide and release notes

## 1. Update the Apps Script (backend)
1. Open the Sheet → Extensions → Apps Script.
2. Replace Code.gs with apps-script/Code.gs. Replace appsscript.json (Project Settings → show manifest) with apps-script/appsscript.json.
3. Save, then run `migrateProducts` once from the function dropdown (authorise when asked).
   - Creates the Products sheet and turns each old batch record into one row per fill size.
   - Safe to run again.
4. Optional: run `migrateBatchNotes` once if old plan notes still contain "Batch: …, UBD: …, Qty: …".
5. Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy.
   The /exec URL stays the same, so config.js does not need to change.

## 2. Update the app (GitHub Pages)
1. Replace index.html, sw.js, manifest.json and the icons in your repo with the files in app/.
2. Keep your existing config.js (it holds your /exec URL). The copy in this package is a placeholder; do NOT upload it over your real one.
3. Commit. GitHub Pages updates in about a minute.
4. On phones, the cache bump (kisaan-bt-v4) makes the app refresh automatically. If an old version shows, close and reopen the app once.

## 3. Staff PIN
The PIN is stored in Apps Script (Project Settings → Script properties → PIN). Never put it in the GitHub repo.

## 4. Security checklist (keep the repo public-safe)
- No Sheet ID, PIN, or private URL in any file that is committed. Only the /exec URL is in config.js, and it is kept out of the public repo (see below).
- Recommended: keep config.js out of the repo by serving it from a private place, or accept that the /exec URL is visible; the PIN and data stay protected by the server.

## 5. Quick test after deploy
- Open the app → enter the PIN → Plan a Day → add two fill sizes with batch no., use-by date and units → Save.
- Products tab → the fill sizes appear with the right units and dates.
- Plan tab → calendar shows the day; the "What's New" panel opens once on first load (use ? to reopen).
