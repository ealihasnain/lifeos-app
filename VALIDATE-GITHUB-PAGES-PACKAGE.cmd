@echo off
setlocal
cd /d "%~dp0"
echo ============================================================
echo LifeOS v2.14.57 GitHub Pages Package Validation
echo ============================================================
for %%F in (index.html manifest.webmanifest sw.js .gitignore .nojekyll .github\workflows\deploy-pages.yml validate-inline-scripts.cjs validate-v2.14.57-shadowing-filters.cjs validate-v2.14.57-professional-resume.cjs) do if not exist "%%F" (echo ERROR: Missing %%F& exit /b 1)
findstr /c:"LifeOS v2.14.57" index.html >nul || (echo ERROR: Wrong LifeOS version.& exit /b 1)
findstr /c:"lifeos-v2.14.57" sw.js >nul || (echo ERROR: Wrong service-worker cache.& exit /b 1)
findstr /c:"Shadowing/" .gitignore >nul || (echo ERROR: Shadowing exclusion missing.& exit /b 1)
findstr /c:"LifeOS-Master-Sync.json" .gitignore >nul || (echo ERROR: Master file exclusion missing.& exit /b 1)
for /r %%F in (*.mp3 *.srt *.webm *.m4a *.wav) do (echo ERROR: Personal media found: %%F& exit /b 1)
node validate-inline-scripts.cjs index.html || exit /b 1
node validate-v2.14.57-shadowing-filters.cjs index.html || exit /b 1
node validate-v2.14.57-professional-resume.cjs index.html || exit /b 1
echo Validation completed successfully.
endlocal
