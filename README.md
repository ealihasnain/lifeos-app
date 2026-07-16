# LifeOS v2.14.52 — GitHub Pages

Permanent desktop/PWA build for `https://ealihasnain.github.io/lifeos-app/`.

## Shadowing fix

- Uses the same connected `My Drive/LifeOS` root as master sync.
- Automatically checks `Shadowing/manifest.json` when Shadowing opens.
- `Load shared library` uses one directly bound click handler and requests permission when necessary.
- No personal JSON, audio, subtitles or recordings belong in this repository.

Run `VALIDATE-GITHUB-PAGES-PACKAGE.cmd`, then `PUBLISH-LIFEOS-GITHUB-PAGES.cmd`.
