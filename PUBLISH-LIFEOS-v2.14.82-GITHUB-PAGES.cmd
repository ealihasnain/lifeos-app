@echo off
setlocal EnableExtensions
cd /d "%~dp0"
echo ============================================================
echo LifeOS v2.14.82 - Publish GitHub Pages
echo ============================================================
where git >nul 2>nul || (echo ERROR: Git is not installed or not on PATH.& exit /b 1)
call VALIDATE-GITHUB-PAGES-PACKAGE.cmd || exit /b 1
if exist "LifeOS-Master-Sync.json" (echo ERROR: Personal master data exists in the repo folder.& exit /b 1)
for /r %%F in (*.mp3 *.srt *.webm *.m4a *.wav *.json.bak) do (echo ERROR: Personal media/backup found: %%F& exit /b 1)
if not exist .git git init || exit /b 1
git branch -M main || exit /b 1
git remote get-url origin >nul 2>nul
if errorlevel 1 git remote add origin "https://github.com/ealihasnain/lifeos-app.git" || exit /b 1
git remote set-url origin "https://github.com/ealihasnain/lifeos-app.git" || exit /b 1
git fetch origin || exit /b 1
git rev-parse --verify origin/main >nul 2>nul
if not errorlevel 1 git reset --soft origin/main || exit /b 1
git add . || exit /b 1
git status --short
git diff --cached --quiet
if errorlevel 1 (
  git commit -m "Deploy LifeOS v2.14.82" || exit /b 1
) else (
  echo INFO: No new commit was required.
)
git push -u origin main || exit /b 1
echo.
echo Published. After GitHub Pages deploys, open:
echo https://ealihasnain.github.io/lifeos-app/?v=2.14.82#journal
endlocal
