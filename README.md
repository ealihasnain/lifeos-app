# LifeOS v2.14.50 — GitHub Pages

Public application code, private user data. This repository must never contain the LifeOS master JSON, Shadowing source media, recordings, OAuth credentials, or exported backups.

Permanent desktop/PWA address after deployment:

`https://ealihasnain.github.io/lifeos-app/`

## One shared LifeOS root

In Communication → Shadowing → Library, click **Connect LifeOS folder** and select `My Drive/LifeOS`. That single selection now:

- stores the root directory handle under the stable GitHub Pages origin;
- binds the exact `LifeOS-Master-Sync.json`;
- loads `Shadowing/manifest.json`;
- reads Shadowing MP3/SRT files without uploading them to GitHub;
- enables normal task and Shadowing-attempt master sync with Android.

Run `VALIDATE-GITHUB-PAGES-PACKAGE.cmd` before `PUBLISH-LIFEOS-GITHUB-PAGES.cmd`.
