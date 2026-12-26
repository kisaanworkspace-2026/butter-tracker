# Kisaan Butter Tracker Shepparton — v7

## Repo layout (upload this to the GitHub repo root)
- index.html, sw.js, manifest.webmanifest, README.md, ROADMAP.md, version.json, history.json
- css/   app.css
- js/    app.js, config.js (your real /exec URL goes here)
- assets/ icons
- apps-script/ Code.gs, appsscript.json (paste into the Apps Script project, not uploaded to Pages)

## Backend update
1. Extensions → Apps Script → replace Code.gs and appsscript.json from apps-script/.
2. Run `migrateProducts` once (creates Products sheet, splits old batch records by fill size). Safe to re-run.
3. Optional: run `migrateBatchNotes` once.
4. Deploy → Manage deployments → Edit → New version → Deploy. The /exec URL stays the same.

## Frontend update (GitHub Pages)
1. Upload index.html, sw.js, manifest.webmanifest, version.json, history.json, README.md, ROADMAP.md to the repo root (replace old files).
2. Upload css/app.css and js/app.js (replace). Keep your existing js/config.js. If you are moving from the old root config.js, copy its apiUrl line into js/config.js. Do NOT upload the placeholder over your real config.
3. Upload assets/ icons (replace). Delete the old root icon-*.png, apple-touch-icon.png, manifest.json, config.js (old v2 root copy) once js/config.js is set.
4. Commit. Pages redeploys in about a minute. Hard refresh (Ctrl+F5); on phones close and reopen the app once (cache kisaan-bt-v4).

## Staff PIN
Stored in Apps Script Script properties as PIN. Never commit it.
