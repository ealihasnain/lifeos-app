# LifeOS v2.14.56 — GitHub Pages

Permanent desktop/PWA deployment for LifeOS.

This release rebuilds Professional Database as a single résumé canvas with named career variants, single/two-column layouts, per-variant section and role ordering, selected achievements, contextual search, inline editing and export. Existing career records and keys remain unchanged.

Personal files must never be committed. The repository excludes the master sync JSON, Shadowing media, recordings, backups and OAuth credentials.

Publish from Windows CMD:

```cmd
call VALIDATE-GITHUB-PAGES-PACKAGE.cmd
call PUBLISH-LIFEOS-GITHUB-PAGES.cmd
```

After deployment: https://ealihasnain.github.io/lifeos-app/?v=2.14.56#professional-db
