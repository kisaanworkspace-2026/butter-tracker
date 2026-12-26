# Kisaan Butter Tracker Shepparton — v7.1.0

## Repo layout (upload to the GitHub repo root)
- index.html, sw.js, manifest.webmanifest, README.md, ROADMAP.md, version.json, history.json
- css/app.css
- js/app.js, js/config.js (js/config.js MUST hold your real /exec URL)
- assets/ (icons)
- apps-script/ Code.gs, appsscript.json (paste into Apps Script, not uploaded to Pages)

## Fix "Unexpected token '<'" / offline error
This means the page cannot reach the server. Check:
1. js/config.js has apiUrl set to your current https://script.google.com/macros/s/.../exec URL (not PASTE_YOUR_EXEC_URL_HERE).
2. Apps Script → Deploy → Manage deployments: Who has access = Anyone. Copy the Web app URL from the active deployment.
3. Apps Script → Deploy → New version → Deploy after pasting Code.gs.

## Update steps
1. Apps Script: paste apps-script/Code.gs (unchanged in v7.1.0 — no re-deploy needed if you already deployed v7).
2. GitHub: replace index.html, sw.js, manifest.webmanifest, version.json, history.json, README.md, ROADMAP.md, css/app.css, js/app.js, assets/*. Keep your js/config.js.
3. Commit, wait ~1 minute, open the app and tap ? → Got It · Refresh App.

## Staff PIN
Stored in Apps Script Script properties as PIN. Never commit it.
