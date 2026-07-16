# LifeOS v2.14.51 — GitHub Pages

Public application code, private user data. This repository must never contain the LifeOS master JSON, Shadowing source media, recordings, OAuth credentials, or exported backups.

Permanent desktop/PWA address:

`https://ealihasnain.github.io/lifeos-app/`

## Canonical shared LifeOS root

First connect `My Drive/LifeOS` through Backup & restore. Master sync and Shadowing now use one public shared-root bridge on both GitHub Pages and Android.

In Communication → Shadowing → Library, press **Load shared library**. LifeOS reads:

- `Shadowing/manifest.json`
- `Shadowing/*.mp3`
- `Shadowing/*.srt`

User recordings are mirrored under `shadowing_recordings/`. No second folder picker is required when master sync is already connected.

Run `VALIDATE-GITHUB-PAGES-PACKAGE.cmd` before `PUBLISH-LIFEOS-GITHUB-PAGES.cmd`.
