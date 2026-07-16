@echo off
setlocal EnableExtensions
cd /d "%~dp0"
echo ============================================================
echo LifeOS v2.14.47 - Publish GitHub Pages
echo ============================================================
where git >nul 2>nul || (echo ERROR: Git is not installed or not on PATH.& exit /b 1)
findstr /i /c:"LifeOS-Master-Sync.json" /c:"*.mp3" /c:"Shadowing/" .gitignore >nul || (echo ERROR: .gitignore safety rules are missing.& exit /b 1)
if exist "LifeOS-Master-Sync.json" (echo ERROR: Personal master data exists in the repo folder.& exit /b 1)
for /r %%F in (*.mp3 *.srt *.webm *.m4a *.wav) do (echo ERROR: Personal media found: %%F& exit /b 1)
if not exist .git git init || exit /b 1
git branch -M main || exit /b 1
git add . || exit /b 1
git status --short
git commit -m "Deploy LifeOS v2.14.47" || echo INFO: No new commit was required.
git remote get-url origin >nul 2>nul
if errorlevel 1 git remote add origin "https://github.com/ealihasnain/lifeos-app.git" || exit /b 1
git push -u origin main || exit /b 1
echo.
echo Published. After GitHub Pages deploys, open:
echo https://ealihasnain.github.io/lifeos-app/
endlocal
