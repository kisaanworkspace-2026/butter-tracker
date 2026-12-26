# Kisaan Butter Tracker Shepparton — v7.2.0

## Repo layout (upload to the GitHub repo root)
- index.html, sw.js, manifest.webmanifest, README.md, ROADMAP.md, version.json, history.json
- css/app.css; js/app.js; js/config.js (must hold your real /exec URL)
- assets/ (icons); apps-script/ (Code.gs, appsscript.json — paste into Apps Script, not uploaded to Pages)

## Important: replace ALL the files, then check
1. Upload every file from this zip (overwrite old ones). Keep your real js/config.js.
2. Delete old root files: config.js, manifest.json, icon-*.png, apple-touch-icon.png, history.json if old.
3. Commit, wait about 1 minute, then open the app and tap ? → Got It · Refresh App.
4. If you still see the old screens, the phone is serving an old copy: close the app fully and reopen, or clear the site data.

## Connection message
If you see "The app could not reach the server", check js/config.js has your /exec URL and Apps Script deployment access is Anyone.

## Staff PIN
Stored in Apps Script Script properties as PIN. Never commit it.
